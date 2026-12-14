import { neon } from '@neondatabase/serverless';
import { sendGuideEmail } from './email';
import { hmac } from './token';

let client: ReturnType<typeof neon<false, false>> | undefined;
/** The database, connected on first use so a build without DATABASE_URL still works. */
export const db = () => (client ??= neon(process.env.DATABASE_URL!));

const HOUR = 3600;
const DAY = 24 * HOUR;

/** Counts a hit and says whether it is within `limit` for the current window. */
async function within(name: string, limit: number, seconds: number) {
  const window = Math.floor(Date.now() / 1000 / seconds);
  const sql = db();
  const [, [row]] = await sql.transaction([
    sql`delete from rate_limits where expires_at < now()`,
    sql`insert into rate_limits (key, hits, expires_at)
      values (${`${name}:${window}`}, 1, to_timestamp(${(window + 1) * seconds}))
      on conflict (key) do update set hits = rate_limits.hits + 1
      returning hits`,
  ]);
  return row.hits <= limit;
}

/** Five requests an hour per IP address, stored only as a hash that changes every day. */
export const ipAllowed = (ip: string) =>
  within(`ip:${hmac(`ip.${new Date().toISOString().slice(0, 10)}.${ip}`)}`, 5, HOUR);

/** Outside production, email goes to TEST_EMAIL only. With no TEST_EMAIL set, nothing is sent. */
const mayEmail = (email: string) =>
  process.env.VERCEL_ENV === 'production' || email === process.env.TEST_EMAIL?.trim().toLowerCase();

/** Emails the guide link for one sign-up. */
async function deliver(signupId: string) {
  const sql = db();
  const [signup] = await sql`
    select c.id, c.email, exists (
      select 1 from signups r where r.contact_id = c.id and r.sent_at > now() - interval '5 minutes'
    ) as recent
    from signups s join contacts c on c.id = s.contact_id where s.id = ${signupId}`;
  if (!signup) return 'invalid';
  if (!mayEmail(signup.email)) return 'test-only';
  // A recent link still works, and nobody can flood someone else's inbox. Both look like a normal send.
  if (signup.recent || !(await within(`mail:${signup.id}`, 3, DAY))) return 'ok';
  // Resend's free plan allows 100 emails a day and 3,000 a month.
  if (!(await within('all-mail-day', 90, DAY)) || !(await within('all-mail-month', 2800, 31 * DAY))) return 'full';
  if (!(await sendGuideEmail(signup.email, signupId, signup.id))) return 'failed';
  await sql`update signups set sent_at = now() where id = ${signupId}`;
  return 'ok';
}

export interface SignupInput {
  email: string;
  consentText: string | null;
  source: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
}

export async function requestGuide(input: SignupInput) {
  if (!mayEmail(input.email)) return 'test-only';
  const [signup] = await db()`
    with contact as (
      insert into contacts (email) values (${input.email})
      on conflict (email) do update set email = excluded.email
      returning id
    )
    insert into signups (contact_id, consent_text, source, utm_source, utm_medium, utm_campaign)
    select id, ${input.consentText}, ${input.source}, ${input.utmSource}, ${input.utmMedium}, ${input.utmCampaign}
    from contact
    returning id`;
  return deliver(signup.id);
}

/** "Send me a new link" on an expired link: the same sign-up, a fresh link. */
export const resendGuide = deliver;

/**
 * Confirms a sign-up once; pressing the button again changes nothing. False when the sign-up no longer exists.
 * Email consent counts only if the box was ticked, no later request left it unticked, and the person has not
 * unsubscribed since. A guide-only request never brings an unsubscribed contact back.
 */
export async function confirmSignup(id: string) {
  const sql = db();
  await sql`
    with s as (
      update signups set confirmed_at = now() where id = ${id} and confirmed_at is null
      returning contact_id, consent_text, created_at
    ), r as (
      select s.*, (
        s.consent_text is not null
        and s.created_at > coalesce(c.unsubscribed_at, '-infinity')
        and not exists (
          select 1 from signups l
          where l.contact_id = s.contact_id and l.created_at > s.created_at and l.consent_text is null
        )
      ) as opted_in
      from s join contacts c on c.id = s.contact_id
    )
    update contacts c set
      status = case when c.status = 'unsubscribed' and not r.opted_in then c.status else 'confirmed' end,
      confirmed_at = coalesce(c.confirmed_at, now()),
      consent_text = case when r.opted_in then r.consent_text else c.consent_text end,
      consent_at = case when r.opted_in then r.created_at else c.consent_at end
    from r where c.id = r.contact_id`;
  const rows = await sql`select 1 from signups where id = ${id}`;
  return rows.length > 0;
}

export const unsubscribe = (contactId: string) =>
  db()`update contacts set status = 'unsubscribed', unsubscribed_at = now() where id = ${contactId}`;

/** The guide PDF for a confirmed sign-up, recording its first download. */
export async function downloadGuide(signupId: string) {
  const sql = db();
  const [file] = await sql`
    select encode(data, 'base64') as data from files
    where name = 'guide' and exists (select 1 from signups where id = ${signupId} and confirmed_at is not null)`;
  if (!file) return null;
  await sql`update signups set downloaded_at = coalesce(downloaded_at, now()) where id = ${signupId}`;
  return Buffer.from(file.data, 'base64');
}

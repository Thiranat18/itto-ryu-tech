# Free guide sign-up

`/guide/ichimoku` → one email → `/api/confirm` (button) → `/guide/thanks` → `/api/guide` (PDF). There is one automatic
email, no cron and no newsletter sender. Never put the form on `/book` or in the book launch section. Never commit the PDF.

Neon holds the contacts, consent records, events, rate limits and the PDF. One free service covers all five: unique
emails, consent history and simple deletion. Vercel Blob and Firewall rate limiting are usage-based on Pro, so neither is used.
The functions themselves still count towards Pro's monthly usage credit.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Value |
|---|---|
| `DATABASE_URL` | Neon connection string. Use a different database for Preview and Production. |
| `RESEND_API_KEY` | Resend key with sending access only. |
| `TOKEN_SECRET` | At least 32 random characters (`openssl rand -base64 48`), different for Preview and Production. Changing it breaks every link already sent, including unsubscribe links. |
| `EMAIL_FROM` | `Itto-ryu <guide@mail.ittoryutech.com>` |
| `EMAIL_REPLY_TO` | An inbox you read. |
| `TEST_EMAIL` | Preview only: the one address that can receive email. If it is empty, nothing is sent. |

Put secrets in Vercel, or in `.env.local` (ignored by Git) for the setup script. Never commit them or paste them into a chat.

## Set-up

1. **Neon (Free plan):** create one project for Preview and a separate one for Production, so real contacts are never
   copied to Preview. Add each `DATABASE_URL` to its own environment only.
2. **Tables and PDF:** for each database, put its `DATABASE_URL` in `.env.local` and run
   `node --env-file=.env.local scripts/setup-guide.mjs "/path/to/Ichimoku_in_One_Glance_Itto-ryu.pdf"`.
   Run it again to replace the PDF.
3. **Resend (Free plan):** add the domain `mail.ittoryutech.com`, then create the API key.
4. **DNS (Vercel → Domains → ittoryutech.com):** copy each record exactly from Resend's Records tab.
   - DKIM and SPF: the `TXT` and `MX` (or `CNAME`) records Resend shows.
   - DMARC: `TXT`, name `_dmarc`, value `v=DMARC1; p=none;`. The domain had none on 1 Dec 2026.
5. Redeploy after changing any variable.

## Limits

Five form posts per hour per IP address; one email per contact in 5 minutes and three a day; 90 emails a day and 2,800 per
31-day window in total. The last two stay under Resend's free limits (100 a day, 3,000 a month) if nothing else uses the account.

## Before production

- Replace the PDF: page 1 says "DRAFT v0.1", and page 9 says every reader is on a weekly newsletter.
- Fill in every placeholder on `/privacy` and have it reviewed.
- Test the whole flow on a Preview deployment with `TEST_EMAIL`. Mail apps cannot reach a Preview that needs a login, so
  test their one-click unsubscribe button in production.

## Database queries (Neon SQL editor)

```sql
-- Events by source and campaign. "submitted" counts saved requests, including repeats.
select source, utm_source, utm_medium, utm_campaign, count(*) as signup_submitted,
  count(confirmed_at) as signup_confirmed, count(downloaded_at) as guide_downloaded
from signups group by 1, 2, 3, 4 order by 5 desc;

-- The only people who may get occasional emails
select email from contacts where status = 'confirmed' and consent_at is not null;

-- Delete one person (their sign-ups go too)
delete from contacts where email = 'person@example.com';
```

Deleting a contact does not clear Resend's email logs.

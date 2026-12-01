import { GUIDE_TITLE, LINK_HOURS } from '../config/lead';
import { sign } from './token';

// Links use a fixed address per environment, never the request's Host header, which a visitor can fake.
const baseUrl = () => {
  if (process.env.VERCEL_ENV === 'production') return import.meta.env.SITE;
  const host = process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL;
  return host ? `https://${host}` : 'http://localhost:4321';
};

/** Sends the guide link, the only email this site sends. False when Resend did not accept it. */
export async function sendGuideEmail(to: string, signupId: string, contactId: string) {
  const link = `${baseUrl()}/api/confirm?token=${sign('confirm', signupId, LINK_HOURS * 3600)}`;
  const stop = `${baseUrl()}/api/unsubscribe?token=${sign('unsubscribe', contactId)}`;
  const intro = `You asked for our free guide, ${GUIDE_TITLE}. Confirm your email address to download it.`;
  const note = `The link works for ${LINK_HOURS} hours. If you did not ask for this guide, you can ignore this email.`;
  const edu = 'Education only. Not investment advice.';

  const text = `ITTO RYU TECH\n\n${intro}\n\nGet the guide: ${link}\n\n${note}\n\n--\n${edu}\nUnsubscribe: ${stop}\n`;
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#FAF8F3">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF8F3"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#22201C">
<tr><td style="padding-bottom:16px;border-bottom:2px solid #B8452E;font-family:Georgia,serif;font-size:18px;letter-spacing:2px">ITTO RYU TECH</td></tr>
<tr><td style="padding:24px 0"><h1 style="margin:0 0 16px;font-family:Georgia,serif;font-size:28px;font-weight:normal;line-height:1.25">${GUIDE_TITLE}</h1>
<p style="margin:0 0 24px">${intro}</p>
<p style="margin:0 0 24px"><a href="${link}" style="display:inline-block;padding:14px 24px;background:#22201C;color:#FAF8F3;text-decoration:none;border-radius:3px">Get the guide</a></p>
<p style="margin:0;font-size:14px;color:#6B655D">${note}</p></td></tr>
<tr><td style="padding-top:16px;border-top:1px solid #DDD6C8;font-size:13px;color:#6B655D">${edu}<br><a href="${stop}" style="color:#6B655D">Unsubscribe</a></td></tr>
</table></td></tr></table></body></html>`;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM,
        reply_to: process.env.EMAIL_REPLY_TO,
        to: [to],
        subject: `Your free guide: ${GUIDE_TITLE}`,
        html,
        text,
        headers: { 'List-Unsubscribe': `<${stop}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error('Resend refused the guide email:', response.status);
    return response.ok;
  } catch (error) {
    console.error('Could not reach Resend:', error instanceof Error ? error.name : 'unknown error');
    return false;
  }
}

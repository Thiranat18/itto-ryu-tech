import type { APIRoute } from 'astro';
import { CONSENT_TEXT } from '../../config/lead';
import { ipAllowed, requestGuide } from '../../lib/leads';
import { requested } from '../../lib/page';

export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const form = await request.formData().catch(() => null);
  if (!form) return requested('invalid');
  const field = (name: string) => {
    const value = form.get(name);
    return (typeof value === 'string' && value.trim().slice(0, 100)) || null;
  };

  // Honeypot: people never see this field. Bots get the normal reply, and nothing is saved or sent.
  if (form.get('website')) return requested('ok');
  if (!(await ipAllowed(clientAddress))) return requested('limited');

  const email = String(form.get('email') ?? '').trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@<>",;:]+@[^\s@<>",;:]+\.[^\s@<>",;:]{2,}$/.test(email)) return requested('invalid');

  return requested(
    await requestGuide({
      email,
      consentText: form.get('consent') === 'yes' ? CONSENT_TEXT : null,
      source: field('source'),
      utmSource: field('utm_source'),
      utmMedium: field('utm_medium'),
      utmCampaign: field('utm_campaign'),
    }),
  );
};

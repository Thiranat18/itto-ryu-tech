import type { APIRoute } from 'astro';
import { unsubscribe } from '../../lib/leads';
import { form, invalidLink, page } from '../../lib/page';
import { verify } from '../../lib/token';

export const prerender = false;

// As with confirm, opening the link changes nothing.
export const GET: APIRoute = ({ url }) => {
  const token = url.searchParams.get('token');
  if (!token || !verify('unsubscribe', token)) return invalidLink();
  return page('Unsubscribe', `<p>Stop emails from Itto-ryu?</p>${form(`/api/unsubscribe?token=${token}`, token, 'Unsubscribe')}`);
};

// The button above and the one-click button in mail apps both POST here with the token in the URL.
export const POST: APIRoute = async ({ url }) => {
  const link = verify('unsubscribe', url.searchParams.get('token'));
  if (!link) return invalidLink();
  await unsubscribe(link.id);
  return page('You are unsubscribed', '<p>We will not send you email updates. You can still ask for the guide again at any time.</p>');
};

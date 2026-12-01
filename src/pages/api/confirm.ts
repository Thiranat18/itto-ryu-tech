import type { APIRoute } from 'astro';
import { GUIDE_TITLE } from '../../config/lead';
import { confirmSignup, resendGuide } from '../../lib/leads';
import { form, invalidLink, page, requested } from '../../lib/page';
import { sign, verify } from '../../lib/token';

export const prerender = false;

const ACCESS_SECONDS = 3600;

// Opening the link changes nothing, because mail scanners open links too. Only the button confirms.
export const GET: APIRoute = ({ url }) => {
  const token = url.searchParams.get('token');
  const link = verify('confirm', token);
  if (!link || !token) return invalidLink();
  return link.expired
    ? page('This link has expired', `<p>We can email you a fresh one.</p>${form('/api/confirm', token, 'Send me a new link')}`)
    : page(GUIDE_TITLE, `<p>One last step: confirm your email address.</p>${form('/api/confirm', token, 'Confirm &amp; get the guide')}`);
};

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const data = await request.formData().catch(() => null);
  const link = verify('confirm', data?.get('token'));
  if (!link) return invalidLink();
  if (link.expired) return requested(await resendGuide(link.id));
  if (!(await confirmSignup(link.id))) return invalidLink();

  cookies.set('guide', sign('download', link.id, ACCESS_SECONDS), {
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: 'lax',
    path: '/',
    maxAge: ACCESS_SECONDS,
  });
  return redirect('/guide/thanks', 303);
};

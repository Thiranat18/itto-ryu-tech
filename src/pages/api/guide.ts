import type { APIRoute } from 'astro';
import { GUIDE_FILE } from '../../config/lead';
import { downloadGuide } from '../../lib/leads';
import { verify } from '../../lib/token';

export const prerender = false;

// The PDF itself, only with the one-hour cookie set after confirming.
export const GET: APIRoute = async ({ cookies, redirect }) => {
  const access = verify('download', cookies.get('guide')?.value);
  const pdf = access && !access.expired ? await downloadGuide(access.id) : null;
  if (!pdf) return redirect('/guide/ichimoku', 303);
  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${GUIDE_FILE}"`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};

import { defineMiddleware } from 'astro:middleware';

// Only this site's own pages may POST to it. The one exception is the unsubscribe link, which mail apps POST to
// directly (RFC 8058); its signed token is the check there.
export const onRequest = defineMiddleware(({ isPrerendered, request, url }, next) => {
  if (isPrerendered || ['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return next();
  if (/^\/api\/unsubscribe\/?$/.test(url.pathname)) return next();

  const site = request.headers.get('sec-fetch-site');
  const origin = request.headers.get('origin');
  const sameOrigin = site
    ? site === 'same-origin'
    : !!origin && URL.canParse(origin) && new URL(origin).host === request.headers.get('host');
  return sameOrigin ? next() : new Response('Cross-site request blocked', { status: 403 });
});

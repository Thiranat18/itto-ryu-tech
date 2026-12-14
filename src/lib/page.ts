// The small pages behind the email links. They skip Layout so no analytics script sees the token in the URL.
// Callers pass fixed text and signed tokens only, never visitor input.
export const form = (action: string, token: string, label: string) =>
  `<form method="post" action="${action}"><input type="hidden" name="token" value="${token}"><button>${label}</button></form>`;

export const page = (title: string, body: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · ITTO RYU TECH</title><link rel="icon" type="image/svg+xml" href="/favicon.svg"><style>
@font-face{font-family:'Shippori Mincho';font-weight:500;src:url(/fonts/shippori-mincho-500.woff2) format('woff2')}
*{box-sizing:border-box}body{margin:0;background:#FAF8F3;color:#22201C;font:17px/1.7 system-ui,sans-serif}
main{max-width:560px;margin:10vh auto;padding:0 24px}.brand{font-size:13px;letter-spacing:.14em}
h1{font:500 38px/1.2 'Shippori Mincho',serif;margin:20px 0 0}hr{border:0;border-top:1.5px solid #B8452E;margin:24px 0}
a{color:#22201C}button{min-height:52px;padding:0 26px;border:0;border-radius:3px;background:#3F5A45;color:#FAF8F3;font:500 16px system-ui,sans-serif;cursor:pointer}
button:focus-visible,a:focus-visible{outline:2px solid #22201C;outline-offset:3px}small{color:#6B655D}</style></head>
<body><main><a class="brand" href="/">ITTO RYU TECH</a><h1>${title}</h1><hr>${body}
<p><small>Education only. Not investment advice.</small></p></main></body></html>`,
    {
      status,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        // Not no-referrer: browsers would then send "Origin: null" with these pages' own forms.
        'Referrer-Policy': 'same-origin',
        'X-Robots-Tag': 'noindex',
        'Content-Security-Policy': "frame-ancestors 'none'",
      },
    },
  );

export const invalidLink = () =>
  page('This link does not work', '<p>It may be incomplete. <a href="/guide/ichimoku">Request the guide again</a>.</p>', 400);

const problem = (text: string, status: number) =>
  page('Not sent', `<p>${text}</p><p><a href="/guide/ichimoku">Back to the form</a></p>`, status);

/** The reply after a guide link was requested. It never says whether an address was already signed up. */
export const requested = (result: 'ok' | 'invalid' | 'limited' | 'full' | 'failed' | 'test-only') => {
  switch (result) {
    case 'ok':
      return page('Check your inbox', '<p>If the address is right, the link to your guide is on its way. It works for 24 hours.</p><p>Nothing there after a few minutes? Look in your spam folder. If you asked more than once in a short time, use the link you already have, or try again later.</p>');
    case 'invalid':
      return problem('Please enter a valid email address.', 400);
    case 'limited':
      return problem('Too many requests from your connection. Please try again in an hour.', 429);
    case 'full':
      return problem('We have reached our sending limit for now. Please try again tomorrow.', 503);
    case 'failed':
      return problem('We could not send the email. Please try again in a few minutes.', 502);
    case 'test-only':
      return problem('This is a test version of the site. It only sends to the test address.', 403);
  }
};

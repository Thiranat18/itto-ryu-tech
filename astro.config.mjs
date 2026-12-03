// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.ittoryutech.com',
  // Pages stay static; only routes with `prerender = false` (the guide sign-up) run as a function.
  adapter: vercel(),
  // src/middleware.ts does this check instead, so mail apps can POST to the one-click unsubscribe link.
  security: { checkOrigin: false },
  integrations: [sitemap({ filter: (page) => !page.includes('/guide/thanks'), i18n: { defaultLocale: 'en', locales: { en: 'en', th: 'th' } } })],
  vite: {
    // Keep classic min-/max-width media queries (range syntax needs Safari 16.4+).
    build: { cssTarget: ['chrome100', 'edge100', 'firefox100', 'safari15', 'ios15'] },
  },
});

import { defineConfig } from 'astro/config';

import vercel from "@astrojs/vercel/static";

// https://astro.build/config
export default defineConfig({
  site: 'https://resume.neftalirj.com',
  output: 'static',
  redirects: {
    '/en': '/',
  },
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
});
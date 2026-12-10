// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { business } from './src/config/business';

// https://astro.build/config
export default defineConfig({
  site: business.siteUrl,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    // Local images are optimised at build time and served as static files.
    responsiveStyles: true,
  },
});

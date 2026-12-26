import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical origin is configurable: set SITE_URL in production
// (e.g. SITE_URL=https://fixatlas.example npm run build).
const site = process.env.SITE_URL || 'http://localhost:4321';
if (!process.env.SITE_URL) {
  console.warn('[fixatlas] SITE_URL is not set — canonicals, sitemap and robots.txt will use http://localhost:4321. Set SITE_URL in the hosting build environment before deploying (see DEPLOYMENT.md).');
}

export default defineConfig({
  site,
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      // Drafts are never generated as pages, so they never enter the sitemap.
      filter: (page) => !page.includes('search'),
    }),
  ],
});

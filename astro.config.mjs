import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical origin resolution:
// 1. Explicit SITE_URL (dashboard build env var / local production build), else
// 2. Cloudflare Pages Git builds inject CF_PAGES + CF_PAGES_PROJECT_NAME, so
//    derive the production origin https://<project>.pages.dev automatically
//    (this also gives preview deployments the correct production canonicals),
//    else
// 3. http://localhost:4321 for local development only.
const site =
  process.env.SITE_URL ||
  (process.env.CF_PAGES && process.env.CF_PAGES_PROJECT_NAME
    ? `https://${process.env.CF_PAGES_PROJECT_NAME}.pages.dev`
    : 'http://localhost:4321');
if (!process.env.SITE_URL && !process.env.CF_PAGES) {
  console.warn('[fixatlas] SITE_URL is not set — canonicals, sitemap and robots.txt will use http://localhost:4321. This is correct for local dev only; production builds must set SITE_URL or run on Cloudflare Pages (see DEPLOYMENT.md).');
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

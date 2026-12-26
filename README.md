# FixAtlas

A visual knowledge base for solving everyday digital and technical problems — Instagram, WhatsApp, Wi-Fi, file formats, free software and more. Static, SEO-first, and fast on low-end phones. Built with Astro + TypeScript; no database, no paid APIs, no backend.

> Keyword volumes and roadmap are documented in the project brief. Treat search-volume figures as research estimates, not traffic guarantees.

## Quick start

```bash
npm ci
cp .env.example .env   # optional locally; set SITE_URL for production
npm run dev            # http://localhost:4321
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run check` | Type-check with `astro check` |
| `npm test` | Post-build tests against `dist/` (run `npm run build` first) |

## Configuration

Copy `.env.example` to `.env` and set:

- `SITE_URL` — canonical origin used for canonical URLs, Open Graph URLs, `robots.txt` and the sitemap. **Set this to your real domain before deploying.**
- `PUBLIC_CONTACT_EMAIL` — address shown on the contact page.
- `WEB3FORMS_ACCESS_KEY` — **server-side only** Web3Forms key, read by the `/api/contact` Pages Function (`functions/api/contact.ts`); never expose it as a `PUBLIC_` variable or in the browser bundle. Locally, put it in `.dev.vars` (gitignored) and run `wrangler pages dev` after building — see `DEPLOYMENT.md`.
- AdSense variables — leave `PUBLIC_ADS_ENABLED=false` until you have a real, approved publisher ID (see below).

## Content model

Guides live in `src/content/guides/*.md` with a typed Astro Content Collection schema (`src/content.config.ts`):

`title`, `description`, `category`, `pubDate`, `updatedDate`, `tags`, `sources`, `platform`, `guideImage`/`guideImageAlt`, `featured`, `draft`, `reviewChecklist`.

Publishing rules (enforced in `src/lib/guides.ts`):

- `draft: true` guides are **never** rendered, sitemapped, or included in search.
- Categories with no published guides are **never shown** — no empty indexable pages.
- Unverified facts stay in drafts with a `reviewChecklist` until checked against an authoritative source (Meta/WhatsApp/Microsoft/Google help, vendor docs). Never invent solutions, benchmarks, screenshots or firsthand test results.

## Routes

`/` · `/categories/` · `/category/[slug]/` · `/guide/[slug]/` · `/search/` · `/about/` · `/contact/` · `/privacy-policy/` · `/terms/` · `/editorial-policy/` · `/disclaimer/` · `/404.html`, plus generated `sitemap-index.xml` and `robots.txt`.

## AdSense — disabled by default

`src/components/AdSlot.astro` renders **nothing** unless `PUBLIC_ADS_ENABLED=true` **and** `PUBLIC_ADSENSE_CLIENT` is set. When enabled without slot IDs it shows a clearly labelled placeholder. Never add forced clicks, misleading buttons or automatic refresh.

**Exact remaining steps before AdSense submission:**

1. Deploy and set `SITE_URL` accordingly; verify canonical/sitemap/robots use it. A `*.pages.dev` origin works for deployment and can be added as an AdSense site (`pages.dev` is on the Public Suffix List, which Google's AdSense site-management rules accept) — approval is still subject to Google's review and is not guaranteed. See `DEPLOYMENT.md`.
2. Replace `PUBLIC_CONTACT_EMAIL` with a monitored real address.
3. Apply to AdSense and wait for genuine approval — do not claim approval beforehand.
4. Set `PUBLIC_ADS_ENABLED=true`, `PUBLIC_ADSENSE_CLIENT=ca-pub-…`, and optional slot IDs.
5. Replace the commented placeholder in `public/ads.txt` with your real publisher line.
6. Add a Google-certified Consent Management Platform (required for EEA/UK personalised ads), then update the privacy policy with the actual ad partners/cookies **before** traffic is monetised.
7. Re-run `npm run build && npm test` and confirm ads appear only in labelled slots.

## Deployment

Static output: deploy `dist/` to any free static host (Cloudflare Pages, Netlify, Vercel statics, GitHub Pages). Set `SITE_URL` in the host’s build environment. No server runtime needed; article content works without JavaScript. For Cloudflare Pages specifically, follow **[DEPLOYMENT.md](DEPLOYMENT.md)** (build settings, environment variables, security headers, post-deploy checks).

## Known limitations

- Search ranks titles and keywords locally with common aliases. The JSON index remains available.
- Only categories with published guides appear — by design.
- Homepage art is AI-generated illustration. Existing diagrams are retained in public/images.

## Local preview of the production build

Use Node 20+ and `npm ci` for development. Run `npm run build` (with `SITE_URL` set to the
origin you want canonicals for), then `npm run preview`, and open the printed local URL.
Stop any existing server using that port first.

Rebuild after changing `.env` values — the dev server and build both read env only at start.
Verify article sources, dates and public contact details before release.

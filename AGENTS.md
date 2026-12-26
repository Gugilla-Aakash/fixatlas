# AGENTS.md — working on FixAtlas

## Project

FixAtlas is a static Astro + TypeScript site (Content Collections, Markdown guides, no database/backend). Output is `dist/`. Organic search is the primary traffic goal; revenue is future AdSense (disabled by default).

## Commands

- `npm run dev` — local dev
- `npm run build` — production build to `dist/`
- `npm run preview` — preview build
- `npm run check` — `astro check` (types)
- `npm test` — post-build tests in `scripts/test.mjs` (requires a prior build)

## Content rules (non-negotiable)

- Guide schema: `src/content.config.ts`. Required-ish fields: `title`, `description` (≤165 chars), `category`, `pubDate`, `updatedDate`, `tags`, `sources`, `platform`, optional `guideImage`/`guideImageAlt`, `featured`, `draft`, `reviewChecklist`.
- **Drafts (`draft: true`) must never render**, enter the sitemap, or appear in search — filtering lives in `src/lib/guides.ts`. Do not bypass it.
- **Never show empty categories.** Category lists derive only from published guides.
- **Never invent** solutions, sources, screenshots, benchmarks or firsthand test results. If a fact can’t be verified against an authoritative source (Meta/WhatsApp/Microsoft/Google/vendor docs), keep the article a draft with a `reviewChecklist`.
- One guide per search intent. Consolidate overlapping topics into sections instead of near-duplicate pages. No keyword stuffing, cloaking, doorway pages, or mass-generated thin content.
- Every guide: direct-answer summary first (`.answer-box`), TOC generated from headings, reversible steps first, warnings (`.warning`) before destructive actions, platform/version caveats, sources section, related guides.
- Use original diagrams/SVGs; label them as diagrams, not screenshots. Descriptive `alt` text always.

## SEO rules

- Unique title + meta description per page; canonicals come from `Astro.site` (`SITE_URL` env). Never hardcode a production origin in templates.
- `Article` + `BreadcrumbList` JSON-LD on guides (see `src/pages/guide/[slug].astro` and `src/components/Breadcrumb.astro`).
- Semantic HTML, breadcrumbs on interior pages, descriptive clean URLs, internal links to related guides.

## AdSense rules

- Ads stay **disabled** unless `PUBLIC_ADS_ENABLED=true` and `PUBLIC_ADSENSE_CLIENT` are set (`src/components/AdSlot.astro` renders nothing otherwise).
- Ads must be visually distinguishable (labelled slot). Never: forced clicks, misleading buttons, artificial traffic, automatic ad refresh.
- Never claim AdSense approval. `public/ads.txt` stays a commented placeholder until a real publisher ID exists.

## Style / performance

- Custom CSS in `src/styles/global.css` with CSS variables; light/dark via `.dark` class (respect `prefers-color-scheme`, persist in localStorage, no-flash inline script in `BaseLayout`).
- Minimal JS: theme toggle + search only. Content must be readable with JS disabled.
- Lazy-load below-fold images, reserve dimensions (no CLS), avoid third-party scripts and heavy dependencies.

## Before declaring done

Run `npm run check`, `npm run build`, `npm test`; fix failures. Report published vs draft counts and any unverified topics left as drafts.

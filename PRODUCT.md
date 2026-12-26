# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are everyday internet users globally who are not specialists. They typically arrive from Google search on a phone or modest/low-end laptop with a specific symptom or question — for example an Instagram or WhatsApp problem, a Wi-Fi connection issue, a confusing file format, or a free-software choice — and need to understand the likely cause and apply a safe fix without technical knowledge, registration, or unnecessary interactions.

No secondary audience has been confirmed separately.

## Product Purpose

FixAtlas is a global, search-first technology troubleshooting platform for everyday internet users.

Success means users arriving from Google can quickly understand their problem and find a reliable solution without registration, unnecessary interactions, or technical knowledge. Organic search is the primary traffic goal; future AdSense monetization is a later revenue possibility, disabled by default.

## Positioning

FixAtlas is positioned around symptom-first, editorially checked troubleshooting: each guide opens with a direct answer, orders reversible steps before more involved or destructive ones, notes platform/version differences, and links the official vendor help behind its claims. Topics that cannot be verified against an authoritative source stay unpublished drafts with a review checklist rather than being published as thin or invented content.

## Operating Context

Readers use the site in the moment a problem occurs, primarily via web search, on phones and modest laptops. The site is a static Astro + TypeScript publication: Markdown guides in Astro Content Collections (`src/content/guides/*.md`), no database or backend, production output in `dist/`. Content must remain readable with JavaScript disabled; JavaScript is limited to theme toggle and search.

Routes in use: `/`, `/categories/`, `/category/[slug]/`, `/guide/[slug]/`, `/search/`, `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/editorial-policy/`, `/disclaimer/`, `/404.html`, plus generated `sitemap-index.xml` and `robots.txt`.

Canonical URLs, Open Graph URLs, `robots.txt`, and the sitemap derive from `SITE_URL` / `Astro.site`; no production origin is hardcoded in templates.

## Capabilities and Constraints

- One guide per search intent. Overlapping topics are consolidated into sections of one guide instead of near-duplicate pages; no keyword stuffing, cloaking, doorway pages, or mass-generated thin content.
- Guide schema (`src/content.config.ts`): `title`, `description` (≤165 chars), `category`, `pubDate`, `updatedDate`, `tags`, `sources`, `platform`, optional `guideImage`/`guideImageAlt`, `featured`, `draft`, `reviewChecklist`.
- Drafts (`draft: true`) must never render, enter the sitemap, or appear in on-site search; filtering lives in `src/lib/guides.ts`. Do not bypass it.
- Empty categories are never shown; category lists derive only from published guides.
- Never invent solutions, sources, screenshots, benchmarks, statistics, or firsthand test results. If a fact cannot be verified against an authoritative source (Meta/WhatsApp/Microsoft/Google/vendor docs), keep the article a draft with a `reviewChecklist`.
- Every guide: direct-answer summary first (`.answer-box`), generated table of contents, reversible steps first, warnings (`.warning`) before destructive actions, platform/version caveats, sources section, and related guides.
- Use original diagrams/SVGs, labelled as diagrams rather than screenshots, with descriptive `alt` text always.
- Search is a static JSON index (no server, stemming, or synonyms).
- Ads stay disabled unless `PUBLIC_ADS_ENABLED=true` and `PUBLIC_ADSENSE_CLIENT` are set; ads must be in visibly labelled slots, with no forced clicks, misleading buttons, artificial traffic, or automatic refresh. AdSense approval must never be claimed; `public/ads.txt` stays a commented placeholder until a real publisher ID exists.
- Open decisions / not yet in place: a real production domain in `SITE_URL` and a monitored real contact email are still to be set before deployment/AdSense submission (see `README.md`); a Google-certified Consent Management Platform will be needed before monetising EEA/UK traffic.

## Brand Commitments

- Name: FixAtlas.
- Voice and feel (confirmed by owner): trustworthy, distinctive, modern, and professionally designed; written plainly and directly for non-specialists.
- Editorial identity: guides carry a “FixAtlas editorial team” byline with first-published and last-reviewed dates; no fabricated reviewer names or credentials.
- Funding transparency: paid placements never buy a recommendation, and advertising is currently disabled (see `src/pages/about.astro`).
- Existing assets in repo: `public/favicon.svg`, original guide diagrams under `public/images/`, and the incumbent stylesheet `src/styles/global.css`. (No visual world is defined by this file; `DESIGN.md` does not exist yet and is not created by init.)

## Evidence on Hand

- Product/copy sources: `README.md`, `AGENTS.md`, `src/pages/about.astro`, `src/pages/editorial-policy.astro`, `src/pages/privacy-policy.astro`.
- Content at init time: 13 guides in `src/content/guides/` — 12 published, 1 draft (`android-app-keeps-closing-draft.md`). Published categories: Instagram (7), Free Software (2), File Formats (1), WhatsApp (1), Internet and Wi-Fi (1).
- Per-guide `sources` fields link official vendor help; guides are checked against those sources per `src/pages/editorial-policy.astro`.
- Absences not to fabricate: no testimonials, case studies, benchmarks, traffic figures, or firsthand test results on hand. Keyword-volume/roadmap figures in project research are estimates, not traffic guarantees. No DESIGN.md exists yet.

## Product Principles

1. Answer the symptom directly, safest reversible step first, and warn before anything destructive.
2. Verify against authoritative vendor sources, or keep the topic an unpublished draft — never invent facts, tests, or screenshots.
3. Respect the reader's moment: no registration, no unnecessary interactions, fast and readable on low-end phones and with JavaScript disabled.
4. One guide per search intent; consolidate overlaps instead of near-duplicate or thin pages.
5. Be transparent about authorship, review dates, corrections, and funding; ads, when ever enabled, stay labelled and editorially separate.

## Accessibility & Inclusion

- Target standard (confirmed): WCAG 2.2 AA. This is a target for future work; current compliance has not been audited or claimed in init.
- Evidenced practices in the existing site: semantic HTML and breadcrumbs, content readable with JavaScript disabled, `prefers-color-scheme` respected with a persisted manual theme toggle (no-flash inline script in the base layout), descriptive `alt` text, and lazy-loaded below-fold images with reserved dimensions to avoid layout shift.

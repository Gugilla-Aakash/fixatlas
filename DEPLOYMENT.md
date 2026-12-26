# Deploying FixAtlas on Cloudflare Pages (free tier, $0)

Static Astro build → `dist/`, plus one Cloudflare Pages Function (`/api/contact`)
for the contact form. No database, no paid services. The browser posts only to
our own origin; the function forwards server-side to Web3Forms using the
`WEB3FORMS_ACCESS_KEY` secret, which **never** appears in the built site or in
any browser traffic (Web3Forms free-plan submission limits still apply).

## 1. Put the project on GitHub (one time)

This folder is already a local git repo with a clean initial commit (verified:
`.env`, `dist/`, `node_modules/`, `.astro/`, `.fixatlas-backups/`, `.wrangler/` are
gitignored and no credentials are in the committed files). Remaining steps:

1. On github.com, create a new **empty** repository named `fixatlas` (Public is fine; do not initialize it with a README/license).
2. From the project root:

```bash
git branch -M main
git remote add origin https://github.com/<you>/fixatlas.git
git push -u origin main
git status            # verify: nothing to commit, .env not listed
```

## 2. Create the Pages project

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → select the repo. The project already exists as **`fixatlas-7cc`** (`fixatlas` was taken), so the production origin is `https://fixatlas-7cc.pages.dev`. That origin is pinned in `wrangler.toml` `[vars]` and auto-derived at build time from `CF_PAGES_PROJECT_NAME` (see `astro.config.mjs`), so Git builds cannot regress to localhost canonicals. If you ever add a custom domain, update `SITE_URL` in `wrangler.toml` `[vars]` and set the dashboard build variable to match, then redeploy.
2. Build settings:
   - Framework preset: **Astro** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/` (leave empty)
3. **Environment variables** (Settings → Environment variables → Production; add the same as Preview if you use preview deployments). These are read at **build time**, so changing them requires a new deployment:

   | Variable | Value |
   | --- | --- |
   | `SITE_URL` | `https://fixatlas-7cc.pages.dev` (also pinned in `wrangler.toml` `[vars]`; belt-and-braces build var) |
   | `PUBLIC_CONTACT_EMAIL` | `gugillaaakash6@gmail.com` |
   | `WEB3FORMS_ACCESS_KEY` | **Required runtime secret.** Your Web3Forms access key — **server-side secret, no `PUBLIC_` prefix**, marked as a Secret (Production; add Preview too if preview deployments must send mail). It is read only by the `/api/contact` Pages Function (`env.WEB3FORMS_ACCESS_KEY`); a `PUBLIC_` version would leak into the browser bundle. Set it in the dashboard (Settings → Environment variables) or, after `wrangler login`, with `wrangler pages secret put WEB3FORMS_ACCESS_KEY --project-name fixatlas-7cc`. Never put it in `wrangler.toml`, `[vars]`, git, or chat. Changing it requires a new deployment to take effect. |
   | `PUBLIC_ADS_ENABLED` | `false` |
   | `NODE_VERSION` | `22` (optional; ensures the build image matches local Node) |

   ⚠️ Non-secret vars are managed by `wrangler.toml` `[vars]` (the dashboard reflects this) — change them there, then redeploy. The secret is the exception. On Cloudflare Git builds the canonical origin is additionally auto-derived from `CF_PAGES_PROJECT_NAME`, so it cannot fall back to localhost there; a purely local production build without `SITE_URL` still warns and uses localhost. Never commit `.env`.

4. Save and **Deploy site**. First deployment takes a few minutes.

Alternative without Git: build locally with the env vars set, then
`SITE_URL=https://fixatlas-7cc.pages.dev npm run build && npx wrangler pages deploy dist --project-name fixatlas-7cc`
(`wrangler.toml` already points at `dist`). Note the Dashboard/Git route is
recommended so rebuilds pick up env changes reproducibly.

### Local development with the contact function

Plain `npm run dev` (Astro) serves the pages but cannot run `/api/contact`
(submissions will show the preserved-input error). For full-stack local dev:

```bash
# .dev.vars in the project root (gitignored — never commit):
# WEB3FORMS_ACCESS_KEY=<your key>
npm run build
npx wrangler pages dev dist --port 4321
```

Optional hardening: add a Cloudflare WAF rate-limiting rule for `POST /api/contact`
(Security → WAF → Rate limiting, e.g. 10 requests/minute/IP). The function also
rate-limits and honeypot/origin/validation-checks every submission server-side;
the WAF rule is a second, edge-level layer.

## 3. Verify the production deployment (2 minutes)

Open `https://fixatlas-7cc.pages.dev` and check:

- [ ] View source / DevTools: canonical URL is `https://fixatlas-7cc.pages.dev/...` (not localhost).
- [ ] `/sitemap-index.xml` lists only your domain URLs; `/robots.txt` Sitemap line matches.
- [ ] Response headers include the CSP from `public/_headers` (DevTools → Network → response headers, or `curl -I <url>`).
- [ ] `/contact/` form is enabled; send a test message and confirm it arrives at `gugillaaakash6@gmail.com`.
- [ ] Page source of `/contact/` and its JS contains no access key and no `api.web3forms.com` reference (the browser only talks to `/api/contact`).
- [ ] Search works (`/search/?q=wifi`), mobile menu opens, theme toggle persists after reload.
- [ ] A bogus URL (e.g. `/nope/`) shows the custom 404 page.
- [ ] Cookie banner: “Essential only” dismisses it and it stays dismissed after reload; footer “Cookie preferences” reopens it.

## 4. Custom domain later (optional)

1. Pages project → **Custom domains → Set up a custom domain**; follow the DNS prompts (if the domain's DNS is on Cloudflare this is usually one click + automatic HTTPS).
2. Update `SITE_URL` to `https://<custom-domain>` in environment variables.
3. **Deployments → Retry deployment** (or push an empty commit) so canonicals/sitemap/robots rebuild with the new origin.
4. Repeat step 3 checks. Consider a redirect from the `pages.dev` origin to the custom domain later.

## 5. AdSense (later, separate step — approval is not guaranteed)

- A `*.pages.dev` subdomain **can** be added as a site in AdSense: `pages.dev` is on the official Public Suffix List, and Google's AdSense help (“Site management is changing in AdSense”, answer/12170421) states that subdomains on platforms already in the Public Suffix List may be added as sites. That makes the site eligible to *apply*; approval still depends on Google's review of content and policy compliance and is **not guaranteed**. A custom domain remains optional (branding/control), not an eligibility requirement.
- Only then: set `PUBLIC_ADS_ENABLED=true` + `PUBLIC_ADSENSE_CLIENT` (+ slot IDs), replace the commented placeholder in `public/ads.txt` with your real publisher line, add a Google-certified CMP for EEA/UK traffic, extend the CSP in `public/_headers` for Google ad origins, and update the privacy policy — then rebuild and verify labelled ad slots only.
- Do not claim or imply AdSense approval before it is granted.

## Rollback

Pages keeps previous deployments: dashboard → Pages project → **Deployments → … → Rollback** to instantly revert to the last working build.

## Cost notes

$0 within free limits: Pages builds/bandwidth on the free plan comfortably cover this static site (full build output ≈ 2.5 MB). Watch Web3Forms free-plan submission quotas for the contact form. No Workers/KV/D1/R2 are used.

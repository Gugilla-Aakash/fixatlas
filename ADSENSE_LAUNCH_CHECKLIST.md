# FixAtlas — Google AdSense Approval & Revenue Launch Checklist

Your FixAtlas codebase has been upgraded for **10/10 UI/UX** and **Google AdSense policy compliance**. Follow these exact steps to deploy, get approved, and start earning revenue:

## Step 1: Deploy (Free Hosting)
Full instructions: **DEPLOYMENT.md**.
1. `npm ci && npm run build && npm test`
2. Push to GitHub and connect to **Cloudflare Pages** (free tier).
3. Name the Pages project `fixatlas` so the production origin is `https://fixatlas.pages.dev`. A custom domain is optional later — `pages.dev` is on the Public Suffix List, and Google's AdSense site rules accept subdomains of Public Suffix List platforms as sites (approval still subject to review, not guaranteed).
4. Set environment variables in your host's dashboard:
   - `SITE_URL=https://fixatlas.pages.dev`
   - `PUBLIC_CONTACT_EMAIL=gugillaaakash6@gmail.com`
   - `PUBLIC_WEB3FORMS_KEY=` *(required for the contact form: Web3Forms access key for the monitored inbox; submissions are delivered by Web3Forms — see `/contact/`)*

## Step 2: Index in Google Search Console
1. Add your domain in [Google Search Console](https://search.google.com/search-console).
2. Submit your auto-generated sitemap: `https://fixatlas.pages.dev/sitemap-index.xml`.
3. Confirm your 18 published guides and trust pages (`/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/`, `/editorial-policy/`) are indexed cleanly.

## Step 3: Apply to Google AdSense
1. Sign up at [Google AdSense](https://www.google.com/adsense/start/) and add `fixatlas.pages.dev` as your site (eligible as a Public Suffix List platform subdomain; approval is subject to Google's review and is not guaranteed).
2. Add your AdSense publisher verification snippet (or set `PUBLIC_ADS_ENABLED=true` and `PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX` in your host's env vars, which automatically injects the official `adsbygoogle.js` script in `<head>`).
3. Update `public/ads.txt` with your real publisher line:
   ```
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```
4. In AdSense → **Privacy & messaging**, enable Google's built-in **European regulations (GDPR)** message so EEA/UK visitors get a Google-certified CMP automatically.

## Step 4: Turn On High-RPM, CLS-Safe Ad Slots
Once approved:
1. Create 2–3 responsive Display / In-Article ad units in AdSense.
2. Add `PUBLIC_AD_SLOT_HEADER`, `PUBLIC_AD_SLOT_ARTICLE`, and `PUBLIC_AD_SLOT_IN_ARTICLE` to your hosting environment variables and redeploy.
3. Keep publishing 2–3 new vendor-sourced troubleshooting guides per week (aim for 25–30+ guides to maximize organic traffic and RPM).

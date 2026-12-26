#!/usr/bin/env node
/**
 * Post-build smoke tests against dist/.
 * Run `npm run build` first, then `npm test`.
 * Uses only the Node standard library.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

let failures = 0;
let checks = 0;
function check(name, cond, detail = '') {
  checks++;
  if (cond) {
    console.log(`  PASS  ${name}`);
  } else {
    failures++;
    console.log(`  FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

function read(p) {
  return readFileSync(join(dist, p), 'utf8');
}
function exists(p) {
  return existsSync(join(dist, p));
}
function* walk(dir, rel = '') {
  for (const entry of readdirSync(join(dir, rel))) {
    const r = rel ? `${rel}/${entry}` : entry;
    if (statSync(join(dir, r)).isDirectory()) yield* walk(dir, r);
    else yield r;
  }
}

console.log('FixAtlas post-build tests\n');

check('dist exists (run npm run build first)', existsSync(dist));
if (!existsSync(dist)) process.exit(1);

// --- Required pages ---
for (const p of [
  'index.html',
  'categories/index.html',
  'search/index.html',
  'about/index.html',
  'contact/index.html',
  'privacy-policy/index.html',
  'terms/index.html',
  'editorial-policy/index.html',
  'disclaimer/index.html',
  '404.html',
  'robots.txt',
  'sitemap-index.xml',
  'search-index.json',
]) {
  check(`exists: /${p.replace('index.html', '')}`, exists(p));
}

// --- Guides: published present, draft absent ---
const index = JSON.parse(read('search-index.json'));
check('search index has guides', Array.isArray(index) && index.length >= 8, `got ${index?.length}`);
for (const g of index) {
  check(`guide page exists: ${g.slug}`, exists(`guide/${g.slug}/index.html`));
}
check(
  'draft guide excluded from search index',
  !index.some((g) => g.slug.includes('draft')),
);
check('draft guide page not generated', !exists('guide/android-app-keeps-closing-draft/index.html'));
check('draft-only category (Android) has no page', !exists('category/android/index.html'));

// --- Categories non-empty ---
const catSlugs = [...new Set(index.map((g) => g.categorySlug))];
for (const slug of catSlugs) {
  check(`category page exists: ${slug}`, exists(`category/${slug}/index.html`));
  const html = read(`category/${slug}/index.html`);
  const banner = `images/topics/${slug}.webp`;
  check(`category artwork: ${slug}`,html.includes('src="/'+banner+'"') && exists(banner));
  if(slug==='free-software') for (const name of ['android','cover2']) {
    check('editor cover '+name,html.includes('src="/images/'+name+'.webp"') && exists('images/'+name+'.webp'));
  }
  check(`category ${slug} lists a guide`, html.includes('/guide/'));
}

// --- Metadata: unique titles/descriptions, canonicals ---
// 404 and search-engine verification files (google*.html) are not pages: exclude from metadata checks.
const htmlFiles = [...walk(dist)].filter((f) => f.endsWith('.html') && f !== '404.html' && !/^google[0-9a-f]+\.html$/.test(f));
const titles = new Map();
const descriptions = new Map();
for (const f of htmlFiles) {
  const html = read(f);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  check(`${f}: has title`, Boolean(title));
  check(`${f}: has meta description`, Boolean(desc));
  check(`${f}: has canonical`, Boolean(canonical));
  check(`${f}: has og:title`, /property="og:title"/.test(html));
  if (title) titles.set(title, (titles.get(title) ?? 0) + 1);
  if (desc) descriptions.set(desc, (descriptions.get(desc) ?? 0) + 1);
  // JSON-LD validity where present
  for (const m of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      JSON.parse(m[1]);
    } catch {
      check(`${f}: JSON-LD parses`, false);
    }
  }
}
for (const [t, n] of titles) check(`unique title: ${t.slice(0, 50)}…`, n === 1, `seen ${n} times`);
for (const [d, n] of descriptions)
  check(`unique description: ${d.slice(0, 50)}…`, n === 1, `seen ${n} times`);

// --- Article structured data on guides ---
for (const g of index) {
  const html = read(`guide/${g.slug}/index.html`);
  check(`${g.slug}: Article JSON-LD`, /"@type"\s*:\s*"Article"/.test(html));
  check(`${g.slug}: BreadcrumbList JSON-LD`, /"@type"\s*:\s*"BreadcrumbList"/.test(html));
  check(`${g.slug}: has answer box`, html.includes('answer-box'));
}

// --- Sitemap: only resolvable, published URLs ---
const sitemapIndex = read('sitemap-index.xml');
const sitemapFiles = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
let sitemapUrls = [];
for (const loc of sitemapFiles) {
  const file = loc.split('/').slice(-1)[0];
  if (exists(file)) sitemapUrls.push(...[...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
}
check('sitemap contains pages', sitemapUrls.length >= 15, `got ${sitemapUrls.length}`);
for (const url of sitemapUrls) {
  const path = new URL(url).pathname;
  const file = path === '/' ? 'index.html' : `${path.slice(1)}index.html`;
  check(`sitemap URL resolves: ${path}`, exists(file));
}
check('sitemap excludes search page', !sitemapUrls.some((u) => u.includes('/search')));
check('sitemap excludes draft guide', !sitemapUrls.some((u) => u.includes('draft')));

// --- robots.txt generated from configured origin ---
const robots = read('robots.txt');
check('robots.txt allows crawling', /Allow:\s*\//.test(robots));
check('robots.txt references sitemap', robots.includes('sitemap-index.xml'));

// --- Internal links resolve ---
const broken = [];
for (const f of htmlFiles) {
  const html = read(f);
  for (const m of html.matchAll(/href="(\/[^"#]*)"/g)) {
    const href = m[1];
    if (href.startsWith('//')) continue;
    // Skip JS string fragments (e.g. '/guide/' + slug built in inline script)
    if (/[\s'+"]/.test(href)) continue;
    // Strip file extensions served as-is (svg/json/txt/xml/css/js)
    if (/\.(svg|json|txt|xml|css|js|ico|png|jpg|jpeg|webp)$/.test(href)) {
      if (!exists(href.slice(1))) broken.push(`${f} -> ${href}`);
    } else {
      const target = href === '/' ? 'index.html' : `${href.slice(1)}index.html`;
      if (!exists(target)) broken.push(`${f} -> ${href}`);
    }
  }
}
check('no broken internal links', broken.length === 0, broken.slice(0, 10).join('; '));

// --- Contact form security: no key/provider endpoint in the client build ---
{
  const contactHtml = read('contact/index.html');
  check('contact: no access_key in built page', !contactHtml.includes('access_key'));
  check('contact: browser does not call Web3Forms directly', !contactHtml.includes('api.web3forms.com'));
  check('contact: form posts to same-origin /api/contact', contactHtml.includes('/api/contact')
    || [...walk(dist)].filter((f) => f.endsWith('.js')).some((f) => read(f).includes('/api/contact')));
  check('contact: Pages Function source exists with server-side key', (() => {
    try {
      const fn = readFileSync(join(root, 'functions/api/contact.ts'), 'utf8');
      return fn.includes('WEB3FORMS_ACCESS_KEY') && !fn.includes('PUBLIC_WEB3FORMS_KEY');
    } catch { return false; }
  })());
  // No built JS asset may contain the provider endpoint or an access_key field.
  const jsAssets = [...walk(dist)].filter((f) => f.endsWith('.js'));
  const leaked = jsAssets.filter((f) => { const s = read(f); return s.includes('api.web3forms.com') || s.includes('access_key'); });
  check('contact: no key/endpoint leak in built JS assets', leaked.length === 0, leaked.join(', '));
}

// --- AdSense: disabled by default ---
const home = read('index.html');
check('no ad script on homepage by default', !home.includes('adsbygoogle'));
check('no ad placeholder rendered by default', !home.includes('ad-slot'));
check('google-adsense-account meta present while ads disabled', home.includes('name="google-adsense-account"'));
check('ads.txt contains publisher line', read('ads.txt').trim() === 'google.com, pub-1108286065744340, DIRECT, f08c47fec0942fa0');

// --- SVG assets: valid, non-self-closing roots (browsers reject junk-after-root) ---
for (const dir of ['public/images']) {
  for (const f of readdirSync(join(root, dir)).filter((x) => x.endsWith('.svg'))) {
    const svg = readFileSync(join(root, dir, f), 'utf8');
    const rootTag = svg.match(/<svg\b[^>]*>/s)?.[0] ?? '';
    check(`SVG root not self-closing: ${f}`, rootTag.length > 0 && !rootTag.endsWith('/>'));
    check(`SVG has closing tag: ${f}`, svg.includes('</svg>'));
    check(`SVG declares width/height: ${f}`, /<svg\b[^>]*\bwidth="/.test(svg) && /<svg\b[^>]*\bheight="/.test(svg));
  }
}
{
  const fav = readFileSync(join(root, 'public/favicon.svg'), 'utf8');
  const rootTag = fav.match(/<svg\b[^>]*>/s)?.[0] ?? '';
  check('favicon SVG root not self-closing', rootTag.length > 0 && !rootTag.endsWith('/>') && fav.includes('</svg>'));
}

console.log(`\n${checks - failures}/${checks} checks passed.`);
if (failures > 0) {
  console.log(`${failures} FAILURE(S)`);
  process.exit(1);
}
console.log('All tests passed.');

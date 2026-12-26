// Cloudflare Pages Function: contact-form proxy to Web3Forms.
//
// Security model: the Web3Forms access key lives ONLY in the server-side
// environment binding `WEB3FORMS_ACCESS_KEY` (Cloudflare dashboard → Pages
// project → Settings → Environment variables, or local `.dev.vars` for
// `wrangler pages dev`). It is never sent to the browser and never appears
// in the built site. All validation happens here, server-side; the browser
// is treated as untrusted.
//
// Pairs with a Cloudflare WAF rate-limiting rule on POST /api/contact in
// production (see DEPLOYMENT.md) — the in-memory limiter below is only a
// best-effort per-isolate backstop.

interface Env {
  WEB3FORMS_ACCESS_KEY?: string;
  // Test seam only (local stub upstream). Leave unset in production.
  WEB3FORMS_API_URL?: string;
}
interface Ctx {
  request: Request;
  env: Env;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TOPICS = new Set(['Suggest a guide', 'Report a correction', 'Privacy question', 'Other']);
const MAX_BODY_BYTES = 16 * 1024;
const UPSTREAM_TIMEOUT_MS = 10_000;
const RATE_LIMIT = 5; // requests
const RATE_WINDOW_MS = 60_000;

const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
const fail = (status: number) => jsonResponse({ success: false, error: 'Request could not be processed.' }, status);

function upstreamUrl(env: Env): string {
  const fallback = 'https://api.web3forms.com/submit';
  const raw = env.WEB3FORMS_API_URL?.trim();
  if (!raw) return fallback;
  try {
    const url = new URL(raw);
    const isLoopback = ['127.0.0.1', 'localhost', '::1'].includes(url.hostname);
    return url.protocol === 'https:' || (url.protocol === 'http:' && isLoopback) ? url.toString() : fallback;
  } catch {
    return fallback;
  }
}

export async function onRequest({ request, env }: Ctx): Promise<Response> {
  if (request.method !== 'POST') return fail(405);

  // Same-origin check (defence in depth; a determined bot can forge Origin,
  // which is why validation, honeypot and rate limiting also exist).
  const origin = request.headers.get('Origin');
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) return fail(403);
    } catch {
      return fail(403);
    }
  }

  const declaredLength = Number(request.headers.get('Content-Length') ?? 0);
  if (declaredLength > MAX_BODY_BYTES) return fail(413);

  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return fail(400);
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return fail(400);

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const topic = typeof data.topic === 'string' ? data.topic : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  const botcheck = typeof data.botcheck === 'string' ? data.botcheck.trim() : '';

  // Honeypot filled, or any validation failure: one generic response, no oracle.
  if (
    botcheck ||
    name.length < 2 || name.length > 100 ||
    email.length > 254 || !EMAIL_RE.test(email) ||
    !TOPICS.has(topic) ||
    message.length < 10 || message.length > 4000
  ) {
    return fail(400);
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  if (rateLimited(ip)) return fail(429);

  const accessKey = env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    console.error('contact: WEB3FORMS_ACCESS_KEY is not configured');
    return fail(500);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  try {
    const upstream = await fetch(upstreamUrl(env), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        subject: `FixAtlas · ${topic}`,
        topic,
        message,
        from_name: 'FixAtlas contact',
        botcheck: '',
      }),
      signal: controller.signal,
    });
    let result: { success?: boolean } | null = null;
    try {
      result = (await upstream.json()) as { success?: boolean };
    } catch {
      result = null;
    }
    if (!upstream.ok || result?.success !== true) return fail(502);
    return jsonResponse({ success: true });
  } catch {
    return fail(502);
  } finally {
    clearTimeout(timeout);
  }
}

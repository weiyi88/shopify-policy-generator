// ─── ads.txt ──────────────────────────────────────────────────────────────────
// Serves https://shopifypolicy.com/ads.txt for ad networks (AdSense) to verify
// publisher ownership. Implemented as an Edge Route Handler — mirroring robots.ts
// — so it is served directly by the worker instead of relying on `public/` static
// file serving, which is unreliable under @cloudflare/next-on-pages routing.

export const runtime = 'edge';

// Keep in sync with public/ads.txt (kept as a fallback / source of truth).
const ADS_TXT = 'google.com, pub-9293336915462355, DIRECT, f08c47fec0942fa0';

export async function GET() {
  return new Response(ADS_TXT, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      // Static identifier file — safe to cache at the edge for a day.
      'cache-control': 'public, max-age=86400',
    },
  });
}

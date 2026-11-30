// ─── Robots ──────────────────────────────────────────────────────────────────
// Controls search engine and AI crawler access.
// Content pages (/, /generator/*, /blog/*, /about, legal pages) are fully
// crawlable. Only internal/system paths (API, Next.js internals, CF worker)
// are blocked. AI crawlers are explicitly allowed to improve visibility in
// AI search and generative engines (GEO), not just classic search.

import { MetadataRoute } from 'next';

const BASE_URL = 'https://shopifypolicy.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Default rule for all crawlers: allow content, block internals only.
      // NOTE: /_next/ must NOT be blocked — CSS/JS assets live there and
      // ad crawlers (Mediapartners/AdsBot) judge renderability by fetching them.
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_worker.js'],
      },
      // Major search engine crawlers — explicit allow.
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/'],
      },
      // AdSense / ads crawlers — full allow so they can render the page
      // (no CSS/JS blocking under these UAs).
      {
        userAgent: 'Mediapartners-Google',
        allow: '/',
      },
      {
        userAgent: 'AdsBot-Google',
        allow: '/',
      },
      {
        userAgent: 'Googlebot-Image',
        allow: '/',
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI crawlers — allow so content can be cited in AI search / GEO.
      {
        userAgent: 'GPTBot',
        allow: '/',
      },
      {
        userAgent: 'ClaudeBot',
        allow: '/',
      },
      {
        userAgent: 'PerplexityBot',
        allow: '/',
      },
      {
        userAgent: 'Google-Extended',
        allow: '/',
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}

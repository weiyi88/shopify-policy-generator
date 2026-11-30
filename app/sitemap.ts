// ─── Sitemap ──────────────────────────────────────────────────────────────────
// Generates a sitemap for search engine crawlers including all platform and legal routes.
// lastmod uses a fixed constant (updated manually on real content changes) so the
// signal stays stable and meaningful — `new Date()` would change every build and
// train Google to ignore it.

import { MetadataRoute } from 'next';
import { PLATFORM_IDS } from '@/app/lib/platforms';

const BASE_URL = 'https://shopifypolicy.com';
// Update this date when content meaningfully changes.
// 2026-10-01: added blog posts ecommerce-age-verification-policy &
// cookie-consent-banner-requirements.
// 2026-11-10: added /shipping-policy-generator (new standalone tool page).
// 2026-11-17: added /privacy-policy-generator (new standalone tool page).
const LAST_MOD = '2026-11-17';
// Per-route overrides: date this specific page's copy last meaningfully changed.
// Edge runtime has no fs, so mtime is not available — keep this map instead of a
// single global constant, otherwise a changed page keeps advertising an old date
// and Google has no freshness signal to recrawl it.
const ROUTE_MOD: Record<string, string> = {
  '': '2026-11-23',
  '/shipping-policy-generator': '2026-11-23',
  '/fr/generateur-politique-expedition': '2026-11-25',
};
const lastmod = (p: string) => ROUTE_MOD[p] ?? LAST_MOD;

export default function sitemap(): MetadataRoute.Sitemap {
  const platformRoutes = PLATFORM_IDS.map((id) => ({
    url: `${BASE_URL}/generator/${id}`,
    lastModified: lastmod(`/generator/${id}`),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const blogRoutes = [
    {
      path: '/blog',
      priority: 0.7,
      changeFrequency: 'weekly' as const,
    },
    {
      path: '/blog/ecommerce-age-verification-policy',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/cookie-consent-banner-requirements',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/subscription-cancellation-policy',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/payment-processor-policy-requirements',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/woocommerce-privacy-policy-guide',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/shopify-privacy-policy-requirements-2026',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/gdpr-compliance-small-ecommerce',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/refund-policy-template-guide',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/terms-of-service-template-guide',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/cookie-policy-template-guide',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/privacy-policy-vs-terms-of-service',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/ecommerce-legal-requirements-checklist',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/shipping-policy-template-guide',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/return-policy-vs-refund-policy',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/ccpa-compliance-ecommerce-guide',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/woocommerce-terms-and-conditions',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/dropshipping-policy-pack-guide',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/digital-products-refund-policy',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/blog/digital-products-terms-of-service',
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: lastmod(path),
    changeFrequency,
    priority,
  }));

  // Standalone tools that are not per-platform generators.
  const toolRoutes = [
    {
      path: '/shipping-policy-generator',
      priority: 0.9,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/privacy-policy-generator',
      priority: 0.9,
      changeFrequency: 'monthly' as const,
    },
    {
      path: '/fr/generateur-politique-expedition',
      priority: 0.9,
      changeFrequency: 'monthly' as const,
    },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: lastmod(path),
    changeFrequency,
    priority,
  }));

  const legalRoutes = [
    { path: '/about', priority: 0.5, changeFrequency: 'yearly' as const },
    { path: '/contact', priority: 0.5, changeFrequency: 'yearly' as const },
    { path: '/privacy', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: lastmod(path),
    changeFrequency,
    priority,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: lastmod(''),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...platformRoutes,
    ...toolRoutes,
    ...blogRoutes,
    ...legalRoutes,
  ];
}

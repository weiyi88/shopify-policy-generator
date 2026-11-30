import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';
import { PLATFORMS, PLATFORM_IDS } from '@/app/lib/platforms';

export const runtime = 'edge';

// ── Structured Data ───────────────────────────────────────────────────────────
// WebSite (no SearchAction — site has no search), Organization, and WebApplication.
// Removing the fake SearchAction that previously violated Google's structured
// data policy (site has no /?q= search endpoint).

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'shopifypolicy',
  url: 'https://shopifypolicy.com',
  description:
    'Free GDPR & CCPA compliant policy generator for ecommerce stores. Generate privacy policies, terms of service, and refund policies in seconds.',
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'shopifypolicy',
  url: 'https://shopifypolicy.com',
  logo: 'https://shopifypolicy.com/android-chrome-512x512.png',
  description:
    'Free ecommerce policy generator producing GDPR/CCPA-compliant Privacy Policies, Refund Policies, and Terms of Service.',
  email: 'hello@shopifypolicy.com',
  sameAs: ['https://x.com/Aring70652619'],
};

const webAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'shopifypolicy Policy Generator',
  url: 'https://shopifypolicy.com',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  description:
    'Generate GDPR & CCPA compliant privacy policies, terms of service, and refund policies for your ecommerce store. Free, no login required.',
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />

      <div className="flex flex-col min-h-screen">
        <SiteHeader />

        <main className="flex-grow pt-24 pb-12">
          {/* Breadcrumb */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://shopifypolicy.com' },
                ],
              }),
            }}
          />
          <nav aria-label="Breadcrumb" className="max-w-4xl mx-auto mb-4 px-4 text-sm text-text-muted flex items-center gap-2">
            <span aria-current="page" className="text-text">Home</span>
          </nav>
          {/* Hero — distinct H1 from /generator/shopify to avoid duplicate content */}
          <section className="max-w-4xl mx-auto mb-12 px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-black text-primary mb-4 leading-tight tracking-tight">
              Free Ecommerce Policy Generator
            </h1>
            <p className="text-base text-text-muted max-w-2xl mx-auto leading-relaxed">
              Generate GDPR &amp; CCPA compliant Privacy Policies, Terms of Service, and Refund
              Policies for your online store in seconds. No login, no signup, no cost — all
              generation happens right in your browser.
            </p>
            <div className="mt-6">
              <Link
                href="/generator/shopify"
                className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Generate Your Policy →
              </Link>
            </div>
          </section>

          {/* Platform selection cards — internal links to every platform landing */}
          <section className="max-w-5xl mx-auto mb-16 px-4">
            <h2 className="text-2xl font-bold text-primary mb-6 text-center tracking-tight">
              Choose Your Platform
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PLATFORM_IDS.map((id) => {
                const p = PLATFORMS[id];
                return (
                  <Link
                    key={id}
                    href={`/generator/${id}`}
                    className="block bg-white border border-border-subtle rounded-xl p-6 hover:border-secondary hover:shadow-md transition-all"
                  >
                    <h3 className="text-lg font-bold text-primary mb-2">{p.label}</h3>
                    <p className="text-sm text-text-muted leading-relaxed">
                      Privacy, Terms &amp; Refund policies tailored for {p.label}.
                    </p>
                    <span className="mt-3 inline-block text-secondary font-medium text-sm">
                      Generate →
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Unique SEO content — distinct from platform-page FAQ to avoid duplication */}
          <section className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-primary mb-6 tracking-tight">
              Why Every Ecommerce Store Needs Compliant Policies
            </h2>
            <div className="space-y-4 text-text-muted text-base leading-relaxed">
              <p>
                A privacy policy is not optional. Under the GDPR (EU) and CCPA (California), any
                ecommerce store that collects customer data — names, addresses, payment details,
                browsing activity — must clearly disclose what data is collected, how it is used,
                and what rights consumers have. Missing or vague policies can trigger regulatory
                fines and erode buyer trust.
              </p>
              <p>
                Beyond legal compliance, payment processors like Stripe and PayPal require a visible
                privacy policy and terms of service before approving merchant accounts. A clear
                refund policy reduces chargeback disputes and sets correct customer expectations.
                This generator produces ready-to-publish HTML you can paste directly into your
                store&rsquo;s policy pages.
              </p>
              <p>
                Each platform below ships with templates drafted around standard ecommerce compliance
                requirements. Pick your platform to generate policies tailored to its checkout flow
                and policy settings.
              </p>
            </div>

            {/* Inline platform links for crawl depth + UX */}
            <div className="mt-8 flex flex-wrap gap-3">
              {PLATFORM_IDS.map((id) => (
                <Link
                  key={id}
                  href={`/generator/${id}`}
                  className="px-4 py-2 rounded-full border border-border-subtle text-sm text-text-muted hover:border-secondary hover:text-secondary transition-all"
                >
                  {PLATFORMS[id].label} Policy Generator
                </Link>
              ))}
              <Link
                href="/shipping-policy-generator"
                className="px-4 py-2 rounded-full border border-border-subtle text-sm text-text-muted hover:border-secondary hover:text-secondary transition-all"
              >
                Shipping Policy Generator
              </Link>
            </div>

            {/* Blog CTA */}
            <div className="mt-12 p-6 bg-surface-container-low border border-border-subtle rounded-xl">
              <h3 className="text-lg font-bold text-primary mb-2">Learn what your policy needs</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-3">
                Our guides break down exactly what GDPR and CCPA require for your store, which
                platform-specific data points to disclose, and how to publish policies at checkout.
              </p>
              <Link
                href="/blog"
                className="inline-block text-secondary font-medium text-sm hover:underline"
              >
                Read the blog →
              </Link>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}

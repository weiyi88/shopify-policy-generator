import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import type { Metadata } from 'next';

export const runtime = 'edge';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Ecommerce policy, privacy, and compliance guides for Shopify, WooCommerce, and WordPress merchants. Practical GDPR and CCPA guidance from shopifypolicy.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'shopifypolicy Blog — Ecommerce Compliance Guides',
    description:
      'Practical GDPR and CCPA guidance for Shopify, WooCommerce, and WordPress merchants.',
    url: 'https://shopifypolicy.com/blog',
    type: 'website',
  },
};

interface ArticleSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
}

const ARTICLES: ArticleSummary[] = [
  {
    slug: 'ecommerce-age-verification-policy',
    title: 'Ecommerce Age Verification Policy: Requirements by Category (2026)',
    description:
      'What an ecommerce age verification policy must cover in 2026: which product categories trigger checks, the US state patchwork and EU DSA duties, processor and carrier requirements, and copy-ready policy clauses.',
    date: 'October 1, 2026',
    readingTime: '19 min read',
  },
  {
    slug: 'cookie-consent-banner-requirements',
    title: 'Cookie Consent Banner Requirements for Ecommerce Stores (2026)',
    description:
      'What your cookie consent banner must include in 2026: GDPR opt-in vs CCPA opt-out, required UI elements, consent logging, GPC signals, and Shopify/WooCommerce implementation options.',
    date: 'September 24, 2026',
    readingTime: '11 min read',
  },
  {
    slug: 'subscription-cancellation-policy',
    title: 'Subscription Cancellation Policy: What the Law Requires and What Shoppers Expect',
    description:
      'How to write a subscription cancellation policy that passes payment processor review, meets FTC click-to-cancel rules, and stops chargebacks before they start.',
    date: 'September 17, 2026',
    readingTime: '8 min read',
  },
  {
    slug: 'payment-processor-policy-requirements',
    title: 'Stripe and PayPal Require These Policy Pages Before They Approve Your Store',
    description:
      'What payment processors actually check on your policy pages, the clauses that get stores rejected, and how to pass the compliance review the first time.',
    date: 'September 8, 2026',
    readingTime: '8 min read',
  },
  {
    slug: 'digital-products-terms-of-service',
    title: 'Digital Products Terms of Service: What to Include and What to Skip',
    description:
      'How to write terms of service for digital products: the license grant clause that decides everything, revocation, warranty disclaimers, and where copied physical-store terms fail.',
    date: 'September 7, 2026',
    readingTime: '8 min read',
  },
  {
    slug: 'digital-products-refund-policy',
    title: 'Digital Products Refund Policy: The EU 14-Day Rule, Chargebacks, and How to Write One',
    description:
      'How to write a refund policy for digital products: the EU 14-day right of withdrawal and its digital waiver, US chargeback reality, license revocation clauses, and a free template.',
    date: 'September 3, 2026',
    readingTime: '8 min read',
  },
  {
    slug: 'dropshipping-policy-pack-guide',
    title: 'Dropshipping Policy Pack: Shipping, Refund, Terms & Privacy Templates',
    description:
      'The four policies every dropshipping store needs, with the clauses that matter for long shipping times, overseas suppliers, and chargebacks. Generate a compliant dropshipping policy pack free.',
    date: 'August 31, 2026',
    readingTime: '9 min read',
  },
  {
    slug: 'woocommerce-terms-and-conditions',
    title: 'WooCommerce Terms and Conditions: Free Template & Setup Guide',
    description:
      'How to add terms and conditions to WooCommerce. Where to put the page, what clauses your store needs, and how to generate a compliant WooCommerce terms template free.',
    date: 'August 26, 2026',
    readingTime: '7 min read',
  },
  {
    slug: 'ccpa-compliance-ecommerce-guide',
    title: 'CCPA Compliance for Ecommerce: A Practical Store Owner Guide',
    description:
      'Learn who the CCPA applies to, what rights California shoppers have, what your privacy policy must disclose, and how to get compliant step by step.',
    date: 'August 25, 2026',
    readingTime: '8 min read',
  },
  {
    slug: 'shipping-policy-template-guide',
    title: 'Shipping Policy Template Guide: What Every Ecommerce Store Needs in 2026',
    description:
      'Learn how to write a clear, compliant shipping policy for your ecommerce store. Free template, key clauses, processing times, international shipping, and GDPR/CCPA considerations covered.',
    date: 'August 11, 2026',
    readingTime: '7 min read',
  },
  {
    slug: 'return-policy-vs-refund-policy',
    title: 'Return Policy vs Refund Policy: What is the Difference and Which Do You Need?',
    description:
      'Understand the critical difference between a return policy and a refund policy. Learn what each covers, when you need both, and how to write compliant policies for your ecommerce store.',
    date: 'August 11, 2026',
    readingTime: '6 min read',
  },
  {
    slug: 'woocommerce-privacy-policy-guide',
    title: 'WooCommerce Privacy Policy Guide: GDPR & CCPA Compliance in 2026',
    description:
      'Everything a WooCommerce store needs in a privacy policy for GDPR and CCPA compliance in 2026. Learn what to disclose, how to add it, and generate one free.',
    date: 'August 3, 2026',
    readingTime: '8 min read',
  },
  {
    slug: 'shopify-privacy-policy-requirements-2026',
    title: 'Shopify Privacy Policy Requirements 2026: What Every Store Owner Must Include',
    description:
      'What every Shopify store must include in a privacy policy in 2026: GDPR and CCPA clauses, Shopify-specific data points, processor disclosures, cookies, and how to publish at checkout.',
    date: 'July 6, 2026',
    readingTime: '12 min read',
  },
  {
    slug: 'gdpr-compliance-small-ecommerce',
    title: 'GDPR Compliance for Small Ecommerce Stores: A Practical Guide (2026)',
    description:
      'A plain-English GDPR compliance checklist for small ecommerce stores. Learn what data to disclose, which cookies need consent, and how to avoid fines without hiring a lawyer.',
    date: 'August 5, 2026',
    readingTime: '8 min read',
  },
  {
    slug: 'refund-policy-template-guide',
    title: 'Refund Policy Template Guide: Everything Your Store Needs in 2026',
    description:
      'A complete guide to refund policy templates for ecommerce. Learn what to include, legal requirements, and generate a compliant refund policy for free.',
    date: 'August 6, 2026',
    readingTime: '5 min read',
  },
  {
    slug: 'terms-of-service-template-guide',
    title: 'Terms of Service Template Guide: What Every Store Needs (2026)',
    description:
      'A complete Terms of Service template guide for ecommerce stores. Learn what clauses your ToS needs, platform-specific tips, and generate a compliant one for free.',
    date: 'August 6, 2026',
    readingTime: '6 min read',
  },
  {
    slug: 'cookie-policy-template-guide',
    title: 'Cookie Policy Template Guide: What Your Store Needs in 2026',
    description:
      'A complete guide to cookie policy templates for ecommerce. Learn what cookies are, what to disclose, GDPR vs CCPA requirements, and generate a compliant cookie policy for free.',
    date: 'August 7, 2026',
    readingTime: '5 min read',
  },
  {
    slug: 'ecommerce-legal-requirements-checklist',
    title: 'Ecommerce Legal Requirements Checklist for 2026',
    description:
      'A complete ecommerce legal requirements checklist for 2026. Privacy policies, terms of service, refund policies, GDPR, CCPA, accessibility, and payment disclosures covered.',
    date: 'August 7, 2026',
    readingTime: '6 min read',
  },
  {
    slug: 'privacy-policy-vs-terms-of-service',
    title: 'Privacy Policy vs Terms of Service: Key Differences (2026)',
    description:
      'Privacy policy vs terms of service: what each document covers, legal requirements, key differences, and whether your store needs one or both. Generate compliant policies for free.',
    date: 'August 7, 2026',
    readingTime: '5 min read',
  },
];

export default function BlogIndex() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />

      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <Breadcrumbs items={[{ name: 'Blog', href: '/blog' }]} />
          <h1 className="text-3xl md:text-4xl font-black text-primary mb-3 tracking-tight">
            Blog
          </h1>
          <p className="text-text-muted mb-10">
            Ecommerce policy, privacy, and compliance guides for online merchants.
          </p>

          <div className="space-y-8">
            {ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="border-b border-border-subtle pb-8"
              >
                <h2 className="text-xl font-bold text-primary mb-2 tracking-tight">
                  <Link href={`/blog/${article.slug}`} className="hover:text-secondary transition-colors">
                    {article.title}
                  </Link>
                </h2>
                <p className="text-sm text-text-muted mb-2">
                  {article.date} · {article.readingTime}
                </p>
                <p className="text-text-muted leading-relaxed">{article.description}</p>
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-block mt-3 text-secondary font-medium text-sm hover:underline"
                >
                  Read article →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

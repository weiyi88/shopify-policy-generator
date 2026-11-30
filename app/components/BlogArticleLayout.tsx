// ─── Blog Article Layout ──────────────────────────────────────────────────────
// Shared shell for blog articles: header, breadcrumb + Article schema,
// byline, prose container, and footer. Reused across every blog post so a
// new article only needs to supply its content and metadata.

import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';

interface BlogArticleLayoutProps {
  title: string;
  description: string;
  slug: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
  readingTime?: string;
  children: React.ReactNode;
}

const SITE_URL = 'https://shopifypolicy.com';

const RELATED_ARTICLES: { slug: string; title: string }[] = [
  { slug: 'ccpa-compliance-ecommerce-guide', title: 'CCPA Compliance for Ecommerce' },
  { slug: 'shopify-privacy-policy-requirements-2026', title: 'Shopify Privacy Policy Requirements (2026)' },
  { slug: 'woocommerce-privacy-policy-guide', title: 'WooCommerce Privacy Policy Guide' },
  { slug: 'gdpr-compliance-small-ecommerce', title: 'GDPR Compliance for Small Ecommerce' },
  { slug: 'refund-policy-template-guide', title: 'Refund Policy Template Guide' },
  { slug: 'terms-of-service-template-guide', title: 'Terms of Service Template Guide' },
  { slug: 'cookie-policy-template-guide', title: 'Cookie Policy Template Guide' },
  { slug: 'privacy-policy-vs-terms-of-service', title: 'Privacy Policy vs Terms of Service' },
  { slug: 'ecommerce-legal-requirements-checklist', title: 'Ecommerce Legal Requirements Checklist' },
  { slug: 'shipping-policy-template-guide', title: 'Shipping Policy Template Guide' },
  { slug: 'return-policy-vs-refund-policy', title: 'Return Policy vs Refund Policy' },
  { slug: 'woocommerce-terms-and-conditions', title: 'WooCommerce Terms and Conditions Guide' },
];

export default function BlogArticleLayout({
  title,
  description,
  slug,
  author = 'shopifypolicy Editorial Team',
  datePublished,
  dateModified,
  readingTime,
  children,
}: BlogArticleLayoutProps) {
  const articleUrl = `${SITE_URL}/blog/${slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    author: { '@type': 'Organization', name: author },
    publisher: {
      '@type': 'Organization',
      name: 'shopifypolicy',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/android-chrome-512x512.png` },
    },
    datePublished: datePublished || dateModified,
    dateModified: dateModified || datePublished,
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: title, item: articleUrl },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SiteHeader />

      <main className="flex-grow pt-24 pb-16">
        <article className="max-w-3xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="text-sm text-text-muted mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-primary transition-colors">
              Blog
            </Link>
          </nav>

          {/* Title + byline */}
          <h1 className="text-3xl md:text-4xl font-black text-primary mb-3 tracking-tight leading-tight">
            {title}
          </h1>
          <p className="text-sm text-text-muted mb-10">
            By {author}
            {dateModified && <> · Last updated {dateModified}</>}
            {readingTime && <> · {readingTime}</>}
          </p>

          {/* Article body — reuses policy-content prose styles */}
          <div className="policy-content">{children}</div>

          {/* Related Articles */}
          <div className="mt-12 pt-8 border-t border-border">
            <h2 className="text-xl font-bold text-primary mb-4">Related Articles</h2>
            <ul className="space-y-2">
              {RELATED_ARTICLES.filter((a) => a.slug !== slug)
                .slice(0, 3)
                .map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="text-primary hover:underline transition-colors"
                    >
                      {article.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}

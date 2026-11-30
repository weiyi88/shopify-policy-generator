import LegalPageLayout from '@/app/components/LegalPageLayout';

export const runtime = 'edge';

export const metadata = {
  title: 'About shopifypolicy',
  description:
    'Learn about shopifypolicy — a free, privacy-first ecommerce policy generator producing GDPR/CCPA-compliant templates with no login and no server-side data storage.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <LegalPageLayout title="About shopifypolicy" lastUpdated="July 6, 2026" breadcrumbLabel="About" breadcrumbHref="/about">
      <p>
        <strong>shopifypolicy.com</strong> is a free, no-login tool that helps independent ecommerce
        merchants generate GDPR and CCPA-aligned Privacy Policies, Terms of Service, and Refund
        Policies in seconds. We built it because every new store owner needs compliant policies, but
        most existing generators are paywalled, require an account, or send your business data to a
        server you have never heard of.
      </p>

      <h2>Our Mission</h2>
      <p>
        Lower the barrier to legal compliance for small ecommerce stores. Compliance should not
        require a law degree or a paid subscription just to get a starting template. We monetize
        through carefully selected affiliate partnerships and minimal display advertising so the
        core utility stays free for the merchants who need it most.
      </p>

      <h2>How It Works</h2>
      <p>
        When you fill out the store information form and click Generate, our template engine
        interpolates your details into jurisdiction-aware policy HTML <strong>entirely in your
        browser</strong>. Unless you explicitly enable the optional AI-assisted generation mode,
        your store name, URL, and contact details never leave your device. There is no backend
        database storing what you generate.
      </p>
      <p>
        The generated HTML can be copied directly into your platform&rsquo;s policy settings —
        Shopify&rsquo;s <em>Settings &gt; Policies</em>, WooCommerce&rsquo;s policy pages, or any
        custom site&rsquo;s CMS.
      </p>

      <h2>Important Legal Disclaimer</h2>
      <p>
        Our templates are drafted around standard ecommerce compliance requirements and aim to cover
        common GDPR and CCPA disclosure points. However, they are provided &quot;as-is&quot; for
        informational purposes and <strong>do not constitute legal advice</strong> or an
        attorney-client relationship. Regulations vary by jurisdiction and business model. We
        strongly recommend having a qualified attorney review any legal document before publishing
        it, especially if your store operates in regulated industries or handles sensitive customer
        data.
      </p>

      <h2>Contact</h2>
      <p>
        Questions, feedback, or partnership inquiries? Reach us at{' '}
        <a href="mailto:hello@shopifypolicy.com">hello@shopifypolicy.com</a> or via our{' '}
        <a href="https://x.com/Aring70652619" target="_blank" rel="noopener noreferrer">
          X (Twitter) account
        </a>
        .
      </p>
    </LegalPageLayout>
  );
}

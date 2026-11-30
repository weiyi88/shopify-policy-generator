import Link from 'next/link';
import LegalPageLayout from '@/app/components/LegalPageLayout';

export const runtime = 'edge';

export const metadata = {
  title: 'Contact shopifypolicy',
  description:
    'Get in touch with the shopifypolicy team for questions, feedback, partnership inquiries, or support with our free ecommerce policy generator.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <LegalPageLayout title="Contact Us" lastUpdated="August 5, 2026" breadcrumbLabel="Contact" breadcrumbHref="/contact">
      <p>
        We&apos;d love to hear from you. Whether you have a question about our{' '}
        <Link href="/generator/shopify">free policy generator</Link>, found a bug, want to suggest a
        feature, or are interested in a partnership, here&apos;s how to reach us.
      </p>

      <h2>Email</h2>
      <p>
        For general inquiries and support:{' '}
        <a href="mailto:hello@shopifypolicy.com">hello@shopifypolicy.com</a>
      </p>
      <p>
        We typically respond within 1-2 business days. Include your store URL and platform
        (Shopify, WooCommerce, WordPress, or custom) if your question is about a generated policy.
      </p>

      <h2>Social</h2>
      <p>
        Follow us on{' '}
        <a
          href="https://x.com/Aring70652619"
          target="_blank"
          rel="noopener noreferrer"
        >
          X (Twitter)
        </a>{' '}
        for product updates and ecommerce compliance tips.
      </p>

      <h2>What we can help with</h2>
      <ul>
        <li>Questions about generating a privacy policy, terms of service, or refund policy</li>
        <li>Issues with the generator tool on any platform page</li>
        <li>Feature requests for new policy types or platforms</li>
        <li>Partnership and affiliate inquiries</li>
        <li>Bug reports and technical feedback</li>
      </ul>

      <h2>Response time</h2>
      <p>
        We&apos;re a small team. Most emails get a reply within 1-2 business days. For urgent matters
        related to a live store launch, mention &quot;urgent&quot; in the subject line and we&apos;ll prioritize it.
      </p>

      <h2>Legal disclaimer</h2>
      <p>
        Please note that we cannot provide legal advice. Our generated policies are templates
        designed to cover common ecommerce compliance requirements. For situation-specific legal
        guidance, consult a qualified attorney in your jurisdiction.
      </p>

      <hr className="my-8 border-border-subtle" />
      <p className="text-text-muted">
        Need a compliant policy for your store?{' '}
        <Link href="/generator/shopify">Generate one for free</Link>, no login required.
      </p>
    </LegalPageLayout>
  );
}

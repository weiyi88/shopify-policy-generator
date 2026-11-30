// ─── FAQ & SEO Section (platform-differentiated) ──────────────────────────────
// Bottom SEO & FAQ content rendered as native HTML for crawler visibility.
// Each platform gets its own how-to steps, platform-specific notes, and FAQ
// questions so the four landing pages are not near-duplicates of each other.
// JSON-LD FAQPage structured data is included for AI/LLM citation value.

import type { PlatformConfig, PlatformId } from '@/app/lib/platforms';

interface PlatformContent {
  /** Platform-specific guide for pasting generated policies into the store. */
  howToAdd: {
    intro: string;
    steps: string[];
    note?: string;
  };
  /** Platform-specific compliance notes (cookie banners, processors, etc.). */
  platformNotes: string[];
  /** Platform-specific FAQ questions. */
  faq: { q: string; a: string }[];
}

// ── Per-platform differentiated content ───────────────────────────────────────
// Keep each platform's text substantially different so Google does not treat
// the four landings as near-duplicates (SimHash). Shared "why you need" copy
// stays generic; the differentiators below are platform-specific.

const PLATFORM_CONTENT: Record<PlatformId, PlatformContent> = {
  shopify: {
    howToAdd: {
      intro:
        'Adding your generated policy to Shopify takes under a minute. Shopify ships a dedicated Policies section that automatically links your policies into the checkout footer and order confirmation emails.',
      steps: [
        'In your Shopify admin, open Settings → Policies.',
        'In this generator, click Copy on your Privacy Policy.',
        'Paste the HTML into the Privacy policy text box in Shopify.',
        'Repeat for Terms of Service and Refund Policy, then click Save.',
        'Shopify automatically displays these links at checkout and in order emails.',
      ],
      note: 'Shopify requires a Refund Policy to be visible during checkout. Setting it under Settings → Policies satisfies this requirement across all Shopify themes.',
    },
    platformNotes: [
      'Shopify checkout already includes a built-in cookie consent banner, but your Privacy Policy must still disclose how Shopify Analytics and payment gateways (Shopify Payments, Shop Pay, PayPal, Stripe) process customer data.',
      'If you use Shop Pay or accelerated checkouts, name these processors explicitly in the third-party services section of your Privacy Policy.',
    ],
    faq: [
      {
        q: 'Does Shopify automatically show my policies at checkout?',
        a: "Yes. Once you paste your policies into Settings → Policies, Shopify adds them to the checkout footer and links them from order confirmation emails automatically. You do not need to edit your theme.",
      },
      {
        q: "Is Shopify's built-in cookie banner enough for GDPR?",
        a: "Shopify's banner covers basic consent collection, but full GDPR compliance still requires a Privacy Policy disclosing each payment processor (Shopify Payments, PayPal, Stripe, etc.) and how long you retain order data. Your generated policy already includes these clauses.",
      },
      {
        q: 'Where does Shopify require the Refund Policy to appear?',
        a: "Shopify displays your Refund Policy link during checkout and on order status pages. Setting it under Settings → Policies ensures it appears everywhere Shopify expects, including the order summary email.",
      },
    ],
  },

  woocommerce: {
    howToAdd: {
      intro:
        'WooCommerce can auto-generate basic policy boilerplate, but those placeholders are minimal and do not cover CCPA or jurisdiction-specific clauses. We recommend replacing them with your customized generated policy.',
      steps: [
        'In WordPress admin, go to WooCommerce → Settings → Accounts & Privacy.',
        'Optionally enable the built-in policy generation to create placeholder pages.',
        'In this generator, click Copy on your Privacy Policy.',
        'Go to Pages, edit the Privacy Policy page, and paste the HTML into a Custom HTML block.',
        'Repeat for Terms of Service and Refund Policy, then add the page links to your theme footer menu.',
      ],
      note: "WooCommerce's auto-generated templates do not cover CCPA rights, data retention periods, or specific processor disclosures — replace them with this generator's output for full coverage.",
    },
    platformNotes: [
      'WooCommerce does not ship a cookie consent banner by default. Install a consent plugin such as CookieYes, Complianz, or Termly, and disclose it in your Privacy Policy.',
      'If you use WooCommerce Payments, Stripe, or PayPal, list each payment processor in the third-party services section of your Privacy Policy.',
    ],
    faq: [
      {
        q: "Is WooCommerce's built-in policy generator enough?",
        a: "No. WooCommerce's auto-generated templates are minimal placeholders that do not cover CCPA right-to-know, data retention periods, or specific payment processor disclosures. Replace them with this generator's jurisdiction-aware output.",
      },
      {
        q: 'Do I need a separate cookie consent plugin for WooCommerce?',
        a: 'Yes for GDPR/CCPA compliance. WooCommerce does not include a consent banner. CookieYes, Complianz, and Termly are common choices — whichever you install should be referenced in your Privacy Policy.',
      },
      {
        q: 'Where do I display the Refund Policy link in WooCommerce?',
        a: 'Add it to your theme footer menu and to the WooCommerce Cart and Checkout pages. Many themes also expose a dedicated footer slot under Appearance → Customize where policy links belong.',
      },
    ],
  },

  wordpress: {
    howToAdd: {
      intro:
        'WordPress has no built-in policy framework — you add policies as standard pages and link them from your footer menu. If you also run WooCommerce, follow the WooCommerce steps for the store-specific settings.',
      steps: [
        'In WordPress admin, go to Pages → Add New.',
        'Title the page (e.g. Privacy Policy) and paste your copied HTML.',
        'In the block editor use a Custom HTML block; in the classic editor paste under the Text tab (not Visual) to preserve formatting.',
        'Publish and repeat for Terms of Service and Refund Policy.',
        'Add the three page links to your footer menu under Appearance → Menus.',
      ],
      note: 'If you run an online store, also configure WooCommerce → Settings → Accounts & Privacy so the store plugin points to your custom policy pages.',
    },
    platformNotes: [
      'WordPress itself collects comment data, login cookies, and analytics. Even without WooCommerce, your Privacy Policy should disclose WordPress default data collection.',
      'Compliance plugins like Complianz or CookieYes can generate a basic policy and add a consent banner, but customizing with this generator gives you full control over jurisdiction-specific clauses.',
    ],
    faq: [
      {
        q: 'Does a WordPress site need a Privacy Policy if I do not sell anything?',
        a: 'Yes. WordPress collects visitor data through comments, cookies, analytics, and contact forms. GDPR and CCPA require disclosure of this collection even for non-commercial sites.',
      },
      {
        q: 'Should I use a compliance plugin instead of pasting my own policy?',
        a: 'Plugins like Complianz help with cookie banners and basic templates, but their output is generic. Generating here and pasting into a WordPress page gives you jurisdiction-aware content you fully control and can update without plugin lock-in.',
      },
      {
        q: 'How do I keep HTML formatting when pasting into WordPress?',
        a: 'Use the block editor\'s Custom HTML block, or in the classic editor switch to the Text tab before pasting. The Visual tab may strip or rewrite your HTML formatting.',
      },
    ],
  },

  'custom-site': {
    howToAdd: {
      intro:
        'For any custom site or CMS, policies are added as standalone pages and linked from the footer so they are reachable from every page.',
      steps: [
        'Create a new page or route in your CMS for /privacy, /terms, and /refund.',
        'Paste the copied HTML into the page\'s HTML or code view (not the rich-text editor).',
        'Publish each page.',
        'Add footer links to all three policies so they appear on every page of your site.',
        'Add a cookie consent banner if you serve EU or California visitors.',
      ],
      note: "GDPR requires policies to be 'easily accessible' — a footer link visible on every page satisfies this. Burying policies behind a contact form does not.",
    },
    platformNotes: [
      'Custom sites have no built-in compliance tooling. You are responsible for implementing cookie consent, data subject request handling, and policy visibility.',
      'If you process payments via Stripe, PayPal, or another gateway, list each processor in the third-party services section of your Privacy Policy.',
    ],
    faq: [
      {
        q: 'Do I need these policies if my custom site does not sell anything?',
        a: 'If you collect any personal data — emails, cookies, analytics, contact form submissions — GDPR and CCPA require a Privacy Policy. Terms of Service are recommended for any site with user accounts, and a Refund Policy is needed only if you sell goods or services.',
      },
      {
        q: 'How do I add a cookie consent banner to a custom site?',
        a: 'Use a free script like Osano, CookieYes, or Klaro. Configure the banner categories to match the cookie categories disclosed in your generated Privacy Policy so the two stay consistent.',
      },
      {
        q: 'Where should policy links appear on a custom site?',
        a: 'In the site footer so they are reachable from every page. GDPR requires policies to be "easily accessible" — a footer link on all pages satisfies this; a single link from your homepage does not.',
      },
    ],
  },
};

interface FaqSectionProps {
  platform: PlatformConfig;
}

export default function FaqSection({ platform }: FaqSectionProps) {
  const platformName = platform.label;
  const content = PLATFORM_CONTENT[platform.id];

  // JSON-LD FAQ structured data — platform-specific questions.
  // Note: Google retired FAQ rich results for all sites on 2026-05-07;
  // this schema is retained for AI/LLM citation value, not SERP features.
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <section className="max-w-4xl mx-auto mt-16 pt-12 pb-24 border-t border-border-subtle px-4">
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="space-y-12">
        {/* Why you need a policy — shared GDPR/CCPA context (generic) */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6 tracking-tight">
            Why You Need a Privacy Policy for {platformName}
          </h2>
          <div className="space-y-4 text-text-muted text-base leading-relaxed">
            <p>
              Running a {platformName} store means you are collecting personal data from your
              customers, including names, addresses, and payment information. Global privacy laws
              like the General Data Protection Regulation (GDPR) in Europe and the California
              Consumer Privacy Act (CCPA) mandate that ecommerce businesses transparently disclose
              how they handle this sensitive data.
            </p>
            <p>
              Failing to provide a clear, accessible privacy policy can result in significant legal
              fines and loss of consumer trust. Furthermore, payment gateways like Stripe and PayPal
              often require a visible privacy policy and terms of service before approving your
              merchant account.
            </p>
          </div>
        </div>

        {/* Platform-specific how-to guide — key differentiator */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6 tracking-tight">
            How to Add These Policies to {platformName}
          </h2>
          <p className="text-text-muted text-base leading-relaxed mb-4">{content.howToAdd.intro}</p>
          <ol className="space-y-3 text-text-muted text-base leading-relaxed list-decimal list-inside mb-4">
            {content.howToAdd.steps.map((step, i) => (
              <li key={i} className="pl-1">
                {step}
              </li>
            ))}
          </ol>
          {content.howToAdd.note && (
            <p className="text-sm text-text-muted leading-relaxed bg-surface-container-low border border-border-subtle rounded-lg p-4">
              <strong className="text-on-surface">Note:</strong> {content.howToAdd.note}
            </p>
          )}
        </div>

        {/* Platform-specific compliance notes — second differentiator */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6 tracking-tight">
            {platformName}-Specific Compliance Notes
          </h2>
          <ul className="space-y-3 text-text-muted text-base leading-relaxed list-disc list-inside">
            {content.platformNotes.map((note, i) => (
              <li key={i} className="pl-1">
                {note}
              </li>
            ))}
          </ul>
        </div>

        {/* Platform-specific FAQ */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6 tracking-tight">
            {platformName} Policy FAQ
          </h2>
          <div className="space-y-8">
            {content.faq.map((faq, i) => (
              <div key={i}>
                <h3 className="text-lg font-semibold text-primary mb-2">{faq.q}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

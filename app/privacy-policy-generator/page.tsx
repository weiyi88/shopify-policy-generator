import type { Metadata } from 'next';
import Link from 'next/link';
import PrivacyPolicyGenerator from '@/app/components/PrivacyPolicyGenerator';

export const runtime = 'edge';

export const metadata: Metadata = {
  title: 'Privacy Policy Generator for Shopify — Free, No Signup',
  description:
    'Generate a privacy policy for a Shopify, WooCommerce or custom store: controller details, GDPR sections, CCPA disclosures and a cookie clause. Free, no signup.',
  keywords:
    'privacy policy generator, privacy policy generator shopify, free privacy policy generator, ecommerce privacy policy, gdpr privacy policy template, ccpa privacy policy',
  alternates: { canonical: '/privacy-policy-generator' },
  openGraph: {
    title: 'Privacy Policy Generator for Shopify — Free, No Signup',
    description:
      'Generate a privacy policy naming your store, your contact address and the data you collect, with GDPR and CCPA sections. Runs in your browser.',
    url: 'https://shopifypolicy.com/privacy-policy-generator',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

const FAQ = [
  {
    q: 'Is a privacy policy legally required for an online store?',
    a: 'Once you collect personal data you almost always owe visitors a notice. Article 13 of the GDPR requires a controller to provide the information listed there at the point data is collected from an EU or UK visitor, and Article 14 covers data obtained from someone else. California businesses that meet the CCPA thresholds must give notice at collection, and Shopify expects stores on its platform to publish store policies.',
  },
  {
    q: 'Where do I paste the policy in Shopify?',
    a: 'Open Shopify admin → Settings → Policies, paste the generated HTML into the Privacy policy box and save. Shopify links the policy in the checkout footer and in order confirmation emails, so you do not have to edit your theme.',
  },
  {
    q: 'Does this generator cover both GDPR and CCPA in one document?',
    a: 'Select your primary jurisdiction to get the wording that matches it — for example California adds the CCPA categories, rights and opt-out language, while the EU and UK options add the GDPR legal-basis, transfer and supervisory-authority sections. A store selling on both sides of the Atlantic can generate each version and merge the sections, since the stricter wording satisfies the looser regime.',
  },
  {
    q: 'Can I use the generated policy commercially and without attribution?',
    a: 'Yes. The text is produced from the details you enter, it carries no attribution requirement, and it is plain HTML you can paste into any CMS, theme or email template.',
  },
  {
    q: 'Is a privacy policy the same thing as cookie consent?',
    a: 'No. The policy explains what you do with data; consent is the separate act of asking before non-essential cookies or pixels are set, which Article 5(3) of the ePrivacy Directive requires for EU and UK visitors. A store running analytics or advertising pixels needs both a policy and a banner that actually blocks those scripts until the visitor agrees.',
  },
  {
    q: 'How often should the policy be updated?',
    a: 'Whenever the answer to "what do we collect, why, and who receives it" changes: installing a new app, adding a payment method, starting an email list, or switching analytics. Update the Last updated line each time so the version is traceable.',
  },
  {
    q: 'Does a generated policy replace legal advice?',
    a: 'It does not. It produces the structure and the standard clauses from your inputs. Stores handling health data, data about children, or operating in several regulated sectors should have the finished document reviewed by a lawyer qualified in that jurisdiction.',
  },
];

const WEBAPP_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Privacy Policy Generator',
  url: 'https://shopifypolicy.com/privacy-policy-generator',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  description:
    'Free browser-based generator that writes a privacy policy for an ecommerce store, with GDPR, UK GDPR and CCPA sections and a cookie disclosure.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  isAccessibleForFree: true,
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export default function PrivacyPolicyGeneratorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBAPP_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />

      <PrivacyPolicyGenerator>
        {/* ── Crawler-visible explanatory content ───────────────────────────── */}
        <div className="policy-content max-w-3xl mt-14">
          <h2>What a privacy policy has to state</h2>
          <p>
            A privacy policy is not a disclaimer and not a marketing page. It is the document that answers
            four questions a visitor is entitled to ask before handing over an email address or a card
            number: who is responsible for the data, what is collected and why, who else receives it, and
            how long it is kept. Everything else in the document is elaboration on those four.
          </p>
          <p>
            For a store serving EU or UK visitors the checklist is written down rather than inferred.
            Articles 12 to 14 of the GDPR require the identity and contact details of the controller, the
            purposes of each processing operation together with its legal basis, the recipients or
            categories of recipient, any transfer outside the European Economic Area and the safeguard
            relied on for it, the retention period or the criteria used to set it, and the full list of
            data subject rights. A generator that omits the legal basis column leaves the most commonly
            challenged gap in place, which is why this one asks for the jurisdiction before writing.
          </p>
          <p>
            The rights section has to name them concretely: access, rectification, erasure, restriction of
            processing, data portability and objection, plus the right to withdraw consent at any time
            where consent is the basis, and the right to lodge a complaint with a supervisory authority.
            Article 83 caps the administrative fines for breaching those obligations at EUR 20 million or
            4% of total worldwide annual turnover of the preceding financial year, whichever is higher —
            the number is worth knowing because it is what turns a missing paragraph into a business risk.
          </p>

          <h2>The California layer: CCPA and CPRA disclosures</h2>
          <p>
            California does not use the GDPR vocabulary, so the sections cannot simply be translated.
            The CCPA as amended by the CPRA applies to for-profit businesses doing business in California
            that meet one of three thresholds: annual gross revenue above $25 million in the preceding
            calendar year (the figure is adjusted periodically by the California Privacy Protection
            Agency), buying, selling or sharing personal information of 100,000 or more consumers or
            households, or earning 50% or more of annual revenue from selling or sharing personal
            information.
          </p>
          <p>
            A qualifying business owes visitors a notice at or before collection that lists the categories
            of personal information collected, the sources, the business or commercial purpose, and the
            categories of third parties it is disclosed to. It also owes the rights themselves — to know,
            to delete, to correct, to opt out of sale or sharing, to limit the use of sensitive personal
            information, and to be free from discrimination for exercising any of them — plus a clear
            &quot;Do Not Sell or Share My Personal Information&quot; link. Picking the California option in the
            generator writes those categories and rights instead of the GDPR set.
          </p>

          <h2>The Shopify layer most templates forget</h2>
          <p>
            On Shopify the store is the controller but much of the processing happens in the platform. The
            storefront is served by Shopify, payment details are handled by the payment provider configured
            at checkout, and every installed app can read order and customer data. A policy that says
            &quot;we never share your information&quot; while a Shopify app sends events to an advertising
            platform is inaccurate on its face, and accuracy is the only standard that matters here.
          </p>
          <p>
            Shopify provides starter policy templates under Settings → Policies, and shops are expected to
            keep those pages filled in because the platform surfaces them at checkout and in order
            confirmation emails. Localising a template is the hard part: the generated document here
            already names the processor relationship with Shopify and leaves a slot for the privacy contact
            address, so the finished page can be pasted into Settings → Policies without further editing.
          </p>

          <h2>Cookies, pixels and the consent question</h2>
          <p>
            A privacy policy can describe cookies, but it cannot obtain consent for them. Under Article
            5(3) of the ePrivacy Directive — carried into UK law through PECR — non-essential cookies and
            similar technologies need the visitor&apos;s prior consent, which means analytics and advertising
            scripts have to be blocked until the visitor agrees, and refusing has to be as easy as
            accepting. Necessary cookies, such as the cart and checkout session, are exempt.
          </p>
          <p>
            In practice that means two artefacts, not one: a policy that discloses what the cookies do, and
            a consent banner wired to a tag manager or consent platform that actually gates the scripts.
            The disclosure without the gate is the single most common compliance failure among small
            stores, because the banner looks right while the pixel fires on page load regardless.
          </p>

          <h2>Retention: write a period, not a promise</h2>
          <p>
            &quot;We keep your data only as long as necessary&quot; is not a retention policy; the GDPR asks for the
            period or, where that is impossible to fix in advance, the criteria used to determine it.
            Stating something concrete — order records kept for the period the tax authority requires,
            marketing contact data kept until unsubscribe plus a short suppression window, support
            tickets deleted after a set number of months — satisfies the requirement and also forces the
            store to know what it is actually doing.
          </p>
          <p>
            Related to retention is deletion. If a customer asks for their account to be removed, the
            policy should say what is deleted and what has to be kept for statutory record-keeping, so the
            answer does not have to be invented under time pressure when the request arrives.
          </p>

          <h2>Mistakes that turn a policy into a liability</h2>
          <ul>
            <li>
              Copying a competitor&apos;s policy and leaving their processor names, their address or their
              jurisdiction in place. The document then describes a different company&apos;s data practices.
            </li>
            <li>
              Saying that data is never shared while analytics, advertising pixels or apps are installed.
              The statement is contradicted by the page source and is treated as a deceptive practice.
            </li>
            <li>
              Omitting the legal basis or listing a single basis for every purpose. Consent, contract,
              legitimate interests and legal obligation are not interchangeable.
            </li>
            <li>
              Publishing without a last-updated date, which makes the version impossible to evidence later.
            </li>
            <li>
              Hiding the policy behind a link that is not in the footer, and treating a cookie banner as a
              substitute for the policy itself.
            </li>
            <li>
              Collecting data about children without addressing it: in the United States, COPPA governs
              personal information collected from children under 13.
            </li>
          </ul>

          <h2>Publishing it, in four steps</h2>
          <ol>
            <li>Enter the store name, store URL, privacy contact address and jurisdiction above.</li>
            <li>Click Generate, then Copy HTML.</li>
            <li>
              Paste into Shopify under Settings → Policies, or into a new page in your CMS and publish it
              at a stable URL.
            </li>
            <li>
              Link it in the site footer, and repeat whenever a new app, payment method or marketing
              channel changes what you collect.
            </li>
          </ol>

          <h2>Related policies and guides</h2>
          <ul>
            <li>
              <Link href="/generator/shopify">Shopify policy generator</Link> — privacy, refund and terms
              of service generated together for a Shopify store.
            </li>
            <li>
              <Link href="/shipping-policy-generator">Shipping policy generator</Link> — processing times,
              rates and the statutory delivery windows.
            </li>
            <li>
              <Link href="/blog/shopify-privacy-policy-requirements-2026">
                Shopify privacy policy requirements
              </Link>{' '}
              — what the platform expects and which apps create disclosure obligations.
            </li>
            <li>
              <Link href="/blog/gdpr-compliance-small-ecommerce">GDPR compliance for small ecommerce</Link>{' '}
              — legal basis, records and data subject requests in practice.
            </li>
            <li>
              <Link href="/blog/ccpa-compliance-ecommerce-guide">CCPA compliance for ecommerce</Link> — the
              thresholds, the notice at collection and the opt-out link.
            </li>
            <li>
              <Link href="/blog/privacy-policy-vs-terms-of-service">
                Privacy policy vs terms of service
              </Link>{' '}
              — which document answers which question.
            </li>
          </ul>
        </div>

        {/* ── FAQ ─────────────────────────────────────────────────────────── */}
        <div className="max-w-3xl mt-14">
          <h2 className="text-2xl font-bold text-primary mb-6">Privacy policy questions</h2>
          <div className="space-y-4">
            {FAQ.map((item) => (
              <div key={item.q} className="p-5 bg-surface-container-lowest border border-border-subtle rounded-xl">
                <h3 className="text-base font-bold text-primary mb-2">{item.q}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </PrivacyPolicyGenerator>
    </>
  );
}
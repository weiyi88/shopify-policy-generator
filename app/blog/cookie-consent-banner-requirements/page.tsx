import Link from 'next/link';
import BlogArticleLayout from '@/app/components/BlogArticleLayout';
import type { Metadata } from 'next';

export const runtime = 'edge';

export const metadata: Metadata = {
  title: 'Cookie Consent Banner Requirements 2026',
  description:
    'What your cookie consent banner must include in 2026: GDPR opt-in vs CCPA opt-out, required UI elements, consent logging, GPC signals, and Shopify/WooCommerce implementation options.',
  alternates: { canonical: '/blog/cookie-consent-banner-requirements' },
  openGraph: {
    title: 'Cookie Consent Banner Requirements 2026',
    description:
      'What your cookie consent banner must include in 2026: GDPR opt-in vs CCPA opt-out, required UI elements, consent logging, GPC signals, and Shopify/WooCommerce options.',
    url: 'https://shopifypolicy.com/blog/cookie-consent-banner-requirements',
    type: 'article',
    publishedTime: '2026-09-24',
    authors: ['shopifypolicy Editorial Team'],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function CookieConsentBannerRequirements() {
  return (
    <BlogArticleLayout
      title="Cookie Consent Banner Requirements for Ecommerce Stores (2026)"
      description="What your cookie consent banner must include in 2026: GDPR opt-in vs CCPA opt-out, required UI elements, consent logging, GPC signals, and Shopify/WooCommerce implementation options."
      slug="cookie-consent-banner-requirements"
      datePublished="2026-09-24"
      dateModified="2026-09-24"
      readingTime="11 min read"
    >
      <p>
        A cookie consent banner is not a nicety — it is a legal requirement for any ecommerce store
        that runs analytics, advertising pixels, or third-party tracking scripts on visitors from the
        EU, UK, or California. Get it wrong and you face regulatory complaints, ad platform
        suspensions, or fines. Get it right and you protect your ad data while staying on the right
        side of regulators.
      </p>
      <p>
        This guide covers exactly what the law requires in 2026, which cookies need consent and which
        do not, what a compliant banner UI must include, how to log consent as proof, and how to
        implement a banner on Shopify or WooCommerce. If you also need a privacy policy that
        references your cookie practices,{' '}
        <Link href="/generator/shopify">generate one for your store</Link> and update the cookie
        section to match your banner.
      </p>

      <h2>GDPR vs CCPA: Two Different Consent Models</h2>
      <p>
        The two major frameworks that affect ecommerce stores take opposite approaches to consent,
        and you may need to satisfy both simultaneously.
      </p>
      <p>
        Under the{' '}
        <a href="https://gdpr.eu/" target="_blank" rel="noopener noreferrer">
          GDPR
        </a>{' '}
        and the ePrivacy Directive, consent must be obtained <strong>before</strong> any non-essential
        cookie is set. This is the opt-in model. A visitor who arrives on your store must be shown the
        banner, must actively choose to accept cookies, and no tracking code may fire until they do.
        Pre-ticked boxes, &ldquo;by continuing to browse you agree,&rdquo; and banner-only accept
        buttons (no reject option) are all non-compliant under the EDPB&rsquo;s 2023 dark patterns
        guidance.
      </p>
      <p>
        Under the{' '}
        <a href="https://oag.ca.gov/privacy/ccpa" target="_blank" rel="noopener noreferrer">
          CCPA/CPRA
        </a>
        , the model is opt-out. Cookies may be set by default, but California residents have the
        right to opt out of the sale or sharing of their personal information. In practice this means
        a &ldquo;Do Not Sell or Share My Personal Information&rdquo; link must be accessible (usually
        in the footer), and a Global Privacy Control signal from the browser must be honored
        automatically.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse border border-border-subtle">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="border border-border-subtle p-3 text-left">Aspect</th>
              <th className="border border-border-subtle p-3 text-left">GDPR / ePrivacy (EU/UK)</th>
              <th className="border border-border-subtle p-3 text-left">CCPA/CPRA (California)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Consent model</td>
              <td className="border border-border-subtle p-3">Opt-in — no cookies before consent</td>
              <td className="border border-border-subtle p-3">Opt-out — cookies allowed, right to stop sharing</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Reject button required?</td>
              <td className="border border-border-subtle p-3">Yes — must be equally prominent as accept</td>
              <td className="border border-border-subtle p-3">Yes — &ldquo;Do Not Sell or Share&rdquo; link required</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Cookie wall allowed?</td>
              <td className="border border-border-subtle p-3">No — in most EU member states</td>
              <td className="border border-border-subtle p-3">Not applicable in the same way</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">GPC signal</td>
              <td className="border border-border-subtle p-3">Must be respected as a valid opt-out signal</td>
              <td className="border border-border-subtle p-3">Legally required to honor under CPRA</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Consent proof required</td>
              <td className="border border-border-subtle p-3">Yes — timestamp, version, choice logged</td>
              <td className="border border-border-subtle p-3">Opt-out preference must be recorded</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If your store serves both EU and California visitors — which most stores do — you need a
        banner that satisfies both. The practical approach is to implement GDPR-level opt-in globally
        and add a separate &ldquo;Do Not Sell or Share&rdquo; footer link for California. Many consent
        management platforms handle this with geo-targeted banner variants.
      </p>

      <h2>Cookie Wall Prohibition: Where &ldquo;Accept or Leave&rdquo; Is Illegal</h2>
      <p>
        A cookie wall is a gate that blocks access to website content unless the visitor consents to
        non-essential cookies. Under the GDPR, consent must be &ldquo;freely given,&rdquo; which the
        EDPB has consistently interpreted to mean that denying consent cannot result in denial of
        service. If a visitor cannot read your store or browse products without agreeing to tracking,
        their consent is not free.
      </p>
      <p>
        Regulators in Germany, the Netherlands, France, Italy, and Spain have all issued enforcement
        actions or guidance against cookie walls. The Austrian DPA ruled in 2021 that a cookie wall
        on a news site was unlawful. The French CNIL&rsquo;s 2022 cookie wall guidance confirmed that
        cookie walls are only acceptable if you offer a paid alternative, and even then only with
        strict conditions.
      </p>
      <p>
        For ecommerce stores the practical implication is simple: visitors must be able to reject all
        non-essential cookies and still browse and purchase. Your banner must not block the page
        content or prevent checkout.
      </p>

      <h2>Strictly Necessary Cookies: What Is Exempt from Consent</h2>
      <p>
        Not every cookie requires consent. Strictly necessary cookies — those required for the basic
        functioning of the store — are exempt under the ePrivacy Directive. The GDPR&rsquo;s
        &ldquo;legitimate interests&rdquo; basis also covers these in most interpretations.
      </p>
      <p>
        Strictly necessary cookies include:
      </p>
      <ul>
        <li>
          <strong>Shopping cart session cookies</strong>: the cookie that keeps a visitor&rsquo;s
          cart contents across pages (<code>cart</code>, <code>_shopify_s</code>).
        </li>
        <li>
          <strong>Authentication cookies</strong>: the session token that keeps a customer logged
          into their account.
        </li>
        <li>
          <strong>Security cookies</strong>: CSRF tokens and fraud-prevention identifiers used by
          the platform itself.
        </li>
        <li>
          <strong>Load balancing cookies</strong>: server-routing tokens that ensure a session
          stays on the same server during a request.
        </li>
        <li>
          <strong>Consent preference cookies</strong>: the cookie that stores the visitor&rsquo;s
          own consent choice so the banner does not reappear on every page.
        </li>
      </ul>
      <p>
        Analytics, advertising pixels, A/B testing tools, and personalization features are{' '}
        <strong>not</strong> strictly necessary. A common mistake is classifying Google Analytics or
        Shopify Analytics as strictly necessary because the store owner uses them to run the business.
        The legal test is not whether the cookie is useful to the merchant — it is whether the website
        would fail to function for the visitor without it.
      </p>

      <h2>Common Third-Party Scripts: Cookie Category and Consent Behavior</h2>
      <p>
        Understanding which category each tracking script falls into determines when it can fire.
        Under GDPR opt-in rules, analytics and marketing scripts must be blocked until the visitor
        accepts the relevant category.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse border border-border-subtle">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="border border-border-subtle p-3 text-left">Script / Tool</th>
              <th className="border border-border-subtle p-3 text-left">Cookie Category</th>
              <th className="border border-border-subtle p-3 text-left">Before Consent</th>
              <th className="border border-border-subtle p-3 text-left">After Consent</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Google Analytics 4</td>
              <td className="border border-border-subtle p-3">Analytics</td>
              <td className="border border-border-subtle p-3">Blocked — no <code>_ga</code> cookie set</td>
              <td className="border border-border-subtle p-3">Fires normally; sets <code>_ga</code>, <code>_gid</code></td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Meta Pixel (fbq)</td>
              <td className="border border-border-subtle p-3">Marketing / Advertising</td>
              <td className="border border-border-subtle p-3">Blocked — no <code>_fbp</code> set</td>
              <td className="border border-border-subtle p-3">Fires; sets <code>_fbp</code>, <code>_fbc</code></td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Klaviyo</td>
              <td className="border border-border-subtle p-3">Marketing (tracking portion)</td>
              <td className="border border-border-subtle p-3">Email send functionality allowed; behavioral tracking blocked</td>
              <td className="border border-border-subtle p-3">Full tracking including browse abandon fires</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">TikTok Pixel</td>
              <td className="border border-border-subtle p-3">Marketing / Advertising</td>
              <td className="border border-border-subtle p-3">Blocked — no <code>_ttp</code> set</td>
              <td className="border border-border-subtle p-3">Fires; sets <code>_ttp</code></td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Hotjar</td>
              <td className="border border-border-subtle p-3">Analytics (session recording)</td>
              <td className="border border-border-subtle p-3">Blocked — no recording starts</td>
              <td className="border border-border-subtle p-3">Heatmaps and session recordings begin</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Shopify Analytics</td>
              <td className="border border-border-subtle p-3">Analytics (platform-level)</td>
              <td className="border border-border-subtle p-3">Basic session data collected; behavioral analytics blocked</td>
              <td className="border border-border-subtle p-3">Full analytics including source attribution</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3 font-medium">Google Ads (gtag)</td>
              <td className="border border-border-subtle p-3">Marketing / Advertising</td>
              <td className="border border-border-subtle p-3">Blocked — no conversion cookie set</td>
              <td className="border border-border-subtle p-3">Conversion tracking and remarketing fires</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        A well-configured consent management platform (CMP) automatically blocks the script tags for
        marketing and analytics tools until the appropriate consent category is granted. This is done
        by converting <code>{'<script type="text/javascript">'}</code> to{' '}
        <code>{'<script type="text/plain" data-cookieconsent="analytics">'}</code> and only
        restoring the runnable type attribute after consent is given.
      </p>

      <h2>The 6 Required UI Elements of a Compliant Banner</h2>
      <p>
        A banner that just says &ldquo;We use cookies. OK.&rdquo; is not compliant. The EDPB&rsquo;s
        guidance on consent and dark patterns, combined with enforcement actions across Europe, has
        established a clear set of UI requirements.
      </p>
      <ol>
        <li>
          <strong>Accept button</strong>: clearly labeled, accepts all non-essential cookies in the
          categories displayed.
        </li>
        <li>
          <strong>Reject button</strong>: must be equally prominent — same font size, same visual
          weight, same position level as the accept button. Hiding reject behind a link while accept
          is a button is a dark pattern that regulators in France, Spain, and Germany have fined
          operators for.
        </li>
        <li>
          <strong>Category-level controls</strong>: ideally accessible through a &ldquo;Manage
          preferences&rdquo; or &ldquo;Customize&rdquo; option that lets visitors accept analytics
          but reject marketing, or vice versa.
        </li>
        <li>
          <strong>Clear description of each category</strong>: plain-language explanation of what
          each cookie category does — not legal definitions.
        </li>
        <li>
          <strong>Link to the privacy policy and/or cookie policy</strong>: must be accessible
          directly from the banner, not just from the footer.
        </li>
        <li>
          <strong>Withdraw consent link</strong>: a persistent way for users to reopen the consent
          preferences panel and change their choice after the initial banner is dismissed — typically
          a small link or icon in the footer.
        </li>
      </ol>
      <p>
        Banners that omit the reject button, use low-contrast text for it, or bury it inside a
        multi-step &ldquo;Manage preferences&rdquo; flow without a top-level reject option all fail
        the equal-prominence requirement. The CNIL fined Google €150 million and Facebook €60 million
        in January 2022 specifically for making the accept button easier to click than the reject
        button.
      </p>

      <h2>Consent Logging: How to Keep Proof of Consent</h2>
      <p>
        Under the GDPR, the burden of proof lies with the data controller. If a regulator or a data
        subject requests evidence that consent was given, you must be able to produce it. This is
        called a consent record or proof of consent.
      </p>
      <p>
        A minimum consent record should contain:
      </p>
      <ul>
        <li>
          <strong>Timestamp</strong>: the date and time (UTC) when the consent was given or
          withdrawn.
        </li>
        <li>
          <strong>Banner version</strong>: the version number or hash of the consent notice that
          was displayed at the time. If you update your cookie list, that increments the version and
          requires re-consent from users.
        </li>
        <li>
          <strong>Choices recorded</strong>: which categories were accepted and which were rejected
          — not just &ldquo;consent given,&rdquo; but the granular choices.
        </li>
        <li>
          <strong>User agent</strong>: the browser and device string, to confirm the consent came
          from a real browser session.
        </li>
        <li>
          <strong>IP address (hashed or truncated)</strong>: the last two octets of the IP address
          or a hash are typically sufficient to demonstrate the geographic origin of consent without
          over-collecting. Storing the full IP is itself a personal data collection that needs to be
          disclosed.
        </li>
      </ul>
      <p>
        Retention period for consent records: keep them for the duration of the consent period plus
        any statute of limitations for regulatory complaints. In practice, most CMPs retain consent
        records for 13 months (aligned with cookie validity periods) to 3 years (aligned with GDPR
        limitation periods in some jurisdictions).
      </p>
      <p>
        Most paid CMP solutions handle consent logging automatically and provide an audit log you can
        export on request. If you are building a custom solution, you need to architect this storage
        into your implementation from the start.
      </p>

      <h2>The Relationship Between Your Consent Banner and Privacy Policy</h2>
      <p>
        The consent banner and the privacy policy are not the same document, but they must be
        consistent with each other and mutually referenced.
      </p>
      <p>
        Your privacy policy should include a dedicated cookies section that:
      </p>
      <ul>
        <li>Lists each cookie category (strictly necessary, functional, analytics, marketing)</li>
        <li>Names the specific cookies or scripts in each category</li>
        <li>States the purpose and retention period of each category</li>
        <li>Explains how users can withdraw or change their consent</li>
        <li>Links to the consent preferences panel (or explains how to reopen it)</li>
      </ul>
      <p>
        Your consent banner should:
      </p>
      <ul>
        <li>Link directly to the privacy policy and/or a dedicated cookie policy</li>
        <li>Reference the same cookie categories described in the privacy policy</li>
        <li>Be updated every time the privacy policy&rsquo;s cookie section is updated</li>
      </ul>
      <p>
        A mismatch between your banner and your privacy policy — for example, the banner mentions
        &ldquo;analytics cookies&rdquo; while the privacy policy does not contain a cookies section —
        is a red flag in a GDPR audit and undermines the validity of any consent you collect. If you
        need to{' '}
        <Link href="/generator/shopify">update your privacy policy</Link> to include a proper cookies
        section, the generator covers this.
      </p>

      <h2>Global Privacy Control (GPC): What It Is and How to Handle It</h2>
      <p>
        The{' '}
        <a href="https://globalprivacycontrol.org/" target="_blank" rel="noopener noreferrer">
          Global Privacy Control
        </a>{' '}
        is a browser signal (a <code>Sec-GPC: 1</code> HTTP header) that tells websites the user
        prefers not to have their data sold or shared. It is supported by Firefox, Brave, DuckDuckGo,
        and several privacy-focused browser extensions.
      </p>
      <p>
        Under the CPRA, honoring GPC is legally required for businesses covered by the CCPA. The
        California Attorney General&rsquo;s first enforcement sweep explicitly included GPC
        non-compliance. For EU stores, the EDPB has not issued binding guidance making GPC mandatory
        as a GDPR consent signal, but several DPAs have encouraged treating it as such.
      </p>
      <p>
        In practice, handling GPC means:
      </p>
      <ul>
        <li>
          Detecting the <code>Sec-GPC: 1</code> header server-side or the{' '}
          <code>navigator.globalPrivacyControl</code> property client-side.
        </li>
        <li>
          If GPC is set, automatically applying a &ldquo;do not sell or share&rdquo; opt-out for
          California visitors without requiring them to click a banner.
        </li>
        <li>
          For EU visitors with GPC set, the guidance is less settled — some CMPs treat it as a
          signal to default to reject-all, others treat it as informational only.
        </li>
      </ul>
      <p>
        Most major CMPs (OneTrust, CookieYes, Pandectes) have GPC detection built in. If you are
        using a lightweight custom solution, you will need to add this detection manually.
      </p>

      <h2>Shopify and WooCommerce: Platform Options for Consent Management</h2>
      <p>
        Both major ecommerce platforms have options for implementing a consent banner, ranging from
        built-in tools to dedicated apps.
      </p>

      <h3>Shopify</h3>
      <p>
        Shopify introduced the{' '}
        <a
          href="https://shopify.dev/docs/api/customer-privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Customer Privacy API
        </a>{' '}
        as the platform&rsquo;s native consent mechanism. It provides a JavaScript API that lets
        theme code check whether a visitor has consented to analytics or marketing cookies, and it
        integrates with Shopify&rsquo;s built-in consent banner (available in themes that support it).
      </p>
      <p>
        Shopify&rsquo;s built-in banner limitations:
      </p>
      <ul>
        <li>It covers Shopify&rsquo;s own analytics and the categories it recognizes — it does not automatically block third-party scripts added via the theme or apps.</li>
        <li>Consent records are stored in Shopify&rsquo;s infrastructure but are not easily exportable for audit purposes.</li>
        <li>Category-level granularity is basic compared to dedicated CMPs.</li>
      </ul>
      <p>
        Dedicated consent apps on Shopify:
      </p>
      <ul>
        <li>
          <strong>Pandectes GDPR Compliance</strong>: deep Shopify integration, Customer Privacy API
          support, auto-scan of installed apps, consent logging, GPC detection, geo-targeting for
          EU vs California variants.
        </li>
        <li>
          <strong>Consentmo GDPR Compliance</strong>: similar feature set, popular for stores with
          heavy Klaviyo and Meta Pixel usage, includes a cookie policy generator.
        </li>
        <li>
          <strong>Enzuzo</strong>: covers consent banner, privacy policy generator, and DSAR (data
          subject access request) management in one app.
        </li>
      </ul>

      <h3>WooCommerce</h3>
      <p>
        WooCommerce runs on WordPress, which gives you a wider range of plugin options and more
        control over script blocking.
      </p>
      <ul>
        <li>
          <strong>CookieYes</strong>: the most widely used CMP on WordPress, auto-scans cookies,
          generates a cookie policy, blocks scripts by category, and handles GPC. Free tier available.
        </li>
        <li>
          <strong>Complianz</strong>: privacy-first CMP, handles GDPR, CCPA, and other regulations
          (PIPEDA, LGPD), geo-targeted banners, and direct WooCommerce integration for checkout
          consent.
        </li>
        <li>
          <strong>Borlabs Cookie</strong>: developer-friendly, supports content blocker for embedded
          YouTube/Google Maps, precise script blocking via a tag-based system.
        </li>
        <li>
          <strong>OneTrust / TrustArc</strong>: enterprise-grade options if you manage multiple
          stores or need centralized consent records across domains.
        </li>
      </ul>
      <p>
        Whichever plugin you use, make sure it integrates with your tag manager (Google Tag Manager
        or Shopify&rsquo;s Custom Pixels) so that marketing scripts are blocked server-side in GTM
        until consent is granted — not just hidden in the UI.
      </p>

      <h2>6-Step Banner Implementation Runbook</h2>
      <p>
        This is the sequence to follow when setting up a consent banner from scratch on an ecommerce
        store:
      </p>
      <ol>
        <li>
          <strong>Audit your cookies</strong>: run your store URL through a cookie scanner (most CMPs
          have one built in, or use tools like cookieserve.com or the CookieYes scanner) to get a
          full list of cookies currently set.
        </li>
        <li>
          <strong>Categorize each cookie</strong>: map every cookie to strictly necessary, functional,
          analytics, or marketing. Resolve any scripts that are currently loading without consent.
        </li>
        <li>
          <strong>Install and configure a CMP</strong>: install your chosen consent app or plugin,
          set up the cookie categories based on your audit, configure the banner text and button
          labels, and enable GPC detection.
        </li>
        <li>
          <strong>Update your privacy policy</strong>: make sure the cookies section of your{' '}
          <Link href="/generator/shopify">privacy policy</Link> matches the categories and scripts
          in your banner. Add a link from the cookies section to the consent preferences panel.
        </li>
        <li>
          <strong>Test the blocking</strong>: open your store in a private browser window, reject all
          cookies, and verify in the browser dev tools (Application → Cookies) that no marketing or
          analytics cookies are set. Then accept and verify they fire correctly.
        </li>
        <li>
          <strong>Add the &ldquo;Do Not Sell&rdquo; footer link</strong>: add a &ldquo;Do Not Sell or
          Share My Personal Information&rdquo; link to your store footer pointing to your opt-out
          flow or the consent preferences panel. This is required for California visitors regardless
          of whether they triggered the GDPR banner.
        </li>
      </ol>

      <h2>5 Common Consent Banner Mistakes</h2>
      <ol>
        <li>
          <strong>Making the reject button visually smaller or less prominent than accept</strong>:
          this is the single most-fined dark pattern in EU enforcement. Accept and reject must have
          identical visual weight — same font size, same button style, same placement level.
        </li>
        <li>
          <strong>Discarding consent records</strong>: if you cannot prove a specific visitor
          consented to analytics cookies on a specific date, you cannot legally defend that data
          collection. Log consent records and retain them for at least 13 months.
        </li>
        <li>
          <strong>Classifying analytics as strictly necessary</strong>: Google Analytics, Meta Pixel,
          Hotjar, and Shopify behavioral analytics are not strictly necessary. Running them before
          consent is a GDPR violation. The French CNIL alone issued €300 million+ in fines for this
          between 2022 and 2024.
        </li>
        <li>
          <strong>Not updating the privacy policy when adding a new script</strong>: every time you
          add a tracking pixel, install a new app, or change analytics providers, the cookies section
          of your privacy policy needs to be updated — and if the change is material, you need to
          re-trigger consent for existing visitors.
        </li>
        <li>
          <strong>Not providing a way to withdraw consent</strong>: consent must be as easy to
          withdraw as it is to give. A footer link that reopens the consent panel is the minimum. If
          a visitor cannot find a way to change their cookie preferences after dismissing the banner,
          you are non-compliant.
        </li>
      </ol>

      <h2>Compliance Checklist: 12-Point Banner Audit</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse border border-border-subtle">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="border border-border-subtle p-3 text-left">#</th>
              <th className="border border-border-subtle p-3 text-left">Requirement</th>
              <th className="border border-border-subtle p-3 text-left">Pass Condition</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border-subtle p-3">1</td>
              <td className="border border-border-subtle p-3">Banner appears before non-essential cookies are set</td>
              <td className="border border-border-subtle p-3">No <code>_ga</code>, <code>_fbp</code>, or marketing cookies in browser before accept</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">2</td>
              <td className="border border-border-subtle p-3">Accept and reject buttons equally prominent</td>
              <td className="border border-border-subtle p-3">Same font size, same visual weight, same level in hierarchy</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">3</td>
              <td className="border border-border-subtle p-3">No pre-ticked boxes for non-essential categories</td>
              <td className="border border-border-subtle p-3">Analytics and marketing toggles default to off</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">4</td>
              <td className="border border-border-subtle p-3">Cookie wall absent</td>
              <td className="border border-border-subtle p-3">Visitor can browse and purchase after rejecting all cookies</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">5</td>
              <td className="border border-border-subtle p-3">Link to privacy/cookie policy in banner</td>
              <td className="border border-border-subtle p-3">Clickable link present without dismissing banner</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">6</td>
              <td className="border border-border-subtle p-3">Withdraw consent accessible from footer</td>
              <td className="border border-border-subtle p-3">Footer link or icon reopens consent preferences</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">7</td>
              <td className="border border-border-subtle p-3">GPC signal detected and honored</td>
              <td className="border border-border-subtle p-3">Brave browser with GPC on triggers opt-out automatically</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">8</td>
              <td className="border border-border-subtle p-3">Consent records logged</td>
              <td className="border border-border-subtle p-3">CMP audit log shows timestamp, version, choices per session</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">9</td>
              <td className="border border-border-subtle p-3">&ldquo;Do Not Sell or Share&rdquo; link in footer</td>
              <td className="border border-border-subtle p-3">Link present in footer, visible without scrolling on mobile</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">10</td>
              <td className="border border-border-subtle p-3">Privacy policy cookies section up to date</td>
              <td className="border border-border-subtle p-3">Policy lists same categories and scripts as banner</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">11</td>
              <td className="border border-border-subtle p-3">Banner version increments on cookie list change</td>
              <td className="border border-border-subtle p-3">Adding a new pixel triggers re-consent for existing visitors</td>
            </tr>
            <tr>
              <td className="border border-border-subtle p-3">12</td>
              <td className="border border-border-subtle p-3">Consent records retained for minimum 13 months</td>
              <td className="border border-border-subtle p-3">CMP retention settings configured, not set to session-only</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Frequently Asked Questions</h2>
      <p>
        <strong>Do I need a consent banner if I only use Shopify&rsquo;s built-in analytics?</strong>
        <br />
        Shopify Analytics sets cookies (<code>_shopify_s</code>, <code>_shopify_y</code>) that track
        behavioral data across sessions. Under strict GDPR interpretation, these require consent.
        Shopify&rsquo;s Customer Privacy API handles this if your theme has the banner enabled.
        Verify in your theme settings that the consent banner is active and that analytics are
        blocked until accepted.
      </p>
      <p>
        <strong>How often do I need to re-ask for consent?</strong>
        <br />
        There is no fixed legal interval, but consent records expire when the consent cookie does —
        typically 12 to 13 months. You must also re-ask if you materially change your cookie
        practices (add new tracking scripts, change analytics providers) or update your banner to a
        new version. The re-consent banner should clearly state what has changed.
      </p>
      <p>
        <strong>Can I use Google Consent Mode instead of a full CMP?</strong>
        <br />
        Google Consent Mode v2 is a signal layer that tells Google tags how to behave based on
        consent status. It is not a substitute for a consent management platform. You still need a
        compliant banner that collects and records consent — Consent Mode simply routes the signals
        from your CMP to Google&rsquo;s tags. Using Consent Mode without a proper banner does not
        satisfy the GDPR.
      </p>
      <p>
        <strong>What about server-side tracking — does it bypass consent requirements?</strong>
        <br />
        Server-side tracking (sending events from your server to GA4, Meta CAPI, or TikTok Events
        API) does not bypass consent requirements. Data collected before consent is given still
        cannot be sent to these platforms. A proper server-side implementation should only fire
        events after client-side consent is confirmed and passed as a parameter to the server.
      </p>

      <hr className="my-8 border-border-subtle" />
      <p className="text-text-muted">
        Your consent banner and privacy policy need to match. If you need to update your{' '}
        <Link href="/generator/shopify">Shopify privacy policy</Link> to include a proper cookies
        section, or generate a fresh policy that covers your current tracking stack, the generator
        handles it in seconds — no login required. Also read our{' '}
        <Link href="/blog/gdpr-compliance-small-ecommerce">
          GDPR compliance guide for small ecommerce stores
        </Link>{' '}
        for the broader compliance picture.
      </p>
    </BlogArticleLayout>
  );
}

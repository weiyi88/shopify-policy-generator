import LegalPageLayout from '@/app/components/LegalPageLayout';

export const runtime = 'edge';

export const metadata = {
  title: 'Cookie Policy',
  description: 'Cookie Policy for shopifypolicy.com — how we use cookies and tracking technologies.',
  alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout title="Cookie Policy" lastUpdated="June 18, 2026" breadcrumbLabel="Cookie Policy" breadcrumbHref="/cookies">
      <p>
        This Cookie Policy explains how <strong>shopifypolicy.com</strong> uses cookies and similar
        technologies when you visit our website. By continuing to use our website, you consent to the use
        of cookies as described below.
      </p>

      <h2>1. What Are Cookies?</h2>
      <p>
        Cookies are small text files placed on your device when you visit a website. They help the website
        remember your preferences, improve performance, and provide analytics and advertising functionality.
      </p>

      <h2>2. Types of Cookies We Use</h2>

      <h3>Essential Cookies</h3>
      <p>These cookies are necessary for the website to function properly and cannot be disabled.</p>
      <ul>
        <li>
          <strong>Purpose:</strong> Enable core functionality such as page navigation and secure access
        </li>
        <li>
          <strong>Duration:</strong> Session
        </li>
        <li>
          <strong>Consent:</strong> Not required (essential for operation)
        </li>
      </ul>

      <h3>Analytics Cookies</h3>
      <p>
        These cookies help us understand how visitors interact with our website so we can improve the
        experience.
      </p>
      <ul>
        <li>
          <strong>Purpose:</strong> Collect anonymous usage data (pages visited, time on site, bounce rate)
        </li>
        <li>
          <strong>Duration:</strong> Up to 2 years
        </li>
        <li>
          <strong>Consent:</strong> Can be opted out via browser settings or cookie consent tools
        </li>
      </ul>

      <h3>Advertising Cookies</h3>
      <p>
        These cookies are used by our advertising partners (Google AdSense, if enabled in the future) to deliver
        relevant ads and measure advertising effectiveness.
      </p>
      <ul>
        <li>
          <strong>Purpose:</strong> Serve personalized or retargeted advertisements, measure ad performance
        </li>
        <li>
          <strong>Duration:</strong> Up to 13 months
        </li>
        <li>
          <strong>Third Parties:</strong> Google AdSense and its demand partners
        </li>
        <li>
          <strong>Consent:</strong> Can be opted out via browser settings or{' '}
          <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer">
            Your Ad Choices
          </a>{' '}
          /{' '}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
            Google Ad Settings
          </a>
        </li>
      </ul>

      <h2>3. Specific Cookies</h2>

      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr className="border-b border-border-subtle text-left">
            <th className="py-2 pr-4 font-semibold text-on-surface">Cookie</th>
            <th className="py-2 pr-4 font-semibold text-on-surface">Category</th>
            <th className="py-2 pr-4 font-semibold text-on-surface">Purpose</th>
            <th className="py-2 font-semibold text-on-surface">Duration</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border-subtle">
            <td className="py-2 pr-4 text-on-surface-variant">__cf_bm</td>
            <td className="py-2 pr-4 text-on-surface-variant">Essential</td>
            <td className="py-2 pr-4 text-on-surface-variant">Cloudflare bot protection</td>
            <td className="py-2 text-on-surface-variant">30 min</td>
          </tr>
          <tr className="border-b border-border-subtle">
            <td className="py-2 pr-4 text-on-surface-variant">_ga / _ga_*</td>
            <td className="py-2 pr-4 text-on-surface-variant">Analytics</td>
            <td className="py-2 pr-4 text-on-surface-variant">Google Analytics tracking</td>
            <td className="py-2 text-on-surface-variant">2 years</td>
          </tr>
          <tr className="border-b border-border-subtle">
            <td className="py-2 pr-4 text-on-surface-variant">__gads / __gpi</td>
            <td className="py-2 pr-4 text-on-surface-variant">Advertising</td>
            <td className="py-2 pr-4 text-on-surface-variant">Google AdSense targeting</td>
            <td className="py-2 text-on-surface-variant">13 months</td>
          </tr>
        </tbody>
      </table>

      <h2>4. Similar Technologies</h2>
      <p>In addition to cookies, we may use:</p>
      <ul>
        <li>
          <strong>Local Storage:</strong> To save your preferences (e.g., previously entered form data)
          within your browser
        </li>
        <li>
          <strong>Pixel Tags / Web Beacons:</strong> Small graphic images used by ad partners to track ad
          impressions and conversions
        </li>
        <li>
          <strong>Device Fingerprinting:</strong> May be used by ad networks for fraud prevention and
          personalization
        </li>
      </ul>

      <h2>5. Third-Party Advertising</h2>
      <p>
        Our advertising partners may set and access cookies on your device when you visit our website.
        These third-party cookies are governed by the respective partner&apos;s privacy policy:
      </p>
      <ul>
        <li>
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google Privacy Policy
          </a>
        </li>
      </ul>

      <h2>6. Your Choices</h2>
      <p>You can manage or disable cookies through:</p>
      <ul>
        <li>
          <strong>Browser settings:</strong> Most browsers allow you to block or delete cookies. See your
          browser&apos;s help documentation for instructions.
        </li>
        <li>
          <strong>Opt-out tools:</strong>{' '}
          <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer">
            Digital Advertising Alliance Opt-Out
          </a>{' '}
          or{' '}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">
            Google Ad Settings
          </a>
        </li>
        <li>
          <strong>Do Not Track:</strong> If your browser sends a DNT signal, we will attempt to honor it
          for first-party analytics.
        </li>
      </ul>
      <p>
        Please note that disabling cookies may affect the functionality of our website and limit your
        ability to use certain features.
      </p>

      <h2>7. GDPR &amp; CCPA Compliance</h2>
      <ul>
        <li>
          <strong>EU/EEA Users:</strong> Under GDPR, you have the right to withdraw consent for
          non-essential cookies at any time. We provide a cookie consent mechanism to manage your
          preferences.
        </li>
        <li>
          <strong>California Users:</strong> Under CCPA, you have the right to opt out of the
          &quot;sale&quot; or &quot;sharing&quot; of your personal information for advertising purposes.
          Use the opt-out tools listed above.
        </li>
      </ul>

      <h2>8. Changes to This Policy</h2>
      <p>
        We may update this Cookie Policy periodically. Changes become effective upon posting. The
        &quot;Last updated&quot; date at the top reflects the most recent revision.
      </p>

      <h2>9. Contact</h2>
      <p>
        For questions about our use of cookies, please reach out via our{' '}
        <a href="https://x.com/Aring70652619" target="_blank" rel="noopener noreferrer">
          X (Twitter) account
        </a>
        .
      </p>
    </LegalPageLayout>
  );
}

import LegalPageLayout from '@/app/components/LegalPageLayout';

export const runtime = 'edge';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for shopifypolicy.com — how we collect, use, and protect your information.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="June 18, 2026" breadcrumbLabel="Privacy Policy" breadcrumbHref="/privacy">
      <p>
        At <strong>shopifypolicy.com</strong> (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), we are
        committed to protecting your privacy. This Privacy Policy explains how we collect, use, and share
        information when you visit and use our website.
      </p>

      <h2>1. Information We Collect</h2>

      <h3>Information You Provide</h3>
      <p>
        When using our Policy Generator, you may enter business information such as your store name,
        website URL, and support email. This information is processed <strong>entirely in your browser</strong>{' '}
        and is <strong>never sent to or stored on our servers</strong>. We do not have access to the content
        you generate.
      </p>

      <h3>Automatically Collected Information</h3>
      <p>When you visit our website, we may automatically collect:</p>
      <ul>
        <li>IP address and approximate geographic location</li>
        <li>Browser type, device type, and operating system</li>
        <li>Pages visited, time spent, and referral source</li>
        <li>Cookies and similar tracking technologies (see our Cookie Policy)</li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use automatically collected information to:</p>
      <ul>
        <li>Operate and maintain our website</li>
        <li>Improve user experience and website functionality</li>
        <li>Analyze usage patterns and trends (anonymized)</li>
        <li>Serve relevant advertisements through third-party ad networks</li>
        <li>Detect and prevent abuse or security threats</li>
      </ul>

      <h2>3. Third-Party Services</h2>

      <h3>Advertising Partners</h3>
      <p>
        We work with third-party advertising partners, including{' '}
        <strong>Google AdSense</strong>, to display ads on our website. Third-party vendors, including
        Google, may use cookies and similar technologies to serve ads based on your prior visits to this
        or other websites. For more details, see our <a href="/cookies">Cookie Policy</a>.
      </p>
      <p>
        You can opt out of personalized advertising by visiting{' '}
        <a
          href="https://adssettings.google.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google Ads Settings
        </a>
        . To opt out of personalized ads from many companies, you may also visit{' '}
        <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
          www.aboutads.info
        </a>
        .
      </p>

      <h3>Affiliate Links</h3>
      <p>
        Our website contains affiliate links to third-party platforms (e.g., Shopify, Hostinger). When you
        click these links and make a purchase, we may earn a commission at no additional cost to you. This
        does not affect our recommendations.
      </p>

      <h3>AI-Powered Generation (Optional)</h3>
      <p>
        When AI-assisted policy generation is enabled, the information you enter may be sent to a
        third-party AI provider (e.g., OpenAI or Anthropic) for processing. We recommend reviewing
        generated content before use. If you prefer not to use AI generation, the local template generator
        processes everything in your browser with no external data transmission.
      </p>

      <h2>4. Data Retention</h2>
      <p>
        We do not store the policy content you generate. Since all generation happens client-side (unless
        AI-assisted mode is used), your data remains on your device. Server access logs are retained for up
        to 90 days for security and analytics purposes.
      </p>

      <h2>5. Your Rights</h2>
      <p>Depending on your jurisdiction, you may have the following rights:</p>
      <ul>
        <li>
          <strong>GDPR (EU/EEA):</strong> Right to access, rectify, erase, restrict processing, data
          portability, and object to processing.
        </li>
        <li>
          <strong>CCPA (California):</strong> Right to know, delete, opt-out of sale/sharing, and
          non-discrimination.
        </li>
        <li>
          <strong>Other Regions:</strong> Similar rights may apply under your local data protection laws.
        </li>
      </ul>
      <p>
        To exercise any of these rights, please contact us via our{' '}
        <a href="https://x.com/Aring70652619" target="_blank" rel="noopener noreferrer">
          X (Twitter) account
        </a>
        .
      </p>

      <h2>6. Cookies</h2>
      <p>
        We use cookies and similar tracking technologies. For detailed information about the cookies we use
        and how to manage them, please see our <a href="/cookies">Cookie Policy</a>.
      </p>

      <h2>7. Security</h2>
      <p>
        We implement reasonable security measures to protect information transmitted through our website.
        However, no method of internet transmission or electronic storage is 100% secure, and we cannot
        guarantee absolute security.
      </p>

      <h2>8. Children&apos;s Privacy</h2>
      <p>
        Our website is not directed to children under 16. We do not knowingly collect personal information
        from children. If you believe we have inadvertently collected such information, please contact us so
        we can promptly remove it.
      </p>

      <h2>9. International Data Transfers</h2>
      <p>
        Your information may be transferred to and processed in countries other than your own. We ensure
        appropriate safeguards are in place for such transfers in compliance with applicable data protection
        laws.
      </p>

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. The &quot;Last updated&quot; date at the top
        of this page indicates when the most recent changes were made. We encourage you to review this
        policy periodically.
      </p>

      <h2>11. Contact Us</h2>
      <p>
        If you have questions about this Privacy Policy or our data practices, please reach out via our{' '}
        <a href="https://x.com/Aring70652619" target="_blank" rel="noopener noreferrer">
          X (Twitter) account
        </a>
        .
      </p>
    </LegalPageLayout>
  );
}

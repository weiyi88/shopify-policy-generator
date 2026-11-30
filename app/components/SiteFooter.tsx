// ─── Site Footer ──────────────────────────────────────────────────────────────
// Shared footer with internal links to all platform pages and legal pages.
// Extracted from PolicyGenerator to keep footer consistent across routes (DRY)
// and to propagate internal link equity to every platform landing.

import Link from 'next/link';
import { PLATFORMS, PLATFORM_IDS } from '@/app/lib/platforms';

// Free tools network — keyword anchors to our utility sites
const FREE_TOOLS = [
  { label: 'Coin Flip Simulator', href: 'https://coinflipsim.top' },
  { label: 'Water Intake Calculator', href: 'https://waterintakecalc.top' },
  { label: 'Tally Counter', href: 'https://clicktally.top' },
  { label: 'Case Converter', href: 'https://casecraft.top' },
  { label: 'Cursive Text', href: 'https://cursivetext.top' },
  { label: 'Emoji Combos', href: 'https://comboemoji.top' },
  { label: 'Unit Converter', href: 'https://convertplus.top' },
  { label: 'Name Generator', href: 'https://randomnames.top' },
  { label: 'Online Timer', href: 'https://quicktimer.top' },
  { label: 'Age Calculator', href: 'https://dobcalc.top' },
  { label: 'Decimal Time', href: 'https://decimaltime.xyz' },
  { label: 'Color Dice', href: 'https://colordice.xyz' },
  { label: 'Image Resize', href: 'https://resizekb.xyz' },
  { label: 'Robot Voice', href: 'https://robotvoice.top' },
  { label: 'AVIF to JPG', href: 'https://aviftojpg.top' },
];

interface SiteFooterProps {
  /** Optional platform label to show in the copyright line, e.g. "Shopify". */
  platformLabel?: string;
}

export default function SiteFooter({ platformLabel }: SiteFooterProps) {
  return (
    <footer className="w-full py-8 border-t border-border-subtle bg-surface-container-low mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 max-w-container-max mx-auto text-sm">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <Link href="/" className="text-xl font-black text-primary">
            shopifypolicy
          </Link>
          <p className="text-text-muted">
            &copy; 2026 shopifypolicy. All rights reserved.
            {platformLabel ? ` Built for ${platformLabel} Merchants.` : ''}
          </p>
        </div>

        {/* Platform links — internal link equity to every landing */}
        <div className="flex flex-col gap-2">
          <span className="font-semibold text-on-surface">Policy Generators</span>
          {PLATFORM_IDS.map((id) => (
            <Link
              key={id}
              href={`/generator/${id}`}
              className="text-text-muted hover:text-primary hover:underline transition-all"
            >
              {PLATFORMS[id].label}
            </Link>
          ))}
          <Link href="/about" className="text-text-muted hover:text-primary hover:underline transition-all">
            About
          </Link>
          <Link
            href="/shipping-policy-generator"
            className="text-text-muted hover:text-primary hover:underline transition-all"
          >
            Shipping Policy Generator
          </Link>
          <Link
            href="/privacy-policy-generator"
            className="text-text-muted hover:text-primary hover:underline transition-all"
          >
            Privacy Policy Generator
          </Link>
          <Link href="/blog" className="text-text-muted hover:text-primary hover:underline transition-all">
            Blog
          </Link>
        </div>

        {/* Legal links */}
        <div className="flex flex-col gap-2 md:items-end">
          <span className="font-semibold text-on-surface">Legal</span>
          <Link href="/privacy" className="text-text-muted hover:text-primary hover:underline transition-all">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-text-muted hover:text-primary hover:underline transition-all">
            Terms of Service
          </Link>
          <Link href="/cookies" className="text-text-muted hover:text-primary hover:underline transition-all">
            Cookie Policy
          </Link>
          <Link href="/contact" className="text-text-muted hover:text-primary hover:underline transition-all">
            Contact
          </Link>
        </div>

        {/* Network — cross-site link equity */}
        <div className="flex flex-col gap-2 md:items-end">
          <span className="font-semibold text-on-surface">Our Products</span>
          <a
            href="https://mail10m.com"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="text-text-muted hover:text-primary hover:underline transition-all"
          >
            Mail10M — Temp Mail
          </a>
          <a
            href="https://kipoplay.com"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="text-text-muted hover:text-primary hover:underline transition-all"
          >
            KipoPlay — Free Online Games
          </a>
        </div>

        {/* Free tools — cross-site link equity */}
        <div className="flex flex-col gap-2 md:col-span-full md:items-start">
          <span className="font-semibold text-on-surface">Free Tools</span>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {FREE_TOOLS.map((tool) => (
              <a
                key={tool.href}
                href={tool.href}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-text-muted hover:text-primary hover:underline transition-all"
              >
                {tool.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

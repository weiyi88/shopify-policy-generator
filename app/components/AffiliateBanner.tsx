'use client';

// ─── Affiliate Banner ─────────────────────────────────────────────────────────
// Renders the platform-aware affiliate banner at the bottom of the preview card.
// Switches headline, subtitle, CTA, and link based on the current platform.

import type { PlatformConfig } from '@/app/lib/platforms';

interface AffiliateBannerProps {
  platform: PlatformConfig;
}

export default function AffiliateBanner({ platform }: AffiliateBannerProps) {
  return (
    <div className="bg-gradient-to-r from-[#1e1b4b] to-slate-900 p-4 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
      <div>
        <p className="font-semibold text-sm text-white">{platform.affiliateLabel}</p>
        <p className="text-xs text-slate-300">{platform.affiliateSub}</p>
      </div>
      <a
        href={platform.affiliateUrl}
        target="_blank"
        rel={platform.affiliateRel}
        className="bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-100 transition-colors whitespace-nowrap"
      >
        {platform.affiliateCta}
      </a>
    </div>
  );
}

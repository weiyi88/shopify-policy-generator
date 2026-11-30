'use client';

// ─── Policy Generator (Orchestrator) ──────────────────────────────────────────
// Top-level SPA component that composes StoreInfoForm, PolicyPreview,
// SiteHeader, FaqSection, and ad slots. Owns the generation state machine.

import { useState, useEffect } from 'react';
import SiteHeader from '@/app/components/SiteHeader';
import StoreInfoForm from '@/app/components/StoreInfoForm';
import PolicyPreview from '@/app/components/PolicyPreview';
import FaqSection from '@/app/components/FaqSection';
import {
  generatePrivacyPolicy,
  generateRefundPolicy,
  generateToS,
  type StoreInfo,
} from '@/app/lib/policies';
import { AGENT_ENABLED, generatePolicyViaAgent } from '@/app/lib/agent';
import type { PlatformConfig } from '@/app/lib/platforms';
import { PLATFORMS } from '@/app/lib/platforms';
import SiteFooter from '@/app/components/SiteFooter';

// BreadcrumbList structured data for the platform landing.
// Home > {Platform} Policy Generator — helps Google understand site hierarchy.
function BreadcrumbSchema({ platformLabel }: { platformLabel: string }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://shopifypolicy.com' },
      {
        '@type': 'ListItem',
        position: 2,
        name: `${platformLabel} Policy Generator`,
        item: `https://shopifypolicy.com/generator/${
          platformLabel.toLowerCase() === 'custom site' ? 'custom-site' : platformLabel.toLowerCase()
        }`,
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ─── Types ────────────────────────────────────────────────────────────────────

type TabType = 'privacy' | 'refund' | 'tos';
type ViewState = 'default' | 'loading' | 'generated';

// ─── Component ────────────────────────────────────────────────────────────────

interface PolicyGeneratorProps {
  platformId?: string;
}

export default function PolicyGenerator({ platformId = 'shopify' }: PolicyGeneratorProps) {
  const platform: PlatformConfig =
    PLATFORMS[platformId as keyof typeof PLATFORMS] ?? PLATFORMS.shopify;

  const [activeTab, setActiveTab] = useState<TabType>('privacy');
  const [viewState, setViewState] = useState<ViewState>('default');
  const [policies, setPolicies] = useState<Record<TabType, string>>({
    privacy: '',
    refund: '',
    tos: '',
  });
  const [storeInfo, setStoreInfo] = useState<StoreInfo>({
    storeName: '',
    storeUrl: '',
    email: '',
    jurisdiction: 'United States (California)',
    returnAddress: '',
  });

  // ── Success Toast ─────────────────────────────────────────────────────────

  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (viewState === 'generated') {
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [viewState]);

  // ── Generate ──────────────────────────────────────────────────────────────

  const handleGenerate = async () => {
    setViewState('loading');

    try {
      if (AGENT_ENABLED) {
        const [privacy, refund, tos] = await Promise.all([
          generatePolicyViaAgent({ type: 'privacy', storeInfo }).then((r) => r.html),
          generatePolicyViaAgent({ type: 'refund', storeInfo }).then((r) => r.html),
          generatePolicyViaAgent({ type: 'tos', storeInfo }).then((r) => r.html),
        ]);
        setPolicies({ privacy, refund, tos });
      } else {
        await new Promise((r) => setTimeout(r, 800)); // UX delay (PRD: 800ms)
        setPolicies({
          privacy: generatePrivacyPolicy(storeInfo),
          refund: generateRefundPolicy(storeInfo),
          tos: generateToS(storeInfo),
        });
      }
    } catch {
      // On failure fall back to local templates silently.
      setPolicies({
        privacy: generatePrivacyPolicy(storeInfo),
        refund: generateRefundPolicy(storeInfo),
        tos: generateToS(storeInfo),
      });
    }

    setViewState('generated');
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="flex flex-col min-h-screen">
      <BreadcrumbSchema platformLabel={platform.label} />
      <SiteHeader />

      {/* Success Toast */}
      {showToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
          <div className="bg-green-50 border border-green-200 text-green-800 px-5 py-3 rounded-lg shadow-lg flex items-center gap-2 text-sm font-medium">
            <span className="text-base">✨</span>
            Policy Generated Successfully
          </div>
        </div>
      )}

      <main className="flex-grow pt-24 pb-12">
        {/* Three-column layout: left sticky ad | content | right sticky ad.
            Side ads only render on xl+ (≥1280px) where page gutters exist. */}
        <div className="mx-auto flex w-full max-w-[1600px] items-start gap-6 px-4">

          {/* Center content column */}
          <div className="min-w-0 flex-1">

            {/* Hero */}
            <div className="max-w-4xl mx-auto mb-12 text-center">
              <h1 className="text-5xl md:text-6xl font-black text-primary mb-4 leading-tight tracking-tight">
                {platform.title}
              </h1>
              <p className="text-base text-text-muted max-w-2xl mx-auto leading-relaxed">
                {platform.description}
              </p>
            </div>

            {/* Main Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
              <div className="lg:col-span-5">
                <StoreInfoForm
                  storeInfo={storeInfo}
                  onStoreInfoChange={setStoreInfo}
                  onGenerate={handleGenerate}
                  isLoading={viewState === 'loading'}
                />
              </div>
              <PolicyPreview
                viewState={viewState}
                activeTab={activeTab}
                policies={policies}
                platform={platform}
                onTabChange={setActiveTab}
              />
            </div>


            {/* SEO & FAQ */}
            <FaqSection platform={platform} />

            {/* Cross-platform links */}
            <div className="max-w-4xl mx-auto mt-8 p-6 bg-surface rounded-xl border border-border">
              <h2 className="text-xl font-bold text-primary mb-4">Other Policy Generators</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.values(PLATFORMS)
                  .filter((p) => p.id !== platform.id)
                  .map((p) => (
                    <a
                      key={p.id}
                      href={`/generator/${p.id}`}
                      className="block px-4 py-3 text-center text-sm font-medium text-primary border border-border rounded-lg hover:bg-primary hover:text-white transition-colors"
                    >
                      {p.label}
                    </a>
                  ))}
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* Footer */}
      <SiteFooter platformLabel={platform.label} />
    </div>
  );
}

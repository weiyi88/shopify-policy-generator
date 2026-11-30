'use client';

// ─── Policy Preview ───────────────────────────────────────────────────────────
// Right-column preview card with 3-state machine (default → loading → generated),
// tabs, copy, and download actions.

import { useRef, useState } from 'react';
import { Shield, Copy, Check, Download, ChevronDown } from 'lucide-react';
import AffiliateBanner from '@/app/components/AffiliateBanner';
import {
  downloadAsHtml,
  downloadAsTxt,
  downloadAsPdf,
  type PolicyFileType,
} from '@/app/lib/download';
import type { PlatformConfig } from '@/app/lib/platforms';

type TabType = 'privacy' | 'refund' | 'tos';
type ViewState = 'default' | 'loading' | 'generated';

const TABS: { id: TabType; label: string }[] = [
  { id: 'privacy', label: 'Privacy' },
  { id: 'refund', label: 'Refund' },
  { id: 'tos', label: 'ToS' },
];

const TAB_WIDTH = 80;

const FILE_LABELS: Record<TabType, string> = {
  privacy: 'privacy-policy.html',
  refund: 'refund-policy.html',
  tos: 'terms-of-service.html',
};

interface PolicyPreviewProps {
  viewState: ViewState;
  activeTab: TabType;
  policies: Record<TabType, string>;
  platform: PlatformConfig;
  onTabChange: (tab: TabType) => void;
}

export default function PolicyPreview({
  viewState,
  activeTab,
  policies,
  platform,
  onTabChange,
}: PolicyPreviewProps) {
  const [copied, setCopied] = useState(false);
  const [downloadMenuOpen, setDownloadMenuOpen] = useState(false);
  const generatedRef = useRef<HTMLDivElement>(null);
  const activeTabIndex = TABS.findIndex((t) => t.id === activeTab);

  // ── Copy ──────────────────────────────────────────────────────────────────

  const handleCopy = async () => {
    const content = policies[activeTab];
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      // clipboard API unavailable
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ── Download ──────────────────────────────────────────────────────────────

  const handleDownload = (format: 'html' | 'txt' | 'pdf') => {
    const content = policies[activeTab];
    if (!content) return;
    setDownloadMenuOpen(false);

    const type = activeTab as PolicyFileType;
    if (format === 'html') downloadAsHtml(content, type);
    if (format === 'txt') downloadAsTxt(content, type);
    if (format === 'pdf') downloadAsPdf(content, type);
  };

  return (
    <div className="lg:col-span-7 flex flex-col">
      {/* Tabs */}
      <div className="flex items-center mb-4 bg-surface-container-low p-1 rounded-lg border border-border-subtle self-start relative">
        <div
          className="absolute h-8 bg-white border border-border-subtle rounded-md shadow-sm tab-indicator pointer-events-none"
          style={{
            width: `${TAB_WIDTH}px`,
            left: '4px',
            transform: `translateX(${activeTabIndex * TAB_WIDTH}px)`,
          }}
        />
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="relative z-10 px-4 py-1.5 text-sm font-medium transition-colors rounded-md"
            style={{ width: `${TAB_WIDTH}px` }}
          >
            <span className={activeTab === tab.id ? 'text-primary' : 'text-text-muted'}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Display Card */}
      <div
        className="bg-white border border-border-subtle rounded-xl shadow-sm flex flex-col overflow-hidden"
        style={{ height: '540px' }}
      >
        {/* Preview Header */}
        {viewState === 'generated' && (
          <div className="h-12 border-b border-border-subtle bg-surface flex items-center justify-between px-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-linear-lime" />
              <span className="text-xs font-medium text-primary">{FILE_LABELS[activeTab]}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-accent-indigo-light text-secondary px-2 py-0.5 rounded text-xs font-medium border border-secondary/20">
                Ready to Use
              </span>

              {/* Copy */}
              <button
                onClick={handleCopy}
                className="text-text-muted hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-medium px-2 py-1 rounded hover:bg-surface-container"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-green-600" />
                    <span className="text-green-600 text-xs">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span className="text-xs">Copy</span>
                  </>
                )}
              </button>

              {/* Download dropdown */}
              <div className="relative">
                <button
                  onClick={() => setDownloadMenuOpen(!downloadMenuOpen)}
                  className="flex items-center gap-1 text-text-muted hover:text-primary transition-colors text-xs font-medium px-2 py-1 rounded hover:bg-surface-container border border-border-subtle"
                >
                  <Download size={14} />
                  <span>Download</span>
                  <ChevronDown
                    size={12}
                    className={`transition-transform ${downloadMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {downloadMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setDownloadMenuOpen(false)}
                    />
                    <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-border-subtle rounded-lg shadow-lg z-20 overflow-hidden">
                      {[
                        { format: 'html' as const, label: 'Download .html' },
                        { format: 'txt' as const, label: 'Download .txt' },
                        { format: 'pdf' as const, label: 'Download .pdf' },
                      ].map(({ format, label }) => (
                        <button
                          key={format}
                          onClick={() => handleDownload(format)}
                          className="w-full text-left px-3 py-2 text-xs text-on-surface hover:bg-surface-container transition-colors"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="flex-grow overflow-hidden relative bg-surface">
          {/* Default State */}
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-opacity duration-300 ${
              viewState === 'default' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4 border border-border-subtle">
              <Shield size={28} className="text-text-muted" />
            </div>
            <h3 className="text-lg font-semibold text-primary mb-2">No Policy Generated</h3>
            <p className="text-text-muted max-w-sm mb-8 text-sm leading-relaxed">
              Fill out your store information on the left and click generate to create your
              compliant policies.
            </p>
          </div>

          {/* Loading State */}
          <div
            className={`absolute inset-0 p-6 transition-opacity duration-300 ${
              viewState === 'loading' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="animate-pulse space-y-6">
              <div className="h-6 bg-surface-container-highest rounded w-1/3 mb-8" />
              <div className="space-y-3">
                <div className="h-4 bg-surface-container-high rounded w-full" />
                <div className="h-4 bg-surface-container-high rounded w-full" />
                <div className="h-4 bg-surface-container-high rounded w-5/6" />
              </div>
              <div className="space-y-3 mt-8">
                <div className="h-4 bg-surface-container-high rounded w-full" />
                <div className="h-4 bg-surface-container-high rounded w-4/5" />
              </div>
              <div className="space-y-3 mt-8">
                <div className="h-4 bg-surface-container-high rounded w-full" />
                <div className="h-4 bg-surface-container-high rounded w-full" />
                <div className="h-4 bg-surface-container-high rounded w-2/3" />
              </div>
              <div className="space-y-3 mt-8">
                <div className="h-5 bg-surface-container-highest rounded w-1/4" />
                <div className="h-4 bg-surface-container-high rounded w-full" />
                <div className="h-4 bg-surface-container-high rounded w-3/4" />
              </div>
            </div>
          </div>

          {/* Generated State */}
          <div
            ref={generatedRef}
            className={`absolute inset-0 overflow-y-auto transition-opacity duration-300 ${
              viewState === 'generated' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div
              className="p-6 policy-content text-sm leading-relaxed text-on-surface"
              dangerouslySetInnerHTML={{ __html: policies[activeTab] }}
            />
          </div>
        </div>

        {/* Affiliate Banner */}
        <AffiliateBanner platform={platform} />
      </div>
    </div>
  );
}

'use client';

// ─── Privacy Policy Generator ─────────────────────────────────────────────────
// Client component: collects the four controller details a privacy policy has to
// name, then renders the generated policy in the same two-column layout as the
// shipping generator so the page feels native. Runs on the edge.

import { useState } from 'react';
import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import { generatePrivacyPolicy, type StoreInfo } from '@/app/lib/policies';

const INPUT_CLASS =
  'w-full h-10 px-3 bg-surface border border-border-subtle rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary focus:outline-none transition-shadow text-sm';

const LABEL_CLASS = 'block text-sm font-medium text-on-surface mb-1.5';

const JURISDICTIONS = [
  'United States (California)',
  'United States (Other)',
  'European Union (GDPR)',
  'United Kingdom',
  'Canada',
  'Australia',
];

const EMPTY_INFO: StoreInfo = {
  storeName: '',
  storeUrl: '',
  email: '',
  jurisdiction: 'United States (California)',
  returnAddress: '',
};

// Long-form crawler-visible content arrives as children so it renders inside
// <main>, above the footer, exactly like the shipping generator page.
export default function PrivacyPolicyGenerator({ children }: { children?: React.ReactNode }) {
  const [info, setInfo] = useState<StoreInfo>(EMPTY_INFO);
  const [generated, setGenerated] = useState<string | null>(null);

  const set = (key: keyof StoreInfo) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setInfo((prev) => ({ ...prev, [key]: e.target.value }));
    setGenerated(null);
  };

  const handleGenerate = () => {
    setGenerated(generatePrivacyPolicy(info));
  };

  const handleCopy = async () => {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />

      <main className="flex-grow pt-24 pb-12">
        <div className="mx-auto w-full max-w-4xl px-4">
          <Breadcrumbs items={[{ name: 'Privacy Policy Generator', href: '/privacy-policy-generator' }]} />

          <div className="mb-10 mt-2">
            <h1 className="text-4xl md:text-5xl font-black text-primary mb-4 leading-tight tracking-tight">
              Privacy Policy Generator
            </h1>
            <p className="text-base text-text-muted max-w-2xl leading-relaxed">
              Build a privacy policy that names your store, your site and your contact address, then
              spells out what you collect, why, who receives it and how long you keep it. Generation runs
              in your browser — nothing you type is uploaded, there is no signup, and the finished policy
              is plain HTML you can paste straight into Shopify, WooCommerce or your own CMS.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* ── Form ─────────────────────────────────────────────────────── */}
            <div className="lg:col-span-5">
              <div className="p-6 bg-surface-container-lowest border border-border-subtle rounded-xl">
                <h2 className="text-lg font-bold text-primary mb-5">Your store details</h2>

                <div className="space-y-4">
                  <div>
                    <label className={LABEL_CLASS} htmlFor="storeName">
                      Store name (the controller)
                    </label>
                    <input
                      id="storeName"
                      className={INPUT_CLASS}
                      value={info.storeName}
                      onChange={set('storeName')}
                      placeholder="Acme Supply Co."
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS} htmlFor="storeUrl">
                      Store URL
                    </label>
                    <input
                      id="storeUrl"
                      className={INPUT_CLASS}
                      value={info.storeUrl}
                      onChange={set('storeUrl')}
                      placeholder="https://acme.com"
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS} htmlFor="email">
                      Privacy contact email
                    </label>
                    <input
                      id="email"
                      className={INPUT_CLASS}
                      value={info.email}
                      onChange={set('email')}
                      placeholder="privacy@acme.com"
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS} htmlFor="jurisdiction">
                      Primary jurisdiction
                    </label>
                    <select
                      id="jurisdiction"
                      className={INPUT_CLASS}
                      value={info.jurisdiction}
                      onChange={set('jurisdiction')}
                    >
                      {JURISDICTIONS.map((j) => (
                        <option key={j} value={j}>
                          {j}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={LABEL_CLASS} htmlFor="returnAddress">
                      Business mailing address (optional)
                    </label>
                    <input
                      id="returnAddress"
                      className={INPUT_CLASS}
                      value={info.returnAddress}
                      onChange={set('returnAddress')}
                      placeholder="123 Commerce St, Springfield"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerate}
                  className="mt-6 w-full h-11 bg-primary text-on-primary rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Generate privacy policy
                </button>
              </div>
            </div>

            {/* ── Preview ──────────────────────────────────────────────────── */}
            <div className="lg:col-span-7">
              <div className="p-6 bg-surface-container-lowest border border-border-subtle rounded-xl min-h-[420px]">
                {generated ? (
                  <>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-bold text-primary">Your privacy policy</h2>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="px-3 py-1.5 text-xs font-semibold border border-border-subtle rounded-lg hover:bg-surface transition-colors"
                      >
                        Copy HTML
                      </button>
                    </div>
                    <div className="policy-content" dangerouslySetInnerHTML={{ __html: generated }} />
                  </>
                ) : (
                  <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                    <p className="text-text-muted text-sm max-w-xs leading-relaxed">
                      Fill in the store details on the left, then click Generate. Your policy appears here
                      with the sections your jurisdiction requires — California wording when you pick
                      California, GDPR wording when you pick the EU or the UK.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {children}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
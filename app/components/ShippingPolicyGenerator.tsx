'use client';

// ─── Shipping Policy Generator ────────────────────────────────────────────────
// Client component: collects shipping specifics, renders the generated policy
// in the same three-column layout as PolicyGenerator so the page feels native
// rather than bolted on. Runs on the edge like every other route.

import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import {
  generateShippingPolicy,
  EMPTY_SHIPPING_INFO,
  type ShippingInfo,
} from '@/app/lib/shipping';

const INPUT_CLASS =
  'w-full h-10 px-3 bg-surface border border-border-subtle rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary focus:outline-none transition-shadow text-sm';

const LABEL_CLASS = 'block text-sm font-medium text-on-surface mb-1.5';

const TEXTAREA_CLASS =
  'w-full px-3 py-2 bg-surface border border-border-subtle rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary focus:outline-none transition-shadow text-sm leading-relaxed';

const JURISDICTIONS = [
  'United States (California)',
  'United States (Other)',
  'European Union (GDPR)',
  'United Kingdom',
  'Canada',
  'Australia',
];

export default function ShippingPolicyGenerator() {
  const [info, setInfo] = useState<ShippingInfo>(EMPTY_SHIPPING_INFO);
  const [generated, setGenerated] = useState<string | null>(null);

  const set = (key: keyof ShippingInfo) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setInfo((prev) => ({ ...prev, [key]: e.target.value }));
    setGenerated(null);
  };

  const handleGenerate = () => {
    setGenerated(generateShippingPolicy(info));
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
          <Breadcrumbs items={[{ name: 'Shipping Policy Generator', href: '/shipping-policy-generator' }]} />

          <div className="mb-10 mt-2">
            <h1 className="text-4xl md:text-5xl font-black text-primary mb-4 leading-tight tracking-tight">
              Shipping Policy Generator
            </h1>
            <p className="text-base text-text-muted max-w-2xl leading-relaxed">
              Write a complete shipping policy for your store in one pass: processing times, rates by
              method, destinations, customs handling, delayed and lost parcels, and the statutory
              delivery windows that apply in the US and the EU. Everything is generated in your browser —
              nothing you type is uploaded.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* ── Form ─────────────────────────────────────────────────────── */}
            <div className="lg:col-span-5">
              <div className="p-6 bg-surface-container-lowest border border-border-subtle rounded-xl">
                <h2 className="text-lg font-bold text-primary mb-5">Your shipping details</h2>

                <div className="space-y-4">
                  <div>
                    <label className={LABEL_CLASS} htmlFor="storeName">
                      Store name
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
                      Support email
                    </label>
                    <input
                      id="email"
                      className={INPUT_CLASS}
                      value={info.email}
                      onChange={set('email')}
                      placeholder="support@acme.com"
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
                    <label className={LABEL_CLASS} htmlFor="processingDays">
                      Processing time (business days)
                    </label>
                    <input
                      id="processingDays"
                      className={INPUT_CLASS}
                      value={info.processingDays}
                      onChange={set('processingDays')}
                      placeholder="1-2"
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS} htmlFor="transitDays">
                      Estimated transit time
                    </label>
                    <input
                      id="transitDays"
                      className={INPUT_CLASS}
                      value={info.transitDays}
                      onChange={set('transitDays')}
                      placeholder="3-5 business days"
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS} htmlFor="regions">
                      Destinations (one per line)
                    </label>
                    <textarea
                      id="regions"
                      rows={3}
                      className={TEXTAREA_CLASS}
                      value={info.regions}
                      onChange={set('regions')}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS} htmlFor="methods">
                      Methods — one per line, rate after a dash
                    </label>
                    <textarea
                      id="methods"
                      rows={3}
                      className={TEXTAREA_CLASS}
                      value={info.methods}
                      onChange={set('methods')}
                      placeholder={'Standard shipping — Calculated at checkout\nExpress shipping — Calculated at checkout'}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS} htmlFor="carriers">
                      Carriers (one per line, optional)
                    </label>
                    <textarea
                      id="carriers"
                      rows={2}
                      className={TEXTAREA_CLASS}
                      value={info.carriers}
                      onChange={set('carriers')}
                      placeholder={'USPS\nUPS'}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerate}
                  className="mt-6 w-full h-11 bg-primary text-on-primary rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Generate shipping policy
                </button>
              </div>
            </div>

            {/* ── Preview ──────────────────────────────────────────────────── */}
            <div className="lg:col-span-7">
              <div className="p-6 bg-surface-container-lowest border border-border-subtle rounded-xl min-h-[420px]">
                {generated ? (
                  <>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-bold text-primary">Your shipping policy</h2>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="px-3 py-1.5 text-xs font-semibold border border-border-subtle rounded-lg hover:bg-surface transition-colors"
                      >
                        Copy HTML
                      </button>
                    </div>
                    <div
                      className="policy-content"
                      dangerouslySetInnerHTML={{ __html: generated }}
                    />
                  </>
                ) : (
                  <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                    <p className="text-text-muted text-sm max-w-xs leading-relaxed">
                      Fill in the shipping details on the left, then click Generate. Your policy appears
                      here with the delivery windows that apply to your jurisdiction.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── Crawler-visible explanatory content ─────────────────────────── */}
          <div className="policy-content max-w-3xl mt-14">
            <h2>What a shipping policy has to cover</h2>
            <p>
              A shipping policy is the page that tells a customer how long an order takes to leave your
              warehouse, how long the carrier then takes, what shipping costs, which countries you serve,
              and what happens when a parcel is late, lost, or refused at customs. It sits next to your
              refund policy and terms of service as one of the three pages payment processors review
              before approving a store.
            </p>
            <p>
              The single most common mistake is publishing a transit estimate without a processing time.
              A customer who reads &quot;ships in 3-5 days&quot; expects the parcel to arrive in 3-5 days;
              if your warehouse takes two days before handover, the real window is 5-7 days and the
              customer feels misled even though every individual statement was accurate. State processing
              and transit separately, as this generator does.
            </p>

            <h2>Statutory delivery windows</h2>
            <p>
              Two regimes account for most cross-border ecommerce. In the United States, the FTC Mail,
              Internet, or Telephone Order Merchandise Rule (16 CFR Part 435.2) requires a seller to ship
              within the time stated at the point of sale, or, if no time is stated, within 30 days of
              receiving a properly completed order — extended to 50 days where the buyer has applied for
              credit. If the seller cannot meet that deadline, it must offer the buyer the choice of
              consenting to a delay or receiving a refund.
            </p>
            <p>
              In the European Union, Article 18(1) of Directive 2011/83/EU requires goods to be delivered
              without undue delay and no later than 30 days from the conclusion of the contract unless
              another time was agreed. Where delivery fails, the consumer may set an additional period
              and then terminate the contract for a full reimbursement. Separately, Article 9 of the same
              Directive gives consumers 14 days from delivery to withdraw from a distance contract,
              subject to the exceptions in Article 16.
            </p>

            <h2>Why the policy page is also a conversion page</h2>
            <p>
              Shipping terms are among the most-read pages on any store, and they are read at the moment
              of highest intent — immediately before checkout. A policy that answers the three questions
              shoppers actually have (when will it arrive, what does it cost, what if it does not arrive)
              removes the reason to abandon the cart and open a competitor&apos;s tab.
            </p>

            <h2>Related policies</h2>
            <ul>
              <li>
                <Link href="/generator/shopify">Shopify policy generator</Link> — privacy, refund and
                terms of service for a Shopify store.
              </li>
              <li>
                <Link href="/blog/shipping-policy-template-guide">Shipping policy template guide</Link> —
                clause-by-clause walkthrough of what to include.
              </li>
              <li>
                <Link href="/blog/refund-policy-template-guide">Refund policy template guide</Link> — the
                return terms your shipping policy should point at.
              </li>
              <li>
                <Link href="/blog/ecommerce-legal-requirements-checklist">
                  Ecommerce legal requirements checklist
                </Link>{' '}
                — every page a store needs before launch.
              </li>
            </ul>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

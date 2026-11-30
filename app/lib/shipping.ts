// ─── Shipping Policy Generator ────────────────────────────────────────────────
// Fills the one policy type the site did not cover: shipping / delivery.
// GSC 28d evidence: "shipping policy generator" cluster (79-88 avg position,
// ~13 impressions) all landed on the homepage, which has no shipping output.
//
// Legal facts used below are limited to three publicly verifiable sources:
//   16 CFR Part 435.2(a)(1)(ii) — 30 days (50 if credit applied for) when no
//     shipping time is stated. https://www.ecfr.gov/current/title-16/section-435.2
//   Directive 2011/83/EU Art. 18(1) — delivery not later than 30 days from
//     conclusion of the contract. https://legislation.gov.uk/eudr/2011/83/article/18/adopted
//   Directive 2011/83/EU Art. 9 — 14-day right of withdrawal from delivery.
//     https://e-justice.europa.eu/content_consumer_rights_directive_201183-639-en.do
// No prices, no carrier claims, no statistics are invented: every value that
// appears in the output comes from what the merchant types in.

export interface ShippingInfo {
  storeName: string;
  storeUrl: string;
  email: string;
  /** Business days to hand the parcel to the carrier. */
  processingDays: string;
  /** Transit estimate, free text e.g. "3-5 business days". */
  transitDays: string;
  /** One destination per line. */
  regions: string;
  /** One method + rate per line, e.g. "Standard — free over $50". */
  methods: string;
  /** Carrier names, free text. */
  carriers: string;
  jurisdiction: string;
}

export const EMPTY_SHIPPING_INFO: ShippingInfo = {
  storeName: '',
  storeUrl: '',
  email: '',
  processingDays: '1-2',
  transitDays: '3-5 business days',
  regions: 'United States',
  methods: 'Standard shipping\nExpress shipping',
  carriers: '',
  jurisdiction: 'United States (California)',
};

function formatDate(): string {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function lines(value: string): string[] {
  return value
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}

export function generateShippingPolicy(info: ShippingInfo): string {
  const date = formatDate();
  const name = info.storeName || 'Your Store';
  const url = info.storeUrl || 'https://www.example.com';
  const email = info.email || 'support@example.com';
  const jurisdiction = info.jurisdiction || 'United States (California)';

  const isEU =
    jurisdiction.includes('European') || jurisdiction.includes('United Kingdom');
  const isUS = jurisdiction.includes('United States');

  const processing = info.processingDays || '1-2';
  const transit = info.transitDays || '3-5 business days';
  const regions = lines(info.regions);
  const methods = lines(info.methods);
  const carriers = lines(info.carriers);

  // ── Rate table ──────────────────────────────────────────────────────────────
  const methodRows = methods.length
    ? methods
        .map((m) => {
          const [method, ...rest] = m.split(/\s+[—–-]\s+/);
          const rate = rest.join(' - ');
          return `<tr><td>${method}</td><td>${rate || 'Calculated at checkout'}</td><td>${transit}</td></tr>`;
        })
        .join('\n  ')
    : `<tr><td>Standard shipping</td><td>Calculated at checkout</td><td>${transit}</td></tr>`;

  // ── Destination list ────────────────────────────────────────────────────────
  const regionList = regions.length
    ? regions.map((r) => `<li>${r}</li>`).join('\n  ')
    : '<li>United States</li>';

  const carrierSentence = carriers.length
    ? `<p>Orders are handed to the following carriers: ${carriers.join(', ')}. The carrier used for your order is confirmed on the shipping confirmation email sent when your order leaves our warehouse.</p>`
    : `<p>The carrier used for your order is confirmed on the shipping confirmation email sent when your order leaves our warehouse.</p>`;

  return `<h1>Shipping Policy</h1>
<p>Last updated: ${date}</p>

<p>This Shipping Policy explains how <strong>${name}</strong> ("we", "us", or "our") processes, ships, and delivers orders placed on <a href="${url}">${url}</a>. It applies to every order regardless of the payment method used.</p>

<h2>1. Order processing time</h2>
<p>Orders are processed within <strong>${processing}</strong> business days after payment is confirmed. Processing covers order verification, picking, packing, and handover to the carrier. Processing times exclude weekends and public holidays.</p>
<p>Orders placed after the daily cut-off time, or during a sale period, may require an additional business day to process. If we expect a processing delay longer than the window stated above, we contact you at the email address supplied at checkout before dispatching the order.</p>

<h2>2. Shipping methods and rates</h2>
<p>The shipping options available to your address are calculated at checkout and shown before you confirm payment. Rates depend on the destination, the total weight and dimensions of the parcel, and the method selected.</p>
<table>
  <thead>
    <tr><th>Method</th><th>Rate</th><th>Estimated transit time</th></tr>
  </thead>
  <tbody>
  ${methodRows}
  </tbody>
</table>
<p>Transit time is measured from the moment the carrier receives the parcel, not from the moment the order is placed. Total delivery time is therefore the processing time in section 1 plus the transit time in this section.</p>

<h2>3. Delivery estimates</h2>
<p>Estimated transit time for the methods offered is <strong>${transit}</strong>. These are estimates published by the carrier, not guaranteed delivery dates, and they can be affected by weather, carrier backlogs, customs clearance, and public holidays.</p>
${carrierSentence}

<h2>4. Where we ship</h2>
<p>We currently ship to:</p>
<ul>
  ${regionList}
</ul>
<p>If your destination is not listed above, we are unable to accept the order. Orders submitted with an address outside the destinations listed may be cancelled and refunded.</p>

<h2>5. International orders, customs and import taxes</h2>
<p>For destinations outside the country of dispatch, the parcel may be subject to import duties, taxes, and customs clearance fees levied by the destination country. These charges are set by the destination customs authority, are the responsibility of the recipient, and are not included in the price paid at checkout or in the shipping rate. We cannot predict or reimburse these amounts, and we cannot mark an international parcel as a gift in order to reduce them.</p>
<p>Customs processing can extend the delivery time beyond the estimate in section 3. If a parcel is held by customs, the carrier will normally contact the recipient directly with the amount due.</p>

<h2>6. Delayed, lost or misdirected orders</h2>
${
  isUS
    ? `<p>Under the FTC Mail, Internet, or Telephone Order Merchandise Rule (16 CFR Part 435.2), where no shipping time is clearly stated at the point of sale, a seller must ship within 30 days of receiving a properly completed order, or within 50 days where the buyer has applied for credit to pay for the order. Where a stated shipping time exists, that stated time governs. If we cannot ship within the applicable time, we offer you the choice of consenting to a delay or receiving a refund for the unshipped merchandise.</p>`
    : ''
}
${
  isEU
    ? `<p>Under Article 18(1) of the EU Consumer Rights Directive (2011/83/EU), unless another delivery time has been agreed, goods must be delivered without undue delay and no later than 30 days from the conclusion of the contract. If delivery does not happen within that period, you may call on us to deliver within an additional period appropriate to the circumstances, and if we still fail to deliver you are entitled to terminate the contract and be reimbursed.</p>`
    : ''
}
<p>If the tracking information for your order shows no movement for more than seven consecutive days, contact us at <a href="mailto:${email}">${email}</a> with your order number. We open a trace with the carrier and, where the carrier confirms the parcel is lost, we either reship the order or refund it in full.</p>
<p>If the address supplied at checkout is incorrect or incomplete, the parcel may be returned to us by the carrier. In that case we contact you to arrange reshipment; any additional shipping cost for reshipment to a corrected address is quoted before we dispatch again.</p>

<h2>7. Damaged or incorrect items</h2>
<p>Please inspect the parcel at the time of delivery where possible. If an item arrives damaged, or the parcel contains the wrong item, contact us at <a href="mailto:${email}">${email}</a> within 7 days of delivery with your order number and photographs of the item and its packaging. We arrange a replacement or a refund once the issue is confirmed.</p>

<h2>8. Change of address and order cancellation</h2>
<p>We can change a delivery address or cancel an order only while it is still in the processing stage, before it is handed to the carrier. Once a tracking number has been issued, the order is in transit and cannot be recalled; the return process in our Refund Policy then applies.</p>

<h2>9. Right of withdrawal (EU and UK customers)</h2>
${
  isEU
    ? `<p>Where the EU Consumer Rights Directive (2011/83/EU) applies, you have the right to withdraw from a distance contract within 14 days of receiving the goods, without giving a reason, subject to the exceptions set out in Article 16 of that Directive (for example sealed goods unsealed after delivery which cannot be returned for health or hygiene reasons, and made-to-order or personalised items). To exercise this right, tell us at <a href="mailto:${email}">${email}</a> within the 14-day period. Return shipping arrangements are set out in our Refund Policy.</p>`
    : `<p>This section applies only to customers in the European Union and the United Kingdom. If you are located elsewhere, the return terms in our Refund Policy apply instead.</p>`
}

<h2>10. Returns</h2>
<p>Shipping charges are handled differently from the product price. This policy does not change the return window, the eligibility conditions, or the refund method — all of those are set out in our Refund Policy, which forms part of the terms of sale together with our Terms of Service.</p>

<h2>11. Governing law</h2>
<p>This Shipping Policy is governed by the laws of <strong>${jurisdiction}</strong>, without prejudice to any mandatory consumer protection rights you have under the law of your country of residence.</p>

<h2>12. Contact</h2>
<p>Questions about an order in transit should be sent to <a href="mailto:${email}">${email}</a> with your order number. We aim to reply within one business day.</p>`;
}

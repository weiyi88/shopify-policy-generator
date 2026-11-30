/* eslint-disable react/no-unescaped-entities */
import Link from 'next/link';
import BlogArticleLayout from '@/app/components/BlogArticleLayout';
import type { Metadata } from 'next';

export const runtime = 'edge';

export const metadata: Metadata = {
  title: 'Subscription Cancellation Policy: What the Law Requires and What Shoppers Expect',
  description:
    'How to write a subscription cancellation policy that passes payment processor review, meets FTC click-to-cancel rules, and stops chargebacks before they start.',
  alternates: { canonical: '/blog/subscription-cancellation-policy' },
  openGraph: {
    title: 'Subscription Cancellation Policy: What the Law Requires',
    description:
      'How to write a subscription cancellation policy that passes payment processor review, meets FTC click-to-cancel rules, and stops chargebacks.',
    url: 'https://shopifypolicy.com/blog/subscription-cancellation-policy',
    type: 'article',
    publishedTime: '2026-09-17',
    authors: ['shopifypolicy Editorial Team'],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function SubscriptionCancellationPolicy() {
  return (
    <BlogArticleLayout
      title="Subscription Cancellation Policy: What the Law Requires and What Shoppers Expect"
      description="A working cancellation policy for subscription stores: FTC click-to-cancel, card-network rules, chargeback prevention, and the clauses that make customers trust you."
      slug="subscription-cancellation-policy"
      datePublished="2026-09-17"
      dateModified="2026-09-17"
      readingTime="8 min read"
    >
      <p>
        If you sell anything on recurring billing, coffee boxes, software seats, memberships,
        courses on monthly plans, the cancellation policy is the page your angriest customers
        read and your payment processor reviews. Written well, it cuts chargebacks and support
        tickets. Written badly, it is the difference between a customer who pauses a
        subscription and one who calls their bank.
      </p>

      <h2>The rule that changed everything: click-to-cancel</h2>
      <p>
        The US Federal Trade Commission&apos;s rule on negative options, commonly called
        click-to-cancel, took effect in 2025. The short version: if a customer can sign up
        online, they must be able to cancel online, through the same channel, in no more steps
        than it took to subscribe. A store that lets people subscribe in two taps but requires a
        phone call to cancel is squarely inside the rule&apos;s crosshairs.
      </p>
      <p>
        The rule also covers what happens before the cancel button: you need clear disclosure
        of the recurring charge amount and frequency before payment, a reminder for annual
        plans renewing into another annual term, and an honest upsell path. You may offer a
        pause or a cheaper plan during cancellation, but the customer must be able to say no
        and still reach the confirm button. Hiding it behind three retention offers is the
        pattern the rule was written to kill.
      </p>

      <h2>What card networks require on top of that</h2>
      <p>
        Visa and Mastercard have their own subscription rules, and they are enforced through
        your payment processor, not the government. The ones that show up most often in
        compliance reviews: the word &quot;subscription&quot; or &quot;recurring&quot; must
        appear at checkout before the first charge, trial periods must state exactly when the
        first paid charge happens and for how much, and cancellation instructions must be
        easy to find on your site. Processors like Stripe send these as requirements during
        business-model reviews, especially for new stores whose first hundred transactions
        skew toward disputes.
      </p>
      <p>
        Card networks also push merchants toward two features that reduce disputes
        measurably: email receipts for every recurring charge (not just the first), and
        cancellation confirmations that state the last charge date in writing. A customer who
        can find a receipt showing the amount they agreed to is far less likely to file a
        dispute than one who has to guess what the mystery charge on their statement was.
        Your statement descriptor, the short name that appears on the card statement, matters
        here too: if it does not match your store name, disputes go up.
      </p>

      <h2>The seven parts of a cancellation policy that holds up</h2>
      <p>
        Reading fifty of these policies from subscription stores that passed processor review
        leaves a fairly consistent skeleton. Yours should have:
      </p>
      <ul>
        <li>
          <strong>Where to cancel.</strong> The exact path: account settings, billing, cancel
          membership. If phone or email cancellation exists as a backup, list the number and
          address, plus the hours someone actually answers.
        </li>
        <li>
          <strong>When it takes effect.</strong> State plainly that cancellation stops future
          charges immediately, and whether the customer keeps access to the end of a paid
          period. Both models are legal; ambiguity is what generates disputes.
        </li>
        <li>
          <strong>What happens to the current cycle.</strong> Say whether partial refunds
          exist for mid-cycle cancellation. Most stores do not refund the remaining days, and
          most customers accept that when it is stated up front in plain words.
        </li>
        <li>
          <strong>Trials and their conversion.</strong> The exact date and amount of the first
          charge after a trial, and how to cancel before it. This single paragraph prevents
          more chargebacks than any other.
        </li>
        <li>
          <strong>Paused and dormant subscriptions.</strong> If you offer pause, explain the
          difference between pause and cancel. If you do not, say so, because customers will
          ask.
        </li>
        <li>
          <strong>Data after cancellation.</strong> What happens to account data, order
          history, and any stored work. One sentence each is enough.
        </li>
        <li>
          <strong>How to confirm.</strong> The email or on-screen confirmation the customer
          receives, and what to do if it does not arrive. Telling customers to check spam
          saves a support ticket a week, at least.
        </li>
      </ul>

      <h2>Chargebacks: the expensive version of cancellation</h2>
      <p>
        A subscription chargeback usually costs more than the disputed amount. There is the
        processor fee, the lost revenue if you lose the dispute, the hit to your dispute rate,
        and, above roughly one percent of transactions, monitoring programs with their own
        fees and remediation plans. The cancellation policy is your cheapest defense. When you
        respond to a dispute, the evidence pack almost always includes your terms, the
        checkout flow screenshots, and the cancellation confirmation email. If those three
        documents agree with each other and show the agreed amount, you win most of those
        cases. If the policy page and the checkout page describe different trial lengths, you
        lose before you start.
      </p>
      <p>
        One pattern worth copying from stores with low dispute rates: put a shortened
        cancellation summary directly in the checkout terms checkbox. Not the full policy,
        three lines, amount, frequency, how to cancel. Customers who see the recurring price
        twice before paying dispute at roughly half the rate of customers who saw it once.
      </p>

      <h2>Common mistakes that fail review</h2>
      <p>
        The recurring failures, in rough order of how often they appear:
      </p>
      <ul>
        <li>
          Cancellation hidden behind retention flows. Two offers maximum, then the button.
          Anything more and you are collecting FTC attention and card-network scrutiny at the
          same time.
        </li>
        <li>
          Requiring the same payment method to cancel. If a card expired, the customer cannot
          cancel a subscription tied to it, and the failed charges turn into disputes.
          Identity, not the card, should authorize cancellation.
        </li>
        <li>
          Trial length stated in days on the product page and weeks in the policy. Small
          inconsistencies read as deception in a dispute review, even when they are just
          sloppy editing.
        </li>
        <li>
          No written confirmation. A cancelled customer with no email proof calls their bank
          the next time any charge appears, even a legitimate final-cycle one.
        </li>
        <li>
          Burying the policy link in the footer only. It belongs at checkout, in the
          subscription confirmation email, and in the account billing page, the three places
          an annoyed customer actually looks.
        </li>
      </ul>

      <h2>How this fits with your other policy pages</h2>
      <p>
        The cancellation policy overlaps with your{' '}
        <Link href="/blog/refund-policy-template-guide">refund policy</Link> at the question
        of mid-cycle money, and with your{' '}
        <Link href="/blog/terms-of-service-template-guide">terms of service</Link> at the
        question of account termination by the store. Keep the boundaries clean: the
        cancellation policy covers the customer ending a subscription; the refund policy
        covers money back for a charge already made; the terms cover what happens when either
        side breaks the agreement. If all three pages answer the same question differently,
        fix that before launch, because a dispute reviewer will find the inconsistency faster
        than you did.
      </p>
      <p>
        For stores running on Shopify specifically, the built-in subscription tools generate
        some of this for you, but they do not write the policy page. The tooling handles the
        mechanics of stopping a charge; your policy is what the customer reads before they
        decide whether to trust the button.
      </p>
    </BlogArticleLayout>
  );
}

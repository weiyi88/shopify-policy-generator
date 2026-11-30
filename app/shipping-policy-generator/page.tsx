import type { Metadata } from 'next';
import ShippingPolicyGenerator from '@/app/components/ShippingPolicyGenerator';

export const runtime = 'edge';

export const metadata: Metadata = {
  title: 'Shipping Policy Template Generator — Free, No Signup',
  description:
    'Free shipping policy template generator for ecommerce: enter your processing times, rates and destinations to get a publish-ready policy. No signup needed.',
  keywords:
    'shipping policy template, shipping policy generator, shipping policy template shopify, free shipping policy generator, ecommerce shipping policy, delivery policy generator',
  alternates: {
    canonical: '/shipping-policy-generator',
    languages: {
      en: '/shipping-policy-generator',
      fr: '/fr/generateur-politique-expedition',
    },
  },
  openGraph: {
    title: 'Shipping Policy Template Generator — Free, No Signup',
    description:
      'Generate a complete shipping policy from a free template: processing times, rates by method, destinations, customs handling and statutory delivery windows. Runs in your browser.',
    url: 'https://shopifypolicy.com/shipping-policy-generator',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export default function ShippingPolicyGeneratorPage() {
  return <ShippingPolicyGenerator />;
}

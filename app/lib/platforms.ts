// ─── Platform Configuration ───────────────────────────────────────────────────
// Defines per-platform variants for the multi-route SEO strategy.
// Each platform gets its own landing at /generator/[platform] with tailored
// titles, keywords, and affiliate links.

export type PlatformId = 'shopify' | 'woocommerce' | 'wordpress' | 'custom-site';

export interface PlatformConfig {
  id: PlatformId;
  label: string; // Display name e.g. "Shopify"
  title: string; // Hero h1 e.g. "Free Shopify Policy Generator"
  description: string; // Meta description
  keywords: string; // SEO keywords
  affiliateLabel: string; // Banner headline
  affiliateSub: string; // Banner subtitle
  affiliateUrl: string; // Banner link target
  affiliateRel: string; // rel for the banner link ("sponsored" when it is a paid/referral link)
  affiliateCta: string; // Banner CTA button text
}

export const PLATFORMS: Record<PlatformId, PlatformConfig> = {
  shopify: {
    id: 'shopify',
    label: 'Shopify',
    title: 'Free Shopify Policy Generator',
    description:
      'Generate GDPR & CCPA compliant privacy policies, terms of service, and refund policies for your Shopify store in seconds.',
    keywords:
      'Shopify policy generator, privacy policy Shopify, refund policy Shopify, terms of service Shopify',
    affiliateLabel: 'Ready to launch your store?',
    affiliateSub: 'See current Shopify plans and trial offers on shopify.com',
    affiliateUrl: 'https://www.shopify.com/', // Plain link: no Shopify Partner affiliate ID yet
    affiliateRel: 'nofollow noopener',
    affiliateCta: 'Visit Shopify →',
  },
  woocommerce: {
    id: 'woocommerce',
    label: 'WooCommerce',
    title: 'Free WooCommerce Policy Generator',
    description:
      'Generate GDPR & CCPA compliant privacy policies, terms of service, and refund policies for your WooCommerce store in seconds.',
    keywords:
      'WooCommerce policy generator, privacy policy WooCommerce, refund policy WordPress, terms of service WooCommerce',
    affiliateLabel: 'Need fast WooCommerce hosting?',
    affiliateSub: 'Get Hostinger hosting from $2.99/mo — optimized for WooCommerce',
    affiliateUrl: 'https://www.hostinger.com?REFERRALCODE=GRUARING78Z5', // Hostinger referral link — TODO: upgrade to Impact affiliate link later
    affiliateRel: 'sponsored nofollow noopener',
    affiliateCta: 'Get Hostinger Deal →',
  },
  wordpress: {
    id: 'wordpress',
    label: 'WordPress',
    title: 'Free WordPress Policy Generator',
    description:
      'Generate GDPR & CCPA compliant privacy policies, terms of service, and refund policies for your WordPress site in seconds.',
    keywords:
      'WordPress policy generator, privacy policy WordPress, terms of service WordPress, refund policy WordPress',
    affiliateLabel: 'Need reliable WordPress hosting?',
    affiliateSub: 'Get Hostinger WordPress hosting from $2.99/mo',
    affiliateUrl: 'https://www.hostinger.com?REFERRALCODE=GRUARING78Z5', // Hostinger referral link — TODO: upgrade to Impact affiliate link later
    affiliateRel: 'sponsored nofollow noopener',
    affiliateCta: 'Get Hosting Deal →',
  },
  'custom-site': {
    id: 'custom-site',
    label: 'Custom Site',
    title: 'Free Policy Generator for Any Website',
    description:
      'Generate GDPR & CCPA compliant privacy policies, terms of service, and refund policies for any website in seconds.',
    keywords:
      'free policy generator, privacy policy generator, terms of service generator, refund policy generator',
    affiliateLabel: 'Need web hosting?',
    affiliateSub: 'Get reliable hosting from $2.99/mo',
    affiliateUrl: 'https://www.hostinger.com?REFERRALCODE=GRUARING78Z5', // Hostinger referral link — TODO: upgrade to Impact affiliate link later
    affiliateRel: 'sponsored nofollow noopener',
    affiliateCta: 'Get Hosting Deal →',
  },
};

export const PLATFORM_IDS: PlatformId[] = ['shopify', 'woocommerce', 'wordpress', 'custom-site'];

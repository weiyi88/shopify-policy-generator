import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://shopifypolicy.com'),
  title: {
    default: 'Free Ecommerce Policy Generator: Privacy & Shipping',
    template: '%s | shopifypolicy',
  },
  description:
    'Generate a free privacy policy, terms of service, refund policy or shipping policy for your Shopify, WooCommerce or WordPress store — GDPR & CCPA clauses included, no signup.',
  keywords: [
    'Shopify policy generator',
    'free privacy policy generator',
    'terms of service generator',
    'refund policy generator',
    'GDPR policy',
    'CCPA policy',
    'ecommerce policy',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Free Shopify Policy Generator | shopifypolicy.com',
    description:
      'Generate GDPR & CCPA compliant privacy policies, terms of service, and refund policies for your Shopify store in seconds.',
    url: 'https://shopifypolicy.com',
    siteName: 'shopifypolicy',
    images: ['/opengraph-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/opengraph-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts via non-blocking <link> (NOT a CSS @import, which is
            render-blocking and breaks the whole stylesheet where
            fonts.googleapis.com is unreachable, e.g. mainland China). */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Courier+Prime:wght@400;700&display=swap"
        />
      </head>
      <body className="bg-surface text-on-surface font-inter antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}

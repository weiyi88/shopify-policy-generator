import PolicyGenerator from '@/app/components/PolicyGenerator';
import { PLATFORMS, type PlatformId } from '@/app/lib/platforms';
import type { Metadata } from 'next';

export const runtime = 'edge';

// Do NOT use generateStaticParams with edge runtime in Next.js 15.
// Instead, all platform pages are dynamically rendered at the edge.

// ── Dynamic Metadata ───────────────────────────────────────────────────────────
// Each platform landing gets its own SEO-optimized TDK.

export async function generateMetadata({
  params,
}: {
  params: Promise<{ platform: string }>;
}): Promise<Metadata> {
  const { platform } = await params;
  const config = PLATFORMS[platform as PlatformId] ?? PLATFORMS.shopify;
  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords,
    alternates: {
      canonical: `/generator/${platform}`,
    },
    openGraph: {
      title: config.title,
      description: config.description,
      url: `https://shopifypolicy.com/generator/${platform}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
    },
  };
}

// ── Page Component ─────────────────────────────────────────────────────────────

export default async function PlatformPage({
  params,
}: {
  params: Promise<{ platform: string }>;
}) {
  const { platform } = await params;
  return <PolicyGenerator platformId={platform} />;
}

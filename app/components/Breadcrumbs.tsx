import Link from 'next/link';

interface BreadcrumbItem {
  name: string;
  href?: string;
}

const SITE_URL = 'https://shopifypolicy.com';

/**
 * Reusable breadcrumb navigation with BreadcrumbList JSON-LD schema.
 * Renders a nav with aria-label="Breadcrumb" for SEO and accessibility.
 * Styled to match the site's Tailwind design system.
 */
export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  // Build full items list with Home as first item
  const fullItems: BreadcrumbItem[] = [
    { name: 'Home', href: '/' },
    ...items,
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: fullItems.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-text-muted mb-6 flex items-center gap-2">
        {fullItems.map((item, i) => (
          <span key={i} className="flex items-center gap-2">
            {item.href && i < fullItems.length - 1 ? (
              <Link href={item.href} className="hover:text-primary transition-colors">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-text">
                {item.name}
              </span>
            )}
            {i < fullItems.length - 1 && <span className="text-border-subtle">/</span>}
          </span>
        ))}
      </nav>
    </>
  );
}

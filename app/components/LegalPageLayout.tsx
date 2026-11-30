import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';
import Breadcrumbs from '@/app/components/Breadcrumbs';

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  breadcrumbLabel?: string;
  breadcrumbHref?: string;
  children: React.ReactNode;
}

export default function LegalPageLayout({ title, lastUpdated, breadcrumbLabel, breadcrumbHref, children }: LegalPageLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />

      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          {/* Breadcrumbs */}
          {breadcrumbLabel && (
            <Breadcrumbs items={[{ name: breadcrumbLabel, href: breadcrumbHref }]} />
          )}

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-black text-primary mb-2 tracking-tight">
            {title}
          </h1>
          <p className="text-sm text-text-muted mb-10">Last updated: {lastUpdated}</p>

          {/* Content */}
          <div className="policy-content">{children}</div>
        </div>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
}

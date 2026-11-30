'use client';

// ─── Site Header ──────────────────────────────────────────────────────────────
// Sticky header with backdrop-blur, logo, and mobile menu.
// Active nav item highlights based on current route.

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/generator/shopify', label: 'Shopify' },
  { href: '/generator/woocommerce', label: 'WooCommerce' },
  { href: '/generator/wordpress', label: 'WordPress' },
  { href: '/generator/custom-site', label: 'Custom Site' },
] as const;

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-border-subtle shadow-sm">
      <div className="flex justify-between items-center px-6 py-4 max-w-container-max mx-auto">
        <Link href="/" className="text-xl font-black text-primary flex items-center gap-2">
          shopifypolicy
          <span className="bg-secondary text-white px-2 py-0.5 rounded-full text-xs font-semibold tracking-wider">
            Free
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? 'text-secondary font-bold border-b-2 border-secondary pb-1 text-sm'
                    : 'text-text-muted hover:text-secondary transition-colors pb-1 text-sm'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#store-form"
            className="hidden md:block bg-primary text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-800 transition-colors"
          >
            Get Started
          </a>
          <button
            className="md:hidden text-text-muted"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            <svg
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border-subtle bg-white px-6 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? 'text-secondary font-bold text-sm' : 'text-text-muted text-sm'}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, Activity, Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';

const NAV_ITEMS = [
  { href: '/', label: 'Overview' },
  { href: '/solution', label: 'Solution' },
  { href: '/field-evidence', label: 'Field Evidence' },
];

export default function SiteHeader({ demoMode = false }: { demoMode?: boolean }) {
  const navItems = demoMode ? [{ href: '/', label: 'Overview' }, { href: '/action-gateway', label: 'Action samples' }, { href: '/artifact-review', label: 'Artifact samples' }] : NAV_ITEMS;
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center shrink-0 transition group-hover:bg-accent-hover">
            <ShieldCheck className="w-4 h-4 text-accent-foreground" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-medium tracking-tight text-foreground">
              NIYANTRA
            </span>
            <span className="text-xs text-secondary hidden xl:inline">
              Action Governance
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-xs lg:text-sm font-medium rounded-full border border-border bg-surface-subtle px-4 py-1.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition whitespace-nowrap ${
                  isActive
                    ? 'text-foreground underline underline-offset-4 decoration-2'
                    : 'text-secondary hover:text-foreground'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-full border border-border bg-surface text-foreground hover:border-foreground/50 transition flex items-center gap-1.5 text-xs font-medium"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>

          <Link
            href="/dashboard"
            className="h-9 sm:h-10 px-3.5 sm:px-4 rounded-full text-xs sm:text-sm font-medium bg-accent text-accent-foreground hover:bg-accent-hover transition flex items-center gap-1.5 whitespace-nowrap"
          >
            <Activity className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{demoMode ? 'Open demo' : 'Open Dashboard'}</span>
            <span className="sm:hidden">{demoMode ? 'Demo' : 'Dashboard'}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden h-9 w-9 rounded-full border border-border bg-surface text-foreground flex items-center justify-center hover:border-foreground/50 transition"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border bg-surface px-4 sm:px-6 py-3 space-y-1 shadow-soft"
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-md text-sm font-medium transition ${
                  isActive
                    ? 'bg-surface-subtle text-foreground border border-border'
                    : 'text-secondary hover:text-foreground hover:bg-surface-hover'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}

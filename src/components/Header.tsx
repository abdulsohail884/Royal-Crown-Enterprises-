import { useEffect, useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { CrownLogo } from './CrownLogo';

const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#process', label: 'Process' },
  { href: '#location', label: 'Location' },
] as const;

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface-container-lowest/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 lg:h-20 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          >
            <CrownLogo size="md" />
            <span className="font-headline text-sm sm:text-base font-bold text-on-surface tracking-wider uppercase whitespace-nowrap shrink-0">
              {SITE_CONFIG.brandName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-label text-sm font-semibold text-on-surface-variant hover:text-primary border-b border-transparent hover:border-primary pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile & Tablet Side Drawer Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="side-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-outline-variant bg-surface-container text-on-surface hover:border-royal-gold hover:text-primary transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Slide-in Side Navigation Drawer (Mobile & Tablet) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!drawerOpen}
      >
        {/* Backdrop */}
        <div
          onClick={closeDrawer}
          className="absolute inset-0 bg-scrim/75 backdrop-blur-xs"
        />

        {/* Right Side Panel */}
        <aside
          id="side-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          className={`absolute top-0 right-0 bottom-0 w-72 sm:w-80 max-w-[85vw] bg-surface-container-low border-l border-outline-variant flex flex-col shadow-2xl transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="h-16 px-5 border-b border-outline-variant flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <CrownLogo size="md" />
              <span className="font-headline text-xs font-bold text-on-surface uppercase tracking-wider truncate">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              className="w-10 h-10 rounded-sm border border-outline-variant bg-surface-container flex items-center justify-center text-on-surface hover:border-royal-gold hover:text-primary transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeDrawer}
                className="flex items-center justify-between px-3 py-3.5 rounded-sm font-label text-sm font-semibold text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors duration-150"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-outline" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="p-5 border-t border-outline-variant text-xs text-outline">
            <p className="font-body text-primary mb-1">{SITE_CONFIG.tagline}</p>
            <p className="font-body tabular-nums">{SITE_CONFIG.phoneDisplay}</p>
          </div>
        </aside>
      </div>
    </>
  );
}

import { useEffect, useState } from 'react';
import { ChevronRight, Menu, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { CrownLogo } from './CrownLogo';

const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#mixing', label: 'Colours & Mixing' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#location', label: 'Contact' },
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
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-outline-variant shadow-[0_2px_14px_rgba(29,111,165,0.06)]">
        {/* Crisp light-blue Duxone top accent line */}
        <div className="h-[3px] w-full duxone-stripe" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-4 md:px-6 h-[68px] lg:h-[78px] flex items-center justify-between gap-4 xl:gap-6">
          {/* Brand Lockup with PDF Monogram & straight full-width underline */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 xl:gap-3 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          >
            <CrownLogo size="md" tone="blue" />
            <div className="inline-flex flex-col w-fit leading-none">
              <span className="font-headline text-[13px] sm:text-sm xl:text-[15px] font-bold text-primary tracking-[0.05em] uppercase whitespace-nowrap">
                {SITE_CONFIG.brandName}
              </span>
              <span className="mt-1 font-label text-[9px] xl:text-[9.5px] font-semibold text-outline tracking-[0.14em] uppercase whitespace-nowrap">
                Authorized Duxone® Partner
              </span>
              <span
                className="block w-full h-[2px] mt-1.5 rounded-full duxone-stripe"
                aria-hidden="true"
              />
            </div>
          </a>

          {/* Desktop Navigation + Dual Phone Numbers inside the Home Bar */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6 min-w-0">
            <nav className="flex items-center gap-4 xl:gap-6" aria-label="Primary Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-label text-[12px] xl:text-[13px] font-semibold text-on-surface-variant hover:text-primary border-b-2 border-transparent hover:border-secondary py-1 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm bg-surface-container-lowest border border-outline-variant shrink-0">
              <span className="w-7 h-7 rounded-sm bg-secondary-container text-primary flex items-center justify-center shrink-0">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="flex flex-col leading-[1.25] font-label text-[10.5px] xl:text-[11px] font-bold text-on-surface tabular-nums">
                <a
                  href={`tel:${SITE_CONFIG.phoneTel}`}
                  className="hover:text-primary transition-colors whitespace-nowrap"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneSecondaryTel}`}
                  className="hover:text-primary transition-colors whitespace-nowrap"
                >
                  {SITE_CONFIG.phoneSecondaryDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Side Drawer Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="side-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-outline-variant bg-surface-container-lowest text-primary hover:border-primary hover:bg-secondary-container transition-colors duration-150 shrink-0 cursor-pointer"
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
          className="absolute inset-0 bg-scrim/55 backdrop-blur-xs"
        />

        {/* Right Side Panel */}
        <aside
          id="side-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          className={`absolute top-0 right-0 bottom-0 w-72 sm:w-80 max-w-[85vw] bg-white border-l border-outline-variant flex flex-col shadow-2xl transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="h-[3px] w-full duxone-stripe shrink-0" aria-hidden="true" />

          <div className="h-[68px] px-5 border-b border-outline-variant flex items-center justify-between gap-3 bg-surface-container-lowest">
            <div className="flex items-center gap-2.5 min-w-0">
              <CrownLogo size="sm" tone="blue" />
              <div className="flex flex-col min-w-0 leading-none">
                <span className="font-headline text-xs font-bold text-primary uppercase tracking-wider truncate">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="mt-0.5 font-label text-[9px] font-semibold text-outline uppercase tracking-wider truncate">
                  Symbol of Excellence
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              className="w-9 h-9 rounded-sm border border-outline-variant bg-white flex items-center justify-center text-primary hover:bg-secondary-container transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeDrawer}
                className="flex items-center justify-between px-3 py-3.5 rounded-sm font-label text-sm font-semibold text-on-surface-variant hover:text-primary hover:bg-secondary-container/70 border-l-2 border-transparent hover:border-primary transition-colors duration-150"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-outline" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="p-5 border-t border-outline-variant bg-gradient-to-br from-primary to-secondary text-white">
            <p className="font-label text-[11px] font-semibold text-[#e6f2fc] tracking-wider uppercase mb-1.5">
              {SITE_CONFIG.tagline}
            </p>
            <div className="flex flex-col gap-1.5">
              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className="inline-flex items-center gap-2 font-body text-sm font-semibold text-white hover:text-[#e6f2fc] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneSecondaryTel}`}
                className="inline-flex items-center gap-2 font-body text-sm font-semibold text-white hover:text-[#e6f2fc] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneSecondaryDisplay}</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

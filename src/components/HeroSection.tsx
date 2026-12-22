import { ArrowRight } from 'lucide-react';
import { ASSETS, SITE_CONFIG } from '../data/siteData';
import { StudioImage } from './StudioImage';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between bg-surface-container-lowest overflow-hidden"
    >
      <StudioImage
        src={ASSETS.heroStudio}
        alt="Luxury black sedan with mirror-gloss paint finish inside Royal Crown Enterprise automotive paint studio"
        fallbackTitle="Royal Crown Enterprise Studio"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#141c27]/88 via-[#141c27]/55 to-[#141c27]/10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#141c27]/55 via-transparent to-[#141c27]/35"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-6 pt-16 pb-10 md:pt-24 md:pb-12 my-auto">
        <div className="max-w-3xl flex flex-col gap-6">
          <p className="font-label text-xs text-[#e2e8f0] tracking-[0.16em]">
            {SITE_CONFIG.locationKicker}
          </p>

          <h1
            className="font-display font-extrabold text-white uppercase tracking-tight leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
          >
            Precision Colour. Genuine Duxone®.
          </h1>

          <p className="font-headline text-xl md:text-2xl font-semibold text-[#f2cb57] text-balance">
            Authorized Duxone® Distributor, Colour Mixing Shop &amp; Paint Materials.
          </p>

          <p className="font-body text-base md:text-[17px] leading-relaxed text-[#e2e8f0] max-w-prose">
            Royal Crown Enterprise supplies genuine Duxone® automotive paints, custom colour mixing,
            clear coats, primers, hardeners, and refinishing materials for workshops and car
            owners in Bengaluru.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-[#e5bc47] text-[#1d1600] font-label text-sm font-semibold transition-colors duration-150 hover:bg-[#d4a932] whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2cb57]"
            >
              <span>Explore Paint Materials</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="#mixing"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-white/40 bg-[#141c27]/45 text-white font-label text-sm font-semibold transition-colors duration-150 hover:border-[#f2cb57] hover:text-[#f2cb57] whitespace-nowrap"
            >
              <span>Colour Mixing Counter</span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-outline-variant bg-surface/92 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <p className="font-label text-xs font-semibold text-primary tracking-[0.14em]">
            {SITE_CONFIG.tagline}
          </p>
          <div className="hidden sm:flex items-center gap-5 text-xs text-secondary font-body font-medium">
            <span>Duxone® Paints</span>
            <span className="text-outline" aria-hidden="true">
              /
            </span>
            <span>Colour Mixing</span>
            <span className="text-outline" aria-hidden="true">
              /
            </span>
            <span>Paint Materials</span>
          </div>
        </div>
      </div>
    </section>
  );
}

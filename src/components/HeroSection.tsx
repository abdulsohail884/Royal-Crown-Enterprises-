import { ArrowRight, Award, Droplets, Layers, ShieldCheck } from 'lucide-react';
import { ASSETS, SITE_CONFIG } from '../data/siteData';
import { StudioImage } from './StudioImage';

const HERO_PILLARS = [
  { icon: ShieldCheck, label: 'Authorized Duxone®', sub: 'Genuine Channel Supply' },
  { icon: Droplets, label: 'Colour Mixing Shop', sub: 'OEM Code & Sample Match' },
  { icon: Layers, label: 'Complete Systems', sub: 'Basecoat, Primer & 2K Clear' },
  { icon: Award, label: 'Symbol of Excellence', sub: 'Shivajinagar, Bengaluru' },
] as const;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex flex-col justify-between bg-surface-container-lowest overflow-hidden"
    >
      <div className="relative flex-1 min-h-[520px] lg:min-h-[600px] flex items-center">
        <StudioImage
          src={ASSETS.heroRackWatermark}
          alt="Cropped Duxone automotive paint mixing rack watermark backdrop"
          fallbackTitle="Royal Crown Enterprises — Duxone® Paint Systems"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-85 pointer-events-none select-none"
        />
        {/* Smooth light-to-dark left-to-right watermark wash giving text crisp contrast while keeping the rack rich on the right */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#f8fcff] via-[#eef6fc]/88 via-[54%] to-[#134c75]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/55 via-transparent to-[#1d6fa5]/18"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 md:px-6 py-16 md:py-24">
          <div className="max-w-3xl flex flex-col gap-5">
            <div className="inline-flex items-center gap-3 self-start">
              <span className="h-0.5 w-8 bg-primary" aria-hidden="true" />
              <p className="font-label text-[11px] sm:text-xs font-bold text-primary tracking-[0.15em] uppercase">
                {SITE_CONFIG.locationKicker}
              </p>
            </div>

            <h1
              className="font-display font-extrabold text-on-surface uppercase tracking-tight leading-[1.06]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)' }}
            >
              Precision Colour.
              <br />
              <span className="text-primary">Premium Finish.</span>
            </h1>

            <div className="flex flex-col gap-2.5 border-l-[3px] border-primary pl-4">
              <p className="font-headline text-lg md:text-[22px] font-bold text-on-surface text-balance">
                Authorized Duxone® Distributor
              </p>
              <p className="font-body text-sm md:text-[15.5px] font-bold text-on-secondary-container leading-relaxed">
                Automotive Paints <span className="text-primary px-1">|</span> DuPont Colour Mixing{' '}
                <span className="text-primary px-1">|</span> Coramax Paint{' '}
                <span className="text-primary px-1">|</span> Duxone® &amp; Paint Materials
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-white font-label text-sm font-semibold shadow-[0_8px_22px_rgba(29,111,165,0.28)] transition-all duration-150 hover:bg-primary-container hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Explore Paint Materials</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#mixing"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm border border-primary/40 bg-white/85 backdrop-blur-xs text-primary font-label text-sm font-semibold transition-all duration-150 hover:bg-secondary-container hover:border-primary whitespace-nowrap"
              >
                <span>Colour Mixing Counter</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp White Corporate Key Pillars Bar */}
      <div className="relative z-10 bg-white border-y border-outline-variant shadow-[0_4px_20px_rgba(29,111,165,0.06)]">
        <div className="h-[3px] w-full duxone-stripe" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {HERO_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.label} className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-sm bg-secondary-container text-primary flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-headline text-xs sm:text-[13px] font-bold text-on-surface leading-snug">
                    {pillar.label}
                  </span>
                  <span className="font-body text-xs text-on-surface-variant leading-snug truncate">
                    {pillar.sub}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

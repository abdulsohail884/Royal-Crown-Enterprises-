import { Check, MessageCircle, Phone } from 'lucide-react';
import { ASSETS, COLOUR_MIXING_HIGHLIGHTS, SITE_CONFIG } from '../data/siteData';
import { StudioImage } from './StudioImage';

interface ColourMixingSectionProps {
  onMessageMixingDesk: () => void;
  onCallMixingDesk: () => void;
}

const MIXING_STEPS = [
  { step: '01', label: 'Share Paint Code' },
  { step: '02', label: 'Digital Weigh & Tint' },
  { step: '03', label: 'Exact Shade Check' },
] as const;

export function ColourMixingSection({
  onMessageMixingDesk,
  onCallMixingDesk,
}: ColourMixingSectionProps) {
  return (
    <section id="mixing" className="py-16 md:py-24 bg-white border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 flex flex-col justify-center gap-6 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
            <span className="font-label text-xs font-bold text-primary tracking-[0.16em] uppercase">
              In-House Colour Mixing Shop
            </span>
          </div>

          <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
            Exact Shade Matching for Workshops &amp; Car Owners.
          </h2>

          <p className="font-body text-base md:text-[17px] leading-relaxed text-on-surface-variant">
            Bring your vehicle paint code, fuel flap, or damaged panel to our mixing counter on
            Haines Road, Shivajinagar. We mix genuine Duxone® solid, metallic, and pearl formulas
            fresh to order—paired with the right reducer, primer, and clear coat.
          </p>

          {/* Compact 3-Step Mixing Strip */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-md bg-surface-container-lowest border border-outline-variant">
            {MIXING_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className={`flex flex-col gap-0.5 ${
                  idx > 0 ? 'pl-3 border-l border-outline-variant' : ''
                }`}
              >
                <span className="font-mono text-xs font-bold text-secondary tabular-nums">
                  {item.step}
                </span>
                <span className="font-headline text-xs sm:text-[13px] font-bold text-on-surface leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COLOUR_MIXING_HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 p-3.5 rounded-sm bg-surface-container-lowest border border-outline-variant border-l-2 border-l-secondary font-title text-sm font-semibold text-on-surface"
              >
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onMessageMixingDesk}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-primary text-white font-label text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Message Mixing Counter</span>
            </button>
            <button
              type="button"
              onClick={onCallMixingDesk}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-primary/40 bg-white text-primary font-label text-xs font-semibold hover:bg-secondary-container hover:border-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Call {SITE_CONFIG.phoneDisplay}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2">
          <div className="relative">
            {/* Soft sky-blue offset frame */}
            <div
              className="hidden sm:block absolute -bottom-3 -right-3 w-full h-full rounded-md bg-secondary-container border border-outline-variant"
              aria-hidden="true"
            />
            <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-[0_14px_34px_rgba(29,111,165,0.12)]">
              <div className="h-[3px] w-full duxone-stripe" aria-hidden="true" />
              <StudioImage
                src={ASSETS.mixingStudio3d}
                alt="Two paint shop technicians working together behind a stainless-steel mixing counter—one matching car colour swatches while the other pours metallic paint on a digital scale"
                fallbackTitle="Precision Colour Mixing Studio"
                className="w-full h-80 md:h-[440px] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

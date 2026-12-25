import { useState } from 'react';
import {
  Award,
  Car,
  CheckCircle2,
  Cog,
  Crosshair,
  Hammer,
  Headset,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Paintbrush,
  Phone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  ABOUT_CAPABILITIES,
  ASSETS,
  LOCAL_SPECIALTIES,
  PROCESS_STEPS,
  SITE_CONFIG,
  VEHICLE_BRANDS,
  WHY_CHOOSE_ITEMS,
  type ProductItem,
  type ServiceItem,
  type WhyChooseItem,
} from './data/siteData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { ColourMixingSection } from './components/ColourMixingSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { CrownLogo } from './components/CrownLogo';
import { StudioImage } from './components/StudioImage';
import {
  LegalModal,
  LightboxModal,
  QuickActionModal,
  ServiceModal,
  type QuickActionKind,
  type QuickActionState,
} from './components/Modals';

const CAPABILITY_ICONS = [Wrench, Paintbrush, Sparkles, Hammer, Car, CheckCircle2] as const;

function WhyChooseIcon({ kind }: { kind: WhyChooseItem['icon'] }) {
  switch (kind) {
    case 'precision':
      return <Cog className="w-6 h-6" aria-hidden="true" />;
    case 'layers':
      return <Layers className="w-6 h-6" aria-hidden="true" />;
    case 'focus':
      return <Crosshair className="w-6 h-6" aria-hidden="true" />;
    case 'engineering':
      return <Wrench className="w-6 h-6" aria-hidden="true" />;
    case 'support':
      return <Headset className="w-6 h-6" aria-hidden="true" />;
    case 'quality':
      return <Award className="w-6 h-6" aria-hidden="true" />;
  }
}

export default function App() {
  const [activeProductModal, setActiveProductModal] = useState<ProductItem | null>(null);
  const [activeServiceModal, setActiveServiceModal] = useState<ServiceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [legalKind, setLegalKind] = useState<'privacy' | 'terms' | null>(null);
  const [quickAction, setQuickAction] = useState<QuickActionState | null>(null);

  const openQuickAction = (kind: QuickActionKind, href?: string) => {
    setQuickAction({ kind, href });
  };

  const handleEnquireTopic = (topic: string) => {
    const msg = `Hello Royal Crown Enterprises, I would like to enquire about ${topic}. Please share availability and pricing details.`;
    const href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    openQuickAction('whatsapp', href);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      <Header />

      <main>
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. About Royal Crown Enterprises */}
        <section
          id="about"
          className="py-16 md:py-24 bg-white border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-[0_14px_34px_rgba(29,111,165,0.12)]">
                <div className="h-[3px] w-full duxone-stripe" aria-hidden="true" />
                <StudioImage
                  src={ASSETS.aboutGlazeRed}
                  alt="Technician in white cotton gloves checking a brushed metal paddle dipped in glossy Glaze Red metallic paint beside base and tinted swatch cards at the Duxone mixing rack"
                  fallbackTitle="MG Hector Glaze Red — Two-Stage Colour Matching"
                  className="w-full h-80 md:h-[440px] object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center gap-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
                <span className="font-label text-xs font-bold text-primary tracking-[0.16em] uppercase">
                  About Us · {SITE_CONFIG.partnerLabel}
                </span>
              </div>
              <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                Premier Destination for Automotive Refinishing in Bengaluru.
              </h2>
              <div className="flex flex-col gap-3.5 font-body text-[15px] md:text-base leading-relaxed text-on-surface-variant">
                <p>
                  Royal Crown Enterprises is a trusted destination for automotive refinishing
                  products and paint solutions in Bengaluru. As an authorized Duxone® channel
                  partner, we specialize in quality automotive paint materials, professional colour
                  mixing, and refinishing solutions.
                </p>
                <p>
                  We offer DuPont Colour Mixing solutions, Coramax Paint products, and Duxone®
                  automotive refinishing systems, catering to professional garages, car body shops,
                  painters, and individual automotive enthusiasts.
                </p>
                <p>
                  Our product range includes automotive paints, colour mixing solutions, primers,
                  surfacers, clear coats, hardeners, thinners, and body fillers.
                </p>
                <p>
                  At Royal Crown Enterprises, our commitment is to deliver genuine products,
                  accurate colour matching, reliable quality, and professional support to help
                  achieve an exceptional finish on every vehicle.
                </p>
              </div>

              <div className="pl-4 border-l-[3px] border-primary flex flex-col gap-1">
                <p className="font-headline text-sm font-bold text-on-surface">
                  Royal Crown Enterprises
                </p>
                <p className="font-body text-sm font-medium text-on-surface-variant">
                  Your Trusted Partner in Automotive Paints &amp; Refinishing Solutions.
                </p>
                <p className="pt-1 font-label text-xs font-bold text-primary tracking-[0.1em] uppercase">
                  PRECISION COLOUR. QUALITY PRODUCTS. PERFECT FINISH.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {ABOUT_CAPABILITIES.map((capability, idx) => {
                  const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
                  return (
                    <div
                      key={capability}
                      className="flex items-center gap-3 p-3.5 rounded-sm bg-surface-container-lowest border border-outline-variant border-l-2 border-l-secondary"
                    >
                      <Icon className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      <span className="font-title text-[14px] font-bold text-on-surface">
                        {capability}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Duxone® Paint Materials Catalog */}
        <ProductsSection
          onViewProduct={setActiveProductModal}
          onEnquireProduct={handleEnquireTopic}
        />

        {/* 4. In-House Colour Mixing Shop */}
        <ColourMixingSection
          onMessageMixingDesk={() => handleEnquireTopic('custom automotive colour mixing and shade matching')}
          onCallMixingDesk={() => openQuickAction('call', `tel:${SITE_CONFIG.phoneTel}`)}
        />

        {/* 5. Automotive Refinishing Services */}
        <ServicesSection onViewService={setActiveServiceModal} />

        {/* 6. Why Choose Royal Crown Enterprises */}
        <section
          id="why-choose"
          className="py-16 md:py-24 bg-white border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
                <span className="font-label text-xs font-bold text-primary tracking-[0.16em] uppercase">
                  The Royal Crown Standard
                </span>
              </div>
              <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                Why Choose Royal Crown Enterprises?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="group p-6 rounded-md bg-surface-container-lowest border border-outline-variant border-t-2 border-t-transparent hover:border-t-primary hover:bg-white hover:shadow-[0_12px_28px_rgba(29,111,165,0.09)] flex items-start gap-4 transition-all duration-200"
                >
                  <span className="w-12 h-12 rounded-sm bg-secondary-container text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                    <WhyChooseIcon kind={item.icon} />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-base font-bold text-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Our Work — Before & After Gallery */}
        <GallerySection onOpenLightbox={(idx) => setLightboxIndex(idx)} />

        {/* 8. Our Process */}
        <section
          id="process"
          className="py-16 md:py-24 bg-white border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
                <span className="font-label text-xs font-bold text-primary tracking-[0.16em] uppercase">
                  How Ordering Works
                </span>
              </div>
              <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                Four-Step Colour Mixing &amp; Supply Flow
              </h2>
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div
                className="hidden lg:block absolute top-11 left-12 right-12 h-0.5 duxone-stripe opacity-40 pointer-events-none"
                aria-hidden="true"
              />
              {PROCESS_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative p-6 rounded-md bg-surface-container-lowest border border-outline-variant flex flex-col gap-4 hover:bg-white hover:border-secondary hover:shadow-[0_10px_24px_rgba(29,111,165,0.09)] transition-all duration-200"
                >
                  <span
                    className={`w-10 h-10 rounded-sm flex items-center justify-center font-mono text-sm font-bold text-white tabular-nums shadow-xs ${
                      idx === PROCESS_STEPS.length - 1 ? 'bg-secondary' : 'bg-primary'
                    }`}
                  >
                    {item.step}
                  </span>
                  <h3 className="font-headline text-lg font-bold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Premium Vehicle Showcase */}
        <section
          id="vehicles"
          className="py-16 md:py-24 bg-surface-container-lowest border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-3 max-w-2xl">
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
                  <span className="font-label text-xs font-bold text-primary tracking-[0.16em] uppercase">
                    Vehicle Compatibility
                  </span>
                </div>
                <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                  Built for Luxury &amp; Everyday Passenger Vehicles
                </h2>
              </div>
              <p className="font-body text-xs leading-relaxed text-outline max-w-md">
                Illustrative vehicle categories supported with Duxone® colour formulas, without
                claiming official OEM brand partnerships or authorised service status.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {VEHICLE_BRANDS.map((brand) => (
                <div
                  key={brand.name}
                  className="p-5 rounded-sm bg-white border border-outline-variant text-center shadow-2xs transition-all duration-150 hover:border-primary hover:-translate-y-0.5"
                >
                  <span
                    className={`font-headline text-sm sm:text-base font-bold ${
                      brand.subtle ? 'text-primary' : 'text-on-surface'
                    }`}
                  >
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Location & Contact */}
        <section
          id="location"
          className="py-16 md:py-24 bg-white border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
                <span className="font-label text-xs font-bold text-primary tracking-[0.16em] uppercase">
                  Find Us in Bengaluru
                </span>
              </div>
              <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                Visit Royal Crown Enterprises.
              </h2>

              <div className="p-5 rounded-md bg-surface-container-lowest border border-outline-variant border-l-4 border-l-primary flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="font-body text-[15px] leading-relaxed text-on-surface">
                    {SITE_CONFIG.addressLines.map((line, idx) => (
                      <span key={line}>
                        {line}
                        {idx < SITE_CONFIG.addressLines.length - 1 ? <br /> : null}
                      </span>
                    ))}
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`tel:${SITE_CONFIG.phoneTel}`}
                    className="group flex items-center gap-2.5 p-2.5 rounded-sm bg-white border border-outline-variant hover:border-primary transition-colors"
                  >
                    <span className="w-8 h-8 rounded-sm bg-secondary-container text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col leading-tight min-w-0">
                      <span className="font-label text-[9.5px] font-bold text-outline uppercase tracking-wider">
                        Primary · WhatsApp
                      </span>
                      <span className="font-label text-[13px] font-bold text-on-surface tabular-nums whitespace-nowrap">
                        {SITE_CONFIG.phoneDisplay}
                      </span>
                    </div>
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phoneSecondaryTel}`}
                    className="group flex items-center gap-2.5 p-2.5 rounded-sm bg-white border border-outline-variant hover:border-primary transition-colors"
                  >
                    <span className="w-8 h-8 rounded-sm bg-secondary-container text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col leading-tight min-w-0">
                      <span className="font-label text-[9.5px] font-bold text-outline uppercase tracking-wider">
                        Alternate Line
                      </span>
                      <span className="font-label text-[13px] font-bold text-on-surface tabular-nums whitespace-nowrap">
                        {SITE_CONFIG.phoneSecondaryDisplay}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openQuickAction('directions', SITE_CONFIG.mapsDirectionsUrl)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-primary text-white font-label text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </button>
                <button
                  type="button"
                  onClick={() => openQuickAction('call', `tel:${SITE_CONFIG.phoneTel}`)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-secondary text-white font-label text-xs font-semibold hover:bg-primary transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => openQuickAction('whatsapp')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-primary/40 bg-white text-primary font-label text-xs font-semibold hover:bg-secondary-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>

              {/* Clean unboxed service area metadata */}
              <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
                <span className="font-label text-xs font-bold text-primary tracking-wider uppercase">
                  Bengaluru Service Areas &amp; Specialties
                </span>
                <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                  {LOCAL_SPECIALTIES.join('  ·  ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container-lowest studio-grid-bg h-80 md:h-[460px] shadow-[0_12px_32px_rgba(29,111,165,0.09)]">
                <iframe
                  title="Royal Crown Enterprises Location — Ground Floor, Haines Road, 3, 1st Cross Rd, Sulthangunta, Shivaji Nagar, Bengaluru"
                  src={SITE_CONFIG.mapsEmbedUrl}
                  className="relative z-10 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-sm bg-white/95 backdrop-blur-xs border border-outline-variant shadow-lg flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-headline text-sm font-bold text-on-surface">
                        {SITE_CONFIG.brandName}
                      </span>
                      <span className="font-body text-xs text-on-surface-variant truncate">
                        {SITE_CONFIG.addressShort}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openQuickAction('directions', SITE_CONFIG.mapsDirectionsUrl)}
                    className="px-3.5 py-2 rounded-sm bg-primary text-white font-label text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer shrink-0"
                  >
                    Open in Maps
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Fresh Light-Blue Corporate Footer with White PDF Monogram */}
      <footer className="bg-gradient-to-br from-[#1d6fa5] via-[#2580bc] to-[#3495d1] text-white">
        <div className="h-[3px] w-full bg-white/30" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-14 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-3.5">
                <CrownLogo size="md" tone="white" />
                <div className="flex flex-col leading-none">
                  <span className="font-headline text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                    {SITE_CONFIG.brandName}
                  </span>
                  <span className="mt-1 font-label text-[10px] font-semibold text-[#dff0fb] tracking-[0.14em] uppercase">
                    Authorized Duxone® Partner
                  </span>
                </div>
              </div>
              <p className="font-label text-xs font-semibold text-[#eaf5fc] tracking-wider uppercase">
                &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </p>
              <p className="font-body text-xs leading-relaxed text-[#e0effa] max-w-sm">
                {SITE_CONFIG.addressFull}.
              </p>
              <div className="flex flex-col gap-1.5">
                <a
                  href={`tel:${SITE_CONFIG.phoneTel}`}
                  className="inline-flex items-center gap-2 font-label text-sm font-semibold text-white hover:text-[#dff0fb] transition-colors w-fit tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneSecondaryTel}`}
                  className="inline-flex items-center gap-2 font-label text-sm font-semibold text-white hover:text-[#dff0fb] transition-colors w-fit tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneSecondaryDisplay}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-3">
              <span className="font-label text-xs font-bold text-[#e6f3fc] tracking-wider uppercase">
                Quick Links
              </span>
              <nav className="flex flex-col gap-2" aria-label="Footer Navigation">
                <a
                  href="#hero"
                  className="font-body text-xs text-white/85 hover:text-white transition-colors w-fit"
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="font-body text-xs text-white/85 hover:text-white transition-colors w-fit"
                >
                  About Us
                </a>
                <a
                  href="#products"
                  className="font-body text-xs text-white/85 hover:text-white transition-colors w-fit"
                >
                  Duxone® Products
                </a>
                <a
                  href="#mixing"
                  className="font-body text-xs text-white/85 hover:text-white transition-colors w-fit"
                >
                  Colour Mixing Shop
                </a>
                <a
                  href="#services"
                  className="font-body text-xs text-white/85 hover:text-white transition-colors w-fit"
                >
                  Refinishing Services
                </a>
                <a
                  href="#gallery"
                  className="font-body text-xs text-white/85 hover:text-white transition-colors w-fit"
                >
                  Gallery
                </a>
                <a
                  href="#location"
                  className="font-body text-xs text-white/85 hover:text-white transition-colors w-fit"
                >
                  Location
                </a>
              </nav>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <span className="font-label text-xs font-bold text-[#e6f3fc] tracking-wider uppercase">
                Legal
              </span>
              <div className="flex flex-col gap-2 items-start">
                <button
                  type="button"
                  onClick={() => setLegalKind('privacy')}
                  className="font-body text-xs text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setLegalKind('terms')}
                  className="font-body text-xs text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  Terms and Conditions
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/25 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs text-[#e0effa]">
              © 2026 Royal Crown Enterprises. All rights reserved.
            </p>
            <p className="font-body text-xs text-[#e0effa]">
              Haines Road, Shivaji Nagar, Bengaluru 560051
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Action Button */}
      <button
        type="button"
        onClick={() => openQuickAction('whatsapp')}
        aria-label="Chat with Royal Crown Enterprises on WhatsApp"
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary border border-primary-container font-label text-xs font-semibold hover:bg-primary-container transition-transform duration-150 hover:scale-105 cursor-pointer shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>

      {/* Modals */}
      <ServiceModal
        service={activeProductModal}
        labelPrefix="Duxone® Material"
        onClose={() => setActiveProductModal(null)}
        onEnquire={handleEnquireTopic}
      />
      <ServiceModal
        service={activeServiceModal}
        labelPrefix="Service"
        onClose={() => setActiveServiceModal(null)}
        onEnquire={handleEnquireTopic}
      />
      <LightboxModal
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
      <LegalModal kind={legalKind} onClose={() => setLegalKind(null)} />
      <QuickActionModal action={quickAction} onClose={() => setQuickAction(null)} />
    </div>
  );
}

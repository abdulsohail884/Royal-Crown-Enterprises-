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
    const msg = `Hello Royal Crown Enterprise, I would like to enquire about ${topic}. Please share availability and pricing details.`;
    const href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    openQuickAction('whatsapp', href);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      <Header />

      <main>
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. About Royal Crown Enterprise */}
        <section
          id="about"
          className="py-16 md:py-24 bg-surface border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container-low h-full">
                <StudioImage
                  src={ASSETS.aboutCraftsmanship}
                  alt="Automotive refinishing specialist inspecting glossy black paintwork under precision studio lighting"
                  fallbackTitle="Master Craftsmanship Studio"
                  className="w-full h-80 md:h-[440px] lg:h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center gap-6">
              <span className="font-label text-xs font-semibold text-primary tracking-[0.16em]">
                {SITE_CONFIG.partnerLabel}
              </span>
              <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                Trusted Duxone® Distributor, Colour Mixing &amp; Paint Material Solutions.
              </h2>
              <p className="font-body text-base md:text-[17px] leading-relaxed text-on-surface-variant">
                Royal Crown Enterprise is an authorized channel partner of Duxone® in Bamboo
                Bazaar, Shivajinagar, Bengaluru. We run an in-house automotive colour mixing shop
                and supply complete paint materials, primers, clear coats, hardeners, and
                refinishing consumables for workshops and car owners.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {ABOUT_CAPABILITIES.map((capability, idx) => {
                  const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
                  return (
                    <div
                      key={capability}
                      className="flex items-center gap-3 p-3.5 rounded-sm bg-surface-container-low border border-outline-variant"
                    >
                      <Icon className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      <span className="font-title text-[15px] font-semibold text-on-surface">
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

        {/* 4. Why Choose Royal Crown Enterprise */}
        <section
          id="why-choose"
          className="py-16 md:py-24 bg-surface border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-xs font-semibold text-primary tracking-[0.16em]">
                The Royal Crown Standard
              </span>
              <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                Why Choose Royal Crown Enterprise?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-md bg-surface-container-low border border-outline-variant flex items-start gap-4"
                >
                  <span className="w-12 h-12 rounded-sm bg-surface-container-high border border-outline-variant flex items-center justify-center text-primary shrink-0">
                    <WhyChooseIcon kind={item.icon} />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-base font-semibold text-on-surface">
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

        {/* 5. Our Work — Before & After Gallery */}
        <GallerySection onOpenLightbox={(idx) => setLightboxIndex(idx)} />

        {/* 6. Our Process */}
        <section
          id="process"
          className="py-16 md:py-24 bg-surface border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-xs font-semibold text-primary tracking-[0.16em]">
                How Ordering Works
              </span>
              <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                Four-Step Colour Mixing &amp; Supply Flow
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-4"
                >
                  <span className="font-headline text-2xl font-bold text-primary tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-headline text-lg font-semibold text-on-surface">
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

        {/* 7. Premium Vehicle Showcase */}
        <section
          id="vehicles"
          className="py-16 md:py-24 bg-surface-container-lowest border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-3 max-w-2xl">
                <span className="font-label text-xs font-semibold text-primary tracking-[0.16em]">
                  Premium Vehicle Showcase
                </span>
                <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                  Built for Luxury &amp; Everyday Passenger Vehicles
                </h2>
              </div>
              <p className="font-body text-xs leading-relaxed text-outline max-w-md">
                Illustrative vehicle categories we welcome at our Shivajinagar studio, without
                claiming official brand partnerships or authorised service status.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {VEHICLE_BRANDS.map((brand) => (
                <div
                  key={brand.name}
                  className="p-5 rounded-sm bg-surface-container-low border border-outline-variant text-center transition-colors duration-150 hover:border-royal-gold/60"
                >
                  <span
                    className={`font-headline text-base font-semibold ${
                      brand.subtle ? 'text-secondary' : 'text-on-surface'
                    }`}
                  >
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Location & Contact */}
        <section
          id="location"
          className="py-16 md:py-24 bg-surface-container-lowest border-t border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="font-label text-xs font-semibold text-primary tracking-[0.16em]">
                Find Us in Bengaluru
              </span>
              <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
                Visit Royal Crown Enterprise.
              </h2>

              <div className="p-5 rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-3">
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
                <div className="flex items-center gap-3 pt-3 border-t border-outline-variant">
                  <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-label text-sm font-semibold text-secondary tabular-nums">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openQuickAction('directions', SITE_CONFIG.mapsDirectionsUrl)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </button>
                <button
                  type="button"
                  onClick={() => openQuickAction('call', `tel:${SITE_CONFIG.phoneTel}`)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-secondary/70 text-secondary font-label text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => openQuickAction('whatsapp')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm border border-outline-variant bg-surface-container text-on-surface font-label text-xs font-semibold hover:border-royal-gold hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>

              {/* Clean unboxed service area metadata */}
              <div className="pt-4 border-t border-outline-variant flex flex-col gap-2">
                <span className="font-label text-xs font-semibold text-outline tracking-wider">
                  Bengaluru Service Areas &amp; Specialties
                </span>
                <p className="font-body text-xs leading-relaxed text-on-surface-variant">
                  {LOCAL_SPECIALTIES.join('  ·  ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container-low studio-grid-bg h-80 md:h-[460px]">
                <iframe
                  title="Royal Crown Enterprise Location — Ground Floor, Haines Road, 3, 1st Cross Rd, Sulthangunta, Shivaji Nagar, Bengaluru"
                  src={SITE_CONFIG.mapsEmbedUrl}
                  className="relative z-10 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-sm bg-surface-container-low/95 backdrop-blur-xs border border-outline-variant shadow-md flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <div className="flex flex-col min-w-0">
                      <span className="font-headline text-sm font-semibold text-on-surface">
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
                    className="px-3.5 py-2 rounded-sm bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer shrink-0"
                  >
                    Open in Maps
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant pt-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <CrownLogo size="sm" />
              <span className="font-headline text-sm font-bold text-on-surface uppercase tracking-wider">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="font-body text-sm text-primary">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="font-body text-xs leading-relaxed text-outline max-w-sm">
              {SITE_CONFIG.addressFull}.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-label text-xs font-semibold text-on-surface tracking-wider">
              Quick Links
            </span>
            <nav className="flex flex-col gap-2" aria-label="Footer Navigation">
              <a
                href="#hero"
                className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors w-fit"
              >
                Home
              </a>
              <a
                href="#about"
                className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors w-fit"
              >
                About Us
              </a>
              <a
                href="#products"
                className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors w-fit"
              >
                Duxone® Products
              </a>
              <a
                href="#mixing"
                className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors w-fit"
              >
                Colour Mixing Shop
              </a>
              <a
                href="#services"
                className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors w-fit"
              >
                Refinishing Services
              </a>
              <a
                href="#gallery"
                className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors w-fit"
              >
                Gallery
              </a>
              <a
                href="#location"
                className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors w-fit"
              >
                Location
              </a>
            </nav>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="font-label text-xs font-semibold text-on-surface tracking-wider">
              Legal
            </span>
            <div className="flex flex-col gap-2 items-start">
              <button
                type="button"
                onClick={() => setLegalKind('privacy')}
                className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalKind('terms')}
                className="font-body text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                Terms and Conditions
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 mt-10 pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-outline">
            © 2026 Royal Crown Enterprise. All rights reserved.
          </p>
          <p className="font-body text-xs text-outline">
            Haines Road, Shivaji Nagar, Bengaluru 560051
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Action Button */}
      <button
        type="button"
        onClick={() => openQuickAction('whatsapp')}
        aria-label="Chat with Royal Crown Enterprise on WhatsApp"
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

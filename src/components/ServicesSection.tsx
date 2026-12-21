import { SERVICES, type ServiceGraphicKey, type ServiceItem } from '../data/siteData';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  onViewService: (service: ServiceItem) => void;
}

function ServiceSchematic({ kind }: { kind: ServiceGraphicKey }) {
  if (kind === 'collision') {
    return (
      <div className="relative w-full h-52 bg-gradient-to-br from-surface-container-high via-surface-container-low to-obsidian studio-grid-bg flex items-center justify-center overflow-hidden border-b border-outline-variant">
        <svg
          viewBox="0 0 360 180"
          className="w-[82%] h-auto"
          fill="none"
          aria-hidden="true"
        >
          <line x1="20" y1="90" x2="340" y2="90" stroke="#D4AF37" strokeOpacity="0.35" strokeDasharray="4 4" />
          <line x1="180" y1="18" x2="180" y2="162" stroke="#D4AF37" strokeOpacity="0.2" strokeDasharray="4 4" />
          <path
            d="M44 114 L64 78 C72 64 90 54 114 52 L212 52 C238 52 256 64 268 78 L314 90 C324 94 328 104 326 116 L320 124 L42 124 Z"
            stroke="#C1C7D3"
            strokeWidth="1.6"
            fill="#1E2025"
            fillOpacity="0.7"
          />
          <path
            d="M96 58 L206 58 C224 58 238 66 248 78 L88 78 Z"
            stroke="#D4AF37"
            strokeOpacity="0.8"
            strokeWidth="1.2"
          />
          <line x1="148" y1="58" x2="148" y2="122" stroke="#8B919D" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="226" y1="78" x2="226" y2="122" stroke="#8B919D" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="98" cy="124" r="21" fill="#0A0A0C" stroke="#D4AF37" strokeWidth="1.6" />
          <circle cx="98" cy="124" r="10" stroke="#C1C7D3" strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="268" cy="124" r="21" fill="#0A0A0C" stroke="#D4AF37" strokeWidth="1.6" />
          <circle cx="268" cy="124" r="10" stroke="#C1C7D3" strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="256" cy="88" r="4" fill="#F2CA50" />
          <circle cx="256" cy="88" r="11" stroke="#F2CA50" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="42" y1="152" x2="326" y2="152" stroke="#8B919D" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="42" y1="147" x2="42" y2="157" stroke="#D4AF37" strokeWidth="1.2" />
          <line x1="326" y1="147" x2="326" y2="157" stroke="#D4AF37" strokeWidth="1.2" />
          <text x="184" y="146" fill="#B6BCC8" fontSize="9" fontFamily="Space Mono, monospace" textAnchor="middle">
            PANEL &amp; CHASSIS ALIGNMENT
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'refinishing') {
    return (
      <div className="relative w-full h-52 bg-gradient-to-br from-surface-container-high via-surface-container-low to-obsidian studio-grid-bg flex items-center justify-center overflow-hidden border-b border-outline-variant">
        <svg
          viewBox="0 0 360 180"
          className="w-[82%] h-auto"
          fill="none"
          aria-hidden="true"
        >
          {/* Multi-layer automotive coating cross section */}
          <rect x="46" y="34" width="268" height="20" rx="2" fill="#F2CA50" fillOpacity="0.18" stroke="#F2CA50" strokeWidth="1.4" />
          <rect x="46" y="60" width="268" height="22" rx="2" fill="#D4AF37" fillOpacity="0.14" stroke="#D4AF37" strokeWidth="1.2" />
          <rect x="46" y="88" width="268" height="24" rx="2" fill="#C1C7D3" fillOpacity="0.12" stroke="#C1C7D3" strokeOpacity="0.7" strokeWidth="1.1" />
          <rect x="46" y="118" width="268" height="26" rx="2" fill="#282A30" stroke="#8B919D" strokeOpacity="0.6" strokeWidth="1" />
          <path d="M68 44 L140 44 L154 34 L212 34 L226 44 L292 44" stroke="#F2CA50" strokeOpacity="0.65" strokeWidth="1" />
          <text x="58" y="48" fill="#F2CA50" fontSize="9.5" fontFamily="Space Mono, monospace">01 · HIGH-GLOSS CLEAR COAT</text>
          <text x="58" y="75" fill="#E3E2E6" fontSize="9.5" fontFamily="Space Mono, monospace">02 · COLOUR-MATCHED BASECOAT</text>
          <text x="58" y="104" fill="#C1C7D3" fontSize="9.5" fontFamily="Space Mono, monospace">03 · PRIMER &amp; SEALER LAYER</text>
          <text x="58" y="135" fill="#8B919D" fontSize="9.5" fontFamily="Space Mono, monospace">04 · TREATED BODY SUBSTRATE</text>
          <text x="180" y="162" fill="#B6BCC8" fontSize="8.5" fontFamily="Space Mono, monospace" textAnchor="middle">
            MULTI-STAGE REFINISHING PROFILE
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-52 bg-gradient-to-br from-surface-container-high via-surface-container-low to-obsidian studio-grid-bg flex items-center justify-center overflow-hidden border-b border-outline-variant">
      <svg
        viewBox="0 0 360 180"
        className="w-[82%] h-auto"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M42 126 C52 80 78 52 132 48 L228 48 C282 52 308 80 318 126 L296 138 L64 138 Z"
          stroke="#C1C7D3"
          strokeWidth="1.4"
          fill="#1E2025"
          fillOpacity="0.65"
        />
        <path
          d="M72 92 L288 92 L274 126 L86 126 Z"
          stroke="#D4AF37"
          strokeWidth="1.3"
          fill="#D4AF37"
          fillOpacity="0.08"
        />
        <rect x="64" y="68" width="54" height="16" rx="4" stroke="#F2CA50" strokeWidth="1.1" fill="#0A0A0C" />
        <rect x="242" y="68" width="54" height="16" rx="4" stroke="#F2CA50" strokeWidth="1.1" fill="#0A0A0C" />
        <line x1="126" y1="74" x2="234" y2="74" stroke="#8B919D" strokeOpacity="0.6" strokeWidth="1" />
        <line x1="126" y1="80" x2="234" y2="80" stroke="#8B919D" strokeOpacity="0.4" strokeWidth="1" />
        <line x1="180" y1="30" x2="180" y2="148" stroke="#D4AF37" strokeOpacity="0.25" strokeDasharray="3 4" />
        <circle cx="96" cy="110" r="3.5" fill="#F2CA50" />
        <circle cx="264" cy="110" r="3.5" fill="#F2CA50" />
        <text x="180" y="160" fill="#B6BCC8" fontSize="8.5" fontFamily="Space Mono, monospace" textAnchor="middle">
          BUMPER &amp; EXTERIOR PANEL CONTOUR
        </text>
      </svg>
    </div>
  );
}

export function ServicesSection({ onViewService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-16 md:py-24 bg-surface-container-lowest border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-xs font-semibold text-primary tracking-[0.16em]">
              Our Premium Services
            </span>
            <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
              Specialized Bodywork &amp; Paint Studio Solutions
            </h2>
          </div>
          <p className="font-body text-[15px] text-on-surface-variant max-w-md leading-relaxed">
            Every vehicle receives tailored surface preparation, colour matching, and studio-grade
            clear-coat finishing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="h-full flex flex-col justify-between rounded-md bg-surface-container-low border border-outline-variant overflow-hidden transition-colors duration-150 hover:border-royal-gold"
            >
              <div>
                {service.image ? (
                  <div className="border-b border-outline-variant overflow-hidden bg-obsidian">
                    <StudioImage
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      fallbackTitle={service.title}
                      className="w-full h-52 object-cover"
                    />
                  </div>
                ) : (
                  <ServiceSchematic kind={service.graphicKey ?? 'collision'} />
                )}

                <div className="p-6 flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-primary tabular-nums tracking-wider">
                    {service.index} / Service
                  </span>
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              <footer className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onViewService(service)}
                  className="px-4 py-2.5 rounded-sm border border-outline-variant text-on-surface font-label text-xs font-semibold hover:border-secondary hover:text-primary transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  View Service
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

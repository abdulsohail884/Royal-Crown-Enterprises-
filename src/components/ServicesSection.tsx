import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceGraphicKey, type ServiceItem } from '../data/siteData';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  onViewService: (service: ServiceItem) => void;
}

function ServiceSchematic({ kind }: { kind: ServiceGraphicKey }) {
  if (kind === 'collision') {
    return (
      <div className="relative w-full h-52 bg-gradient-to-br from-[#f8fbff] via-[#eef6fd] to-[#e1effa] studio-grid-bg flex items-center justify-center overflow-hidden border-b border-outline-variant">
        <svg viewBox="0 0 360 180" className="w-[82%] h-auto" fill="none" aria-hidden="true">
          <line x1="20" y1="90" x2="340" y2="90" stroke="#2B88C9" strokeOpacity="0.28" strokeDasharray="4 4" />
          <line x1="180" y1="18" x2="180" y2="162" stroke="#2B88C9" strokeOpacity="0.22" strokeDasharray="4 4" />
          <path
            d="M44 114 L64 78 C72 64 90 54 114 52 L212 52 C238 52 256 64 268 78 L314 90 C324 94 328 104 326 116 L320 124 L42 124 Z"
            stroke="#1D6FA5"
            strokeWidth="1.6"
            fill="#FFFFFF"
            fillOpacity="0.94"
          />
          <path
            d="M96 58 L206 58 C224 58 238 66 248 78 L88 78 Z"
            stroke="#2B88C9"
            strokeOpacity="0.9"
            strokeWidth="1.3"
          />
          <line x1="148" y1="58" x2="148" y2="122" stroke="#648099" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="226" y1="78" x2="226" y2="122" stroke="#648099" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="98" cy="124" r="21" fill="#E6F2FC" stroke="#1D6FA5" strokeWidth="1.8" />
          <circle cx="98" cy="124" r="10" stroke="#2B88C9" strokeOpacity="0.85" strokeWidth="1.1" />
          <circle cx="268" cy="124" r="21" fill="#E6F2FC" stroke="#1D6FA5" strokeWidth="1.8" />
          <circle cx="268" cy="124" r="10" stroke="#2B88C9" strokeOpacity="0.85" strokeWidth="1.1" />
          <circle cx="256" cy="88" r="4" fill="#2B88C9" />
          <circle cx="256" cy="88" r="11" stroke="#70B8E4" strokeOpacity="0.65" strokeWidth="1.2" />
          <line x1="42" y1="152" x2="326" y2="152" stroke="#648099" strokeOpacity="0.55" strokeWidth="1" />
          <line x1="42" y1="147" x2="42" y2="157" stroke="#2B88C9" strokeWidth="1.3" />
          <line x1="326" y1="147" x2="326" y2="157" stroke="#2B88C9" strokeWidth="1.3" />
          <text x="184" y="146" fill="#1A3750" fontSize="9" fontFamily="Space Mono, monospace" textAnchor="middle">
            PANEL &amp; CHASSIS ALIGNMENT
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'refinishing') {
    return (
      <div className="relative w-full h-52 bg-gradient-to-br from-[#f8fbff] via-[#eef6fd] to-[#e1effa] studio-grid-bg flex items-center justify-center overflow-hidden border-b border-outline-variant">
        <svg viewBox="0 0 360 180" className="w-[82%] h-auto" fill="none" aria-hidden="true">
          <rect x="46" y="34" width="268" height="20" rx="2" fill="#2B88C9" fillOpacity="0.14" stroke="#2B88C9" strokeWidth="1.2" />
          <rect x="46" y="60" width="268" height="22" rx="2" fill="#1D6FA5" fillOpacity="0.12" stroke="#1D6FA5" strokeWidth="1.2" />
          <rect x="46" y="88" width="268" height="24" rx="2" fill="#FFFFFF" stroke="#648099" strokeOpacity="0.65" strokeWidth="1.1" />
          <rect x="46" y="118" width="268" height="26" rx="2" fill="#D5E7F6" stroke="#1D6FA5" strokeOpacity="0.55" strokeWidth="1" />
          <text x="58" y="48" fill="#1D6FA5" fontSize="9.5" fontFamily="Space Mono, monospace">01 · HIGH-GLOSS CLEAR COAT</text>
          <text x="58" y="75" fill="#165985" fontSize="9.5" fontFamily="Space Mono, monospace">02 · DUXONE® BASECOAT LAYER</text>
          <text x="58" y="104" fill="#446078" fontSize="9.5" fontFamily="Space Mono, monospace">03 · PRIMER &amp; SEALER LAYER</text>
          <text x="58" y="135" fill="#1A3750" fontSize="9.5" fontFamily="Space Mono, monospace">04 · TREATED BODY SUBSTRATE</text>
          <text x="180" y="162" fill="#1A3750" fontSize="8.5" fontFamily="Space Mono, monospace" textAnchor="middle">
            MULTI-STAGE REFINISHING PROFILE
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-52 bg-gradient-to-br from-[#f8fbff] via-[#eef6fd] to-[#e1effa] studio-grid-bg flex items-center justify-center overflow-hidden border-b border-outline-variant">
      <svg viewBox="0 0 360 180" className="w-[82%] h-auto" fill="none" aria-hidden="true">
        <path
          d="M42 126 C52 80 78 52 132 48 L228 48 C282 52 308 80 318 126 L296 138 L64 138 Z"
          stroke="#1D6FA5"
          strokeWidth="1.5"
          fill="#FFFFFF"
          fillOpacity="0.94"
        />
        <path
          d="M72 92 L288 92 L274 126 L86 126 Z"
          stroke="#2B88C9"
          strokeWidth="1.3"
          fill="#E6F2FC"
          fillOpacity="0.8"
        />
        <rect x="64" y="68" width="54" height="16" rx="4" stroke="#1D6FA5" strokeWidth="1.2" fill="#E6F2FC" />
        <rect x="242" y="68" width="54" height="16" rx="4" stroke="#1D6FA5" strokeWidth="1.2" fill="#E6F2FC" />
        <line x1="126" y1="74" x2="234" y2="74" stroke="#648099" strokeOpacity="0.7" strokeWidth="1" />
        <line x1="126" y1="80" x2="234" y2="80" stroke="#648099" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="180" y1="30" x2="180" y2="148" stroke="#2B88C9" strokeOpacity="0.28" strokeDasharray="3 4" />
        <circle cx="96" cy="110" r="3.5" fill="#2B88C9" />
        <circle cx="264" cy="110" r="3.5" fill="#2B88C9" />
        <text x="180" y="160" fill="#1A3750" fontSize="8.5" fontFamily="Space Mono, monospace" textAnchor="middle">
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
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
              <span className="font-label text-xs font-bold text-primary tracking-[0.16em] uppercase">
                Refinishing &amp; Studio Solutions
              </span>
            </div>
            <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
              Specialized Bodywork &amp; Paint Studio Solutions
            </h2>
          </div>
          <p className="font-body text-[15px] text-on-surface-variant max-w-md leading-relaxed">
            Every vehicle receives tailored surface preparation, colour matching, and studio-grade
            clear-coat finishing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group h-full flex flex-col justify-between rounded-md bg-white border border-outline-variant shadow-[0_2px_12px_rgba(29,111,165,0.05)] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-secondary hover:shadow-[0_14px_30px_rgba(29,111,165,0.12)]"
            >
              <div>
                {service.image ? (
                  <div className="border-b border-outline-variant overflow-hidden bg-surface-container">
                    <StudioImage
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      fallbackTitle={service.title}
                      className="w-full h-52 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <ServiceSchematic kind={service.graphicKey ?? 'collision'} />
                )}

                <div className="p-6 flex flex-col gap-2.5">
                  <span className="font-mono text-xs font-bold text-secondary tabular-nums tracking-wider">
                    {service.index} / SERVICE
                  </span>
                  <h3 className="font-headline text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                    {service.shortDescription}
                  </p>
                </div>
              </div>

              <footer className="px-6 pb-6 pt-3 border-t border-outline-variant/60 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onViewService(service)}
                  className="inline-flex items-center gap-1.5 font-label text-xs font-bold text-primary hover:text-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span>View Service Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

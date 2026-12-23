import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  onViewService: (service: ServiceItem) => void;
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
                <div className="border-b border-outline-variant overflow-hidden bg-surface-container aspect-[16/10]">
                  <StudioImage
                    src={service.image ?? ''}
                    alt={service.imageAlt ?? service.title}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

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

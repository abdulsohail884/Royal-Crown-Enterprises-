import { useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  DUXONE_PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/siteData';
import { StudioImage } from './StudioImage';

interface ProductsSectionProps {
  onViewProduct: (product: ProductItem) => void;
  onEnquireProduct: (productTitle: string) => void;
}

const FILTER_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Materials' },
  { id: 'coats', label: 'Colour & Coats' },
  { id: 'prep', label: 'Prep & Chemicals' },
  { id: 'consumables', label: 'Consumables' },
];

export function ProductsSection({ onViewProduct, onEnquireProduct }: ProductsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  const visibleProducts =
    activeCategory === 'all'
      ? DUXONE_PRODUCTS
      : DUXONE_PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="products"
      className="py-16 md:py-24 bg-surface-container-lowest border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
              <span className="font-label text-xs font-bold text-primary tracking-[0.16em] uppercase">
                Authorized Duxone® Distributor
              </span>
            </div>
            <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
              Paint Materials &amp; Mixing Solutions
            </h2>
            <p className="font-body text-[15px] text-on-surface-variant leading-relaxed">
              Genuine Duxone® automotive coatings, clear coats, primers, thinners, and workshop
              consumables supplied for body shops, painters, and vehicle owners across Bengaluru.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter paint materials"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-sm bg-white border border-outline-variant shadow-xs self-start lg:self-end"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-sm font-label text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-on-surface-variant hover:text-primary hover:bg-secondary-container/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group h-full flex flex-col justify-between rounded-md bg-white border border-outline-variant shadow-[0_2px_12px_rgba(29,111,165,0.05)] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-secondary hover:shadow-[0_14px_30px_rgba(29,111,165,0.12)]"
            >
              <div>
                <div
                  className={`relative w-full aspect-[4/3] overflow-hidden border-b-2 border-outline-variant group-hover:border-primary transition-colors duration-200 ${
                    product.imageFit === 'contain'
                      ? 'bg-gradient-to-b from-[#eff7fd] to-[#dcecf9]'
                      : 'bg-surface-container'
                  }`}
                >
                  <StudioImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackTitle={product.title}
                    className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                      product.imageFit === 'contain'
                        ? 'object-contain object-center p-1'
                        : `object-cover ${product.imagePosition ?? 'object-top'}`
                    }`}
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-primary/90 backdrop-blur-xs text-white font-mono text-[11px] font-bold tracking-wider tabular-nums shadow-xs">
                    {product.index}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-2.5">
                  <span className="font-label text-[11px] font-bold text-secondary tracking-[0.12em] uppercase">
                    {product.categoryLabel}
                  </span>
                  <h3 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                    {product.shortDescription}
                  </p>
                </div>
              </div>

              <footer className="px-6 pb-6 pt-3 border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onViewProduct(product)}
                  className="inline-flex items-center gap-1 font-label text-xs font-bold text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onEnquireProduct(product.title)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-primary text-white font-label text-xs font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Enquire</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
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
            <span className="font-label text-xs font-semibold text-primary tracking-[0.16em]">
              Authorized Duxone® Distributor
            </span>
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
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-sm bg-surface-container border border-outline-variant self-start lg:self-end"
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
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="group h-full flex flex-col justify-between rounded-md bg-surface-container-low border border-outline-variant overflow-hidden transition-colors duration-150 hover:border-royal-gold"
            >
              <div>
                <div className="relative w-full aspect-[16/9] bg-surface-container overflow-hidden border-b border-outline-variant">
                  <StudioImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackTitle={product.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                    <span className="text-primary">{product.index}</span>
                    <span className="text-outline" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-outline font-body font-medium">
                      {product.categoryLabel}
                    </span>
                  </div>
                  <h3 className="font-headline text-lg font-semibold text-on-surface">
                    {product.title}
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                    {product.shortDescription}
                  </p>
                </div>
              </div>

              <footer className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onViewProduct(product)}
                  className="px-4 py-2.5 rounded-sm border border-outline-variant text-on-surface font-label text-xs font-semibold hover:border-royal-gold hover:text-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() => onEnquireProduct(product.title)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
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

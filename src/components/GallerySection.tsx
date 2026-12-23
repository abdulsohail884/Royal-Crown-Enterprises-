import { useState } from 'react';
import { MoveHorizontal, ZoomIn } from 'lucide-react';
import { BA_CATEGORIES, GALLERY_ITEMS } from '../data/siteData';
import { StudioImage } from './StudioImage';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const [activeTabId, setActiveTabId] = useState(BA_CATEGORIES[0].id);
  const [sliderValue, setSliderValue] = useState(50);

  const activeCategory =
    BA_CATEGORIES.find((cat) => cat.id === activeTabId) ?? BA_CATEGORIES[0];

  const handleSelectCategory = (id: string) => {
    setActiveTabId(id);
    setSliderValue(50);
  };

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 bg-surface-container-lowest border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
              <span className="font-label text-xs font-bold text-primary tracking-[0.16em] uppercase">
                Our Work — Before &amp; After
              </span>
            </div>
            <h2 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-on-surface text-balance">
              Transformation Showcase
            </h2>
          </div>
          <p className="font-body text-[13px] text-outline max-w-md leading-relaxed">
            Drag the comparison slider to inspect paint restoration. Representative studio imagery
            is shown and can be replaced with completed client projects.
          </p>
        </div>

        {/* Interactive Before / After Comparison Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="relative w-full h-72 sm:h-96 md:h-[460px] rounded-md overflow-hidden border border-outline-variant select-none bg-surface-container shadow-[0_12px_30px_rgba(29,111,165,0.08)]">
              {/* After Image */}
              <StudioImage
                src={activeCategory.afterImage}
                alt={activeCategory.afterAlt}
                fallbackTitle="After Restoration"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Before Image (Clipped Overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }}
              >
                <StudioImage
                  src={activeCategory.beforeImage}
                  alt={activeCategory.beforeAlt}
                  fallbackTitle="Before Restoration"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Corner Labels */}
              <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-sm bg-white/92 border border-outline-variant font-label text-xs font-bold text-on-surface tracking-wider shadow-xs">
                Before
              </span>
              <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-sm bg-primary border border-white/40 font-label text-xs font-bold text-white tracking-wider shadow-xs">
                After
              </span>

              {/* Vertical Divider & Handle */}
              <div
                className="absolute top-0 bottom-0 z-20 w-0.5 bg-white pointer-events-none shadow-sm"
                style={{ left: `${sliderValue}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center border-2 border-white shadow-lg">
                  <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              {/* Accessible Range Input */}
              <input
                type="range"
                min={0}
                max={100}
                value={sliderValue}
                onChange={(e) => setSliderValue(Number(e.target.value))}
                aria-label="Before and after comparison slider"
                className="absolute inset-0 z-30 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-outline">
              <span className="font-body">{activeCategory.note}</span>
              <span className="font-mono tabular-nums text-primary font-semibold">
                Reveal {sliderValue}% Before / {100 - sliderValue}% After
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-headline text-xl font-bold text-on-surface">
              Compare Restoration Categories
            </h3>
            <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
              Select a restoration focus below to inspect studio-grade finishes across painting,
              denting, and correction work.
            </p>
            <div
              className="flex flex-col gap-2.5"
              role="tablist"
              aria-label="Before and After Categories"
            >
              {BA_CATEGORIES.map((category) => {
                const isSelected = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(category.id)}
                    className={`text-left px-4 py-3.5 rounded-sm border font-label text-xs font-semibold transition-all duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                      isSelected
                        ? 'border-primary border-l-4 bg-primary text-white shadow-sm'
                        : 'border-outline-variant bg-white text-on-surface-variant hover:border-secondary hover:text-primary'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Lightbox Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(idx)}
              className="group relative rounded-md overflow-hidden border border-outline-variant bg-white text-left cursor-pointer shadow-[0_2px_12px_rgba(29,111,165,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary hover:shadow-[0_12px_26px_rgba(29,111,165,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className="overflow-hidden bg-surface-container">
                <StudioImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-title text-[15px] font-bold text-on-surface truncate">
                    {item.title}
                  </span>
                  <span className="font-body text-xs text-outline">
                    {item.category} · View Studio Frame
                  </span>
                </div>
                <ZoomIn className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

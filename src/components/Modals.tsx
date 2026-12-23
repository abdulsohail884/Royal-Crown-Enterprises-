import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  LEGAL_CONTENT,
  SITE_CONFIG,
  type ProductItem,
  type ServiceItem,
} from '../data/siteData';
import { StudioImage } from './StudioImage';

export type QuickActionKind = 'call' | 'directions' | 'whatsapp';

export interface QuickActionState {
  kind: QuickActionKind;
  href?: string;
}

interface ServiceModalProps {
  service: (ServiceItem | ProductItem) | null;
  labelPrefix?: string;
  onClose: () => void;
  onEnquire?: (title: string) => void;
}

export function ServiceModal({
  service,
  labelPrefix = 'Service',
  onClose,
  onEnquire,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim/80 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-md bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs text-primary tabular-nums">
              {labelPrefix} {service.index}
            </span>
            <h3
              id="service-modal-title"
              className="font-headline text-xl font-semibold text-on-surface"
            >
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:border-secondary hover:text-primary transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {service.image ? (
          <div className="w-full aspect-[16/9] rounded-sm overflow-hidden border border-outline-variant bg-surface-container">
            <StudioImage
              src={service.image}
              alt={service.imageAlt ?? service.title}
              fallbackTitle={service.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : null}

        <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
          {service.detailDescription}
        </p>

        <ul className="flex flex-col gap-2.5 pt-2 border-t border-outline-variant">
          {service.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 font-body text-sm text-secondary"
            >
              <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-sm border border-outline-variant text-secondary font-label text-xs font-semibold hover:border-secondary hover:text-primary transition-colors cursor-pointer"
          >
            Close
          </button>
          {onEnquire ? (
            <button
              type="button"
              onClick={() => {
                const title = service.title;
                onClose();
                onEnquire(title);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

interface LightboxModalProps {
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function LightboxModal({
  activeIndex,
  onChangeIndex,
  onClose,
}: LightboxModalProps) {
  const total = GALLERY_ITEMS.length;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + total) % total);
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, total, onChangeIndex, onClose]);

  if (activeIndex === null) return null;
  const item = GALLERY_ITEMS[activeIndex];
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gallery Image Preview"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim/90 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5 min-w-0">
            <p className="font-headline text-base md:text-lg font-semibold text-white truncate">
              {item.caption}
            </p>
            <span className="font-mono text-xs text-[#cbd5e1] tabular-nums">
              Frame {activeIndex + 1} of {total} · {item.category}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + total) % total)}
              aria-label="Previous image"
              className="w-10 h-10 rounded-full border border-white/30 bg-primary flex items-center justify-center text-white hover:bg-secondary transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % total)}
              aria-label="Next image"
              className="w-10 h-10 rounded-full border border-white/30 bg-primary flex items-center justify-center text-white hover:bg-secondary transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery preview"
              className="w-10 h-10 rounded-full border border-white/30 bg-primary flex items-center justify-center text-white hover:bg-secondary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="rounded-md overflow-hidden border border-white/20 bg-[#123654]">
          <StudioImage
            src={item.image}
            alt={item.alt}
            fallbackTitle={item.title}
            className="w-full max-h-[75vh] object-contain mx-auto"
          />
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  kind: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ kind, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!kind) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [kind, onClose]);

  if (!kind) return null;
  const content = LEGAL_CONTENT[kind];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim/80 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-md bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-4">
          <h3
            id="legal-modal-title"
            className="font-headline text-xl font-semibold text-on-surface"
          >
            {content.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:border-secondary hover:text-primary transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
          {content.body}
        </p>
      </div>
    </div>
  );
}

interface QuickActionModalProps {
  action: QuickActionState | null;
  onClose: () => void;
}

export function QuickActionModal({ action, onClose }: QuickActionModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [action]);

  useEffect(() => {
    if (!action) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [action, onClose]);

  if (!action) return null;

  let title = 'WhatsApp Enquiry';
  let description = `Message Royal Crown Enterprises on WhatsApp (${SITE_CONFIG.phoneDisplay}) or call ${SITE_CONFIG.phoneSecondaryDisplay} with your vehicle details.`;
  let copyValue: string = SITE_CONFIG.whatsappMessage;
  let externalHref =
    action.href ??
    `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      SITE_CONFIG.whatsappMessage
    )}`;
  let externalLabel = 'Open WhatsApp';
  let isExternalTab = true;
  let Icon = MessageCircle;

  if (action.kind === 'call') {
    title = 'Call Royal Crown Enterprises';
    description =
      'Speak directly with our team at Haines Road, Shivaji Nagar, Bengaluru on either business number below.';
    copyValue = `${SITE_CONFIG.phoneDisplay} / ${SITE_CONFIG.phoneSecondaryDisplay}`;
    externalHref = `tel:${SITE_CONFIG.phoneTel}`;
    externalLabel = 'Call Primary';
    isExternalTab = false;
    Icon = Phone;
  } else if (action.kind === 'directions') {
    title = 'Workshop Directions';
    description =
      `${SITE_CONFIG.addressFull}. Copy the Google Maps directions link below or open it in a new browser tab.`;
    copyValue = action.href ?? SITE_CONFIG.mapsDirectionsUrl;
    externalHref = action.href ?? SITE_CONFIG.mapsDirectionsUrl;
    externalLabel = 'Open Google Maps';
    isExternalTab = true;
    Icon = MapPin;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qa-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim/80 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-md bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-sm bg-surface-container-high border border-outline-variant flex items-center justify-center text-primary shrink-0">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3
              id="qa-modal-title"
              className="font-headline text-lg font-semibold text-on-surface"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:border-secondary hover:text-primary transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-sm leading-relaxed text-on-surface-variant">
          {description}
        </p>

        <div className="p-3.5 rounded-sm bg-surface-container-lowest border border-outline-variant flex items-center justify-between gap-3">
          <span className="font-body text-xs text-on-surface break-all select-all tabular-nums">
            {copyValue}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-outline-variant bg-surface-container text-primary font-label text-xs font-semibold hover:border-secondary transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-sm border border-outline-variant text-secondary font-label text-xs font-semibold hover:border-secondary transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href={externalHref}
            target={isExternalTab ? '_blank' : undefined}
            rel={isExternalTab ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-xs font-semibold hover:bg-primary-container transition-colors"
          >
            <span>{externalLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          {action.kind === 'call' ? (
            <a
              href={`tel:${SITE_CONFIG.phoneSecondaryTel}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-secondary text-white font-label text-xs font-semibold hover:bg-primary transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneSecondaryDisplay}</span>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

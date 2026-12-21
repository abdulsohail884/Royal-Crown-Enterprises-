import { useState } from 'react';
import { Car } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function StudioImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-high via-surface-container-low to-obsidian text-outline studio-grid-bg ${className}`}
      >
        <Car className="w-8 h-8 text-royal-gold/70" aria-hidden="true" />
        {fallbackTitle ? (
          <span className="font-label text-xs text-secondary/80 tracking-wider px-4 text-center">
            {fallbackTitle}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

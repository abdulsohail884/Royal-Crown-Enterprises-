interface CrownLogoProps {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'blue' | 'white';
}

export function CrownLogo({ size = 'md', tone = 'blue' }: CrownLogoProps) {
  const sizeClass =
    size === 'sm' ? 'h-9 w-auto' : size === 'lg' ? 'h-16 w-auto' : 'h-11 w-auto';

  const src =
    tone === 'white'
      ? '/assets/logo/royal-crown-monogram-white.png'
      : '/assets/logo/royal-crown-monogram-blue.png';

  return (
    <img
      src={src}
      alt="Royal Crown Enterprises monogram emblem"
      className={`${sizeClass} object-contain shrink-0 select-none`}
    />
  );
}

interface CrownLogoProps {
  size?: 'sm' | 'md';
}

export function CrownLogo({ size = 'md' }: CrownLogoProps) {
  const boxClass = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';
  const iconSize = size === 'sm' ? 18 : 22;

  return (
    <span
      className={`${boxClass} rounded-sm bg-surface-container-high border border-royal-gold flex items-center justify-center text-primary shrink-0`}
      aria-hidden="true"
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M3 18H21V20H3V18ZM3 7L7.5 11.5L12 5L16.5 11.5L21 7L19 16H5L3 7Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

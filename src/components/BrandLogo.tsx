import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'navbar' | 'footer';
  className?: string;
}

/**
 * Refined architectural geometric mark & wordmark for EPOXY FYRES INOX.
 * Preserves proportions without stretching or adding unverified descriptors.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'navbar',
  className = '',
}) => {
  const primaryInk = variant === 'dark' ? '#1E2730' : '#FAF8F2';
  const secondaryInk = variant === 'dark' ? '#303B46' : '#EDF1F4';
  const goldAccent = '#D1B477';
  const cobaltAccent = '#2459A6';

  const markDimension =
    size === 'footer'
      ? 'w-12 h-12 sm:w-14 sm:h-14'
      : 'w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12';

  const titleClasses =
    size === 'footer'
      ? 'text-2xl sm:text-3xl tracking-[-0.02em]'
      : 'text-lg sm:text-xl lg:text-[1.45rem] tracking-[-0.02em]';

  return (
    <span className={`inline-flex items-center gap-3 sm:gap-3.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${markDimension} shrink-0`}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="60" height="60" fill={variant === 'dark' ? '#303B46' : '#FAF8F2'} />
        <path
          d="M14 17H50V22.5H21.5V29.5H43V34.5H21.5V41.5H50V47H14V17Z"
          fill={variant === 'dark' ? '#FAF8F2' : '#1E2730'}
        />
        <path d="M39 29.5L50 29.5L44.5 41.5L33.5 41.5L39 29.5Z" fill={goldAccent} />
        <rect x="14" y="51.5" width="36" height="2.5" fill={cobaltAccent} />
      </svg>

      <span className="inline-flex items-baseline gap-1.5 font-display font-extrabold leading-none">
        <span className={titleClasses} style={{ color: primaryInk }}>
          EPOXY FYRES
        </span>
        <span className={titleClasses} style={{ color: secondaryInk }}>
          INOX
        </span>
      </span>
    </span>
  );
};

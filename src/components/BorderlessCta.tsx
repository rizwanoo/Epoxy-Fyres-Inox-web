import React from 'react';
import { ArrowRight } from 'lucide-react';

interface BorderlessCtaProps {
  label: string;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  tone?: 'dark' | 'light' | 'cobalt' | 'gold';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export const BorderlessCta: React.FC<BorderlessCtaProps> = ({
  label,
  onClick,
  href,
  external = false,
  tone = 'dark',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const toneClasses: Record<NonNullable<BorderlessCtaProps['tone']>, string> = {
    dark: 'text-[#1E2730] hover:text-[#2459A6]',
    light: 'text-[#FAF8F2] hover:text-[#D1B477]',
    cobalt: 'text-[#2459A6] hover:text-[#1E2730]',
    gold: 'text-[#D1B477] hover:text-[#FAF8F2]',
  };

  const baseClasses = `borderless-cta-line group font-bold text-xs sm:text-[13px] tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2459A6] ${toneClasses[tone]} ${
    disabled ? 'opacity-50 pointer-events-none' : ''
  } ${className}`;

  const content = (
    <>
      <span>{label}</span>
      <ArrowRight
        className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
        strokeWidth={2.2}
        aria-hidden="true"
      />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {content}
    </button>
  );
};

import React from 'react';
import { SITE } from '../data/site';

interface LogoProps {
  isDarkBackground?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({
  isDarkBackground = false,
  className = '',
  size = 'md',
}: LogoProps) {
  const iconClass =
    size === 'sm'
      ? 'h-7 w-7 sm:h-8 sm:w-8'
      : size === 'lg'
      ? 'h-10 w-10 sm:h-11 sm:w-11'
      : 'h-8 w-8 sm:h-9 sm:w-9';

  const textClass =
    size === 'sm'
      ? 'text-[15px] tracking-[0.22em]'
      : size === 'lg'
      ? 'text-xl sm:text-2xl tracking-[0.24em]'
      : 'text-base sm:text-lg tracking-[0.24em]';

  return (
    <span
      className={`inline-flex items-center gap-2.5 sm:gap-3 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <img
        src="/Tab-logo-cropped.png"
        alt="RA"
        className={`${iconClass} object-contain shrink-0`}
        loading="eager"
        decoding="async"
      />
      <span
        className={`h-5 sm:h-6 w-px shrink-0 ${
          isDarkBackground ? 'bg-white/35' : 'bg-[#1a1a1a]/20'
        }`}
        aria-hidden="true"
      />
      <span
        className={`font-sans font-semibold uppercase leading-none transition-colors duration-200 ${textClass} ${
          isDarkBackground ? 'text-white' : 'text-[#111111]'
        }`}
      >
        {SITE.brandName}
      </span>
    </span>
  );
}

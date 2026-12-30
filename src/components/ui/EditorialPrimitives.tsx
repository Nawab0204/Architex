import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../../context/NavigationContext';
import { EditorialImage } from '../EditorialImage';

export type EditorialSurface = 'ivory' | 'stone' | 'white' | 'charcoal';

const SURFACE_CLASSES: Record<EditorialSurface, string> = {
  ivory: 'bg-[#f4f1ea] text-[#1a1a1a]',
  stone: 'bg-[#ebe6da] text-[#1a1a1a]',
  white: 'bg-white text-[#1a1a1a]',
  charcoal: 'bg-[#141413] text-[#f4f1ea]',
};

const BORDER_CLASSES: Record<EditorialSurface, string> = {
  ivory: 'border-[#dcd8cc]',
  stone: 'border-[#d4cebf]',
  white: 'border-[#dcd8cc]',
  charcoal: 'border-white/15',
};

interface SectionShellProps {
  id?: string;
  surface?: EditorialSurface;
  borderedBottom?: boolean;
  spacing?: 'compact' | 'default' | 'generous';
  className?: string;
  children: React.ReactNode;
}

export function SectionShell({
  id,
  surface = 'ivory',
  borderedBottom = true,
  spacing = 'default',
  className = '',
  children,
}: SectionShellProps) {
  const paddingClass =
    spacing === 'compact'
      ? 'py-14 sm:py-20'
      : spacing === 'generous'
      ? 'py-20 sm:py-28 lg:py-32'
      : 'py-16 sm:py-24';

  return (
    <section
      id={id}
      className={`${SURFACE_CLASSES[surface]} ${
        borderedBottom ? `border-b ${BORDER_CLASSES[surface]}` : ''
      } ${className}`}
    >
      <div className={`editorial-container ${paddingClass}`}>{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  surface?: EditorialSurface;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  surface = 'ivory',
  action,
  className = '',
}: SectionHeaderProps) {
  const isDark = surface === 'charcoal';

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-6 ${className}`}
    >
      <div className="space-y-2.5 max-w-2xl">
        {eyebrow && (
          <p
            className={`text-xs font-medium tracking-[0.12em] uppercase ${
              isDark ? 'text-[#bcb6a8]' : 'text-[#736e65]'
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] leading-[1.08] text-balance ${
            isDark ? 'text-white' : 'text-[#1a1a1a]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`text-sm sm:text-base font-light leading-relaxed max-w-[58ch] ${
              isDark ? 'text-[#d6d2c8]' : 'text-[#5c5850]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

interface EditorialButtonProps {
  href: string;
  variant?: 'accent' | 'solid' | 'outline' | 'inverse' | 'inverse-outline';
  showArrow?: boolean;
  children: React.ReactNode;
  className?: string;
}

const BUTTON_VARIANTS: Record<NonNullable<EditorialButtonProps['variant']>, string> = {
  accent: 'bg-[#D01020] hover:bg-[#b00d1b] text-white border border-transparent',
  solid: 'bg-[#1a1a1a] hover:bg-[#D01020] text-[#f4f1ea] border border-transparent',
  outline:
    'bg-transparent border border-[#dcd8cc] text-[#1a1a1a] hover:border-[#1a1a1a]',
  inverse: 'bg-white text-[#141413] hover:bg-[#f4f1ea] border border-transparent',
  'inverse-outline':
    'bg-transparent border border-white/70 text-white hover:bg-white/12',
};

export function EditorialButton({
  href,
  variant = 'accent',
  showArrow = true,
  children,
  className = '',
}: EditorialButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 px-6 py-3 text-sm font-medium transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${BUTTON_VARIANTS[variant]} ${className}`}
    >
      <span>{children}</span>
      {showArrow && <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </Link>
  );
}

interface EditorialLinkProps {
  href: string;
  surface?: EditorialSurface;
  children: React.ReactNode;
  className?: string;
}

export function EditorialLink({
  href,
  surface = 'ivory',
  children,
  className = '',
}: EditorialLinkProps) {
  const isDark = surface === 'charcoal';

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap underline underline-offset-4 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${
        isDark
          ? 'text-white decoration-white/40 hover:text-[#f06b76] hover:decoration-[#f06b76]'
          : 'text-[#1a1a1a] decoration-[#c8c2b4] hover:text-[#D01020] hover:decoration-[#D01020]'
      } ${className}`}
    >
      <span>{children}</span>
      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}

interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  isDrawing?: boolean;
  aspectClass?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
  imageClassName?: string;
  interactive?: boolean;
}

export function MediaFrame({
  src,
  alt,
  caption,
  isDrawing = false,
  aspectClass = 'aspect-[16/10]',
  loading = 'lazy',
  fetchPriority,
  className = '',
  imageClassName = '',
  interactive = false,
}: MediaFrameProps) {
  return (
    <figure className={`space-y-2.5 ${className}`}>
      <div
        className={`${
          isDrawing
            ? 'editorial-drawing-frame p-4 sm:p-6'
            : 'editorial-photo-frame'
        } ${aspectClass} ${
          interactive ? 'transition-colors duration-300 group-hover:border-[#1a1a1a]/45' : ''
        }`}
      >
        <EditorialImage
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          className={`w-full h-full ${
            isDrawing ? 'object-contain object-center' : 'object-cover object-center'
          } ${
            interactive
              ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]'
              : ''
          } ${imageClassName}`}
        />
      </div>
      {caption && (
        <figcaption className="text-xs text-[#736e65] font-light leading-relaxed max-w-[70ch]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

import React from 'react';
import { Link } from '../context/NavigationContext';
import { Logo } from './Logo';
import { SITE } from '../data/site';

export function Footer() {
  return (
    <footer
      id="main-footer"
      className="relative overflow-hidden bg-[#f4f1ea] text-[#1a1a1a] border-t border-[#dcd8cc] w-full"
    >
      {/* Subtle architectural photography texture */}
      <img
        src="/images/pexels/pexels-cedar-detail.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.07] grayscale pointer-events-none select-none"
        loading="lazy"
        decoding="async"
      />
      <div
        className="absolute inset-0 bg-[#f4f1ea]/88 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-16 pb-36 sm:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm"
              aria-label={`${SITE.brandName} Home`}
            >
              <Logo isDarkBackground={false} size="lg" />
            </Link>
            <p className="text-sm text-[#5c5850] leading-relaxed max-w-md font-light">
              {SITE.intro}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#736e65]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#1a1a1a]">
              {SITE.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#D01020] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.08em] text-[#736e65]">
              Contact
            </h2>
            <div className="space-y-2 text-sm text-[#5c5850] font-light">
              <p className="text-[#1a1a1a]">
                {SITE.contact.addressLine1}
                <br />
                {SITE.contact.addressLine2}
              </p>
              <p>
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#dcd8cc] hover:decoration-[#D01020]"
                >
                  {SITE.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={SITE.contact.phoneHref}
                  className="text-[#1a1a1a] hover:text-[#D01020] transition-colors tabular-nums"
                >
                  {SITE.contact.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 mt-12 border-t border-[#dcd8cc] flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#5c5850]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>
              &copy; {SITE.copyrightYear} {SITE.brandName}. {SITE.tagline}.
            </p>
            <span className="hidden sm:inline text-[#bcb6a8]" aria-hidden="true">
              ·
            </span>
            <p>
              Made by{' '}
              <a
                href={SITE.madeBy.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a1a1a] font-medium hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#dcd8cc] hover:decoration-[#D01020]"
              >
                {SITE.madeBy.label}
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/faq" className="hover:text-[#1a1a1a] transition-colors">
              FAQ
            </Link>
            <Link href="/privacy" className="hover:text-[#1a1a1a] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookies" className="hover:text-[#1a1a1a] transition-colors">
              Cookie Policy
            </Link>
            <Link href="/terms" className="hover:text-[#1a1a1a] transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

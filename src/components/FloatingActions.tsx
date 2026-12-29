import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigation } from '../context/NavigationContext';
import { SITE } from '../data/site';

export function FloatingActions() {
  const { currentPath } = useNavigation();
  const pathname = (currentPath.split('?')[0].split('#')[0] || '/').replace(/\/+$/, '') || '/';
  const isContactPage = pathname === '/contact';

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-none"
      aria-label="Quick contact actions"
    >
      {/* Compact circular WhatsApp button */}
      <a
        href={SITE.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message ARCHITEX on WhatsApp"
        title="Message on WhatsApp"
        className="pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1b7a46] hover:bg-[#156439] text-white shadow-[0_10px_24px_rgba(0,0,0,0.22)] border border-white/15 flex items-center justify-center transition-all duration-300 ease-out hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f1ea]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.42-.07.65.49.24.58.81 1.99.88 2.13.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.28 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.67.79 1.96.93.29.14.48.21.55.33.07.12.07.69-.17 1.37z" />
        </svg>
      </a>

      {/* Separate Book your consultation button linking to /contact (hidden on /contact itself) */}
      {!isContactPage && (
        <Link
          href="/contact"
          className="pointer-events-auto inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-xs sm:text-sm font-medium tracking-[0.01em] shadow-[0_12px_26px_rgba(0,0,0,0.22)] border border-white/10 transition-all duration-300 ease-out hover:-translate-y-0.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f1ea]"
        >
          <span>Book your consultation</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        </Link>
      )}
    </div>
  );
}

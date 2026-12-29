import React, { useEffect, useState } from 'react';
import { Link } from '../context/NavigationContext';
import { ChevronDown, X } from 'lucide-react';
import { Logo } from './Logo';
import { SITE } from '../data/site';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
}

export function MobileMenu({ isOpen, onClose, currentPath }: MobileMenuProps) {
  const [servicesExpanded, setServicesExpanded] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  return (
    <div
      id="mobile-menu-overlay"
      className="fixed inset-0 z-50 flex flex-col bg-[#f4f1ea] text-[#111111] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-between px-5 h-16 border-b border-[#dcd8cc]">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm"
          aria-label={`${SITE.brandName} Home`}
        >
          <Logo isDarkBackground={false} size="sm" />
        </Link>
        <button
          id="close-mobile-menu-btn"
          type="button"
          onClick={onClose}
          className="p-2.5 text-[#111111] rounded-sm hover:bg-[#e8e4da] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
          aria-label="Close navigation menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 px-6 py-10 flex flex-col justify-between">
        <nav className="flex flex-col divide-y divide-[#dcd8cc]" aria-label="Mobile menu links">
          {SITE.navLinks.map((item) => {
            const active = isActive(item.href);
            const hasChildren = 'children' in item && Array.isArray(item.children);

            if (!hasChildren) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? 'page' : undefined}
                  className={`py-4 font-serif text-3xl font-normal tracking-tight transition-colors ${
                    active ? 'text-[#D01020]' : 'text-[#1a1a1a] hover:text-[#D01020]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div key={item.href} className="py-4">
                <div className="flex items-center justify-between gap-4">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={currentPath === item.href ? 'page' : undefined}
                    className={`font-serif text-3xl font-normal tracking-tight transition-colors ${
                      active ? 'text-[#D01020]' : 'text-[#1a1a1a] hover:text-[#D01020]'
                    }`}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setServicesExpanded((prev) => !prev)}
                    aria-expanded={servicesExpanded}
                    aria-label="Toggle Services submenu"
                    className="p-2 text-[#5c5850] hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-200 ${
                        servicesExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {servicesExpanded && (
                  <div className="mt-3 pl-4 border-l border-[#dcd8cc] flex flex-col gap-2.5">
                    {item.children.map((child) => {
                      const childActive = currentPath === child.href;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          aria-current={childActive ? 'page' : undefined}
                          className={`text-base font-light transition-colors ${
                            childActive
                              ? 'text-[#D01020] font-medium'
                              : 'text-[#5c5850] hover:text-[#1a1a1a]'
                          }`}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="pt-8 space-y-6">
          <Link
            href="/contact"
            onClick={onClose}
            className="block w-full text-center px-5 py-3.5 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors"
          >
            Book your consultation
          </Link>

          <div className="pt-6 border-t border-[#dcd8cc] space-y-2 text-sm text-[#5c5850]">
            <a
              href={`mailto:${SITE.contact.email}`}
              className="block text-[#1a1a1a] hover:text-[#D01020] transition-colors"
            >
              {SITE.contact.email}
            </a>
            <a
              href={SITE.contact.phoneHref}
              className="block text-[#1a1a1a] hover:text-[#D01020] transition-colors tabular-nums"
            >
              {SITE.contact.phoneDisplay}
            </a>
            <p className="text-xs text-[#736e65] pt-2">
              {SITE.contact.addressLine1}, {SITE.contact.addressLine2}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

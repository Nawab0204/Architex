import React, { useEffect, useRef, useState } from 'react';
import { useNavigation, Link } from '../context/NavigationContext';
import { ChevronDown, Menu } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import { Logo } from './Logo';
import { SITE } from '../data/site';

export function Header({ isTransparentInitially = false }: { isTransparentInitially?: boolean }) {
  const { currentPath } = useNavigation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const pathname = currentPath.split('?')[0].split('#')[0] || '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [currentPath]);

  useEffect(() => {
    if (!openDropdown) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const isLightText = !isScrolled && isTransparentInitially;

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleMouseEnter = (href: string) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(href);
  };

  const handleMouseLeave = () => {
    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 w-full ${
          isScrolled
            ? 'bg-[#f4f1ea]/95 backdrop-blur-md border-b border-[#dcd8cc]'
            : isTransparentInitially
            ? 'bg-gradient-to-b from-black/70 via-black/32 to-transparent'
            : 'bg-[#f4f1ea] border-b border-[#dcd8cc]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-6 w-full">
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm"
            aria-label={`${SITE.brandName} Home`}
          >
            <Logo isDarkBackground={isLightText} size="md" />
          </Link>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <nav
              ref={navRef}
              id="desktop-nav"
              className="flex items-center gap-6 lg:gap-8"
              aria-label="Main navigation"
            >
              {SITE.navLinks.map((item) => {
                const active = isActive(item.href);
                const hasChildren = 'children' in item && Array.isArray(item.children);
                const isOpen = openDropdown === item.href;

                const textClasses = active
                  ? isLightText
                    ? 'text-white'
                    : 'text-[#111111]'
                  : isLightText
                  ? 'text-white/85 hover:text-white'
                  : 'text-[#5c5850] hover:text-[#111111]';

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`relative py-1.5 text-[13px] font-medium tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm ${textClasses}`}
                    >
                      {item.label}
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-px transition-transform duration-200 origin-left ${
                          isLightText ? 'bg-white' : 'bg-[#D01020]'
                        } ${active ? 'scale-x-100' : 'scale-x-0'}`}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.href)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="inline-flex items-center gap-1">
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? 'page' : undefined}
                        className={`relative py-1.5 text-[13px] font-medium tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm ${textClasses}`}
                      >
                        {item.label}
                        <span
                          className={`absolute bottom-0 left-0 right-0 h-px transition-transform duration-200 origin-left ${
                            isLightText ? 'bg-white' : 'bg-[#D01020]'
                          } ${active ? 'scale-x-100' : 'scale-x-0'}`}
                          aria-hidden="true"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setOpenDropdown((prev) => (prev === item.href ? null : item.href))}
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={isOpen}
                        aria-haspopup="menu"
                        className={`p-1 -mr-1 rounded-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${textClasses}`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <div
                        role="menu"
                        aria-label={`${item.label} submenu`}
                        className="absolute left-0 top-full pt-3 z-50 min-w-[260px]"
                      >
                        <div className="bg-[#f4f1ea] border border-[#dcd8cc] shadow-[0_18px_40px_rgba(20,20,19,0.16)] py-2">
                          {item.children.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                aria-current={childActive ? 'page' : undefined}
                                className={`block px-5 py-3 text-[13px] font-medium transition-colors border-b border-[#dcd8cc]/60 last:border-b-0 focus:outline-none focus-visible:bg-[#e8e4da] ${
                                  childActive
                                    ? 'text-[#D01020] bg-[#ebe6da]'
                                    : 'text-[#1a1a1a] hover:bg-[#e8e4da] hover:text-[#D01020]'
                                }`}
                              >
                                {child.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          <button
            id="mobile-menu-toggle-btn"
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={`md:hidden p-2.5 rounded-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${
              isLightText
                ? 'text-white hover:bg-white/10'
                : 'text-[#111111] hover:bg-[#e8e4da]'
            }`}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentPath={pathname}
      />
    </>
  );
}

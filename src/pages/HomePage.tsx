import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { ProjectCard } from '../components/ProjectCard';
import { StudioFilm } from '../components/StudioFilm';
import { Link } from '../context/NavigationContext';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { SITE } from '../data/site';
import { ArrowRight } from 'lucide-react';

interface HeroSlide {
  src: string;
  alt: string;
  objectPosition?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/hero/hero-slide-1-contemporary-extension.jpg',
    alt: 'Contemporary timber-clad residential extension illuminated in soft evening light',
    objectPosition: 'object-center',
  },
  {
    src: '/images/hero/hero-slide-2-open-plan-living.jpg',
    alt: 'Light-filled open-plan residential living space opening onto garden decking',
    objectPosition: 'object-center',
  },
  {
    src: '/images/pexels/pexels-garden-residence.jpg',
    alt: 'Contemporary stone and timber residence overlooking landscaped lawn',
    objectPosition: 'object-center',
  },
  {
    src: '/images/hero/hero-slide-3-glazed-pavilion.jpg',
    alt: 'Modern glazed residential facade framed by natural timber cladding at dusk',
    objectPosition: 'object-center',
  },
];

export function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => {
        const next = (prev + 1) % HERO_SLIDES.length;
        setLoadedSlides((curr) => {
          if (curr.has(next)) return curr;
          const copy = new Set(curr);
          copy.add(next);
          return copy;
        });
        return next;
      });
    }, 6800);
    return () => window.clearInterval(timer);
  }, []);

  // Only preload the next slide right after initial paint so LCP stays fast.
  useEffect(() => {
    const preloadTimer = window.setTimeout(() => {
      setLoadedSlides((curr) => {
        if (curr.has(1)) return curr;
        const copy = new Set(curr);
        copy.add(1);
        return copy;
      });
    }, 1200);
    return () => window.clearTimeout(preloadTimer);
  }, []);

  // Selected ARCHITEX archive projects (excluding open-source reference studies)
  const architexProjects = PROJECTS.filter((p) => !p.isOpenSource);
  const [leadProject, secondProject, thirdProject, fourthProject] = architexProjects;

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* Section A — Cinematic hero */}
        <section className="relative min-h-[86svh] sm:min-h-[92svh] flex items-end overflow-hidden bg-[#141413]">
          {HERO_SLIDES.map((slide, idx) => {
            if (!loadedSlides.has(idx)) return null;
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
                }`}
                aria-hidden={!isActive}
              >
                <EditorialImage
                  src={slide.src}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  className={`w-full h-full object-cover ${slide.objectPosition ?? 'object-center'} transition-transform duration-[7000ms] ease-out ${
                    isActive ? 'scale-[1.03]' : 'scale-100'
                  }`}
                />
              </div>
            );
          })}

          <div
            className="absolute inset-0 z-10 bg-gradient-to-t from-black/72 via-black/26 to-black/32 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 pt-32">
            <div className="max-w-2xl space-y-5 editorial-rise">
              <h1 className="font-serif text-[clamp(2.75rem,6vw,5.25rem)] font-normal text-white leading-[1.03] tracking-[-0.025em] text-balance">
                Thoughtful spaces. Beautifully designed.
              </h1>
              <p className="text-base sm:text-lg text-white/92 font-light leading-relaxed max-w-[48ch]">
                Residential architecture, planning and technical design, shaped around the way you live.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#141413] hover:bg-[#f4f1ea] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Explore our projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/75 text-white hover:bg-white/12 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Book your consultation</span>
                </Link>
              </div>
            </div>

            {/* Subtle minimal slide indicator dots */}
            <div
              className="hidden sm:flex items-center gap-2.5 absolute right-8 lg:right-12 bottom-16 sm:bottom-24"
              role="group"
              aria-label="Hero image selection"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => {
                    setLoadedSlides((curr) => {
                      const copy = new Set(curr);
                      copy.add(idx);
                      return copy;
                    });
                    setActiveSlide(idx);
                  }}
                  aria-label={`Show slide ${idx + 1}`}
                  aria-current={idx === activeSlide ? 'true' : undefined}
                  className={`h-1.5 transition-all duration-300 cursor-pointer rounded-full ${
                    idx === activeSlide
                      ? 'w-7 bg-white'
                      : 'w-1.5 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section B — Three core services */}
        <section className="bg-[#f4f1ea] border-b border-[#dcd8cc]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32 space-y-14 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-2.5">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#736e65]">
                  How we help
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1a1a1a] tracking-[-0.02em] leading-[1.08]">
                  Services
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#c8c2b4] hover:decoration-[#D01020]"
              >
                <span>View all services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col gap-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm"
                >
                  {service.isDrawing ? (
                    <div className="aspect-[4/3] bg-white border border-[#dcd8cc] group-hover:border-[#1a1a1a]/40 p-4 flex items-center justify-center overflow-hidden transition-colors">
                      <EditorialImage
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] bg-[#e8e4da] border border-[#dcd8cc] group-hover:border-[#1a1a1a]/40 overflow-hidden transition-colors">
                      <EditorialImage
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                  )}

                  <div className="space-y-2 flex-1 flex flex-col">
                    <h3 className="font-serif text-2xl sm:text-[28px] font-normal text-[#1a1a1a] tracking-[-0.015em] group-hover:text-[#D01020] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#5c5850] font-light leading-relaxed flex-1">
                      {service.shortDescription}
                    </p>
                    <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                      <span>Read more</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Section C — Compact architectural film (click to play) */}
        <section className="bg-[#ebe6da] border-b border-[#dcd8cc]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
            <StudioFilm />
          </div>
        </section>

        {/* Section D — Selected archive (editorial asymmetry) */}
        <section className="bg-white border-b border-[#dcd8cc]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32 space-y-14 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-2.5">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#736e65]">
                  Selected archive
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1a1a1a] tracking-[-0.02em] leading-[1.08]">
                  Selected projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#c8c2b4] hover:decoration-[#D01020]"
              >
                <span>View all projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {leadProject && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-14 items-start">
                {/* Large anchor residential drawing */}
                <div className="lg:col-span-7">
                  <ProjectCard project={leadProject} aspectClass="aspect-[16/11]" />
                </div>

                {/* Companion facade concept study */}
                {secondProject && (
                  <div className="lg:col-span-5 lg:pt-12">
                    <ProjectCard project={secondProject} aspectClass="aspect-[4/3]" />
                  </div>
                )}

                {/* Second asymmetrical row */}
                {thirdProject && (
                  <div className="lg:col-span-5">
                    <ProjectCard project={thirdProject} aspectClass="aspect-[4/3]" />
                  </div>
                )}

                {fourthProject && (
                  <div className="lg:col-span-7 lg:pt-8">
                    <ProjectCard project={fourthProject} aspectClass="aspect-[16/10]" />
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Section E — Introduction to the studio (split-screen) */}
        <section className="bg-[#f4f1ea] border-b border-[#dcd8cc]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <div className="overflow-hidden border border-[#dcd8cc] bg-[#e8e4da] aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]">
                  <EditorialImage
                    src="/images/pexels/pexels-drafting-detail.jpg"
                    alt="Architect carefully sketching residential wall section details by hand"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6 lg:pl-6 max-w-[54ch]">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#736e65]">
                  The studio
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1a1a1a] tracking-[-0.02em] leading-[1.08] text-balance">
                  Calm residential design grounded in clear drawings.
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                  <p>
                    Working from Birmingham across the UK, ARCHITEX helps homeowners turn ideas for extensions, loft conversions and renovations into practical, light-filled spaces.
                  </p>
                  <p>
                    Every stage stays straightforward: honest advice on what is feasible, considered layouts and clear information ready for planning and technical coordination.
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    href="/studio"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#c8c2b4] hover:decoration-[#D01020]"
                  >
                    <span>Explore the studio</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section F — Consultation */}
        <section className="relative overflow-hidden bg-[#141413] text-white">
          <EditorialImage
            src="/images/pexels/pexels-twilight-residence.jpg"
            alt="Contemporary stone and warm cedar residential exterior at twilight"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.42] pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#141413]/90 via-[#141413]/68 to-[#141413]/42 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
            <div className="max-w-xl space-y-5">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-[-0.02em] leading-[1.06] text-balance">
                Let’s talk about your home.
              </h2>
              <p className="text-sm sm:text-base text-[#e4e0d6] font-light leading-relaxed max-w-[46ch]">
                Share a brief note about your property to arrange an initial consultation with the studio.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Book your consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white hover:text-[#f06b76] transition-colors underline underline-offset-4 decoration-white/45 hover:decoration-[#f06b76] whitespace-nowrap"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

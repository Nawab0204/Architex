import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { ProjectCard } from '../components/ProjectCard';
import { Link } from '../context/NavigationContext';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';
import { SITE } from '../data/site';
import { ArrowRight } from 'lucide-react';

interface HeroSlide {
  src: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/hero/hero-slide-1-contemporary-extension.jpg',
    alt: 'Contemporary timber-clad residential extension illuminated at dusk',
  },
  {
    src: '/images/pexels/pexels-twilight-residence.jpg',
    alt: 'Symmetrical stone and warm cedar contemporary residence at twilight',
  },
  {
    src: '/images/hero/hero-slide-2-open-plan-living.jpg',
    alt: 'Light-filled open-plan living space opening directly onto timber decking',
  },
  {
    src: '/images/pexels/pexels-hillside-stone.jpg',
    alt: 'Stone and glass hillside residence bathed in warm morning light',
  },
  {
    src: '/images/hero/hero-slide-3-glazed-pavilion.jpg',
    alt: 'Modern glazed residential facade framed by timber cladding at twilight',
  },
  {
    src: '/images/pexels/pexels-garden-residence.jpg',
    alt: 'Contemporary stone and timber pergola house overlooking open lawn',
  },
  {
    src: '/projects/images/wikihouse-skylark-exterior.jpg',
    alt: 'Modular timber gabled house framed in pale plywood and charred cedar cladding',
  },
  {
    src: '/projects/images/villa-verde-exterior.jpg',
    alt: 'Two-storey terraced incremental housing alternating pale render and timber frame bays',
  },
];

export function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* 1. Full-bleed hero with auto-cycling architectural photography */}
        <section className="relative min-h-[88vh] sm:min-h-[92vh] flex items-end overflow-hidden bg-[#141413]">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                idx === activeSlide ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
              }`}
              aria-hidden={idx !== activeSlide}
            >
              <EditorialImage
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`w-full h-full object-cover object-center transition-transform duration-[6500ms] ease-out ${
                  idx === activeSlide ? 'scale-[1.04]' : 'scale-100'
                }`}
              />
            </div>
          ))}

          <div
            className="absolute inset-0 z-10 bg-gradient-to-t from-black/82 via-black/38 to-black/35 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 pt-32">
            <div className="max-w-2xl space-y-6">
              <h1 className="font-serif text-[clamp(2.6rem,5.5vw,4.75rem)] font-normal text-white leading-[1.05] tracking-[-0.02em] text-balance">
                Thoughtful residential architecture for everyday living.
              </h1>
              <p className="text-base sm:text-lg text-white/90 font-light leading-relaxed max-w-[54ch]">
                {SITE.intro}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#111111] hover:bg-[#f4f1ea] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>View projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/60 text-white hover:bg-white/10 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Book your consultation</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Studio presentation video over soft architectural photography */}
        <section className="relative overflow-hidden bg-[#f4f1ea] border-b border-[#dcd8cc]">
          <EditorialImage
            src="/images/pexels/pexels-curved-modern.jpg"
            alt=""
            ariaHidden={true}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.09] pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 bg-[#f4f1ea]/84 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
            <div className="overflow-hidden border border-[#dcd8cc] bg-[#111111] shadow-[0_24px_56px_rgba(20,20,19,0.14)] aspect-video w-full">
              <video
                controls
                playsInline
                autoPlay
                muted
                loop
                preload="metadata"
                poster="/videos/architex-film-poster.jpg"
                aria-label="ARCHITEX studio presentation video"
                className="w-full h-full object-cover block"
              >
                <source src="/videos/architex-film.mp4" type="video/mp4" />
                Your browser does not support embedded video playback.
              </video>
            </div>
          </div>
        </section>

        {/* 3. Three main services over subtle dark architectural photography */}
        <section className="relative overflow-hidden bg-[#141413] text-[#f4f1ea]">
          <EditorialImage
            src="/images/pexels/pexels-studio-lounge.jpg"
            alt=""
            ariaHidden={true}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.20] pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#141413]/92 via-[#141413]/82 to-[#141413]/94 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 space-y-14 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/15">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-[-0.02em] leading-[1.1]">
                Services
              </h2>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#f06b76] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-white/30 hover:decoration-[#f06b76]"
              >
                <span>All services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {SERVICES.map((service, idx) => (
                <article key={service.id} className="group flex flex-col gap-5">
                  <Link href={`/services/${service.slug}`} className="block">
                    {service.isDrawing ? (
                      <div className="aspect-[4/3] bg-white border border-white/20 p-4 flex items-center justify-center overflow-hidden">
                        <EditorialImage
                          src={service.image}
                          alt={service.imageAlt}
                          className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[4/3] bg-[#222220] border border-white/15 overflow-hidden">
                        <EditorialImage
                          src={service.image}
                          alt={service.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    )}
                  </Link>

                  <div className="space-y-2.5 flex-1 flex flex-col">
                    <span className="font-mono text-xs tabular-nums text-[#bcb6a8] block">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-[-0.015em]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:text-[#f06b76] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#d6d2c8] font-light leading-relaxed flex-1">
                      {service.shortDescription}
                    </p>
                    <div className="pt-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#f06b76] transition-colors underline underline-offset-4 decoration-white/30 hover:decoration-[#f06b76]"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Projects & complete case studies */}
        <section className="bg-white border-y border-[#dcd8cc]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
              <div className="space-y-2">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1a1a1a] tracking-[-0.02em] leading-[1.1]">
                  Our projects
                </h2>
                <p className="text-sm sm:text-base text-[#5c5850] font-light max-w-[54ch]">
                  ARCHITEX archive drawings alongside two attributed open-source reference studies.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#dcd8cc] hover:decoration-[#D01020]"
              >
                <span>All projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-12 sm:gap-y-16">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Closing full-bleed architectural spread */}
        <section className="relative overflow-hidden bg-[#141413] text-white">
          <EditorialImage
            src="/images/pexels/pexels-twilight-residence.jpg"
            alt=""
            ariaHidden={true}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.36] pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#141413]/92 via-[#141413]/76 to-[#141413]/58 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
            <div className="max-w-2xl space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-[-0.02em] leading-[1.1] text-balance">
                Planning an extension, loft conversion or renovation?
              </h2>
              <p className="text-sm sm:text-base text-[#e4e0d6] font-light leading-relaxed max-w-[52ch]">
                Share a brief note about your property to arrange an initial consultation.
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Book your consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white hover:text-[#f06b76] transition-colors underline underline-offset-4 decoration-white/40 hover:decoration-[#f06b76] whitespace-nowrap"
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

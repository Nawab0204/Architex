import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { Link } from '../context/NavigationContext';
import { SERVICES } from '../data/services';
import { ArrowRight } from 'lucide-react';

export function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* Full-bleed atmospheric services banner */}
        <section className="relative min-h-[54vh] sm:min-h-[62vh] flex items-end overflow-hidden bg-[#141413]">
          <EditorialImage
            src="/images/pexels/pexels-hillside-stone.jpg"
            alt="Contemporary stone and glass residential house in morning daylight"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/38 to-black/30 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <h1 className="font-serif text-[clamp(2.6rem,5.5vw,4.75rem)] font-normal text-white leading-[1.05] tracking-[-0.02em]">
                  Services
                </h1>
                <p className="text-base sm:text-xl text-white/90 font-light leading-relaxed max-w-[50ch]">
                  Three focused stages supporting UK homeowners from early concepts through planning and technical drawings.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>Book your consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Three alternating image-led service spreads */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 divide-y divide-[#dcd8cc]">
          {SERVICES.map((service, idx) => (
            <section
              key={service.id}
              id={service.slug}
              className="py-14 sm:py-20 first:pt-0 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
            >
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Link href={`/services/${service.slug}`} className="group block">
                  {service.isDrawing ? (
                    <div className="bg-white border border-[#dcd8cc] aspect-[16/10] p-4 sm:p-8 flex items-center justify-center overflow-hidden transition-colors group-hover:border-[#1a1a1a]/40">
                      <EditorialImage
                        src={service.image}
                        alt={service.imageAlt}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="w-full h-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="bg-[#e8e4da] border border-[#dcd8cc] aspect-[16/10] overflow-hidden transition-colors group-hover:border-[#1a1a1a]/40">
                      <EditorialImage
                        src={service.image}
                        alt={service.imageAlt}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                </Link>
              </div>

              <div
                className={`lg:col-span-5 space-y-5 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.02em] leading-[1.08] text-[#1a1a1a]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#D01020] transition-colors"
                  >
                    {service.title}
                  </Link>
                </h2>
                <p className="text-base text-[#5c5850] font-light leading-relaxed max-w-[44ch]">
                  {service.shortDescription}
                </p>
                <div className="pt-1">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#c8c2b4] hover:decoration-[#D01020] whitespace-nowrap"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Closing invitation */}
        <section className="relative overflow-hidden bg-[#141413] text-white">
          <EditorialImage
            src="/images/pexels/pexels-garden-residence.jpg"
            alt="Contemporary stone and timber residence overlooking landscaped garden"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.30] pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 bg-[#141413]/72 pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <h2 className="font-serif text-2xl sm:text-4xl font-normal text-white max-w-[26ch]">
              Unsure where your project starts?
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>Book your consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

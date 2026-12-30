import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { ArchitectureDesignPage } from './ArchitectureDesignPage';
import { PlanningPermissionsPage } from './PlanningPermissionsPage';
import { TechnicalDesignPage } from './TechnicalDesignPage';
import { Link } from '../context/NavigationContext';
import { SERVICES } from '../data/services';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface ServiceDetailPageProps {
  slug: string;
}

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  if (slug === 'architecture-and-design') {
    return <ArchitectureDesignPage />;
  }
  if (slug === 'planning-and-permissions') {
    return <PlanningPermissionsPage />;
  }
  if (slug === 'technical-design') {
    return <TechnicalDesignPage />;
  }

  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
        <Header isTransparentInitially={false} />
        <main className="flex-1 pt-28 pb-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
            <h1 className="font-serif text-4xl font-normal tracking-[-0.02em]">
              Service not found
            </h1>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#dcd8cc]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All services</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);
  const isArchitecture = service.slug === 'architecture-and-design';
  const isPlanning = service.slug === 'planning-and-permissions';
  const isTechnical = service.slug === 'technical-design';

  return (
    <div
      className={`min-h-screen flex flex-col text-[#1a1a1a] ${
        isPlanning ? 'bg-[#ebe6da]' : 'bg-[#f4f1ea]'
      }`}
    >
      <Header isTransparentInitially={false} />

      <main className="flex-1">
        {/* Distinct top band per service */}
        {isTechnical ? (
          <section className="bg-[#141413] text-[#f4f1ea] pt-24 sm:pt-28 pb-14 sm:pb-20 border-b border-white/10">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/75 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All services</span>
              </Link>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                <div className="lg:col-span-8 space-y-4">
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-[-0.02em] leading-[1.05] text-balance">
                    {service.title}
                  </h1>
                  <p className="text-lg sm:text-xl text-[#d6d2c8] font-light leading-relaxed max-w-[54ch]">
                    {service.intro}
                  </p>
                </div>
                <div className="lg:col-span-4 flex lg:justify-end">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    <span>Book your consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <figure className="space-y-3">
                <div className="bg-white border border-white/20 p-4 sm:p-8 lg:p-10">
                  <EditorialImage
                    src={service.image}
                    alt={service.imageAlt}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full max-h-[620px] object-contain mx-auto block"
                  />
                </div>
                {service.imageCaption && (
                  <figcaption className="text-xs sm:text-sm text-[#bcb6a8] font-light max-w-[70ch]">
                    {service.imageCaption}
                  </figcaption>
                )}
              </figure>
            </div>
          </section>
        ) : isArchitecture ? (
          <section className="pt-24 sm:pt-28 pb-12 sm:pb-16 border-b border-[#dcd8cc]">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5c5850] hover:text-[#1a1a1a] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All services</span>
              </Link>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-5 space-y-6">
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.05] text-balance">
                    {service.title}
                  </h1>
                  <p className="text-lg sm:text-xl text-[#5c5850] font-light leading-relaxed max-w-[46ch]">
                    {service.intro}
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      <span>Book your consultation</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <figure className="lg:col-span-7 space-y-2.5">
                  <div className="overflow-hidden bg-[#e8e4da] border border-[#dcd8cc] aspect-[4/3]">
                    <EditorialImage
                      src={service.image}
                      alt={service.imageAlt}
                      loading="eager"
                      fetchPriority="high"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {service.imageCaption && (
                    <figcaption className="text-xs text-[#736e65] font-light">
                      {service.imageCaption}
                    </figcaption>
                  )}
                </figure>
              </div>
            </div>
          </section>
        ) : (
          <section className="pt-24 sm:pt-28 pb-12 sm:pb-16 border-b border-[#d4cebf]">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#5c5850] hover:text-[#1a1a1a] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All services</span>
              </Link>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                <div className="lg:col-span-8 space-y-4">
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.05] text-balance">
                    {service.title}
                  </h1>
                  <p className="text-lg sm:text-xl text-[#5c5850] font-light leading-relaxed max-w-[54ch]">
                    {service.intro}
                  </p>
                </div>
                <div className="lg:col-span-4 flex lg:justify-end">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    <span>Book your consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <figure className="space-y-2.5">
                <div className="bg-white border border-[#d4cebf] p-4 sm:p-8 lg:p-10">
                  <EditorialImage
                    src={service.image}
                    alt={service.imageAlt}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full max-h-[620px] object-contain mx-auto block"
                  />
                </div>
                {service.imageCaption && (
                  <figcaption className="text-xs sm:text-sm text-[#736e65] font-light max-w-[70ch]">
                    {service.imageCaption}
                  </figcaption>
                )}
              </figure>
            </div>
          </section>
        )}

        {/* Content body */}
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-16 sm:space-y-24">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-5">
              {service.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-lg text-[#5c5850] font-light leading-[1.7] max-w-[58ch]"
                >
                  {paragraph}
                </p>
              ))}

              {service.closingNote && (
                <p className="pt-6 border-t border-[#d4cebf] text-sm text-[#736e65] font-light leading-relaxed max-w-[56ch]">
                  {service.closingNote}
                </p>
              )}
            </div>

            <aside className="lg:col-span-5 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-[#1a1a1a]">
                Focus
              </h2>
              <ul className="border-t border-[#d4cebf] divide-y divide-[#d4cebf]">
                {service.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="py-4 text-sm sm:text-base text-[#1a1a1a] font-light leading-relaxed"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </aside>
          </section>

          {/* Visual reference gallery */}
          {service.gallery && service.gallery.length > 0 && (
            <section className="pt-14 sm:pt-16 border-t border-[#d4cebf] space-y-8 sm:space-y-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#1a1a1a]">
                  Selected imagery
                </h2>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#c5bfb1] hover:decoration-[#D01020] whitespace-nowrap"
                >
                  <span>View projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
                {service.gallery.map((item, idx) => {
                  const spanClass = isArchitecture && idx === 0 ? 'md:col-span-12' : isArchitecture ? 'md:col-span-6' : 'md:col-span-4';
                  const aspectClass =
                    isArchitecture && idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]';

                  const media = item.isDrawing ? (
                    <div className={`bg-white border border-[#d4cebf] ${aspectClass} p-4 flex items-center justify-center overflow-hidden`}>
                      <EditorialImage
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className={`bg-[#e8e4da] border border-[#d4cebf] ${aspectClass} overflow-hidden`}>
                      <EditorialImage
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                  );

                  return (
                    <figure key={item.src} className={`${spanClass} space-y-3`}>
                      {item.href ? (
                        <Link href={item.href} className="group block space-y-3">
                          {media}
                          <figcaption className="text-sm text-[#1a1a1a] font-light group-hover:text-[#D01020] transition-colors inline-flex items-center gap-1.5">
                            <span>{item.caption}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                          </figcaption>
                        </Link>
                      ) : (
                        <>
                          {media}
                          <figcaption className="text-sm text-[#5c5850] font-light">
                            {item.caption}
                          </figcaption>
                        </>
                      )}
                    </figure>
                  );
                })}
              </div>
            </section>
          )}

          {/* Other services & consultation */}
          <section className="pt-14 sm:pt-16 border-t border-[#d4cebf] space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] max-w-[32ch]">
                Ready to discuss your property?
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <span>Book your consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-8 border-t border-[#d4cebf] grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
              {otherServices.map((other) => (
                <div key={other.id}>
                  <Link
                    href={`/services/${other.slug}`}
                    className="group flex items-start justify-between gap-4 py-2"
                  >
                    <div className="space-y-1">
                      <span className="font-serif text-xl sm:text-2xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors block">
                        {other.title}
                      </span>
                      <span className="text-sm text-[#5c5850] font-light leading-relaxed block max-w-[44ch]">
                        {other.shortDescription}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#736e65] group-hover:text-[#D01020] mt-2 shrink-0 transition-colors" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

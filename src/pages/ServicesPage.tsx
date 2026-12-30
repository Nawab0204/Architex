import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import {
  EditorialButton,
  EditorialLink,
  MediaFrame,
  SectionShell,
} from '../components/ui/EditorialPrimitives';
import { Link } from '../context/NavigationContext';
import { SERVICES } from '../data/services';

export function ServicesPage() {
  const architectureService = SERVICES.find((s) => s.slug === 'architecture-and-design');
  const planningService = SERVICES.find((s) => s.slug === 'planning-and-permissions');
  const technicalService = SERVICES.find((s) => s.slug === 'technical-design');

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* 1. HERO: Cinematic residential exterior with consultation button near the top */}
        <section className="relative min-h-[60svh] sm:min-h-[68svh] flex items-end overflow-hidden bg-[#141413]">
          <EditorialImage
            src="/images/pexels/pexels-hillside-stone.jpg"
            alt="Contemporary stone and glass residential exterior bathed in natural daylight"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/38 to-black/30 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 editorial-container pb-14 sm:pb-20 pt-28 sm:pt-32">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4 max-w-2xl editorial-rise">
                <h1 className="font-serif text-[clamp(2.65rem,5.6vw,4.9rem)] font-normal text-white leading-[1.04] tracking-[-0.025em] text-balance">
                  Architectural services, shaped around your home.
                </h1>
                <p className="text-base sm:text-lg text-white/90 font-light leading-relaxed max-w-[52ch]">
                  Three clear stages guiding UK homeowners from early design ideas through planning and practical technical drawings.
                </p>
              </div>

              <div className="shrink-0 self-start md:self-auto">
                <EditorialButton href="/contact" variant="accent">
                  Book your consultation
                </EditorialButton>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SERVICE OVERVIEW: Compact editorial index linking directly to each page */}
        <SectionShell surface="stone" spacing="compact" borderedBottom={true}>
          <nav
            aria-label="Service categories"
            className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#d4cebf]"
          >
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group py-6 md:py-2 md:px-8 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0 flex flex-col justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
              >
                <div className="space-y-1.5">
                  <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#1a1a1a] tracking-[-0.015em] group-hover:text-[#D01020] transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[34ch]">
                    {service.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1a1a1a] group-hover:text-[#D01020] transition-colors pt-1">
                  <span>Explore service</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </nav>
        </SectionShell>

        {/* 3. ARCHITECTURE & DESIGN: Asymmetrical editorial composition */}
        <SectionShell
          id="architecture-and-design"
          surface="ivory"
          spacing="generous"
          borderedBottom={true}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Large light-filled residential interior */}
            <div className="lg:col-span-7">
              <Link
                href="/services/architecture-and-design"
                className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
              >
                <MediaFrame
                  src="/images/pexels/pexels-timber-stair-living.jpg"
                  alt="Light-filled open-plan residential interior with floating timber staircase"
                  aspectClass="aspect-[4/3] sm:aspect-[16/11]"
                  interactive={true}
                />
              </Link>
            </div>

            {/* Concise description paired with smaller detail photograph */}
            <div className="lg:col-span-5 flex flex-col gap-10 lg:pl-4">
              <div className="space-y-5 max-w-[44ch]">
                <p className="editorial-eyebrow">Stage one</p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] leading-[1.08] text-[#1a1a1a]">
                  <Link
                    href="/services/architecture-and-design"
                    className="hover:text-[#D01020] transition-colors"
                  >
                    {architectureService?.title ?? 'Architecture & Design'}
                  </Link>
                </h2>
                <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                  Extensions, loft conversions and alterations planned around daylight, storage and how you use each room every day. We pair straightforward layouts with practical materials that sit naturally with the existing house.
                </p>
                <div className="pt-1">
                  <EditorialLink href="/services/architecture-and-design">
                    Explore Architecture &amp; Design
                  </EditorialLink>
                </div>
              </div>

              <div className="lg:pt-2 max-w-sm lg:max-w-none lg:w-4/5 lg:self-end">
                <Link
                  href="/services/architecture-and-design"
                  className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                >
                  <MediaFrame
                    src="/images/pexels/pexels-cedar-detail.jpg"
                    alt="Warm cedar cladding meeting crisp dark zinc fascia and glazed balustrade"
                    aspectClass="aspect-[4/3]"
                    interactive={true}
                  />
                </Link>
              </div>
            </div>
          </div>
        </SectionShell>

        {/* 4. PLANNING & PERMISSIONS: British residential context + upright planning drawing */}
        <SectionShell
          id="planning-and-permissions"
          surface="white"
          spacing="generous"
          borderedBottom={true}
        >
          <div className="space-y-12 lg:space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-6 space-y-4">
                <p className="editorial-eyebrow">Stage two</p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] leading-[1.08] text-[#1a1a1a]">
                  <Link
                    href="/services/planning-and-permissions"
                    className="hover:text-[#D01020] transition-colors"
                  >
                    {planningService?.title ?? 'Planning & Permissions'}
                  </Link>
                </h2>
              </div>

              <div className="lg:col-span-6 space-y-4 lg:pl-4 max-w-[54ch]">
                <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                  We look at your site and local context, review permitted development rules and prepare clear drawings where a planning application is needed. Final decisions always rest with the local planning authority.
                </p>
                <EditorialLink href="/services/planning-and-permissions" surface="white">
                  Explore Planning &amp; Permissions
                </EditorialLink>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-5">
                <Link
                  href="/services/planning-and-permissions"
                  className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                >
                  <MediaFrame
                    src="/images/pexels/pexels-curved-modern.jpg"
                    alt="Contemporary residential frontage framed within a quiet UK-style streetscape"
                    aspectClass="aspect-[4/3] lg:aspect-square"
                    interactive={true}
                  />
                </Link>
              </div>

              <div className="lg:col-span-7">
                <Link
                  href="/services/planning-and-permissions"
                  className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                >
                  <MediaFrame
                    src="/projects/drawings/cauldon-planing-layout-drawing.png"
                    alt="Site layout plan and proposed elevations prepared for planning submission"
                    isDrawing={true}
                    aspectClass="aspect-[16/10] lg:aspect-[16/11]"
                    interactive={true}
                  />
                </Link>
              </div>
            </div>
          </div>
        </SectionShell>

        {/* 5. TECHNICAL DESIGN: Composed trio: detail sketch, archive drawing & construction */}
        <SectionShell
          id="technical-design"
          surface="stone"
          spacing="generous"
          borderedBottom={true}
        >
          <div className="space-y-12 lg:space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-5 space-y-4">
                <p className="editorial-eyebrow">Stage three</p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] leading-[1.08] text-[#1a1a1a]">
                  <Link
                    href="/services/technical-design"
                    className="hover:text-[#D01020] transition-colors"
                  >
                    {technicalService?.title ?? 'Technical Design'}
                  </Link>
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-4 max-w-[56ch]">
                <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                  Practical drawings prepared for Building Regulations submissions and clear communication on site, coordinated with any separately appointed engineers or specialists where required.
                </p>
                <EditorialLink href="/services/technical-design" surface="stone">
                  Explore Technical Design
                </EditorialLink>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Primary genuine technical drawing */}
              <div className="lg:col-span-7">
                <Link
                  href="/services/technical-design"
                  className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                >
                  <MediaFrame
                    src="/projects/drawings/elmcroft-dormer-drawing.png"
                    alt="Elmcroft loft conversion proposed elevations and Building Regulations drawing sheet"
                    isDrawing={true}
                    aspectClass="aspect-[16/10] sm:aspect-[16/11]"
                    interactive={true}
                  />
                </Link>
              </div>

              {/* Stacked architectural detail + construction photography */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-8">
                <Link
                  href="/services/technical-design"
                  className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                >
                  <MediaFrame
                    src="/images/pexels/pexels-drafting-detail.jpg"
                    alt="Architect sketching wall junction construction detail by hand"
                    aspectClass="aspect-[16/10]"
                    interactive={true}
                  />
                </Link>

                <Link
                  href="/services/technical-design"
                  className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                >
                  <MediaFrame
                    src="/images/pexels/pexels-concrete-craft.jpg"
                    alt="Ground slab finishing during residential construction works"
                    aspectClass="aspect-[16/10]"
                    interactive={true}
                  />
                </Link>
              </div>
            </div>
          </div>
        </SectionShell>

        {/* 6. CONSULTATION: Warm residential closing invitation */}
        <section className="relative overflow-hidden bg-[#141413] text-white">
          <EditorialImage
            src="/images/hero/hero-slide-2-open-plan-living.jpg"
            alt="Warm open-plan residential living space opening onto timber garden decking"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.44] pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#141413]/90 via-[#141413]/68 to-[#141413]/42 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 editorial-container py-24 sm:py-32">
            <div className="max-w-xl space-y-5">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-[-0.02em] leading-[1.06] text-balance">
                Let’s discuss your ideas
              </h2>
              <p className="text-sm sm:text-base text-[#e4e0d6] font-light leading-relaxed max-w-[46ch]">
                Tell us a little about your home and what you are hoping to achieve to arrange an initial consultation.
              </p>
              <div className="pt-3">
                <EditorialButton href="/contact" variant="accent">
                  Book your consultation
                </EditorialButton>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

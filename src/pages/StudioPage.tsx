import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { Link } from '../context/NavigationContext';
import { SITE } from '../data/site';
import { ArrowRight } from 'lucide-react';

const PRINCIPLES = [
  {
    title: 'Clarity first',
    description:
      'Straightforward advice about how you live, what the property allows and the steps ahead.',
  },
  {
    title: 'Light and proportion',
    description:
      'Calm rooms shaped by daylight, measured volume and natural links to the garden.',
  },
  {
    title: 'Honest planning guidance',
    description:
      'Early assessment of local policy and realistic routes without promised outcomes.',
  },
  {
    title: 'Legible technical drawings',
    description:
      'Clear information written for homeowners, Building Control and appointed builders.',
  },
];

const CRAFT_STRIP = [
  {
    src: '/images/pexels/pexels-cedar-detail.jpg',
    alt: 'Dark zinc fascia meeting warm horizontal cedar cladding and glass balustrade',
    caption: 'Material junctions and envelope proportion',
  },
  {
    src: '/images/pexels/pexels-cad-screen.jpg',
    alt: 'Technical CAD drawing displayed on a studio monitor',
    caption: 'Digital drafting and coordinated sheets',
  },
  {
    src: '/images/pexels/pexels-concrete-craft.jpg',
    alt: 'Finishing fresh concrete ground slab on a residential site',
    caption: 'Practical detailing suited to real construction',
  },
];

export function StudioPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* 1. Full-bleed atmospheric studio hero */}
        <section className="relative min-h-[72vh] sm:min-h-[78vh] flex items-end overflow-hidden bg-[#141413]">
          <EditorialImage
            src="/images/pexels/pexels-studio-lounge.jpg"
            alt="Contemporary architectural studio space with exposed concrete ceiling and timber shelving"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/42 to-black/35 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-32">
            <div className="max-w-3xl space-y-5">
              <span className="font-mono text-xs tracking-[0.1em] text-white/75 block">
                Birmingham · United Kingdom
              </span>
              <h1 className="font-serif text-[clamp(2.8rem,6vw,5rem)] font-normal text-white leading-[1.04] tracking-[-0.02em]">
                Studio
              </h1>
              <p className="text-base sm:text-xl text-white/90 font-light leading-relaxed max-w-[56ch]">
                {SITE.intro}
              </p>
            </div>
          </div>
        </section>

        {/* 2. Asymmetric editorial photo essay */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 space-y-12 sm:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] leading-[1.1]">
                Measured, calm and personal.
              </h2>
              <p className="text-sm sm:text-base text-[#5c5850] font-light leading-relaxed max-w-[46ch]">
                Working from Birmingham across the UK, ARCHITEX brings residential design, planning understanding and technical drawings together under one roof.
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#dcd8cc] hover:decoration-[#D01020]"
                >
                  <span>Explore services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6">
              <figure className="sm:col-span-12 space-y-2.5">
                <div className="overflow-hidden border border-[#dcd8cc] bg-[#e8e4da] aspect-[16/10]">
                  <EditorialImage
                    src="/images/pexels/pexels-drafting-detail.jpg"
                    alt="Architect sketching wall section construction details by hand with black fineliner"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs text-[#736e65] font-light">
                  Early hand sketches test proportion, junctions and daylight before formal CAD sheets begin.
                </figcaption>
              </figure>

              <figure className="sm:col-span-7 space-y-2.5">
                <div className="overflow-hidden border border-[#dcd8cc] bg-[#e8e4da] aspect-[4/3]">
                  <EditorialImage
                    src="/images/pexels/pexels-timber-stair-living.jpg"
                    alt="Open-plan living room featuring a sculptural floating timber staircase"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs text-[#736e65] font-light">
                  Daylit interiors shaped around daily circulation.
                </figcaption>
              </figure>

              <figure className="sm:col-span-5 space-y-2.5">
                <div className="overflow-hidden border border-[#dcd8cc] bg-[#e8e4da] aspect-[4/3] sm:aspect-auto sm:h-full">
                  <EditorialImage
                    src="/images/pexels/pexels-floor-plan-desk.jpg"
                    alt="Residential floor plan drawing sheet with tape measure on timber studio desk"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs text-[#736e65] font-light">
                  Drawings grounded in measured space.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 3. Full-bleed dark material & craft triptych */}
        <section className="bg-[#141413] text-[#f4f1ea] py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-8">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-[-0.02em]">
                Craft and coordination
              </h2>
              <span className="font-mono text-xs text-[#bcb6a8]">
                Concept · Planning · Technical
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {CRAFT_STRIP.map((item, idx) => (
                <figure key={item.src} className="space-y-3">
                  <div className="overflow-hidden border border-white/15 bg-[#222220] aspect-[4/3]">
                    <EditorialImage
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="flex items-baseline gap-3 text-sm text-[#d6d2c8] font-light">
                    <span className="font-mono text-xs text-[#9c9689] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Concise design philosophy */}
        <section className="bg-white border-b border-[#dcd8cc]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 space-y-12">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-[-0.02em] text-[#1a1a1a]">
              Design philosophy
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-t border-[#dcd8cc] pt-10">
              {PRINCIPLES.map((item, idx) => (
                <div key={item.title} className="space-y-3">
                  <span className="font-mono text-xs tabular-nums text-[#736e65] block">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-[#1a1a1a]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5c5850] font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Full-bleed twilight architectural closing spread */}
        <section className="relative overflow-hidden bg-[#141413] text-white">
          <EditorialImage
            src="/images/pexels/pexels-twilight-residence.jpg"
            alt="Contemporary stone and cedar residential exterior illuminated at dusk"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.42] pointer-events-none"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#141413]/92 via-[#141413]/72 to-[#141413]/55 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-[-0.02em] leading-[1.1] text-balance">
                Begin a conversation about your home.
              </h2>
              <p className="text-sm sm:text-base text-[#e4e0d6] font-light leading-relaxed">
                Share a brief note about your property to arrange an initial consultation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>Book your consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/50 text-white hover:bg-white/10 text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>View projects</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

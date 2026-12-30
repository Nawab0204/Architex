import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { Lightbox } from '../components/Lightbox';
import {
  EditorialButton,
  EditorialLink,
  MediaFrame,
  SectionHeader,
  SectionShell,
} from '../components/ui/EditorialPrimitives';
import { Link } from '../context/NavigationContext';
import { PROJECTS } from '../data/projects';
import { SERVICES } from '../data/services';

interface InspirationItem {
  source: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
}

const INSPIRATION_GALLERY: InspirationItem[] = [
  {
    source: '/images/pexels/pexels-twilight-residence.jpg',
    alt: 'Contemporary stone and warm cedar residential exterior illuminated at dusk',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    source: '/images/pexels/pexels-cedar-detail.jpg',
    alt: 'Horizontal timber cladding meeting dark metal roof fascia and glass balustrade',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-square',
  },
  {
    source: '/images/pexels/pexels-drafting-detail.jpg',
    alt: 'Hand sketching a residential wall junction detail with black fineliner',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    source: '/images/pexels/pexels-floor-plan-desk.jpg',
    alt: 'Residential floor plan layout resting beside a tape measure on a timber desk',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
];

export function ArchitectureDesignPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const elmcroftProject = PROJECTS.find(
    (p) => p.slug === 'residential-loft-conversion-technical-compliance'
  );
  const kineticProject = PROJECTS.find(
    (p) => p.slug === 'contemporary-kinetic-screen-facade-study'
  );
  const otherServices = SERVICES.filter(
    (s) => s.slug !== 'architecture-and-design'
  );

  const lightboxImages = INSPIRATION_GALLERY.map((item) => ({
    source: item.source,
    caption: '',
  }));

  const openGalleryAt = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* 1. Expansive Hero */}
        <section className="relative min-h-[76svh] sm:min-h-[84svh] flex items-end overflow-hidden bg-[#141413]">
          <EditorialImage
            src="/images/hero/hero-slide-1-contemporary-extension.jpg"
            alt="Contemporary timber-clad residential extension glowing warmly in soft evening light"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/32 to-black/32 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 editorial-container pb-14 sm:pb-20 pt-32">
            <div className="space-y-6 editorial-rise">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] uppercase text-white/80 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All services</span>
              </Link>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4 max-w-2xl">
                  <h1 className="font-serif text-[clamp(2.85rem,6vw,5.25rem)] font-normal text-white leading-[1.03] tracking-[-0.025em] text-balance">
                    Architecture &amp; Design
                  </h1>
                  <p className="text-lg sm:text-2xl font-serif italic text-white/92 leading-snug">
                    Spaces designed around the way you live.
                  </p>
                </div>

                <div className="shrink-0 self-start md:self-auto">
                  <EditorialButton href="/contact" variant="accent">
                    Book your consultation
                  </EditorialButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Editorial Introduction */}
        <SectionShell surface="ivory" spacing="generous" borderedBottom={true}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <MediaFrame
                src="/images/pexels/pexels-garden-residence.jpg"
                alt="Stone and timber residential frontage opening calmly onto landscaped lawn"
                aspectClass="aspect-[16/10]"
              />
            </div>

            <div className="lg:col-span-5 space-y-5 lg:pl-4 max-w-[46ch]">
              <p className="editorial-eyebrow">Our approach</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.1] text-[#1a1a1a]">
                Residential design planned from the inside out.
              </h2>
              <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                Every house works differently. We start by looking at how you move through the rooms, where natural light falls and how the house opens onto the garden, turning day-to-day needs into practical, well-proportioned layouts before formal drawings begin.
              </p>
            </div>
          </div>
        </SectionShell>

        {/* 3a. Home Extensions */}
        <SectionShell surface="white" spacing="default" borderedBottom={true}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-4 max-w-[44ch]">
              <p className="editorial-eyebrow">Design focus</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.02em] leading-[1.08] text-[#1a1a1a]">
                Home Extensions
              </h2>
              <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                Rear and side extensions that open kitchens and living rooms onto the garden, balancing glazing, warmth and everyday storage so the addition sits comfortably with the existing house.
              </p>
            </div>

            <div className="lg:col-span-7">
              <MediaFrame
                src="/images/hero/hero-slide-2-open-plan-living.jpg"
                alt="Light-filled open-plan living area connecting directly onto timber garden decking"
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        </SectionShell>

        {/* 3b. Renovations & Remodelling */}
        <SectionShell surface="stone" spacing="default" borderedBottom={true}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 lg:order-1 order-2">
              <MediaFrame
                src="/images/pexels/pexels-timber-stair-living.jpg"
                alt="Remodelled open-plan interior featuring a sculptural timber staircase and natural daylight"
                aspectClass="aspect-[16/10]"
              />
            </div>

            <div className="lg:col-span-5 lg:order-2 order-1 space-y-4 lg:pl-4 max-w-[44ch]">
              <p className="editorial-eyebrow">Design focus</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.02em] leading-[1.08] text-[#1a1a1a]">
                Renovations &amp; Remodelling
              </h2>
              <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                Reworking floor plans to improve circulation, daylight and room proportions. Straightforward detailing and natural materials bring older houses up to date without losing their character.
              </p>
            </div>
          </div>
        </SectionShell>

        {/* 3c. Loft Conversions */}
        <SectionShell surface="ivory" spacing="default" borderedBottom={true}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-4 max-w-[44ch]">
              <p className="editorial-eyebrow">Design focus</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.02em] leading-[1.08] text-[#1a1a1a]">
                Loft Conversions
              </h2>
              <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                Converting roof space into usable bedrooms, studies or bathrooms with generous daylight. Careful stair placement, headroom checks and well-sited windows help upper storeys feel naturally part of the house.
              </p>
            </div>

            <div className="lg:col-span-7">
              <MediaFrame
                src="/images/hero/hero-slide-3-glazed-pavilion.jpg"
                alt="Upper-storey glazed residential addition with warm timber soffits and illuminated stair"
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        </SectionShell>

        {/* 4. Architectural Inspiration Gallery (asymmetrical, keyboard-accessible Lightbox) */}
        <SectionShell surface="white" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="Visual references"
              title="Architectural inspiration"
              description="Exploring exterior form, natural materials, hand sketches and measured room layouts. Select any image to view full screen."
              surface="white"
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
              {INSPIRATION_GALLERY.map((item, idx) => (
                <figure key={item.source} className={item.spanClass}>
                  <button
                    type="button"
                    onClick={() => openGalleryAt(idx)}
                    aria-label={`Open image viewer: ${item.alt}`}
                    className={`group block w-full editorial-photo-frame ${item.aspectClass} cursor-zoom-in transition-colors duration-300 hover:border-[#1a1a1a]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]`}
                  >
                    <EditorialImage
                      src={item.source}
                      alt={item.alt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </button>
                </figure>
              ))}
            </div>
          </div>
        </SectionShell>

        {/* 5. Compact Design Feature (sketches, concept drawings & single brief 3D visualisation note) */}
        <SectionShell surface="stone" spacing="default" borderedBottom={true}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-4 max-w-[52ch]">
              <p className="editorial-eyebrow">Exploring ideas</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.1] text-[#1a1a1a]">
                From early sketch to clear concept.
              </h2>
              <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                Hand sketches and measured concept drawings let us test room sizes, daylight and window rhythm quickly. Where helpful, we can also include simple 3D visualisation so you can review how a proposal feels before moving on to formal planning or technical stages.
              </p>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src="/images/pexels/pexels-cad-screen.jpg"
                alt="Architectural layout drawing displayed on a studio monitor during design review"
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        </SectionShell>

        {/* 6. Relevant ARCHITEX Archive Work */}
        <SectionShell surface="ivory" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="ARCHITEX projects"
              title="Relevant archive work"
              description="Residential drawings and concept studies from the practice, listed with their actual project status."
              action={<EditorialLink href="/projects">View all projects</EditorialLink>}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {elmcroftProject && (
                <article className="lg:col-span-7">
                  <Link
                    href={`/projects/${elmcroftProject.slug}`}
                    className="group block space-y-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                  >
                    <MediaFrame
                      src={elmcroftProject.image}
                      alt={elmcroftProject.title}
                      isDrawing={true}
                      aspectClass="aspect-[16/11]"
                      interactive={true}
                    />
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#736e65]">
                        <span className="text-[#1a1a1a] font-medium">
                          {elmcroftProject.status}
                        </span>
                        <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                        <span>{elmcroftProject.location}</span>
                        {elmcroftProject.area && (
                          <>
                            <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                            <span>{elmcroftProject.area}</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                        {elmcroftProject.title}
                      </h3>
                      <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[58ch]">
                        {elmcroftProject.description}
                      </p>
                    </div>
                  </Link>
                </article>
              )}

              {kineticProject && (
                <article className="lg:col-span-5 lg:pt-8">
                  <Link
                    href={`/projects/${kineticProject.slug}`}
                    className="group block space-y-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                  >
                    <MediaFrame
                      src={kineticProject.image}
                      alt={kineticProject.title}
                      aspectClass="aspect-[4/3]"
                      interactive={true}
                    />
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#736e65]">
                        <span className="text-[#1a1a1a] font-medium">
                          {kineticProject.status}
                        </span>
                        <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                        <span>{kineticProject.location}</span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                        {kineticProject.title}
                      </h3>
                      <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[46ch]">
                        {kineticProject.subtitle}
                      </p>
                    </div>
                  </Link>
                </article>
              )}
            </div>
          </div>
        </SectionShell>

        {/* 7. Closing Consultation Band & Sibling Service Links */}
        <SectionShell surface="charcoal" spacing="generous" borderedBottom={false}>
          <div className="space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4 max-w-xl">
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-[-0.02em] leading-[1.06] text-balance">
                  Imagine what your home could become
                </h2>
                <p className="text-sm sm:text-base text-[#d6d2c8] font-light leading-relaxed max-w-[46ch]">
                  Share a short outline of your property to arrange an initial consultation with ARCHITEX.
                </p>
              </div>
              <div className="shrink-0">
                <EditorialButton href="/contact" variant="accent">
                  Book your consultation
                </EditorialButton>
              </div>
            </div>

            <div className="pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  href={`/services/${other.slug}`}
                  className="group flex items-start justify-between gap-4 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <div className="space-y-1">
                    <span className="font-serif text-2xl font-normal text-white group-hover:text-[#f06b76] transition-colors block">
                      {other.title}
                    </span>
                    <span className="text-sm text-[#bcb6a8] font-light leading-relaxed block max-w-[44ch]">
                      {other.shortDescription}
                    </span>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[#bcb6a8] group-hover:text-[#f06b76] mt-2 shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </SectionShell>
      </main>

      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
        title="Architecture & Design inspiration"
      />

      <Footer />
    </div>
  );
}

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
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

const PLANNING_AREAS = [
  {
    title: 'Feasibility and site context',
    description:
      'An early review of boundaries, neighbouring windows, garden aspect and local policy so the brief is realistic from the start.',
    image: '/images/pexels/pexels-hillside-stone.jpg',
    alt: 'Stone and glass residence set carefully into sloping terrain',
  },
  {
    title: 'Permitted development considerations',
    description:
      'Checking whether modest extensions or loft alterations may fall under permitted development rules, and advising when formal council confirmation is worth seeking.',
    image: '/images/pexels/pexels-garden-residence.jpg',
    alt: 'Contemporary stone and timber residence opening onto a private lawn',
  },
  {
    title: 'Planning applications and supporting drawings',
    description:
      'Preparing location plans, existing and proposed layouts and elevations so the local planning authority can assess your proposal clearly.',
    image: '/images/pexels/pexels-floor-plan-desk.jpg',
    alt: 'Measured architectural floor plan spread across a studio desk',
  },
];

const DRAWING_PLATES = [
  {
    source: '/projects/drawings/cauldon-planing-layout-drawing.png',
    title: 'Overall site plan and proposed elevations',
    caption:
      'Overall site layout plan with proposed elevations X and Y (Coombe Fields infrastructure package).',
  },
  {
    source: '/projects/drawings/cauldon-planning-elevation-drawing.png',
    title: 'Planning elevations and location plan',
    caption:
      'Proposed elevations A–D presented alongside the site location plan (Coombe Fields infrastructure package).',
  },
];

const CONTEXT_STUDIES = [
  {
    src: '/images/hero/hero-slide-1-contemporary-extension.jpg',
    alt: 'Contemporary rear residential extension viewed softly from the garden at dusk',
  },
  {
    src: '/images/hero/hero-slide-2-open-plan-living.jpg',
    alt: 'Open-plan living room meeting timber garden decking and planted boundary',
  },
  {
    src: '/images/pexels/pexels-twilight-residence.jpg',
    alt: 'Two-storey stone and cedar residential frontage framed by mature planting',
  },
];

export function PlanningPermissionsPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const elmcroftProject = PROJECTS.find(
    (p) => p.slug === 'residential-loft-conversion-technical-compliance'
  );
  const coombeProject = PROJECTS.find(
    (p) => p.slug === 'coombe-fields-33kv-substation-switch-house'
  );
  const otherServices = SERVICES.filter(
    (s) => s.slug !== 'planning-and-permissions'
  );

  const openPlate = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#ebe6da] text-[#1a1a1a]">
      <Header isTransparentInitially={false} />

      <main className="flex-1">
        {/* 1. Split-screen Hero (calm photograph + clear typography, no dense drawing behind headline) */}
        <section className="bg-[#ebe6da] border-b border-[#d4cebf] pt-24 sm:pt-28 pb-14 sm:pb-20">
          <div className="editorial-container space-y-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] uppercase text-[#5c5850] hover:text-[#1a1a1a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All services</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-5 editorial-rise">
                <p className="editorial-eyebrow">Planning &amp; Permissions</p>
                <h1 className="font-serif text-[clamp(2.65rem,5.2vw,4.75rem)] font-normal text-[#1a1a1a] leading-[1.04] tracking-[-0.025em] text-balance">
                  Clear guidance for your next step.
                </h1>
                <p className="text-base sm:text-lg text-[#5c5850] font-light leading-relaxed max-w-[44ch]">
                  Practical support to help you understand your property’s planning options and prepare clear drawings when an application is needed.
                </p>
                <div className="pt-2">
                  <EditorialButton href="/contact" variant="accent">
                    Book your consultation
                  </EditorialButton>
                </div>
              </div>

              <div className="lg:col-span-7">
                <MediaFrame
                  src="/images/pexels/pexels-curved-modern.jpg"
                  alt="Contemporary residential frontage set within a quiet tree-lined streetscape"
                  aspectClass="aspect-[4/3] sm:aspect-[16/11]"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Concise Introduction */}
        <SectionShell surface="white" spacing="compact" borderedBottom={true}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="editorial-eyebrow">Plain-language guidance</p>
            </div>
            <div className="lg:col-span-8 space-y-4 max-w-[64ch]">
              <p className="text-lg sm:text-xl text-[#1a1a1a] font-light leading-[1.6]">
                ARCHITEX helps homeowners assess site constraints, explore early feasibility and identify the likely planning route before committing to detailed stages.
              </p>
              <p className="text-sm text-[#736e65] font-light leading-relaxed">
                Final planning decisions always rest with the relevant local planning authority. Approval outcomes and timescales cannot be guaranteed.
              </p>
            </div>
          </div>
        </SectionShell>

        {/* 3. Three Compact Photographic Planning Areas */}
        <SectionShell surface="ivory" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="Key considerations"
              title="Three planning areas"
              surface="ivory"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {PLANNING_AREAS.map((area) => (
                <article key={area.title} className="space-y-4">
                  <MediaFrame
                    src={area.image}
                    alt={area.alt}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="space-y-2 pt-1">
                    <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-[#1a1a1a] leading-snug">
                      {area.title}
                    </h3>
                    <p className="text-sm text-[#5c5850] font-light leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </SectionShell>

        {/* 4. Drawing Examples (upright, uncropped, accessible full-screen viewer) */}
        <SectionShell surface="white" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="Drawn documentation"
              title="Planning drawing examples"
              description="Selected site plan and elevation sheets from the Coombe Fields infrastructure package. Select either sheet to inspect at full resolution with zoom and keyboard navigation."
              surface="white"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
              {DRAWING_PLATES.map((plate, idx) => (
                <figure key={plate.source} className="space-y-3">
                  <button
                    type="button"
                    onClick={() => openPlate(idx)}
                    aria-label={`Inspect ${plate.title} full screen`}
                    className="group relative block w-full editorial-drawing-frame p-4 sm:p-6 aspect-[16/11] cursor-zoom-in transition-colors duration-300 hover:border-[#1a1a1a]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                  >
                    <EditorialImage
                      src={plate.source}
                      alt={plate.title}
                      className="w-full h-full object-contain object-center"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a1a] text-[#f4f1ea] text-[11px] font-medium tracking-[0.04em] opacity-90 group-hover:opacity-100 group-hover:bg-[#D01020] transition-colors">
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </button>
                  <div className="space-y-0.5">
                    <p className="font-serif text-xl font-normal text-[#1a1a1a]">
                      {plate.title}
                    </p>
                    <figcaption className="text-xs text-[#736e65] font-light leading-relaxed">
                      {plate.caption}
                    </figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </SectionShell>

        {/* 5. Residential Context Gallery */}
        <SectionShell surface="stone" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="Site & neighbourhood"
              title="Residential context"
              description="Examples of how extensions and alterations sit alongside neighbouring homes, gardens, rooflines and established streetscapes."
              surface="stone"
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="md:col-span-7">
                <MediaFrame
                  src={CONTEXT_STUDIES[0].src}
                  alt={CONTEXT_STUDIES[0].alt}
                  aspectClass="aspect-[16/10]"
                />
              </div>
              <div className="md:col-span-5 grid grid-cols-1 gap-6">
                <MediaFrame
                  src={CONTEXT_STUDIES[1].src}
                  alt={CONTEXT_STUDIES[1].alt}
                  aspectClass="aspect-[16/9]"
                />
                <MediaFrame
                  src={CONTEXT_STUDIES[2].src}
                  alt={CONTEXT_STUDIES[2].alt}
                  aspectClass="aspect-[16/9]"
                />
              </div>
            </div>
          </div>
        </SectionShell>

        {/* 6. Relevant Work (clearly distinguishing Residential vs Infrastructure) */}
        <SectionShell surface="ivory" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="ARCHITEX projects"
              title="Relevant archive work"
              description="Verified drawing packages showing planning and technical documentation, with each project category and current status clearly stated."
              action={<EditorialLink href="/projects">View all projects</EditorialLink>}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
              {elmcroftProject && (
                <article className="space-y-4">
                  <Link
                    href={`/projects/${elmcroftProject.slug}`}
                    className="group block space-y-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                  >
                    <MediaFrame
                      src={elmcroftProject.image}
                      alt={elmcroftProject.title}
                      isDrawing={true}
                      aspectClass="aspect-[16/10]"
                      interactive={true}
                    />
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#736e65]">
                        <span className="text-[#1a1a1a] font-medium">
                          Residential
                        </span>
                        <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                        <span>{elmcroftProject.status}</span>
                        <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                        <span>{elmcroftProject.location}</span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                        {elmcroftProject.title}
                      </h3>
                      <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[54ch]">
                        {elmcroftProject.description}
                      </p>
                    </div>
                  </Link>
                </article>
              )}

              {coombeProject && (
                <article className="space-y-4">
                  <Link
                    href={`/projects/${coombeProject.slug}`}
                    className="group block space-y-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                  >
                    <MediaFrame
                      src="/projects/drawings/ansty-layout-drawing.png"
                      alt={`${coombeProject.title} compound site layout and boundary elevations`}
                      isDrawing={true}
                      aspectClass="aspect-[16/10]"
                      imageClassName="object-top"
                      interactive={true}
                    />
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#736e65]">
                        <span className="text-[#1a1a1a] font-medium">
                          Infrastructure
                        </span>
                        <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                        <span>{coombeProject.status}</span>
                        <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                        <span>{coombeProject.location}</span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                        {coombeProject.title}
                      </h3>
                      <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[54ch]">
                        {coombeProject.description}
                      </p>
                    </div>
                  </Link>
                </article>
              )}
            </div>
          </div>
        </SectionShell>

        {/* 7. Consultation Band & Sibling Service Links */}
        <SectionShell surface="charcoal" spacing="generous" borderedBottom={false}>
          <div className="space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4 max-w-xl">
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-[-0.02em] leading-[1.06] text-balance">
                  Unsure what is possible with your property?
                </h2>
                <p className="text-sm sm:text-base text-[#d6d2c8] font-light leading-relaxed max-w-[48ch]">
                  Share a short outline of your address and ideas to arrange an initial conversation. Final planning decisions always rest with your local planning authority.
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
        images={DRAWING_PLATES}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
        title="Planning drawings"
      />

      <Footer />
    </div>
  );
}

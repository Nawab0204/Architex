import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { Lightbox } from '../components/Lightbox';
import { ProjectDrawingsViewer } from '../components/ProjectDrawingsViewer';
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

const DETAIL_GALLERY: Array<{
  source: string;
  alt: string;
  caption?: string;
  isDrawing: boolean;
  spanClass: string;
  aspectClass: string;
}> = [
  {
    source: '/projects/drawings/ansty-construction-drawing.png',
    alt: 'Floor plan, foundation setting out and junction construction details on a drawing sheet',
    isDrawing: true,
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/11]',
  },
  {
    source: '/images/pexels/pexels-drafting-detail.jpg',
    alt: 'Architect sketching a residential wall junction detail by hand with fineliner',
    isDrawing: false,
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    source: '/images/pexels/pexels-cedar-detail.jpg',
    alt: 'Horizontal cedar cladding meeting crisp dark metal fascia and glazing',
    isDrawing: false,
    spanClass: 'lg:col-span-5 lg:col-start-8 lg:-mt-28',
    aspectClass: 'aspect-[4/3]',
  },
];

const CORE_AREAS: Array<{
  title: string;
  description: string;
  image: string;
  alt: string;
  caption?: string;
  isDrawing: boolean;
}> = [
  {
    title: 'Building Regulations drawings',
    description:
      'Clear drawn information prepared to support your project’s Building Regulations submission and communicate key statutory considerations plainly.',
    image: '/projects/drawings/cauldon-planning-elevation-drawing.png',
    alt: 'Proposed elevations and location drawing sheet presented upright on white matte',
    isDrawing: true,
  },
  {
    title: 'Construction documentation',
    description:
      'Practical notes, plans and key junction drawings that help builders price work and understand the intended design clearly on site.',
    image: '/images/pexels/pexels-concrete-craft.jpg',
    alt: 'Finishing a fresh residential ground slab during construction',
    isDrawing: false,
  },
  {
    title: 'Coordination with appointed specialists',
    description:
      'Aligning architectural drawings with information prepared by separately appointed consultants where specialist structural or technical input is required.',
    image: '/images/pexels/pexels-floor-plan-desk.jpg',
    alt: 'Architectural floor plan spread across a studio desk for review',
    isDrawing: false,
  },
];

export function TechnicalDesignPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const elmcroftProject = PROJECTS.find(
    (p) => p.slug === 'residential-loft-conversion-technical-compliance'
  );
  const coombeProject = PROJECTS.find(
    (p) => p.slug === 'coombe-fields-33kv-substation-switch-house'
  );
  const otherServices = SERVICES.filter(
    (s) => s.slug !== 'technical-design'
  );

  const lightboxItems = DETAIL_GALLERY.map((item) => ({
    source: item.source,
    caption: item.caption ?? '',
  }));

  const openDetailAt = (idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* 1. Split-screen Hero */}
        <section className="bg-[#141413] text-[#f4f1ea] pt-24 sm:pt-28 pb-16 sm:pb-24 border-b border-white/10">
          <div className="editorial-container space-y-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] uppercase text-white/75 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All services</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-5 editorial-rise">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#bcb6a8]">
                  Technical Design
                </p>
                <h1 className="font-serif text-[clamp(2.65rem,5.2vw,4.75rem)] font-normal text-white leading-[1.04] tracking-[-0.025em] text-balance">
                  Technical Design
                </h1>
                <p className="font-serif italic text-xl sm:text-2xl text-white/92 leading-snug">
                  Turning design ideas into practical drawings.
                </p>
                <p className="text-sm sm:text-base text-[#d6d2c8] font-light leading-relaxed max-w-[44ch]">
                  Technical drawings prepared for Building Regulations submissions and clear communication between homeowner, builder and Building Control.
                </p>
                <div className="pt-2">
                  <EditorialButton href="/contact" variant="accent">
                    Book your consultation
                  </EditorialButton>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden border border-white/15 bg-[#222220] aspect-[16/10]">
                  <EditorialImage
                    src="/images/pexels/pexels-cad-screen.jpg"
                    alt="Architectural technical drawing open on a studio workstation"
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Purpose */}
        <SectionShell surface="white" spacing="compact" borderedBottom={true}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p className="editorial-eyebrow">Purpose</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.1] text-[#1a1a1a]">
                One shared picture for everyone involved.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 max-w-[64ch] text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
              <p>
                Once a design is agreed, technical drawings turn the layout into clear working information. They help homeowners see what is proposed, allow builders to price and set out work on site, and give Building Control the detail needed for review.
              </p>
              <p>
                Where specialist input is needed, such as structural calculations, engineering design or party wall matters, that work is carried out by separately appointed consultants. Building Control decisions always rest with the relevant approving body.
              </p>
            </div>
          </div>
        </SectionShell>

        {/* 3. Design Detail Gallery (drawing + sketching + material junction) */}
        <SectionShell surface="ivory" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="Craft & clarity"
              title="Design detail gallery"
              description="Combining drawn construction information, early junction sketches and built material interfaces. Select any image to inspect full screen."
              surface="ivory"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {DETAIL_GALLERY.map((item, idx) => (
                <figure key={item.source} className={`${item.spanClass} space-y-2.5`}>
                  <button
                    type="button"
                    onClick={() => openDetailAt(idx)}
                    aria-label={`Inspect ${item.alt}`}
                    className={`group relative block w-full ${
                      item.isDrawing
                        ? 'editorial-drawing-frame p-4 sm:p-6'
                        : 'editorial-photo-frame'
                    } ${item.aspectClass} cursor-zoom-in transition-colors duration-300 hover:border-[#D01020]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]`}
                  >
                    <EditorialImage
                      src={item.source}
                      alt={item.alt}
                      className={`w-full h-full ${
                        item.isDrawing ? 'object-contain object-center' : 'object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]'
                      }`}
                    />
                    {item.isDrawing && (
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a1a] text-[#f4f1ea] text-[11px] font-medium tracking-[0.04em] opacity-90 group-hover:opacity-100 group-hover:bg-[#D01020] transition-colors">
                        <Maximize2 className="w-3 h-3" aria-hidden="true" />
                        <span>Inspect</span>
                      </span>
                    )}
                  </button>
                  {item.caption && (
                    <figcaption className="flex items-start gap-2.5 text-xs text-[#736e65] font-light leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-[#D01020] shrink-0" aria-hidden="true" />
                      <span>{item.caption}</span>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </SectionShell>

        {/* 4. Three Core Areas */}
        <SectionShell surface="stone" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="Scope overview"
              title="Three core areas"
              surface="stone"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {CORE_AREAS.map((area) => (
                <article key={area.title} className="space-y-4">
                  <MediaFrame
                    src={area.image}
                    alt={area.alt}
                    caption={area.caption}
                    isDrawing={area.isDrawing}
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

        {/* 5. Featured Drawing: Elmcroft Loft Conversion (interactive viewer + PDF download) */}
        {elmcroftProject && elmcroftProject.drawings && elmcroftProject.drawings.length > 0 && (
          <SectionShell surface="white" spacing="generous" borderedBottom={true}>
            <div className="space-y-10">
              <SectionHeader
                eyebrow="Residential · Technical Design Package"
                title={elmcroftProject.title}
                description="Proposed rear and side elevations presented with original drawing proportions, full-screen zoom inspection and direct PDF download."
                surface="white"
                action={
                  <EditorialLink href={`/projects/${elmcroftProject.slug}`} surface="white">
                    View full case study
                  </EditorialLink>
                }
              />

              <ProjectDrawingsViewer
                drawings={elmcroftProject.drawings}
                projectTitle={elmcroftProject.title}
              />
            </div>
          </SectionShell>
        )}

        {/* 6. Related Technical Archive Work (accurately distinguishing Infrastructure) */}
        {coombeProject && (
          <SectionShell surface="ivory" spacing="generous" borderedBottom={true}>
            <div className="space-y-12">
              <SectionHeader
                eyebrow="Related work"
                title="Technical packages"
                description="Additional drawing sets held by the practice, showing project category and status."
                action={<EditorialLink href="/projects">View all projects</EditorialLink>}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <Link
                    href={`/projects/${coombeProject.slug}`}
                    className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                  >
                    <MediaFrame
                      src="/projects/drawings/ansty-building-drawing.png"
                      alt={`${coombeProject.title} elevations A–D and cross-sections`}
                      isDrawing={true}
                      aspectClass="aspect-[16/11]"
                      interactive={true}
                    />
                  </Link>
                </div>

                <div className="lg:col-span-5 space-y-5 lg:pl-4 max-w-[46ch]">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#736e65]">
                    <span className="text-[#1a1a1a] font-medium">Infrastructure</span>
                    <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                    <span>{coombeProject.status}</span>
                    <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                    <span>{coombeProject.location}</span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#1a1a1a] tracking-[-0.02em] leading-[1.1]">
                    <Link
                      href={`/projects/${coombeProject.slug}`}
                      className="hover:text-[#D01020] transition-colors"
                    >
                      {coombeProject.title}
                    </Link>
                  </h3>
                  <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                    {coombeProject.description}
                  </p>
                  <div className="pt-1">
                    <EditorialLink href={`/projects/${coombeProject.slug}`}>
                      Open project drawings
                    </EditorialLink>
                  </div>
                </div>
              </div>
            </div>
          </SectionShell>
        )}

        {/* 7. Consultation Band & Sibling Service Links */}
        <SectionShell surface="charcoal" spacing="generous" borderedBottom={false}>
          <div className="space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4 max-w-xl">
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-[-0.02em] leading-[1.06] text-balance">
                  Ready to move your project forward?
                </h2>
                <p className="text-sm sm:text-base text-[#d6d2c8] font-light leading-relaxed max-w-[48ch]">
                  Share a short note about your agreed design or property plans to discuss technical drawings with ARCHITEX.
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
        images={lightboxItems}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
        title="Technical design details"
      />

      <Footer />
    </div>
  );
}

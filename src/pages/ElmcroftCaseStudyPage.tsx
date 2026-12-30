import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Download, Maximize2 } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { Lightbox } from '../components/Lightbox';
import { ProjectDrawingsViewer } from '../components/ProjectDrawingsViewer';
import {
  EditorialButton,
  MediaFrame,
  SectionHeader,
  SectionShell,
} from '../components/ui/EditorialPrimitives';
import { Link } from '../context/NavigationContext';
import { PROJECTS } from '../data/projects';

const DRAWING_URL = '/projects/drawings/elmcroft-dormer-drawing.png';
const SHEET_WIDTH = 1980;
const SHEET_HEIGHT = 1530;

interface DrawingDetailCrop {
  title: string;
  caption: string;
  viewBox: string;
  aspectClass: string;
  spanClass: string;
}

// Display-only SVG viewBox crops referencing the unaltered original PNG drawing sheet.
const DRAWING_CROPS: DrawingDetailCrop[] = [
  {
    title: 'Proposed rear elevation',
    caption:
      'Rear dormer composition, glazed openings and alignment across the existing rear elevation.',
    viewBox: '70 10 725 615',
    aspectClass: 'aspect-[6/5]',
    spanClass: 'lg:col-span-6',
  },
  {
    title: 'Proposed side elevation',
    caption:
      'Side roof profile showing the dormer projection relative to the existing pitched roof.',
    viewBox: '1010 20 945 590',
    aspectClass: 'aspect-[16/10]',
    spanClass: 'lg:col-span-6',
  },
  {
    title: 'Flat-roof verge detail (scale 1:10)',
    caption:
      'Enlarged section illustrating the flat-roof edge junction, insulation continuity and fascia notes.',
    viewBox: '130 680 655 435',
    aspectClass: 'aspect-[3/2]',
    spanClass: 'lg:col-span-7',
  },
];

export function ElmcroftCaseStudyPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const project = PROJECTS.find(
    (p) => p.slug === 'residential-loft-conversion-technical-compliance'
  );
  const kineticStudy = PROJECTS.find(
    (p) => p.slug === 'contemporary-kinetic-screen-facade-study'
  );

  if (!project) return null;

  const pdfDoc = project.pdfDocuments?.[0];

  const lightboxImages = [
    {
      source: DRAWING_URL,
      caption: 'Sheet LC-01: Proposed rear and side elevations, 1:10 flat-roof verge detail and Building Regulations notes.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={false} />

      <main className="flex-1">
        {/* 1. Clean Introductory Hero */}
        <section className="bg-[#f4f1ea] border-b border-[#dcd8cc] pt-24 sm:pt-28 pb-14 sm:pb-20">
          <div className="editorial-container space-y-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] uppercase text-[#5c5850] hover:text-[#1a1a1a] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to projects</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 space-y-5 editorial-rise">
                <p className="editorial-eyebrow">Residential · {project.status}</p>
                <h1 className="font-serif text-[clamp(2.65rem,5.2vw,4.75rem)] font-normal text-[#1a1a1a] leading-[1.04] tracking-[-0.025em] text-balance">
                  {project.title}
                </h1>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#5c5850]">
                  <span>{project.location}</span>
                  <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                  <span className="tabular-nums">{project.year}</span>
                  <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                  <span>{project.area}</span>
                </div>
                <p className="text-base text-[#5c5850] font-light leading-relaxed max-w-[44ch]">
                  {project.subtitle}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <EditorialButton href="/contact" variant="accent">
                    Book your consultation
                  </EditorialButton>
                  {pdfDoc && (
                    <a
                      href={pdfDoc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="inline-flex items-center gap-2 px-4 py-3 border border-[#dcd8cc] bg-white hover:border-[#1a1a1a] text-[#1a1a1a] text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Inspect complete LC-01 drawing sheet full screen"
                    className="group relative block w-full editorial-drawing-frame p-4 sm:p-8 aspect-[16/11] cursor-zoom-in transition-colors duration-300 hover:border-[#1a1a1a]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
                  >
                    <EditorialImage
                      src={DRAWING_URL}
                      alt="Elmcroft Loft Conversion proposed rear and side elevations with flat-roof verge detail"
                      loading="eager"
                      fetchPriority="high"
                      className="w-full h-full object-contain object-center"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1a1a1a] text-[#f4f1ea] text-[11px] font-medium tracking-[0.04em] opacity-90 group-hover:opacity-100 group-hover:bg-[#D01020] transition-colors">
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      <span>Inspect LC-01</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Concise Overview */}
        <SectionShell surface="white" spacing="compact" borderedBottom={true}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="editorial-eyebrow">Project overview</p>
            </div>
            <div className="lg:col-span-8 space-y-6 max-w-[64ch]">
              <p className="text-lg sm:text-xl text-[#1a1a1a] font-light leading-[1.6]">
                {project.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#dcd8cc]">
                <div className="space-y-1.5">
                  <h2 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#736e65]">
                    Brief
                  </h2>
                  <p className="text-sm text-[#5c5850] font-light leading-relaxed">
                    {project.brief}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#736e65]">
                    Drawing approach
                  </h2>
                  <p className="text-sm text-[#5c5850] font-light leading-relaxed">
                    {project.approach}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionShell>

        {/* 3. Editorial Drawing Gallery (distinct display crops from unaltered LC-01) */}
        <SectionShell surface="ivory" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="Sheet LC-01 · Detail views"
              title="Editorial drawing gallery"
              description="Distinct display crops taken directly from the unaltered Elmcroft drawing sheet so homeowners can read each key elevation and roof-edge junction clearly."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {DRAWING_CROPS.map((crop) => (
                <figure key={crop.title} className={`${crop.spanClass} space-y-3`}>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Inspect ${crop.title} on full drawing sheet LC-01`}
                    className={`group block w-full editorial-drawing-frame p-3 sm:p-5 ${crop.aspectClass} cursor-zoom-in transition-colors duration-300 hover:border-[#1a1a1a]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]`}
                  >
                    <svg
                      viewBox={crop.viewBox}
                      className="w-full h-full block"
                      role="img"
                      aria-label={crop.title}
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <image
                        href={DRAWING_URL}
                        width={SHEET_WIDTH}
                        height={SHEET_HEIGHT}
                      />
                    </svg>
                  </button>
                  <div className="space-y-0.5">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#1a1a1a]">
                      {crop.title}
                    </h3>
                    <figcaption className="text-xs text-[#736e65] font-light leading-relaxed max-w-[58ch]">
                      {crop.caption}
                    </figcaption>
                  </div>
                </figure>
              ))}

              <div className="lg:col-span-5 lg:self-center space-y-3 lg:pl-4">
                <p className="editorial-eyebrow">Unaltered archive file</p>
                <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[40ch]">
                  Each preview frames a specific region of the original drawing without modifying linework, scales or regulatory notes. Open the complete LC-01 sheet below to zoom, pan or download the PDF.
                </p>
              </div>
            </div>
          </div>
        </SectionShell>

        {/* 4. Illustrative Loft Atmosphere (explicitly NOT photographs of Elmcroft) */}
        <SectionShell surface="stone" spacing="generous" borderedBottom={true}>
          <div className="space-y-10">
            <SectionHeader
              eyebrow="Reference photography · Not Elmcroft"
              title="How converted upper spaces can feel"
              description="These photographs show examples of daylight, timber finishes and stair connections. They are not photographs of Elmcroft and do not imply the project was built."
              surface="stone"
            />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="md:col-span-7">
                <MediaFrame
                  src="/images/pexels/pexels-timber-stair-living.jpg"
                  alt="Bright open-plan residential interior with sculptural timber staircase and daylight"
                  aspectClass="aspect-[16/10]"
                />
              </div>
              <div className="md:col-span-5">
                <MediaFrame
                  src="/images/hero/hero-slide-3-glazed-pavilion.jpg"
                  alt="Contemporary glazed upper-storey residential addition with warm timber soffits at dusk"
                  aspectClass="aspect-[4/3] md:aspect-square"
                />
              </div>
            </div>
          </div>
        </SectionShell>

        {/* 5. Compact Project Facts */}
        <SectionShell surface="white" spacing="compact" borderedBottom={true}>
          <dl className="grid grid-cols-2 lg:grid-cols-5 gap-y-6 gap-x-8">
            <div className="space-y-1">
              <dt className="text-xs text-[#736e65] tracking-[0.04em]">Location</dt>
              <dd className="font-serif text-xl sm:text-2xl text-[#1a1a1a]">
                {project.location}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs text-[#736e65] tracking-[0.04em]">Year</dt>
              <dd className="font-serif text-xl sm:text-2xl text-[#1a1a1a] tabular-nums">
                {project.year}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs text-[#736e65] tracking-[0.04em]">Floor area</dt>
              <dd className="font-serif text-xl sm:text-2xl text-[#1a1a1a]">
                {project.area}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs text-[#736e65] tracking-[0.04em]">Status</dt>
              <dd className="font-serif text-xl sm:text-2xl text-[#1a1a1a]">
                {project.status}
              </dd>
            </div>
            <div className="space-y-1 col-span-2 lg:col-span-1">
              <dt className="text-xs text-[#736e65] tracking-[0.04em]">Scope</dt>
              <dd className="text-xs sm:text-sm text-[#5c5850] font-light leading-relaxed">
                Proposed elevations, 1:10 verge detail, Building Regulations notes
              </dd>
            </div>
          </dl>
        </SectionShell>

        {/* 6. Interactive LC-01 Drawing Viewer & PDF Download */}
        {project.drawings && project.drawings.length > 0 && (
          <SectionShell id="lc-01-viewer" surface="ivory" spacing="generous" borderedBottom={true}>
            <div className="space-y-10">
              <SectionHeader
                eyebrow="Original sheet LC-01"
                title="Interactive drawing viewer"
                description="Inspect the unaltered drawing at full resolution, zoom and pan across technical annotations, or download the original PDF file."
              />

              <ProjectDrawingsViewer
                drawings={project.drawings}
                projectTitle={project.title}
              />
            </div>
          </SectionShell>
        )}

        {/* 7. Discreet Expandable Technical Notes */}
        <SectionShell surface="white" spacing="compact" borderedBottom={true}>
          <div className="divide-y divide-[#dcd8cc] border-t border-b border-[#dcd8cc]">
            <details className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] py-1">
                <span className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                  Extended technical notes &amp; stages
                </span>
                <ChevronDown
                  className="w-5 h-5 text-[#736e65] transition-transform duration-200 group-open:rotate-180 shrink-0"
                  aria-hidden="true"
                />
              </summary>

              <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-6 space-y-6">
                  {project.challenge && (
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#736e65]">
                        Design context
                      </h3>
                      <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[58ch]">
                        {project.challenge}
                      </p>
                    </div>
                  )}
                  {project.outcome && (
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#736e65]">
                        Package summary
                      </h3>
                      <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[58ch]">
                        {project.outcome}
                      </p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6 space-y-6">
                  {project.timelineOrStages && (
                    <div className="divide-y divide-[#dcd8cc] border-t border-b border-[#dcd8cc]">
                      {project.timelineOrStages.map((step) => (
                        <div key={step.stage} className="py-3 space-y-1">
                          <p className="font-mono text-xs text-[#1a1a1a]">{step.stage}</p>
                          <p className="text-sm text-[#5c5850] font-light leading-relaxed">
                            {step.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.materialsAndSystems && (
                    <div className="space-y-2">
                      <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#736e65]">
                        Referenced elements
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#5c5850] font-light">
                        {project.materialsAndSystems.map((item) => (
                          <li key={item} className="py-1 border-b border-[#dcd8cc]/60 last:border-b-0">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </details>
          </div>
        </SectionShell>

        {/* 8. Loft Consultation Invitation & Related Services / Genuine Projects */}
        <SectionShell surface="charcoal" spacing="generous" borderedBottom={false}>
          <div className="space-y-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-4 max-w-xl">
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-[-0.02em] leading-[1.06] text-balance">
                  Planning a loft conversion for your home?
                </h2>
                <p className="text-sm sm:text-base text-[#d6d2c8] font-light leading-relaxed max-w-[46ch]">
                  Share a short outline of your roof space and goals to arrange an initial consultation with ARCHITEX.
                </p>
              </div>
              <div className="shrink-0">
                <EditorialButton href="/contact" variant="accent">
                  Book your consultation
                </EditorialButton>
              </div>
            </div>

            <div className="pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              <Link
                href="/services/architecture-and-design"
                className="group space-y-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="text-xs uppercase tracking-[0.1em] text-[#9c9689] block">
                  Service
                </span>
                <span className="font-serif text-2xl text-white group-hover:text-[#f06b76] transition-colors inline-flex items-center gap-2">
                  <span>Architecture &amp; Design</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="/services/technical-design"
                className="group space-y-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="text-xs uppercase tracking-[0.1em] text-[#9c9689] block">
                  Service
                </span>
                <span className="font-serif text-2xl text-white group-hover:text-[#f06b76] transition-colors inline-flex items-center gap-2">
                  <span>Technical Design</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </Link>

              {kineticStudy && (
                <Link
                  href={`/projects/${kineticStudy.slug}`}
                  className="group space-y-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span className="text-xs uppercase tracking-[0.1em] text-[#9c9689] block">
                    Concept Study
                  </span>
                  <span className="font-serif text-2xl text-white group-hover:text-[#f06b76] transition-colors inline-flex items-center gap-2">
                    <span>{kineticStudy.title}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </span>
                </Link>
              )}
            </div>
          </div>
        </SectionShell>
      </main>

      <Lightbox
        images={lightboxImages}
        currentIndex={0}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={() => {}}
        title="Elmcroft Loft Conversion · LC-01"
      />

      <Footer />
    </div>
  );
}

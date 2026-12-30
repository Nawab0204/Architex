import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import {
  EditorialButton,
  SectionHeader,
  SectionShell,
} from '../components/ui/EditorialPrimitives';
import { Link } from '../context/NavigationContext';
import { PROJECTS } from '../data/projects';
import { Project, ProjectCategory } from '../types';

const ARCHIVE_CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Facade Study',
  'Civic & Landscape',
  'Infrastructure',
];

interface ExhibitionLayout {
  spanClass: string;
  aspectClass: string;
  offsetClass?: string;
  imageClassName?: string;
  isDrawingMatte?: boolean;
}

const EXHIBITION_LAYOUTS: Record<string, ExhibitionLayout> = {
  'residential-loft-conversion-technical-compliance': {
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
    isDrawingMatte: true,
    imageClassName: 'object-contain object-center',
  },
  'contemporary-kinetic-screen-facade-study': {
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/4]',
    offsetClass: 'lg:pt-12',
    isDrawingMatte: false,
    imageClassName: 'object-cover object-[72%_50%]',
  },
  'canopy-pavilion-civic-landscape': {
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
    isDrawingMatte: false,
    // Trim thin outer screenshot edge present in the source render file
    imageClassName: 'object-cover object-center scale-[1.04]',
  },
  'coombe-fields-33kv-substation-switch-house': {
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
    offsetClass: 'lg:pt-6',
    isDrawingMatte: true,
    imageClassName: 'object-contain object-center',
  },
};

function ExhibitionTile({
  project,
  layout,
  showOriginator = false,
}: {
  project: Project;
  layout: ExhibitionLayout;
  showOriginator?: boolean;
}) {
  const isDrawing = Boolean(layout.isDrawingMatte);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block space-y-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm"
    >
        <div
          className={`relative overflow-hidden border ${
            showOriginator ? 'border-[#d4cebf]' : 'border-[#dcd8cc]'
          } ${layout.aspectClass} transition-colors duration-300 group-hover:border-[#1a1a1a]/45 ${
            isDrawing ? 'bg-white p-4 sm:p-6' : 'bg-[#e8e4da]'
          }`}
        >
          <EditorialImage
            src={project.image}
            alt={project.title}
            loading="eager"
            className={`w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isDrawing
                ? `${layout.imageClassName ?? 'object-contain object-center'} group-hover:scale-[1.02]`
                : `${layout.imageClassName ?? 'object-cover object-center'} group-hover:scale-[1.03]`
            }`}
          />
        </div>

        <div className="space-y-1.5">
          <h3
            className={`font-serif ${
              showOriginator ? 'text-2xl' : 'text-2xl sm:text-[30px]'
            } font-normal text-[#1a1a1a] leading-snug tracking-[-0.015em] group-hover:text-[#D01020] transition-colors`}
          >
            {project.title}
          </h3>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#736e65]">
            <span>{showOriginator ? project.sourceAttribution : project.location}</span>
            <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
            <span className={showOriginator ? '' : 'text-[#1a1a1a] font-medium'}>
              {project.status}
            </span>
          </div>
        </div>
      </Link>
  );
}

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const architexProjects = useMemo(
    () => PROJECTS.filter((p) => !p.isOpenSource),
    []
  );

  const featuredProject = useMemo(
    () =>
      architexProjects.find(
        (p) => p.slug === 'residential-loft-conversion-technical-compliance'
      ),
    [architexProjects]
  );

  const referenceStudies = useMemo(
    () => PROJECTS.filter((p) => p.isOpenSource),
    []
  );

  const filteredArchive = useMemo(() => {
    if (activeCategory === 'All') return architexProjects;
    return architexProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, architexProjects]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* 1. HERO: Refined architectural image, large elegant title & concise intro */}
        <section className="relative min-h-[52svh] sm:min-h-[60svh] flex items-end overflow-hidden bg-[#141413]">
          <EditorialImage
            src="/images/pexels/pexels-twilight-residence.jpg"
            alt="Contemporary stone and warm cedar residential elevation illuminated at dusk"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.68]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/34 to-black/28 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 editorial-container pb-14 sm:pb-20 pt-28 sm:pt-32">
            <div className="max-w-2xl space-y-3 editorial-rise">
              <h1 className="font-serif text-[clamp(2.85rem,6vw,5.25rem)] font-normal text-white leading-[1.03] tracking-[-0.025em]">
                Projects
              </h1>
              <p className="text-base sm:text-lg text-white/90 font-light leading-relaxed max-w-[50ch]">
                Archive drawings, concept studies and technical packages prepared by ARCHITEX.
              </p>
            </div>
          </div>
        </section>

        {/* 2. FEATURED WORK: Prominent Elmcroft Loft Conversion editorial spotlight */}
        {featuredProject && (
          <SectionShell surface="ivory" spacing="generous" borderedBottom={true}>
            <Link
              href={`/projects/${featuredProject.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm"
            >
              <div className="lg:col-span-7">
                <div className="editorial-drawing-frame p-4 sm:p-8 aspect-[16/11] transition-colors duration-300 group-hover:border-[#1a1a1a]/45">
                  <EditorialImage
                    src={featuredProject.image}
                    alt={`${featuredProject.title}: proposed rear and side elevations`}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-contain object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5 lg:pl-4 max-w-[46ch]">
                <p className="editorial-eyebrow">Featured residential work</p>
                <div className="space-y-2">
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1a1a1a] tracking-[-0.02em] leading-[1.08] group-hover:text-[#D01020] transition-colors">
                    {featuredProject.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#736e65]">
                    <span className="text-[#1a1a1a] font-medium">
                      {featuredProject.status}
                    </span>
                    <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                    <span>{featuredProject.location}</span>
                    {featuredProject.area && (
                      <>
                        <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                        <span>{featuredProject.area}</span>
                      </>
                    )}
                  </div>
                </div>
                <p className="text-sm sm:text-base text-[#5c5850] font-light leading-[1.7]">
                  {featuredProject.description}
                </p>
                <span className="inline-flex items-center gap-2 pt-1 text-sm font-medium text-[#1a1a1a] group-hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#c8c2b4] group-hover:decoration-[#D01020]">
                  <span>View full drawing &amp; case study</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </SectionShell>
        )}

        {/* 3. PROJECT FILTERS & 4. ARCHITEX PORTFOLIO */}
        <SectionShell surface="white" spacing="generous" borderedBottom={true}>
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#dcd8cc]">
              <div className="space-y-4">
                <p className="editorial-eyebrow">ARCHITEX archive</p>
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Filter ARCHITEX archive projects by category"
                >
                  {ARCHIVE_CATEGORIES.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(category)}
                        className={`px-4 py-2 text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${
                          isActive
                            ? 'bg-[#1a1a1a] text-[#f4f1ea] border-[#1a1a1a]'
                            : 'bg-transparent text-[#5c5850] border-[#dcd8cc] hover:border-[#1a1a1a] hover:text-[#1a1a1a]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p
                className="text-xs font-mono tabular-nums text-[#736e65] shrink-0"
                aria-live="polite"
              >
                {filteredArchive.length}{' '}
                {filteredArchive.length === 1 ? 'project' : 'projects'}
              </p>
            </div>

            {filteredArchive.length === 0 ? (
              <div className="py-16 text-center space-y-4 border border-[#dcd8cc] bg-[#f4f1ea]/50 px-6">
                <p className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a]">
                  No projects match this filter
                </p>
                <p className="text-sm text-[#5c5850] font-light max-w-md mx-auto">
                  Select another category or reset the filter to view the complete ARCHITEX archive.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveCategory('All')}
                  className="inline-flex items-center px-5 py-2.5 bg-[#1a1a1a] hover:bg-[#D01020] text-[#f4f1ea] text-xs font-medium transition-colors cursor-pointer"
                >
                  Show all projects
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-16 sm:gap-y-20 items-start">
                {filteredArchive.map((project) => {
                  const defaultLayout = EXHIBITION_LAYOUTS[project.slug] ?? {
                    spanClass: 'lg:col-span-6',
                    aspectClass: 'aspect-[16/10]',
                    isDrawingMatte: project.heroType === 'vector-drawing',
                  };
                  const layout: ExhibitionLayout =
                    filteredArchive.length === 1
                      ? {
                          ...defaultLayout,
                          spanClass: 'lg:col-span-8',
                          offsetClass: '',
                          aspectClass: defaultLayout.isDrawingMatte
                            ? 'aspect-[16/11]'
                            : 'aspect-[16/10]',
                        }
                      : defaultLayout;

                  return (
                    <article
                      key={project.id}
                      className={`${layout.spanClass} ${layout.offsetClass ?? ''}`}
                    >
                      <ExhibitionTile
                        project={project}
                        layout={layout}
                      />
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </SectionShell>

        {/* 5. EXTERNAL RESEARCH: Quiet, clearly separated open-source reference studies */}
        <SectionShell surface="stone" spacing="generous" borderedBottom={true}>
          <div className="space-y-12">
            <SectionHeader
              eyebrow="External reference studies · Not ARCHITEX commissions"
              title="External research"
              description="Two publicly released open-source housing systems included for reference and discussion. Both credit their original authors in full."
              surface="stone"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {referenceStudies.map((study) => (
                <article key={study.id}>
                  <ExhibitionTile
                    project={study}
                    showOriginator={true}
                    layout={{
                      spanClass: '',
                      aspectClass: 'aspect-[16/10]',
                      isDrawingMatte: false,
                      imageClassName: 'object-cover object-center',
                    }}
                  />
                </article>
              ))}
            </div>
          </div>
        </SectionShell>

        {/* 6. CONSULTATION: Concise closing invitation for residential clients */}
        <SectionShell surface="charcoal" spacing="generous" borderedBottom={false}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-[-0.02em] leading-[1.06] text-balance">
                Considering an extension, loft conversion or renovation?
              </h2>
              <p className="text-sm sm:text-base text-[#d6d2c8] font-light leading-relaxed max-w-[46ch]">
                Share a brief outline of your property to arrange an initial consultation with ARCHITEX.
              </p>
            </div>
            <div className="shrink-0">
              <EditorialButton href="/contact" variant="accent">
                Book your consultation
              </EditorialButton>
            </div>
          </div>
        </SectionShell>
      </main>

      <Footer />
    </div>
  );
}

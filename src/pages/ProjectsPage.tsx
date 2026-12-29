import React, { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';
import { ProjectCategory } from '../types';
import { Link } from '../context/NavigationContext';
import { ArrowRight } from 'lucide-react';

const ARCHIVE_CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Facade Study',
  'Civic & Landscape',
  'Infrastructure',
];

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const architexProjects = useMemo(
    () => PROJECTS.filter((p) => !p.isOpenSource),
    []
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
        {/* Featured hero header */}
        <section className="relative min-h-[48vh] sm:min-h-[56vh] flex items-end overflow-hidden bg-[#141413]">
          <EditorialImage
            src="/images/pexels/pexels-twilight-residence.jpg"
            alt="Contemporary stone and cedar residential elevation at dusk"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.66]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/38 to-black/32 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 pt-28">
            <div className="max-w-2xl space-y-3">
              <h1 className="font-serif text-[clamp(2.6rem,5.5vw,4.75rem)] font-normal text-white leading-[1.05] tracking-[-0.02em]">
                Projects
              </h1>
              <p className="text-base sm:text-lg text-white/90 font-light leading-relaxed max-w-[52ch]">
                Archive drawings, concept studies and technical packages prepared by ARCHITEX.
              </p>
            </div>
          </div>
        </section>

        {/* ARCHITEX archive section */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-12">
          <div
            className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#dcd8cc]"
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-14 sm:gap-y-16 items-start">
            {filteredArchive.map((project, idx) => {
              const isWide =
                filteredArchive.length > 2
                  ? idx % 4 === 0 || idx % 4 === 3
                  : filteredArchive.length === 1;
              return (
                <div
                  key={project.id}
                  className={isWide ? 'lg:col-span-7' : 'lg:col-span-5 lg:pt-8'}
                >
                  <ProjectCard
                    project={project}
                    aspectClass={isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Visually separate Open-Source Reference Studies section */}
        <section className="bg-[#ebe6da] border-t border-[#dcd8cc]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#d4cebf]">
              <div className="space-y-2.5 max-w-2xl">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#736e65]">
                  External research · Not ARCHITEX commissions
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1a1a1a] tracking-[-0.02em]">
                  Open-source reference studies
                </h2>
                <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[60ch]">
                  Two publicly released housing systems included purely for design research and client discussion. Each study retains full attribution to its original authors.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#c5bfb1] hover:decoration-[#D01020]"
              >
                <span>Discuss your project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {referenceStudies.map((study) => (
                <div key={study.id}>
                  <ProjectCard project={study} aspectClass="aspect-[16/10]" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

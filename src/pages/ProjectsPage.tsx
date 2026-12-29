import React, { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { EditorialImage } from '../components/EditorialImage';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';
import { ProjectCategory } from '../types';

const FILTER_CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Facade Study',
  'Civic & Landscape',
  'Infrastructure',
  'Open-Source Study',
];

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={true} />

      <main className="flex-1">
        {/* Full-bleed atmospheric projects header */}
        <section className="relative min-h-[48vh] sm:min-h-[54vh] flex items-end overflow-hidden bg-[#141413]">
          <EditorialImage
            src="/images/pexels/pexels-twilight-residence.jpg"
            alt="Contemporary stone and cedar residential elevation at dusk"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.62]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/45 to-black/38 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 pt-28">
            <div className="max-w-2xl space-y-3">
              <h1 className="font-serif text-[clamp(2.6rem,5.5vw,4.75rem)] font-normal text-white leading-[1.05] tracking-[-0.02em]">
                Projects
              </h1>
              <p className="text-base sm:text-lg text-white/88 font-light leading-relaxed max-w-[52ch]">
                ARCHITEX archive drawings alongside two attributed open-source reference studies.
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28">
          <div
            className="flex flex-wrap items-center gap-2 py-8 border-b border-[#dcd8cc]"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_CATEGORIES.map((category) => {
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-14 sm:gap-y-16 pt-12">
            {filteredProjects.map((project) => (
              <div key={project.id}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

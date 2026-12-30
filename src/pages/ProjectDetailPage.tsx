import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Lightbox } from '../components/Lightbox';
import { ProjectDrawingsViewer } from '../components/ProjectDrawingsViewer';
import { EditorialImage } from '../components/EditorialImage';
import { ProjectCard } from '../components/ProjectCard';
import { ElmcroftCaseStudyPage } from './ElmcroftCaseStudyPage';
import { PROJECTS } from '../data/projects';
import { Link } from '../context/NavigationContext';
import { ArrowLeft, ArrowRight, ChevronDown, Download, ExternalLink } from 'lucide-react';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (slug === 'residential-loft-conversion-technical-compliance') {
    return <ElmcroftCaseStudyPage />;
  }

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[projectIndex];

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
        <Header isTransparentInitially={false} />
        <main className="flex-1 flex items-center justify-center px-5 pt-28 pb-20">
          <div className="text-center space-y-5 max-w-md">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal">Project not found</h1>
            <p className="text-sm text-[#5c5850] font-light">
              The project you requested could not be found in the archive.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a1a1a] text-[#f4f1ea] text-sm font-medium hover:bg-[#333333] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to projects</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedProjects = PROJECTS.filter(
    (p) => p.slug !== project.slug && Boolean(p.isOpenSource) === Boolean(project.isOpenSource)
  ).slice(0, 2);

  const isHeroDrawing = project.heroType === 'vector-drawing';

  const lightboxImages = project.gallery.map((g) => ({
    source: g.source,
    caption: g.caption,
  }));

  const openGalleryAt = (idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ea] text-[#1a1a1a]">
      <Header isTransparentInitially={false} />

      <main className="flex-1 pt-24 sm:pt-28 pb-20 sm:pb-28">
        <article className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14 sm:space-y-20">
          {/* Header & Meta */}
          <header className="space-y-6 pb-8 border-b border-[#dcd8cc]">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#5c5850] hover:text-[#1a1a1a] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to projects</span>
            </Link>

            <div className="max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#736e65]">
                <span>{project.category}</span>
                <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                <span>{project.location}</span>
                <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                <span className="tabular-nums">{project.year}</span>
                <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                <span>{project.status}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.06] text-balance">
                {project.title}
              </h1>

              <p className="text-base sm:text-xl text-[#5c5850] font-light leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            {project.isOpenSource && (
              <div className="max-w-3xl border-l-2 border-[#1a1a1a] bg-white/70 px-5 py-4 space-y-1.5 text-sm">
                <p className="font-medium text-[#1a1a1a]">
                  Attributed open-source reference study (not an ARCHITEX commission)
                </p>
                <p className="text-[#5c5850] font-light leading-relaxed">
                  Originally published by{' '}
                  <span className="text-[#1a1a1a] font-normal">{project.sourceAttribution}</span>
                  {project.licence ? ` (${project.licence})` : ''}.
                </p>
                {project.imageDisclaimer && (
                  <p className="text-xs text-[#736e65] font-light leading-relaxed pt-1">
                    {project.imageDisclaimer}
                  </p>
                )}
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#dcd8cc] hover:decoration-[#D01020] pt-1"
                  >
                    <span>Visit original publication</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </header>

          {/* Primary Hero Visual */}
          <div>
            <button
              type="button"
              onClick={() => openGalleryAt(0)}
              className={`block w-full border border-[#dcd8cc] overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${
                isHeroDrawing ? 'bg-white p-4 sm:p-8' : 'bg-[#e8e4da]'
              }`}
              aria-label={`Open ${project.title} full-size viewer`}
            >
              <EditorialImage
                src={project.heroImage}
                alt={project.title}
                loading="eager"
                fetchPriority="high"
                className={`w-full max-h-[76vh] mx-auto ${
                  isHeroDrawing ? 'object-contain' : 'object-cover aspect-[16/9]'
                }`}
              />
            </button>
          </div>

          {/* Concise overview */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-6 max-w-[64ch]">
              <p className="text-lg sm:text-xl text-[#1a1a1a] font-light leading-[1.6]">
                {project.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#dcd8cc]">
                <div className="space-y-1.5">
                  <h2 className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-[#736e65]">
                    Brief
                  </h2>
                  <p className="text-sm text-[#5c5850] font-light leading-relaxed">
                    {project.brief}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h2 className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-[#736e65]">
                    Approach
                  </h2>
                  <p className="text-sm text-[#5c5850] font-light leading-relaxed">
                    {project.approach}
                  </p>
                </div>
              </div>
            </div>

            {project.factsMatrix && (
              <aside className="lg:col-span-5 lg:border-l lg:border-[#dcd8cc] lg:pl-10">
                <dl className="divide-y divide-[#dcd8cc] border-t border-b border-[#dcd8cc] text-sm">
                  {Object.entries(project.factsMatrix).map(([key, value]) => (
                    <div
                      key={key}
                      className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4"
                    >
                      <dt className="text-[#736e65] shrink-0">{key}</dt>
                      <dd className="text-[#1a1a1a] sm:text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            )}
          </section>

          {/* Varied-size Gallery */}
          {project.gallery.length > 1 && (
            <section className="space-y-6 pt-10 border-t border-[#dcd8cc]">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1a1a1a]">
                Gallery
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
                {project.gallery.map((item, idx) => {
                  const isDrawingItem = item.type === 'vector-drawing';
                  const spanClass =
                    project.gallery.length === 2
                      ? 'md:col-span-6'
                      : idx % 3 === 0
                      ? 'md:col-span-12'
                      : 'md:col-span-6';

                  return (
                    <figure key={`${item.source}-${idx}`} className={`${spanClass} space-y-2.5`}>
                      <button
                        type="button"
                        onClick={() => openGalleryAt(idx)}
                        className={`block w-full border border-[#dcd8cc] overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${
                          isDrawingItem
                            ? 'bg-white p-4 aspect-[16/10]'
                            : spanClass === 'md:col-span-12'
                            ? 'bg-[#e8e4da] aspect-[16/9]'
                            : 'bg-[#e8e4da] aspect-[4/3]'
                        }`}
                      >
                        <EditorialImage
                          src={item.source}
                          alt={item.caption}
                          className={`w-full h-full ${isDrawingItem ? 'object-contain' : 'object-cover'}`}
                        />
                      </button>
                      {item.caption && item.caption.trim().length > 0 && (
                        <figcaption className="text-xs text-[#736e65] leading-relaxed">
                          {item.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            </section>
          )}

          {/* Optional expandable technical details, drawings & downloads */}
          <section className="pt-6 border-t border-[#dcd8cc] divide-y divide-[#dcd8cc]" aria-label="Additional project documentation">
            {(project.challenge || project.outcome || (project.timelineOrStages && project.timelineOrStages.length > 0)) && (
              <details className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] py-1">
                  <span className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                    Design notes &amp; stages
                  </span>
                  <ChevronDown className="w-5 h-5 text-[#736e65] transition-transform duration-200 group-open:rotate-180 shrink-0" />
                </summary>
                <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                  <div className="lg:col-span-6 space-y-6">
                    {project.challenge && (
                      <div className="space-y-1.5">
                        <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#736e65]">
                          Context &amp; challenge
                        </h3>
                        <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[60ch]">
                          {project.challenge}
                        </p>
                      </div>
                    )}
                    {project.outcome && (
                      <div className="space-y-1.5">
                        <h3 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#736e65]">
                          Summary
                        </h3>
                        <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[60ch]">
                          {project.outcome}
                        </p>
                      </div>
                    )}
                  </div>

                  {project.timelineOrStages && project.timelineOrStages.length > 0 && (
                    <div className="lg:col-span-6 divide-y divide-[#dcd8cc] border-t border-b border-[#dcd8cc]">
                      {project.timelineOrStages.map((step) => (
                        <div key={step.stage} className="py-3.5 space-y-1">
                          <p className="font-mono text-xs text-[#1a1a1a]">{step.stage}</p>
                          <p className="text-sm text-[#5c5850] font-light leading-relaxed">
                            {step.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </details>
            )}

            {project.materialsAndSystems && project.materialsAndSystems.length > 0 && (
              <details className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] py-1">
                  <span className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                    Materials &amp; systems
                  </span>
                  <ChevronDown className="w-5 h-5 text-[#736e65] transition-transform duration-200 group-open:rotate-180 shrink-0" />
                </summary>
                <ul className="pt-5 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 text-sm text-[#5c5850] font-light">
                  {project.materialsAndSystems.map((item) => (
                    <li key={item} className="py-2 border-b border-[#dcd8cc]/70">
                      {item}
                    </li>
                  ))}
                </ul>
              </details>
            )}

            {project.drawings && project.drawings.length > 0 && (
              <details className="group py-5" open>
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] py-1">
                  <span className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                    Drawings viewer ({project.drawings.length})
                  </span>
                  <ChevronDown className="w-5 h-5 text-[#736e65] transition-transform duration-200 group-open:rotate-180 shrink-0" />
                </summary>
                <div className="pt-6">
                  <ProjectDrawingsViewer
                    drawings={project.drawings}
                    projectTitle={project.title}
                  />
                </div>
              </details>
            )}

            {project.pdfDocuments && project.pdfDocuments.length > 0 && (
              <details className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] py-1">
                  <span className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                    Downloadable drawing PDFs ({project.pdfDocuments.length})
                  </span>
                  <ChevronDown className="w-5 h-5 text-[#736e65] transition-transform duration-200 group-open:rotate-180 shrink-0" />
                </summary>
                <ul className="pt-5 divide-y divide-[#dcd8cc] border-b border-[#dcd8cc]">
                  {project.pdfDocuments.map((doc) => (
                    <li key={doc.url}>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="flex items-center justify-between gap-4 py-3.5 text-sm text-[#1a1a1a] hover:text-[#D01020] transition-colors"
                      >
                        <span className="min-w-0 truncate">{doc.title}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#736e65] shrink-0 font-mono tabular-nums">
                          {doc.size && <span>{doc.size}</span>}
                          <Download className="w-3.5 h-3.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>

          {/* Consultation CTA */}
          <section className="py-10 px-6 sm:px-10 bg-white border border-[#dcd8cc] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] max-w-[32ch]">
              Considering a similar residential project?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span>Book your consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </section>

          {/* Related projects */}
          {relatedProjects.length > 0 && (
            <section className="pt-10 border-t border-[#dcd8cc] space-y-8">
              <h2 className="font-serif text-3xl font-normal text-[#1a1a1a]">
                {project.isOpenSource ? 'More reference studies' : 'Related projects'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {relatedProjects.map((related) => (
                  <div key={related.id}>
                    <ProjectCard project={related} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>

      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
        title={project.title}
      />

      <Footer />
    </div>
  );
}

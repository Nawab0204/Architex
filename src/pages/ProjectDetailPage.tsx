import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Lightbox } from '../components/Lightbox';
import { ProjectDrawingsViewer } from '../components/ProjectDrawingsViewer';
import { PROJECTS } from '../data/projects';
import { Link } from '../context/NavigationContext';
import { ArrowLeft, ArrowRight, Download, ExternalLink } from 'lucide-react';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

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

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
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
          <div className="space-y-6 pb-8 border-b border-[#dcd8cc]">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#5c5850] hover:text-[#1a1a1a] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to projects</span>
            </Link>

            <div className="max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#736e65]">
                <span className="font-mono tabular-nums">{project.projectNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] leading-[1.08] text-balance">
                {project.title}
              </h1>

              <p className="text-base sm:text-xl text-[#5c5850] font-light leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            {project.isOpenSource && (
              <div className="max-w-3xl border border-[#dcd8cc] bg-white/75 p-5 sm:p-6 space-y-2 text-sm">
                <p className="font-medium text-[#1a1a1a]">
                  Open-source reference study — attributed external project
                </p>
                <p className="text-[#5c5850] font-light leading-relaxed">
                  Included for architectural research and client discussion. Originally created by{' '}
                  <span className="text-[#1a1a1a] font-normal">{project.sourceAttribution}</span>
                  {project.licence ? ` (${project.licence})` : ''}. This is not a built ARCHITEX commission.
                </p>
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1a1a1a] hover:text-[#D01020] transition-colors underline underline-offset-4 decoration-[#dcd8cc] hover:decoration-[#D01020] pt-1"
                  >
                    <span>Visit original open-source publication</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Primary Visual */}
          <figure className="space-y-3">
            <button
              type="button"
              onClick={() => openGalleryAt(0)}
              className={`block w-full border border-[#dcd8cc] overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${
                isHeroDrawing ? 'bg-white p-4 sm:p-8' : 'bg-[#e8e4da]'
              }`}
              aria-label={`Open ${project.title} image viewer`}
            >
              <img
                src={project.heroImage}
                alt={project.title}
                className={`w-full max-h-[75vh] mx-auto ${
                  isHeroDrawing ? 'object-contain' : 'object-cover aspect-[16/9]'
                }`}
              />
            </button>
            {project.imageDisclaimer && (
              <figcaption className="text-xs text-[#736e65] font-light leading-relaxed max-w-[75ch]">
                {project.imageDisclaimer}
              </figcaption>
            )}
          </figure>

          {/* Key Highlights Strip */}
          {project.keyHighlights && project.keyHighlights.length > 0 && (
            <section
              aria-label="Key project details"
              className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#dcd8cc] divide-y lg:divide-y-0 lg:divide-x divide-[#dcd8cc]"
            >
              {project.keyHighlights.map((item) => (
                <div key={item.label} className="py-6 lg:px-8 first:lg:pl-0 last:lg:pr-0 space-y-1">
                  <p className="text-xs text-[#736e65] font-sans tracking-[0.04em]">
                    {item.label}
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] tabular-nums">
                    {item.value}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* Complete Case Study Narrative & Facts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-10 max-w-[65ch]">
              <p className="text-lg sm:text-xl text-[#1a1a1a] font-light leading-relaxed">
                {project.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 pt-8 border-t border-[#dcd8cc]">
                <div className="space-y-2">
                  <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#736e65]">
                    Brief
                  </h2>
                  <p className="text-sm sm:text-base text-[#5c5850] font-light leading-relaxed">
                    {project.brief}
                  </p>
                </div>

                {project.challenge && (
                  <div className="space-y-2">
                    <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#736e65]">
                      Design challenge
                    </h2>
                    <p className="text-sm sm:text-base text-[#5c5850] font-light leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#736e65]">
                    Approach
                  </h2>
                  <p className="text-sm sm:text-base text-[#5c5850] font-light leading-relaxed">
                    {project.approach}
                  </p>
                </div>

                {project.outcome && (
                  <div className="space-y-2">
                    <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#736e65]">
                      Outcome
                    </h2>
                    <p className="text-sm sm:text-base text-[#5c5850] font-light leading-relaxed">
                      {project.outcome}
                    </p>
                  </div>
                )}
              </div>

              {/* Project stages */}
              {project.timelineOrStages && project.timelineOrStages.length > 0 && (
                <section className="pt-8 border-t border-[#dcd8cc] space-y-5">
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a]">
                    Case study stages
                  </h2>
                  <div className="divide-y divide-[#dcd8cc] border-t border-b border-[#dcd8cc]">
                    {project.timelineOrStages.map((step) => (
                      <div key={step.stage} className="py-4 space-y-1">
                        <h3 className="font-mono text-xs text-[#1a1a1a] tracking-[0.02em]">
                          {step.stage}
                        </h3>
                        <p className="text-sm text-[#5c5850] font-light leading-relaxed">
                          {step.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <aside className="lg:col-span-5 lg:border-l lg:border-[#dcd8cc] lg:pl-10 space-y-10">
              {project.factsMatrix && (
                <div className="space-y-3">
                  <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#736e65]">
                    Project details
                  </h2>
                  <dl className="divide-y divide-[#dcd8cc] border-t border-b border-[#dcd8cc] text-sm">
                    {Object.entries(project.factsMatrix).map(([key, value]) => (
                      <div key={key} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                        <dt className="text-[#736e65] shrink-0">{key}</dt>
                        <dd className="text-[#1a1a1a] sm:text-right">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {project.materialsAndSystems && project.materialsAndSystems.length > 0 && (
                <div className="space-y-3">
                  <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#736e65]">
                    Materials and systems
                  </h2>
                  <ul className="divide-y divide-[#dcd8cc] border-t border-b border-[#dcd8cc] text-sm text-[#1a1a1a]">
                    {project.materialsAndSystems.map((item) => (
                      <li key={item} className="py-3 font-light leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.pdfDocuments && project.pdfDocuments.length > 0 && (
                <div className="space-y-3">
                  <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#736e65]">
                    Drawing PDFs
                  </h2>
                  <ul className="divide-y divide-[#dcd8cc] border-t border-b border-[#dcd8cc]">
                    {project.pdfDocuments.map((doc) => (
                      <li key={doc.url}>
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="flex items-center justify-between gap-4 py-3 text-sm text-[#1a1a1a] hover:text-[#D01020] transition-colors"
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
                </div>
              )}
            </aside>
          </div>

          {/* Drawing Package Viewer */}
          {project.drawings && project.drawings.length > 0 && (
            <section className="space-y-6 pt-10 border-t border-[#dcd8cc]">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1a1a1a]">
                Drawings
              </h2>
              <ProjectDrawingsViewer
                drawings={project.drawings}
                projectTitle={project.title}
              />
            </section>
          )}

          {/* Gallery */}
          {project.gallery.length > 1 && (
            <section className="space-y-6 pt-10 border-t border-[#dcd8cc]">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1a1a1a]">
                Gallery
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {project.gallery.map((item, idx) => {
                  const isDrawingItem = item.type === 'vector-drawing';
                  return (
                    <figure key={idx} className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => openGalleryAt(idx)}
                        className={`block w-full border border-[#dcd8cc] overflow-hidden cursor-zoom-in aspect-[16/10] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] ${
                          isDrawingItem ? 'bg-white p-3' : 'bg-[#e8e4da]'
                        }`}
                      >
                        <img
                          src={item.source}
                          alt={item.caption}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full ${isDrawingItem ? 'object-contain' : 'object-cover'}`}
                        />
                      </button>
                      <figcaption className="text-xs text-[#736e65] leading-relaxed">
                        {item.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          )}

          {/* Closing Consultation Link */}
          <section className="pt-10 border-t border-[#dcd8cc] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a] max-w-[34ch]">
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

          {/* Previous / Next navigation */}
          <nav
            className="pt-10 border-t border-[#dcd8cc] grid grid-cols-1 sm:grid-cols-2 gap-6"
            aria-label="Project navigation"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group space-y-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#736e65]">
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous project</span>
              </span>
              <p className="font-serif text-xl sm:text-2xl text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                {prevProject.title}
              </p>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group space-y-1 sm:text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020]"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#736e65] sm:justify-end">
                <span>Next project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <p className="font-serif text-xl sm:text-2xl text-[#1a1a1a] group-hover:text-[#D01020] transition-colors">
                {nextProject.title}
              </p>
            </Link>
          </nav>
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

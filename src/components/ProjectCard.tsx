import React from 'react';
import { Project } from '../types';
import { Link } from '../context/NavigationContext';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isDrawing = project.heroType === 'vector-drawing';

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm"
    >
      <article className="space-y-4">
        <div
          className={`relative overflow-hidden border border-[#dcd8cc] aspect-[16/10] transition-colors duration-200 group-hover:border-[#1a1a1a]/40 ${
            isDrawing ? 'bg-white p-3 sm:p-4' : 'bg-[#e8e4da]'
          }`}
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              isDrawing ? 'object-contain' : 'object-cover'
            }`}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#736e65]">
            <span className="font-mono tabular-nums">{project.projectNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            {project.isOpenSource && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#1a1a1a] font-medium">Reference attribution</span>
              </>
            )}
          </div>

          <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-[#1a1a1a] leading-snug group-hover:text-[#D01020] transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[60ch]">
            {project.subtitle}
          </p>
        </div>
      </article>
    </Link>
  );
}

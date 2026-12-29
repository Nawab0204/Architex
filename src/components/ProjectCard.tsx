import React from 'react';
import { Project } from '../types';
import { Link } from '../context/NavigationContext';
import { EditorialImage } from './EditorialImage';

interface ProjectCardProps {
  project: Project;
  aspectClass?: string;
}

export function ProjectCard({
  project,
  aspectClass = 'aspect-[16/10]',
}: ProjectCardProps) {
  const isDrawing = project.heroType === 'vector-drawing';

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] rounded-sm"
    >
      <article className="space-y-4">
        <div
          className={`relative overflow-hidden border border-[#dcd8cc] ${aspectClass} transition-colors duration-300 group-hover:border-[#1a1a1a]/45 ${
            isDrawing ? 'bg-white p-4 sm:p-6' : 'bg-[#e8e4da]'
          }`}
        >
          <EditorialImage
            src={project.image}
            alt={project.title}
            loading="lazy"
            className={`w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
              isDrawing ? 'object-contain' : 'object-cover'
            }`}
          />
        </div>

        <div className="space-y-1.5">
          <h3 className="font-serif text-2xl sm:text-[28px] font-normal text-[#1a1a1a] leading-snug tracking-[-0.01em] group-hover:text-[#D01020] transition-colors">
            {project.title}
          </h3>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#736e65]">
            <span>{project.location}</span>
            <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
            <span>{project.status}</span>
            {project.isOpenSource && (
              <>
                <span aria-hidden="true" className="text-[#c5bfb1]">·</span>
                <span className="text-[#1a1a1a] font-medium">Attributed reference</span>
              </>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

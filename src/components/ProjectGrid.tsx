import React from 'react';
import { Project } from '../types/portfolio';

interface ProjectGridProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  onSelectProject,
}) => {
  return (
    <div className="pt-8 pb-32">
      {/* Frameless Minimalist Grid with Generous Negative Space & Reference Bracket Tags */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16 lg:gap-y-20">
        {projects.map((project, index) => {
          const indexTag = `[L-0${index + 1}]`;

          return (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer flex flex-col"
            >
              {/* Photo Container with Top Bracket Tag */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="bracket-tag font-semibold text-[#F97316]">
                    {indexTag}
                  </span>
                  <span className="text-[11px] text-white/40">
                    {project.year}
                  </span>
                </div>

                <div className="relative aspect-[4/3] w-full bg-[#11141D] overflow-hidden rounded-xs border border-white/10 group-hover:border-white/30 transition-colors">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </div>

              {/* Information Cleanly Below the Photo */}
              <div className="pt-5 space-y-2">
                
                {/* Project Title */}
                <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-white/80 transition-colors">
                  {project.title}
                </h3>

                {/* Metadata Line */}
                <div className="text-xs text-white/50 tracking-tight flex items-center gap-2">
                  <span>{project.format}</span>
                  <span>·</span>
                  <span>{project.context}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-white/70 font-normal leading-relaxed tracking-tight pt-1">
                  {project.description}
                </p>

                {/* Software / Pipeline */}
                <div className="text-xs text-white/40 font-mono tracking-tight pt-1">
                  {project.specs.software.join(' / ')}
                </div>

              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

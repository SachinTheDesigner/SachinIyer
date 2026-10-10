import React, { useEffect } from 'react';
import { Project } from '../types/portfolio';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onNext,
  onPrev,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNext, onPrev]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      
      {/* Click backdrop to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#0E1118] border border-white/10 rounded-sm z-10 flex flex-col text-white shadow-2xl">
        
        {/* Modal Top Bar */}
        <div className="p-5 px-6 sm:px-8 border-b border-white/10 flex items-center justify-between">
          <div className="text-xs text-white/50 tracking-tight flex items-center gap-2">
            <span>{project.category === '3d' ? '3D Work' : 'Visuals & Experience'}</span>
            <span>/</span>
            <span>{project.format}</span>
          </div>

          <div className="flex items-center gap-3">
            {onPrev && (
              <button
                onClick={onPrev}
                className="p-1 text-white/60 hover:text-white transition-colors cursor-pointer"
                title="Previous Project (Left Arrow)"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            {onNext && (
              <button
                onClick={onNext}
                className="p-1 text-white/60 hover:text-white transition-colors cursor-pointer"
                title="Next Project (Right Arrow)"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1 text-white/60 hover:text-white transition-colors cursor-pointer ml-2"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-10 space-y-8">
          
          {/* Main Photo Showcase */}
          <div className="w-full bg-black/60 rounded-xs overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[580px] object-contain mx-auto"
            />
          </div>

          {/* Project Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
            
            {/* Title & Description */}
            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {project.title}
              </h2>

              <p className="text-base sm:text-lg text-white/80 font-normal leading-relaxed tracking-tight">
                {project.description}
              </p>

              {project.extendedNotes && (
                <p className="text-sm text-white/60 font-normal leading-relaxed tracking-tight pt-2">
                  {project.extendedNotes}
                </p>
              )}
            </div>

            {/* Specifications Column */}
            <div className="lg:col-span-4 bg-white/[0.03] border border-white/10 p-6 rounded-xs space-y-4 text-xs">
              <div className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">
                Project Information
              </div>

              <div>
                <span className="text-white/40 block">Timeline</span>
                <span className="text-white font-medium">{project.year}</span>
              </div>

              <div>
                <span className="text-white/40 block">Context</span>
                <span className="text-white font-medium">{project.context}</span>
              </div>

              <div>
                <span className="text-white/40 block">Role</span>
                <span className="text-white font-medium">{project.specs.role}</span>
              </div>

              {project.specs.resolution && (
                <div>
                  <span className="text-white/40 block">Resolution</span>
                  <span className="text-white font-medium">{project.specs.resolution}</span>
                </div>
              )}

              {project.specs.duration && (
                <div>
                  <span className="text-white/40 block">Duration</span>
                  <span className="text-white font-medium">{project.specs.duration}</span>
                </div>
              )}

              <div>
                <span className="text-white/40 block mb-1">Tools & Pipeline</span>
                <div className="flex flex-wrap gap-1.5">
                  {project.specs.software.map((sw) => (
                    <span
                      key={sw}
                      className="px-2 py-0.5 bg-white/10 text-white/90 text-[11px] rounded-xs"
                    >
                      {sw}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

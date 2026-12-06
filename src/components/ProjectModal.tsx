import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

/**
 * Dark editorial split-view Case Study Modal matching the Dribbble theme.
 */
export function ProjectModal({
  project,
  onClose,
  onRequestSimilar,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto md:overflow-hidden bg-[#161616] border border-white/15 shadow-2xl grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-[#121212] border border-white/20 flex items-center justify-center text-[#F5F5F5] hover:border-[#B886FF] hover:text-[#B886FF] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Full Artwork Preview */}
        <div className="md:col-span-6 bg-[#0E0E0E] flex items-center justify-center p-4 sm:p-6 border-b md:border-b-0 md:border-r border-white/10">
          <div className="w-full max-w-[380px] aspect-[4/5] overflow-hidden border border-white/10">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right: Case Study Breakdown */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 md:overflow-y-auto md:max-h-[90vh]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs pr-8">
              <span className="px-3 py-1 rounded-full bg-[#B886FF]/15 text-[#B886FF] border border-[#B886FF]/40 font-medium">
                {project.category}
              </span>
              <span className="text-[#9CA3AF]">
                {project.client} • {project.year}
              </span>
            </div>

            <h3
              id="modal-project-title"
              className="font-extended text-xl sm:text-2xl text-[#F5F5F5] leading-snug"
            >
              {project.title}
            </h3>

            <p className="text-sm text-[#9CA3AF] leading-relaxed">
              {project.fullDescription}
            </p>

            <div className="pt-4 border-t border-white/10 space-y-4">
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">
                  Deliverables
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs bg-[#1F1F1F] border border-white/10 text-[#E5E7EB]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">
                  Software &amp; Color Palette
                </h4>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 text-xs font-medium rounded-full border border-white/20 text-[#F5F5F5]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {project.palette.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      className="w-6 h-6 rounded-full border border-white/25"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onRequestSimilar(project)}
              className="lavender-pill inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <span>Request Similar Design</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="text-xs sm:text-sm text-[#9CA3AF] hover:text-[#F5F5F5] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { OffsetButton } from './ui/OffsetButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (project: ProjectItem) => void;
}

/**
 * Split-view Case Study Modal tailored for vertical poster & commercial graphic designs.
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
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto md:overflow-hidden rounded-2xl bg-white border border-[#0A0A0A] shadow-[8px_8px_0_#00E08A] grid grid-cols-1 md:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/95 border border-black/15 shadow-sm flex items-center justify-center text-[#0A0A0A] hover:bg-[#00E08A] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={2.2} />
        </button>

        {/* Left Column: Full Poster Artwork Preview */}
        <div className="md:col-span-6 bg-[#111111] flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-[380px] aspect-[4/5] overflow-hidden rounded-xl border border-white/10 shadow-xl">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Column: Breakdown, Tools, Deliverables, CTA */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5 md:overflow-y-auto md:max-h-[90vh]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold pr-8">
              <span className="px-3 py-1 rounded-full bg-[#00E08A]/20 text-[#0A0A0A] border border-[#00E08A]">
                {project.category}
              </span>
              <span className="text-[#6B7280]">
                {project.client} • {project.year}
              </span>
            </div>

            <h3
              id="modal-project-title"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0A0A0A]"
            >
              {project.title}
            </h3>

            <p className="text-sm text-[#6B7280] leading-relaxed">
              {project.fullDescription}
            </p>

            <div className="pt-3 border-t border-neutral-200 space-y-4">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A] mb-2">
                  Deliverables
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs font-medium bg-[#F4F4F5] text-[#0A0A0A] rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A] mb-2">
                  Software & Color Palette
                </h4>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 text-xs font-semibold border border-neutral-300 text-[#0A0A0A] rounded-full"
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
                      className="w-6 h-6 rounded-full border border-black/15"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
            <OffsetButton onClick={() => onRequestSimilar(project)}>
              Request Similar Design
            </OffsetButton>
            <button
              type="button"
              onClick={onClose}
              className="text-xs sm:text-sm font-semibold text-[#6B7280] hover:text-[#0A0A0A] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

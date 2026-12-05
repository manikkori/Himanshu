import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS_LIST, type ProjectItem } from '../data/portfolioData';
import { FigmaBadge } from './ui/FigmaBadge';
import { OffsetButton } from './ui/OffsetButton';

interface ProjectsProps {
  onSelectServiceForContact: (serviceLabel: string) => void;
}

export function Projects({ onSelectServiceForContact }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS_LIST.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS_LIST;
    return PROJECTS_LIST.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 320);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleStartSimilar = (project: ProjectItem) => {
    setActiveProject(null);
    onSelectServiceForContact(project.category);
  };

  return (
    <section
      id="projects"
      className="bg-[#FAFAFB] py-16 md:py-24 border-t border-black/5"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Centered Header matching reference */}
        <div className="reveal-up flex flex-col items-center text-center">
          <FigmaBadge>Projects</FigmaBadge>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0A0A0A]">
            My Latest Projects
          </h2>
        </div>

        {/* Split Intro Row + Contact Me Offset CTA */}
        <div className="reveal-up mt-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <p className="max-w-[460px] text-sm sm:text-[15px] text-[#6B7280] leading-relaxed">
            Through the design projects I&apos;ve immersed in, discover how
            thoughtful typography, packaging, and visual identity help brands
            command attention.
          </p>

          <div className="shrink-0">
            <OffsetButton
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onSelectServiceForContact('Brand Identity');
              }}
            >
              Contact Me
            </OffsetButton>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="reveal-up mt-8 flex flex-wrap items-center gap-2.5">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                    : 'bg-white text-[#6B7280] border-neutral-300 hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#00E08A]"
                  />
                )}
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Carousel Track with Floating Arrow Controls */}
        <div className="relative mt-10">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            aria-label="Scroll to previous projects"
            className="hidden md:flex absolute -left-5 top-[34%] z-20 w-11 h-11 rounded-full bg-white border border-black/15 shadow-lg items-center justify-center text-[#0A0A0A] hover:bg-[#00E08A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => scrollTrack('next')}
            aria-label="Scroll to next projects"
            className="hidden md:flex absolute -right-5 top-[34%] z-20 w-12 h-12 rounded-full bg-white border border-black/15 shadow-lg items-center justify-center text-[#0A0A0A] hover:bg-[#00E08A] hover:border-[#0A0A0A] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={2} />
          </button>

          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect project: ${project.title}`}
                className="reveal-up group shrink-0 w-[86%] sm:w-[48%] lg:w-[calc(33.333%-16px)] snap-start cursor-pointer text-left outline-none"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200 border border-black/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#0A0A0A]/85 text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    Case Study <ArrowUpRight className="w-3.5 h-3.5 text-[#00E08A]" />
                  </span>
                </div>

                <h3 className="mt-4 text-lg sm:text-xl font-bold tracking-tight text-[#0A0A0A] group-hover:text-[#00A865] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-[#6B7280] leading-relaxed line-clamp-2">
                  {project.summary}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="inline-block rounded-full border border-neutral-400 px-3.5 py-1 text-xs font-medium text-[#0A0A0A] bg-white">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-[#6B7280]">
                    {project.year}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Scroll Controls */}
          <div className="flex md:hidden items-center justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#0A0A0A]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Next project"
              className="w-10 h-10 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#0A0A0A]"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[740px] max-h-[92vh] overflow-y-auto bg-white border border-[#0A0A0A] shadow-[8px_8px_0_#00E08A]"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/95 border border-black/20 shadow-sm flex items-center justify-center text-[#0A0A0A] hover:bg-[#00E08A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={2.2} />
            </button>

            <div className="aspect-[16/8.5] w-full overflow-hidden bg-neutral-100 border-b border-black/10">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <span className="px-3 py-1 rounded-full bg-[#00E08A]/20 text-[#0A0A0A] border border-[#00E08A]">
                  {activeProject.category}
                </span>
                <span className="text-[#6B7280]">
                  Client: {activeProject.client} • {activeProject.year}
                </span>
              </div>

              <h3
                id="modal-project-title"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A0A0A]"
              >
                {activeProject.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#6B7280] leading-relaxed">
                {activeProject.fullDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-neutral-200">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A] mb-2.5">
                    Deliverables
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.deliverables.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 text-xs font-medium bg-[#F4F4F5] text-[#0A0A0A] rounded-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A] mb-2.5">
                    Tools & Palette
                  </h4>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {activeProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 text-xs font-medium border border-neutral-300 text-[#0A0A0A] rounded-full"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    {activeProject.palette.map((hex) => (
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

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200">
                <OffsetButton onClick={() => handleStartSimilar(activeProject)}>
                  Request Similar Work
                </OffsetButton>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="text-sm font-semibold text-[#6B7280] hover:text-[#0A0A0A] cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

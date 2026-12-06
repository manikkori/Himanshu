import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  OUR_WORK_SPOTLIGHT,
  PROJECTS_LIST,
  type ProjectItem,
} from '../data/portfolioData';

interface ProjectsProps {
  onInspectProject: (project: ProjectItem) => void;
  onSelectServiceForContact: (serviceLabel: string) => void;
}

export function Projects({
  onInspectProject,
  onSelectServiceForContact,
}: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showAll, setShowAll] = useState(false);
  const [spotlightId, setSpotlightId] = useState<string>(OUR_WORK_SPOTLIGHT[0].id);

  const spotlightProject =
    OUR_WORK_SPOTLIGHT.find((p) => p.id === spotlightId) ?? OUR_WORK_SPOTLIGHT[0];

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS_LIST.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS_LIST;
    return PROJECTS_LIST.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Display 6 distinct cards initially (or all matching cards when filtered / expanded)
  const visibleProjects = useMemo(() => {
    if (selectedCategory !== 'All' || showAll) return filteredProjects;
    return filteredProjects.slice(0, 6);
  }, [filteredProjects, selectedCategory, showAll]);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#121212] py-16 md:py-24 border-b border-white/[0.06]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Top Asymmetric Spotlight Block matching Dribbble "Our Work" (4 unique works!) */}
        <div className="reveal-up">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-extended text-2xl sm:text-4xl text-[#F5F5F5] tracking-tight">
                Our Work
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#9CA3AF]">
                {PROJECTS_LIST.length} original posters, product manipulations &amp; brand campaigns
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectServiceForContact('Commercial Poster')}
              className="lavender-pill inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="relative mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div
              aria-hidden="true"
              className="text-ghost font-extended text-[3.5rem] sm:text-[5rem] leading-none hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 z-0"
            >
              Our Work
            </div>

            {/* Large Featured Poster */}
            <div className="lg:col-span-5">
              <div
                role="button"
                tabIndex={0}
                onClick={() => onInspectProject(spotlightProject)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectProject(spotlightProject);
                  }
                }}
                aria-label={`Inspect featured project: ${spotlightProject.title}`}
                className="group relative aspect-[4/5] w-full overflow-hidden bg-[#171717] border border-white/15 cursor-pointer"
              >
                <img
                  src={spotlightProject.image}
                  alt={spotlightProject.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#121212]/80 backdrop-blur-sm border border-white/15 text-[11px] font-medium text-[#F5F5F5]">
                  {spotlightProject.tools.join(' • ')}
                </div>
              </div>
            </div>

            {/* Middle Caption */}
            <div className="lg:col-span-3 flex flex-col justify-end space-y-3 pb-2 relative z-10">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#B886FF]">
                {spotlightProject.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F5F5] leading-snug">
                Each Design Tells a Story
              </h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                {spotlightProject.summary}
              </p>
              <button
                type="button"
                onClick={() => onInspectProject(spotlightProject)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5F5F5] hover:text-[#B886FF] transition-colors cursor-pointer pt-1"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Top-Right Compact Thumbnail Switchers (distinct from Hero!) */}
            <div className="lg:col-span-4 lg:self-start grid grid-cols-2 gap-3 relative z-10">
              {OUR_WORK_SPOTLIGHT.map((item) => {
                const isSelected = item.id === spotlightProject.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSpotlightId(item.id)}
                    className={`group relative aspect-square overflow-hidden bg-[#171717] border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'border-[#B886FF]'
                        : 'border-white/10 hover:border-white/40'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.shortTitle}
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        isSelected
                          ? 'opacity-100'
                          : 'opacity-60 group-hover:opacity-95'
                      }`}
                    />
                    <span className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/85 to-transparent text-[11px] font-medium text-[#F5F5F5] truncate">
                      {item.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full 13-Work Filterable Grid Gallery */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="reveal-up flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setShowAll(false);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#B886FF] text-[#111111] border-[#B886FF] font-semibold'
                        : 'bg-[#171717] text-[#9CA3AF] border-white/15 hover:border-white/45 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#9CA3AF]">
              Showing {visibleProjects.length} of {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => onInspectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect project: ${project.title}`}
                className="group cursor-pointer text-left outline-none"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#171717] border border-white/12 group-hover:border-[#B886FF] transition-colors">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium bg-[#121212]/85 border border-white/15 text-[#F5F5F5] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    View <ArrowUpRight className="w-3.5 h-3.5 text-[#B886FF]" />
                  </span>
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F5] group-hover:text-[#B886FF] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#9CA3AF] line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#B886FF] shrink-0 mt-1 transition-colors" />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block rounded-full border border-white/15 px-3 py-0.5 text-[11px] text-[#D1D5DB]">
                    {project.category}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">
                    {project.tools.join(' • ')}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {selectedCategory === 'All' && filteredProjects.length > 6 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="px-7 py-2.5 rounded-full border border-white/20 bg-[#171717] text-xs sm:text-sm font-medium text-[#F5F5F5] hover:border-[#B886FF] hover:text-[#B886FF] transition-colors cursor-pointer"
              >
                {showAll
                  ? 'Show Less'
                  : `View All ${filteredProjects.length} Projects`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

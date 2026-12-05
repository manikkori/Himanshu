import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Award, Briefcase, GraduationCap, Layers } from 'lucide-react';
import {
  ABOUT_BIO,
  ABOUT_STATEMENT,
  CREATIVE_TOOLS,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  SKILL_GROUPS,
} from '../data/portfolioData';

export type AboutTab = 'education' | 'skills' | 'experience';

interface AboutEducationProps {
  activeTab: AboutTab;
  onTabChange: (tab: AboutTab) => void;
}

const TABS: { id: AboutTab; label: string }[] = [
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Tools & Skills' },
  { id: 'experience', label: 'Work Experience' },
];

export function AboutEducation({ activeTab, onTabChange }: AboutEducationProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }, panelRef);

    return () => ctx.revert();
  }, [activeTab]);

  return (
    <section
      id="about"
      className="bg-white pt-16 pb-16 md:pt-24 md:pb-22 border-b border-black/5"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Centered Bold Editorial Statement */}
        <div className="reveal-up max-w-[880px] mx-auto text-center">
          <h2 className="text-[1.75rem] sm:text-[2.25rem] lg:text-[2.6rem] font-bold leading-[1.26] tracking-[-0.02em] text-[#0A0A0A]">
            {ABOUT_STATEMENT}
          </h2>
        </div>

        {/* Modern Pill Tab Switcher */}
        <div
          id="education"
          role="tablist"
          aria-label="About Himanshu tabs"
          className="reveal-up mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] font-semibold shadow-sm'
                    : 'bg-white text-[#6B7280] border-black/10 font-medium hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                }`}
              >
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#00E08A]"
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Centered Bio Lead */}
        <p className="reveal-up mt-6 max-w-[700px] mx-auto text-center text-sm sm:text-[15px] text-[#6B7280] leading-[1.75]">
          {ABOUT_BIO}
        </p>

        {/* Tab Panel */}
        <div ref={panelRef} role="tabpanel" className="mt-10">
          {activeTab === 'education' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {EDUCATION_LIST.map((item, idx) => (
                <article
                  key={item.id}
                  className="group bg-[#FBFBFB] border border-neutral-200/90 p-6 rounded-2xl transition-all duration-300 hover:border-[#0A0A0A] hover:-translate-y-1 hover:shadow-[4px_4px_0_#00E08A]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#00E08A]/15 text-[#0A0A0A] border border-[#00E08A]/40">
                      {item.period}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-[#0A0A0A] group-hover:bg-[#00E08A] group-hover:border-[#0A0A0A] transition-colors">
                      {idx === 1 ? (
                        <Award className="w-4 h-4" strokeWidth={2} />
                      ) : (
                        <GraduationCap className="w-4 h-4" strokeWidth={2} />
                      )}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base sm:text-[17px] font-bold leading-snug text-[#0A0A0A]">
                    {item.degree}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#00A865]">
                    {item.institution} • {item.location}
                  </p>

                  <p className="mt-3 text-xs sm:text-[13px] text-[#6B7280] leading-relaxed">
                    {item.highlight}
                  </p>

                  <div className="mt-4 pt-4 border-t border-neutral-200/70 flex flex-wrap gap-1.5">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-white border border-neutral-300 text-[#0A0A0A]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="space-y-6">
              {/* Primary Software Stack Bento (Ps, Ai, Fg, Cv) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {CREATIVE_TOOLS.map((tool) => (
                  <div
                    key={tool.code}
                    className="group bg-[#FBFBFB] border border-neutral-200/90 p-5 rounded-2xl transition-all duration-300 hover:border-[#0A0A0A] hover:-translate-y-1 hover:shadow-[4px_4px_0_#00E08A]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-base font-extrabold tracking-tight shadow-xs"
                        style={{
                          backgroundColor: tool.accent,
                          color: tool.textColor,
                        }}
                      >
                        {tool.code}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-black/10 text-[#0A0A0A]">
                        {tool.proficiency}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-bold text-[#0A0A0A]">
                      {tool.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6B7280]">{tool.role}</p>

                    <div className="mt-3 h-1.5 w-full bg-neutral-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#00E08A]"
                        style={{ width: tool.proficiency }}
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tool.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-white border border-neutral-200 text-[#0A0A0A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Craft Disciplines */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="bg-[#FBFBFB] border border-neutral-200/90 p-6 rounded-2xl"
                  >
                    <div className="flex items-center gap-2.5 mb-5">
                      <span className="w-8 h-8 rounded-lg bg-[#00E08A] text-[#0A0A0A] flex items-center justify-center border border-[#0A0A0A]">
                        <Layers className="w-4 h-4" strokeWidth={2} />
                      </span>
                      <h3 className="text-base font-bold text-[#0A0A0A]">
                        {group.category}
                      </h3>
                    </div>

                    <div className="space-y-3.5">
                      {group.items.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                            <span className="font-medium text-[#0A0A0A]">
                              {skill.name}
                            </span>
                            <span className="text-xs font-semibold text-[#6B7280]">
                              {skill.level}
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-neutral-200 overflow-hidden rounded-full">
                            <div
                              className="h-full bg-[#0A0A0A]"
                              style={{ width: skill.level }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {EXPERIENCE_LIST.map((exp) => (
                <article
                  key={exp.id}
                  className="group bg-[#FBFBFB] border border-neutral-200/90 p-6 rounded-2xl transition-all duration-300 hover:border-[#0A0A0A] hover:-translate-y-1 hover:shadow-[4px_4px_0_#00E08A]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#0A0A0A] text-white">
                      {exp.period}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-[#0A0A0A] group-hover:bg-[#00E08A] transition-colors">
                      <Briefcase className="w-4 h-4" strokeWidth={2} />
                    </span>
                  </div>

                  <h3 className="mt-4 text-base sm:text-[17px] font-bold text-[#0A0A0A]">
                    {exp.role}
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#00A865]">
                    {exp.company}
                  </p>

                  <p className="mt-3 text-xs sm:text-[13px] text-[#6B7280] leading-relaxed">
                    {exp.summary}
                  </p>

                  <p className="mt-4 pt-3 border-t border-neutral-200/70 text-xs font-medium text-[#0A0A0A]">
                    {exp.impact}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Award, GraduationCap, Layers } from 'lucide-react';
import {
  ABOUT_BIO,
  CERTIFICATIONS_LIST,
  CREATIVE_TOOLS,
  EDUCATION_LIST,
  SKILL_GROUPS,
} from '../data/portfolioData';

export type AboutTab = 'education' | 'skills';

interface AboutEducationProps {
  activeTab: AboutTab;
  onTabChange: (tab: AboutTab) => void;
}

const TABS: { id: AboutTab; label: string }[] = [
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Craft & Skills' },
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
      className="relative overflow-hidden bg-[#121212] py-16 md:py-24 border-b border-white/[0.06]"
    >
      {/* Subtle Concentric Orbital Arc matching Dribbble ref_part_3 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none hidden lg:block absolute -right-20 top-24 w-64 h-64 text-white/[0.06]"
      >
        <circle cx="120" cy="120" r="95" stroke="currentColor" strokeWidth="1" />
        <ellipse
          cx="120"
          cy="120"
          rx="95"
          ry="42"
          transform="rotate(-28 120 120)"
          stroke="currentColor"
          strokeWidth="1"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="95"
          ry="42"
          transform="rotate(34 120 120)"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Header Split */}
        <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-extended text-2xl sm:text-4xl lg:text-[2.65rem] text-[#F5F5F5] leading-[1.2]">
              Skills That
              <br />
              Shape Every
              <br />
              Visual Story
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5">
            {/* Wireframe Diamond Triplet Motif */}
            <div aria-hidden="true" className="flex items-center gap-2 text-white/25">
              <svg viewBox="0 0 110 42" fill="none" className="w-24 h-9">
                <polygon
                  points="18,3 33,21 18,39 3,21"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <polygon
                  points="55,3 70,21 55,39 40,21"
                  fill="#F5F5F5"
                  fillOpacity="0.9"
                />
                <polygon
                  points="92,3 107,21 92,39 77,21"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-[1.75]">
              {ABOUT_BIO}
            </p>
          </div>
        </div>

        {/* Always-visible 4 Core Software Stack Bento Cards (Ps, Ai, Fg, Cv) */}
        <div className="reveal-up mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CREATIVE_TOOLS.map((tool) => (
            <div
              key={tool.code}
              className="group bg-[#171717] border border-white/12 hover:border-[#B886FF] p-5 transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-sm font-bold border border-white/10"
                  style={{
                    backgroundColor: tool.accent,
                    color: tool.textColor,
                  }}
                >
                  {tool.code}
                </span>
                <span className="text-xs font-mono text-[#B886FF]">
                  {tool.proficiency}
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold text-[#F5F5F5]">
                {tool.name}
              </h3>
              <p className="mt-0.5 text-xs text-[#9CA3AF]">{tool.role}</p>

              <div className="mt-3 h-[2px] w-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#B886FF]"
                  style={{ width: tool.proficiency }}
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {tool.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-[11px] rounded-full border border-white/12 text-[#D1D5DB]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Craft Skills Tabs */}
        <div id="education" className="mt-14 pt-12 border-t border-white/10">
          <div className="reveal-up flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-extended text-xl sm:text-2xl text-[#F5F5F5]">
              Education &amp; Capabilities
            </h3>

            <div
              role="tablist"
              aria-label="Education and Craft Skills tabs"
              className="flex flex-wrap items-center gap-2"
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
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#B886FF] text-[#111111] border-[#B886FF] font-semibold'
                        : 'bg-[#171717] text-[#9CA3AF] border-white/15 hover:border-white/40 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={panelRef} role="tabpanel" className="mt-8">
            {activeTab === 'education' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {EDUCATION_LIST.map((item, idx) => (
                    <article
                      key={item.id}
                      className="group bg-[#171717] border border-white/12 hover:border-[#B886FF] p-6 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#B886FF]/15 text-[#B886FF] border border-[#B886FF]/35">
                          {item.period}
                        </span>
                        <span className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#F5F5F5] group-hover:border-[#B886FF] group-hover:text-[#B886FF] transition-colors">
                          {idx === 0 ? (
                            <GraduationCap className="w-4 h-4" />
                          ) : (
                            <Award className="w-4 h-4" />
                          )}
                        </span>
                      </div>

                      <h4 className="mt-4 text-base font-semibold leading-snug text-[#F5F5F5]">
                        {item.degree}
                      </h4>

                      <p className="mt-1.5 text-xs font-medium text-[#B886FF]">
                        {item.institution} • {item.location}
                      </p>

                      <p className="mt-3 text-xs text-[#9CA3AF] leading-relaxed">
                        {item.highlight}
                      </p>

                      <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                        {item.coursework.map((course) => (
                          <span
                            key={course}
                            className="px-2.5 py-0.5 text-[11px] rounded-full border border-white/15 text-[#D1D5DB]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>

                {/* Certifications Bar from Resume */}
                <div className="bg-[#171717] border border-white/12 p-5 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
                    Certifications
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {CERTIFICATIONS_LIST.map((cert) => (
                      <span
                        key={cert.id}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212] border border-white/15 text-xs text-[#F5F5F5]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B886FF]" />
                        <span>{cert.title}</span>
                        <span className="text-[#9CA3AF]">— {cert.issuer}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="bg-[#171717] border border-white/12 p-6"
                  >
                    <div className="flex items-center gap-2.5 mb-5">
                      <span className="w-8 h-8 rounded-lg bg-[#B886FF] text-[#111111] flex items-center justify-center">
                        <Layers className="w-4 h-4" />
                      </span>
                      <h4 className="text-base font-semibold text-[#F5F5F5]">
                        {group.category}
                      </h4>
                    </div>

                    <div className="space-y-4">
                      {group.items.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                            <span className="text-[#E5E7EB]">{skill.name}</span>
                            <span className="text-xs font-mono text-[#B886FF]">
                              {skill.level}
                            </span>
                          </div>
                          <div className="h-[3px] w-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full bg-[#B886FF]"
                              style={{ width: skill.level }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

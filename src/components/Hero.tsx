import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Globe,
  Instagram,
  Linkedin,
  Pause,
  Play,
} from 'lucide-react';
import {
  CREATIVE_TOOLS,
  HERO_SHOWCASE_PROJECTS,
  PROFILE,
  type ProjectItem,
} from '../data/portfolioData';
import { ThreeHeroAccent } from './ThreeHeroAccent';

interface HeroProps {
  onNavigate: (href: string) => void;
  onInspectProject: (project: ProjectItem) => void;
}

const SLIDE_INTERVAL_MS = 3800;

export function Hero({ onNavigate, onInspectProject }: HeroProps) {
  const slides = HERO_SHOWCASE_PROJECTS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlide = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReduced || slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const renderSocialIcon = (type: 'globe' | 'instagram' | 'linkedin') => {
    switch (type) {
      case 'globe':
        return <Globe className="w-3.5 h-3.5" />;
      case 'instagram':
        return <Instagram className="w-3.5 h-3.5" />;
      case 'linkedin':
        return <Linkedin className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#121212] pt-6 pb-12 md:pt-9 md:pb-14"
    >
      <ThreeHeroAccent className="opacity-75" />

      {/* Decorative Concentric Ring Arc matching right edge of reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        fill="none"
        className="pointer-events-none hidden lg:block absolute -right-24 top-1/2 -translate-y-1/2 w-[380px] h-[380px] text-white/[0.06]"
      >
        {[40, 68, 96, 124, 152].map((r) => (
          <circle key={r} cx="160" cy="160" r={r} stroke="currentColor" strokeWidth="1" />
        ))}
      </svg>

      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Giant Extended Futuristic Two-Line Display Header + Lavender Pill CTA */}
        <div className="hero-stagger">
          <h1 className="font-extended text-[clamp(2.25rem,7.2vw,5.75rem)] leading-[1.06] tracking-[-0.02em] lowercase text-[#F5F5F5]">
            himanshu
          </h1>
          <div className="mt-1 sm:mt-2 flex flex-wrap items-center gap-5 sm:gap-8">
            <span className="font-extended text-[clamp(2.25rem,7.2vw,5.75rem)] leading-[1.06] tracking-[-0.02em] lowercase text-[#F5F5F5]">
              designer
            </span>
            <button
              type="button"
              onClick={() => onNavigate('#contact')}
              className="lavender-pill inline-flex items-center gap-2 px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <span>Let&apos;s Talk</span>
            </button>
          </div>
        </div>

        {/* Lower Split Row matching Dribbble Hero Composition */}
        <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Studio Statement Column (No Personal Photo) */}
          <div className="lg:col-span-4 space-y-6 pt-2">
            <div className="hero-stagger">
              <p className="text-base sm:text-lg font-semibold text-[#F5F5F5]">
                Graphic &amp; Visual Designer
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-[#9CA3AF] leading-[1.75] max-w-[340px]">
                {PROFILE.bio}
              </p>
            </div>

            {/* Software Stack Micro Pills */}
            <div className="hero-stagger flex flex-wrap gap-2">
              {CREATIVE_TOOLS.map((tool) => (
                <span
                  key={tool.code}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171717] border border-white/12 text-[11px] font-medium text-[#E5E7EB]"
                >
                  <span
                    className="inline-flex items-center justify-center w-4 h-4 rounded text-[9px] font-bold"
                    style={{
                      backgroundColor: tool.accent,
                      color: tool.textColor,
                    }}
                  >
                    {tool.code}
                  </span>
                  {tool.name.replace('Adobe ', '')}
                </span>
              ))}
            </div>

            {/* Resume & Social Actions */}
            <div className="hero-stagger pt-1 flex flex-wrap items-center gap-5">
              <a
                href={PROFILE.resumeFile}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5F5F5] hover:text-[#B886FF] transition-colors border-b border-white/25 hover:border-[#B886FF] pb-0.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#B886FF]" />
                <span>View Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="flex items-center gap-2">
                {PROFILE.socials.map((social) => {
                  const isInternal = social.href.startsWith('#');
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={isInternal ? undefined : '_blank'}
                      rel={isInternal ? undefined : 'noreferrer'}
                      aria-label={social.label}
                      onClick={
                        isInternal
                          ? (e) => {
                              e.preventDefault();
                              onNavigate(social.href);
                            }
                          : undefined
                      }
                      className="w-8 h-8 rounded-full border border-white/15 bg-[#171717] flex items-center justify-center text-[#D1D5DB] hover:border-[#B886FF] hover:text-[#B886FF] transition-colors"
                    >
                      {renderSocialIcon(social.type)}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Auto-Cycling Gallery Strip of Real Works */}
          <div
            className="hero-portrait lg:col-span-8 relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Ghost Outlined Watermark behind bottom edge */}
            <div
              aria-hidden="true"
              className="text-ghost font-extended text-[4.5rem] sm:text-[6.5rem] leading-none lowercase absolute -bottom-10 left-4 z-0"
            >
              visuals
            </div>

            {/* Interactive Strip: Active Spotlight Card + 3-Item Right Selector Stack */}
            <div className="relative z-10 grid grid-cols-12 gap-3 sm:gap-4 sm:h-[450px]">
              {/* Primary Active Poster Frame */}
              <div className="col-span-12 sm:col-span-7 relative group h-[390px] sm:h-full min-h-0">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onInspectProject(activeSlide)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onInspectProject(activeSlide);
                    }
                  }}
                  aria-label={`Inspect ${activeSlide.title}`}
                  className="relative h-full w-full overflow-hidden bg-[#171717] border border-white/15 cursor-pointer"
                >
                  {slides.map((slide, idx) => (
                    <img
                      key={slide.id}
                      src={slide.image}
                      alt={slide.title}
                      className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-300 ease-out ${
                        idx === activeIndex
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-[1.02] pointer-events-none'
                      }`}
                    />
                  ))}

                  {/* Clean Top Tag + Bottom Caption */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#121212]/80 backdrop-blur-sm border border-white/15 text-[10px] font-medium text-[#F5F5F5]">
                      {activeSlide.tools[0]}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#121212]/80 backdrop-blur-sm border border-white/15 text-[10px] font-mono text-[#B886FF]">
                      0{activeIndex + 1} / 0{slides.length}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/45 to-transparent flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#B886FF] font-semibold">
                        {activeSlide.category}
                      </p>
                      <h2 className="text-sm sm:text-base font-semibold text-white leading-snug">
                        {activeSlide.title}
                      </h2>
                    </div>
                    <span className="shrink-0 w-8 h-8 rounded-full bg-[#B886FF] text-[#111111] flex items-center justify-center transition-transform group-hover:scale-105">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Original 3-Row Stack (without Hoodie) */}
              <div className="col-span-12 sm:col-span-5 grid grid-cols-3 sm:grid-cols-1 sm:grid-rows-3 gap-2.5 h-28 sm:h-full min-h-0">
                {slides.map((slide, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Preview ${slide.shortTitle}`}
                      className={`group relative h-full min-h-0 overflow-hidden bg-[#171717] border transition-all cursor-pointer text-left ${
                        isCurrent
                          ? 'border-[#B886FF]'
                          : 'border-white/10 hover:border-[#B886FF]/60'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.shortTitle}
                        className={`w-full h-full object-cover transition-all duration-500 ${
                          isCurrent
                            ? 'opacity-95 scale-[1.02]'
                            : 'opacity-50 group-hover:opacity-90 group-hover:scale-105'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-2.5 flex items-end justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F5F5F5] truncate">
                          {isCurrent && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#B886FF] shrink-0" />
                          )}
                          <span className="truncate">{slide.shortTitle}</span>
                        </span>
                        <span
                          className={`hidden sm:inline text-[10px] font-mono ${
                            isCurrent ? 'text-[#B886FF]' : 'text-[#9CA3AF]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Slide Progress & Controls Bar */}
            <div className="relative z-10 mt-3 flex items-center justify-between gap-4">
              <div className="grid grid-cols-3 gap-3 flex-1">
                {slides.map((slide, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${slide.shortTitle}`}
                      className="group/bar text-left cursor-pointer py-1"
                    >
                      <div className="h-[3px] w-full bg-white/15 overflow-hidden">
                        {isCurrent && (
                          <div
                            key={`${slide.id}-${activeIndex}-${isPaused ? 'p' : 'r'}`}
                            className={`h-full w-full bg-[#B886FF] ${
                              isPaused ? '' : 'animate-slide-progress'
                            }`}
                          />
                        )}
                      </div>
                      <span
                        className={`mt-1.5 block text-[11px] truncate transition-colors ${
                          isCurrent
                            ? 'text-[#F5F5F5] font-medium'
                            : 'text-[#6B7280] group-hover/bar:text-[#D1D5DB]'
                        }`}
                      >
                        {slide.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                  aria-label="Previous featured artwork"
                  className="w-8 h-8 rounded-full border border-white/15 bg-[#171717] text-[#F5F5F5] hover:border-[#B886FF] hover:text-[#B886FF] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  className="w-8 h-8 rounded-full border border-white/15 bg-[#171717] text-[#F5F5F5] hover:border-[#B886FF] hover:text-[#B886FF] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                  aria-label="Next featured artwork"
                  className="w-8 h-8 rounded-full border border-white/15 bg-[#171717] text-[#F5F5F5] hover:border-[#B886FF] hover:text-[#B886FF] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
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
import { FigmaBadge } from './ui/FigmaBadge';
import { OffsetButton } from './ui/OffsetButton';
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
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const cardRef = useRef<HTMLDivElement | null>(null);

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

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 6).toFixed(2)),
      rotateY: Number((x * 7).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setIsPaused(false);
  };

  const renderSocialIcon = (type: 'globe' | 'instagram' | 'linkedin') => {
    switch (type) {
      case 'globe':
        return <Globe className="w-4 h-4" strokeWidth={1.9} />;
      case 'instagram':
        return <Instagram className="w-4 h-4" strokeWidth={1.9} />;
      case 'linkedin':
        return <Linkedin className="w-4 h-4" strokeWidth={1.9} />;
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white bg-artboard pt-8 pb-16 md:pt-12 md:pb-24"
    >
      <ThreeHeroAccent variant="light" className="opacity-65" />

      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column — Editorial Pitch, Tool Stack & CTAs (Zero Personal Photo) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="hero-stagger">
            <FigmaBadge>{PROFILE.greetingBadge}</FigmaBadge>
          </div>

          <h1 className="hero-stagger text-[2.6rem] sm:text-[3.4rem] lg:text-[3.95rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A]">
            {PROFILE.headlineLine1}
            <br />
            <span className="relative inline-block">
              {PROFILE.headlineLine2}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-3 bg-[#00E08A]/35 -z-10"
              />
            </span>
          </h1>

          <p className="hero-stagger text-[15px] sm:text-base text-[#6B7280] leading-[1.75] max-w-[495px]">
            {PROFILE.bio}
          </p>

          {/* Software Stack Badges (Photoshop, Illustrator, Figma, Canva) */}
          <div className="hero-stagger flex flex-wrap items-center gap-2 pt-1">
            {CREATIVE_TOOLS.map((tool) => (
              <div
                key={tool.code}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-black/10 shadow-xs text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] transition-colors"
              >
                <span
                  className="inline-flex items-center justify-center w-5 h-5 rounded-md text-[10px] font-extrabold tracking-tight"
                  style={{
                    backgroundColor: tool.accent,
                    color: tool.textColor,
                  }}
                >
                  {tool.code}
                </span>
                <span>{tool.name.replace('Adobe ', '')}</span>
              </div>
            ))}
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="hero-stagger pt-2 flex flex-wrap items-center gap-6">
            <OffsetButton
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
            >
              Get In Touch
            </OffsetButton>

            <a
              href={PROFILE.cvFile}
              download="Himanshu-Graphic-Designer-CV.pdf"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] hover:text-[#00C474] transition-colors py-2"
            >
              <span>Download CV</span>
              <Download
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                strokeWidth={2.1}
              />
            </a>
          </div>

          {/* Social Row */}
          <div className="hero-stagger pt-3 flex items-center gap-4">
            <span className="text-sm font-medium text-[#6B7280]">Find me on:</span>
            <div className="flex items-center gap-2.5">
              {PROFILE.socials.map((social) => {
                const isLinkedIn = social.type === 'linkedin';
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
                    className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 hover:-translate-y-0.5 ${
                      isLinkedIn
                        ? 'bg-[#00E08A] text-[#0A0A0A] border-[#0A0A0A] shadow-[2px_2px_0_#0A0A0A]'
                        : 'bg-white text-[#0A0A0A] border-neutral-300 hover:border-[#0A0A0A] hover:bg-[#00E08A]/15'
                    }`}
                  >
                    {renderSocialIcon(social.type)}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column — Interactive Auto-Cycling Real Project Showcase Deck */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="hero-portrait relative w-full max-w-[400px] sm:max-w-[430px] lg:mr-4">
            {/* Background Offset Artboard Layer */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 bottom-14 translate-x-4 -translate-y-3 bg-[#EFEFF2] border border-black/5 rounded-2xl pointer-events-none"
            />

            {/* Radiating Mint-Green Geometric Strokes behind bottom-right */}
            <div
              aria-hidden="true"
              className="absolute bottom-14 -right-8 sm:-right-12 w-48 h-10 rounded-full bg-[#00E08A] -rotate-[22deg] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-24 -right-10 sm:-right-14 w-52 h-10 rounded-full bg-[#00E08A] -rotate-[44deg] pointer-events-none"
            />

            {/* Hand-drawn Black Zigzag Squiggle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 68 38"
              fill="none"
              className="absolute -left-6 sm:-left-10 top-6 z-20 w-14 text-[#0A0A0A] pointer-events-none"
            >
              <path
                d="M4 26L14 10L26 28L38 8L50 28L64 14"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Interactive 3D-Tilt Auto-Cycling Poster Showcase Frame */}
            <div
              ref={cardRef}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={resetTilt}
              onPointerMove={handleCardPointerMove}
              style={{
                transform: `perspective(950px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative z-10 rounded-2xl bg-[#0A0A0A] p-2.5 border border-black/20 shadow-[0_22px_50px_rgba(10,10,10,0.16)]"
            >
              {/* Top Studio Bar inside Frame */}
              <div className="flex items-center justify-between gap-2 px-2 pb-2.5 text-[11px] text-neutral-300">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2 w-2 rounded-full bg-[#00E08A] shrink-0" />
                  <span className="font-semibold text-white truncate">
                    {activeSlide.shortTitle}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] font-medium text-[#00E08A]">
                    {activeSlide.tools[0]}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-400">
                    0{activeIndex + 1}/0{slides.length}
                  </span>
                </div>
              </div>

              {/* Active Project Poster Stage */}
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
                aria-label={`Inspect featured artwork: ${activeSlide.title}`}
                className="group relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-neutral-900 cursor-pointer"
              >
                {slides.map((slide, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <img
                      key={slide.id}
                      src={slide.image}
                      alt={slide.title}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                        isCurrent
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-[1.04] pointer-events-none'
                      }`}
                    />
                  );
                })}

                {/* Subtle Bottom Caption & Inspect Trigger */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#00E08A]">
                      {activeSlide.category}
                    </span>
                    <p className="text-sm font-bold text-white leading-tight">
                      {activeSlide.title}
                    </p>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#0A0A0A] text-[11px] font-bold group-hover:bg-[#00E08A] transition-colors">
                    Inspect <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Interactive Auto-Progress Slide Selector Bar */}
              <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                <div className="grid grid-cols-4 gap-1.5 flex-1">
                  {slides.map((slide, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Show ${slide.shortTitle}`}
                        className="group/bar text-left cursor-pointer py-1"
                      >
                        <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                          {isCurrent && (
                            <div
                              key={`${slide.id}-${activeIndex}-${isPaused ? 'paused' : 'play'}`}
                              className={`h-full w-full bg-[#00E08A] ${
                                isPaused ? '' : 'animate-slide-progress'
                              }`}
                            />
                          )}
                        </div>
                        <span
                          className={`mt-1 block text-[10px] truncate transition-colors ${
                            isCurrent
                              ? 'text-white font-semibold'
                              : 'text-neutral-500 group-hover/bar:text-neutral-300'
                          }`}
                        >
                          {slide.shortTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Prev / Play-Pause / Next Controls */}
                <div className="flex items-center gap-1 shrink-0 pl-1">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + slides.length) % slides.length
                      )
                    }
                    aria-label="Previous featured project"
                    className="w-7 h-7 rounded-full bg-white/10 text-white hover:bg-[#00E08A] hover:text-[#0A0A0A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                    className="w-7 h-7 rounded-full bg-white/10 text-white hover:bg-[#00E08A] hover:text-[#0A0A0A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <Play className="w-3 h-3" />
                    ) : (
                      <Pause className="w-3 h-3" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % slides.length)
                    }
                    aria-label="Next featured project"
                    className="w-7 h-7 rounded-full bg-white/10 text-white hover:bg-[#00E08A] hover:text-[#0A0A0A] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Overlapping Circular Stamp tucked cleanly tangent to outer left bezel */}
            <button
              type="button"
              onClick={() => onNavigate('#projects')}
              aria-label="Explore all graphic projects"
              className="group hidden sm:flex absolute bottom-6 -left-20 z-20 w-22 h-22 rounded-full bg-white border border-black/15 shadow-md items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105"
            >
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full animate-spin-slow p-1"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="exploreStampCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="#0A0A0A"
                  fontSize="8.3"
                  fontWeight="600"
                  letterSpacing="1.35"
                >
                  <textPath
                    href="#exploreStampCircle"
                    startOffset="2%"
                    textLength="218"
                  >
                    explore all projects • explore all projects •
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-8 h-8 rounded-full border border-black/20 flex items-center justify-center bg-white">
                  <ArrowDown
                    className="w-3.5 h-3.5 text-[#0A0A0A] transition-transform duration-200 group-hover:translate-y-0.5"
                    strokeWidth={2}
                  />
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

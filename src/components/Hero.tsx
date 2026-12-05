import { ArrowDown, Download, Globe, Instagram, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { FigmaBadge } from './ui/FigmaBadge';
import { OffsetButton } from './ui/OffsetButton';
import { ThreeHeroAccent } from './ThreeHeroAccent';

interface HeroProps {
  onNavigate: (href: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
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
      className="relative overflow-hidden bg-white pt-10 pb-20 md:pt-14 md:pb-24"
    >
      <ThreeHeroAccent variant="light" className="opacity-70" />

      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="hero-stagger">
            <FigmaBadge>{PROFILE.greetingBadge}</FigmaBadge>
          </div>

          <h1 className="hero-stagger text-[2.65rem] sm:text-[3.5rem] lg:text-[4rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0A0A0A]">
            {PROFILE.headlineLine1}
            <br />
            {PROFILE.headlineLine2}
          </h1>

          <p className="hero-stagger text-[15px] sm:text-base text-[#6B7280] leading-[1.75] max-w-[465px]">
            {PROFILE.bio}
          </p>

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
          <div className="hero-stagger pt-4 flex items-center gap-4">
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

        {/* Right Column — Layered Portrait Composition matching reference */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="hero-portrait relative w-full max-w-[360px] sm:max-w-[400px] lg:mr-6">
            {/* Background Light Gray Offset Card */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 -translate-y-4 bg-[#EFEFF2] pointer-events-none"
            />

            {/* Radiating Mint-Green Rounded Strokes behind bottom-right */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-10 sm:-right-16 w-56 h-12 rounded-full bg-[#00E08A] -rotate-[22deg] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-7 -right-12 sm:-right-16 w-56 h-12 rounded-full bg-[#00E08A] -rotate-[44deg] pointer-events-none"
            />

            {/* Hand-drawn Black Zigzag Squiggle at Top-Left */}
            <svg
              aria-hidden="true"
              viewBox="0 0 68 38"
              fill="none"
              className="absolute -left-7 sm:-left-11 top-8 z-20 w-14 sm:w-16 text-[#0A0A0A] pointer-events-none"
            >
              <path
                d="M4 26L14 10L26 28L38 8L50 28L64 14"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Main Crisp Portrait Frame */}
            <div className="relative z-10 aspect-[4/4.65] w-full overflow-hidden bg-[#EDEDEF] border border-black/10 shadow-sm">
              <img
                src={PROFILE.portraitImage}
                alt="Himanshu — Graphic Designer"
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Overlapping Circular Rotating Scroll Stamp */}
            <button
              type="button"
              onClick={() => onNavigate('#about')}
              aria-label="Explore more about me"
              className="group absolute -bottom-6 -left-6 sm:-left-9 z-20 w-24 h-24 rounded-full bg-white border border-black/15 shadow-md flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105"
            >
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full animate-spin-slow p-1.5"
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
                  <textPath href="#exploreStampCircle" startOffset="2%" textLength="218">
                    explore more about me • explore more about me •
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center bg-white">
                  <ArrowDown
                    className="w-4 h-4 text-[#0A0A0A] transition-transform duration-200 group-hover:translate-y-0.5"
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

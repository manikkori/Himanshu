import { ArrowUpRight, Layers, PenTool, Sparkles, Wand2 } from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';

interface ServicesProps {
  onSelectServiceForContact: (serviceLabel: string) => void;
}

const CAPABILITY_TAGS = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Figma',
  'Canva Pro',
  'Launch Posters',
  'Photo Manipulation',
  'Food & Drink Ads',
  'Travel Flyers',
  'Brand Identity',
  'Social Media Kits',
  'Typography',
  'Print Prepress',
];

/**
 * Clean dark typographic Bento Services grid ("What I Offer") with zero cropped thumbnails.
 */
export function Services({ onSelectServiceForContact }: ServicesProps) {
  const renderIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Sparkles className="w-4 h-4" />;
      case 1:
        return <Wand2 className="w-4 h-4" />;
      case 2:
        return <PenTool className="w-4 h-4" />;
      default:
        return <Layers className="w-4 h-4" />;
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#121212] py-16 md:py-24 border-b border-white/[0.06]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Header Row matching "What We Offer" + Lavender Pill */}
        <div className="reveal-up flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-extended text-2xl sm:text-4xl text-[#F5F5F5] leading-tight">
              What I
              <br />
              Offer
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectServiceForContact('Commercial Poster')}
            className="lavender-pill inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <span>Get in Touch</span>
          </button>
        </div>

        {/* Clean 12-Col Bento Layout: Left Tag Cloud + Summary | Right 2x2 Service Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5">
            <div className="reveal-up flex flex-wrap gap-2">
              {CAPABILITY_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1 rounded-full border border-white/25 text-xs text-[#D1D5DB] hover:border-[#B886FF] hover:text-[#B886FF] transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="reveal-up bg-[#171717] border border-white/12 p-6 flex-1 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-base font-semibold text-[#F5F5F5]">
                  Tailored Visual Systems
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#B886FF] shrink-0" />
              </div>

              {/* Decorative Starburst Motif Row */}
              <div
                aria-hidden="true"
                className="flex items-center justify-between py-2 text-white/20"
              >
                {[0, 1, 2, 3].map((i) => (
                  <svg key={i} viewBox="0 0 36 36" fill="none" className="w-8 h-8">
                    <path
                      d="M18 2V34M2 18H34M6.5 6.5L29.5 29.5M29.5 6.5L6.5 29.5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                From layered Photoshop key visuals to crisp Illustrator vectors
                and modular Figma or Canva kits, every design is built for clear
                communication and fast turnaround.
              </p>
            </div>
          </div>

          {/* Right 2x2 Bento Service Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SERVICES_LIST.map((service, idx) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectServiceForContact(service.contactService)}
                className="reveal-up group bg-[#171717] border border-white/12 hover:border-[#B886FF] p-6 text-left flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-[#121212] border border-white/15 group-hover:bg-[#B886FF] group-hover:text-[#111111] group-hover:border-[#B886FF] text-[#B886FF] flex items-center justify-center transition-colors">
                        {renderIcon(idx)}
                      </span>
                      <span className="font-mono text-xs text-[#6B7280] group-hover:text-[#B886FF] transition-colors">
                        {service.index}
                      </span>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#B886FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-[#F5F5F5] group-hover:text-[#B886FF] transition-colors leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-0.5 text-[11px] rounded-full border border-white/12 bg-[#121212] text-[#D1D5DB]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#9CA3AF]">{service.completedCount}</span>
                    <span className="text-[#B886FF] font-medium">
                      Request Service
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

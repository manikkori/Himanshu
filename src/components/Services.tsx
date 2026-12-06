import { ArrowUpRight } from 'lucide-react';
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
 * Dark asymmetric Bento Services section directly inspired by Dribbble "What We Offer".
 */
export function Services({ onSelectServiceForContact }: ServicesProps) {
  const s1 = SERVICES_LIST[0];
  const s2 = SERVICES_LIST[1];
  const s3 = SERVICES_LIST[2];

  const handleServiceClick = (index: number) => {
    const map = ['Commercial Poster', 'Photo Manipulation', 'Travel / Print Flyer'];
    onSelectServiceForContact(map[index] ?? 'Commercial Poster');
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#121212] py-16 md:py-24 border-b border-white/[0.06]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        {/* Header Row matching "What We Offer" + Lavender Pill */}
        <div className="reveal-up flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-extended text-2xl sm:text-4xl text-[#F5F5F5] leading-tight">
            What I
            <br />
            Offer
          </h2>
          <button
            type="button"
            onClick={() => handleServiceClick(0)}
            className="lavender-pill inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <span>Get in Touch</span>
          </button>
        </div>

        {/* Bento Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Outlined Pill Cloud + Intro Card */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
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

            <div className="reveal-up relative bg-[#171717] border border-white/12 p-6 flex flex-col justify-between min-h-[220px]">
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-[#F5F5F5]">
                  Tailored Visual Systems
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#B886FF]" />
              </div>
              <p className="mt-8 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                From layered Photoshop composites to scalable Figma &amp; Canva
                kits, every deliverable is crafted for fast commercial impact.
              </p>
            </div>
          </div>

          {/* Middle Tall Card: Service 1 */}
          <div className="lg:col-span-4 reveal-up">
            <button
              type="button"
              onClick={() => handleServiceClick(0)}
              className="group w-full h-full bg-[#171717] border border-white/12 hover:border-[#B886FF] p-5 text-left flex flex-col justify-between transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 pb-4">
                <span className="text-sm sm:text-base font-medium text-[#F5F5F5] group-hover:text-[#B886FF] transition-colors">
                  {s1.title}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#B886FF] shrink-0" />
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#121212] border border-white/10">
                <img
                  src={s1.previewImage}
                  alt={s1.previewCaption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="pt-4 flex items-center justify-between text-xs text-[#9CA3AF]">
                <span>{s1.completedCount}</span>
                <span className="text-[#B886FF]">{s1.runningCount}</span>
              </div>
            </button>
          </div>

          {/* Right Stacked Column: Service 2 + Starbursts + Service 3 */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5">
            {/* Top Stacked Card: Service 2 */}
            <button
              type="button"
              onClick={() => handleServiceClick(1)}
              className="reveal-up group w-full bg-[#171717] border border-white/12 hover:border-[#B886FF] p-5 text-left transition-colors cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#121212] border border-white/10">
                <img
                  src={s2.previewImage}
                  alt={s2.previewCaption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-4 flex items-center justify-between gap-2">
                <span className="text-sm sm:text-base font-medium text-[#F5F5F5] group-hover:text-[#B886FF] transition-colors">
                  {s2.title}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#B886FF] shrink-0" />
              </div>
              <p className="mt-1.5 text-xs text-[#9CA3AF] line-clamp-2">
                {s2.description}
              </p>
            </button>

            {/* Decorative Starburst Motif Row matching Dribbble ref_part_3 */}
            <div
              aria-hidden="true"
              className="reveal-up flex items-center justify-around py-1 text-white/20"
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

            {/* Bottom Stacked Card: Service 3 */}
            <button
              type="button"
              onClick={() => handleServiceClick(2)}
              className="reveal-up group w-full bg-[#171717] border border-white/12 hover:border-[#B886FF] p-5 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 pb-3">
                <span className="text-sm sm:text-base font-medium text-[#F5F5F5] group-hover:text-[#B886FF] transition-colors">
                  {s3.title}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#B886FF] shrink-0" />
              </div>
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#121212] border border-white/10">
                <img
                  src={s3.previewImage}
                  alt={s3.previewCaption}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-3 flex items-center justify-between text-xs text-[#9CA3AF]">
                <span>{s3.completedCount}</span>
                <span className="text-[#B886FF]">{s3.runningCount}</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

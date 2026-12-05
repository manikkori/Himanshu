import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Layers, PenTool } from 'lucide-react';
import { SERVICES_LIST, type ServiceItem } from '../data/portfolioData';
import { SparkleIcon } from './ui/SparkleIcon';

/**
 * Bordered capability rows with active mint icon badge and GSAP floating vertical poster preview.
 */
export function Services() {
  const [activeId, setActiveId] = useState<string>(SERVICES_LIST[0].id);
  const [isHovering, setIsHovering] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const quickX = useRef<((value: number) => void) | null>(null);
  const quickY = useRef<((value: number) => void) | null>(null);

  const activeService: ServiceItem =
    SERVICES_LIST.find((s) => s.id === activeId) ?? SERVICES_LIST[0];

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      quickX.current = gsap.quickTo(preview, 'x', {
        duration: 0.35,
        ease: 'power3.out',
      });
      quickY.current = gsap.quickTo(preview, 'y', {
        duration: 0.35,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleRowMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = sectionRef.current;
    if (!container || !quickX.current || !quickY.current) return;
    const rect = container.getBoundingClientRect();
    const minChannelX = Math.max(rect.width * 0.48, 560);
    const maxChannelX = Math.max(minChannelX, rect.width - 470);
    const pointerX = e.clientX - rect.left - 96;
    const targetX = Math.min(Math.max(pointerX, minChannelX), maxChannelX);
    const targetY = e.clientY - rect.top - 120;
    quickX.current(targetX);
    quickY.current(targetY);
  };

  const renderServiceIcon = (index: number) => {
    if (index === 0) return <SparkleIcon className="w-5 h-5" />;
    if (index === 1) return <Layers className="w-5 h-5" strokeWidth={2} />;
    return <PenTool className="w-5 h-5" strokeWidth={2} />;
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      onMouseMove={handleRowMouseMove}
      onMouseLeave={() => setIsHovering(false)}
      className="relative bg-white py-14 md:py-22"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div className="border-t border-b border-neutral-800/80 divide-y divide-neutral-800/80">
          {SERVICES_LIST.map((service, index) => {
            const isSelected = activeId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => {
                  setActiveId(service.id);
                  setIsHovering(true);
                }}
                onFocus={() => setActiveId(service.id)}
                onClick={() => setActiveId(service.id)}
                tabIndex={0}
                className="reveal-up group relative py-7 sm:py-9 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer outline-none transition-colors duration-200 hover:bg-neutral-50/80 px-2 sm:px-3"
              >
                {/* Left: Icon Badge + Title + Description */}
                <div className="flex items-start gap-4 sm:gap-5 max-w-[510px]">
                  <span
                    className={`mt-0.5 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#00E08A] text-white border-[#00C474] shadow-[0_8px_22px_rgba(0,224,138,0.3)]'
                        : 'bg-[#F4F4F5] text-[#0A0A0A] border-neutral-200 group-hover:bg-[#00E08A]/15'
                    }`}
                  >
                    {renderServiceIcon(index)}
                  </span>

                  <div>
                    <h3 className="text-xl sm:text-[1.4rem] font-bold tracking-tight text-[#0A0A0A]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Right: Completed & Active Counts */}
                <div className="flex items-center gap-8 sm:gap-12 lg:gap-16 text-xs sm:text-sm font-medium text-[#0A0A0A] pl-16 md:pl-0">
                  <span className="whitespace-nowrap">{service.completedCount}</span>
                  <span className="whitespace-nowrap text-[#6B7280] group-hover:text-[#0A0A0A] transition-colors">
                    {service.runningCount}
                  </span>
                </div>

                {/* Mobile/Tablet Active Preview */}
                {isSelected && (
                  <div className="lg:hidden mt-2 pl-16">
                    <div className="w-full max-w-[240px] aspect-[4/5] overflow-hidden rounded-xl border border-black/10 bg-neutral-100 shadow-md">
                      <img
                        src={service.previewImage}
                        alt={service.previewCaption}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop GSAP Floating Hover Preview Card */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`hidden lg:block pointer-events-none absolute top-0 left-0 z-30 w-48 rounded-xl overflow-hidden bg-white border border-black/15 shadow-2xl transition-opacity duration-200 ${
          isHovering ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <div className="aspect-[4/5] w-full overflow-hidden bg-neutral-100">
          <img
            src={activeService.previewImage}
            alt={activeService.previewCaption}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="px-3 py-2 bg-white border-t border-black/10 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-[#0A0A0A] truncate">
            {activeService.previewCaption}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#00E08A] shrink-0" />
        </div>
      </div>
    </section>
  );
}

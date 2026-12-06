import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MARQUEE_ITEMS } from '../data/portfolioData';

/**
 * Clean `#`-delimited infinite dark marquee strip matching the Dribbble reference.
 */
export function MarqueeBanner() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const items = [
    'Crafting Visuals, Creating Masterpieces',
    ...MARQUEE_ITEMS,
  ];

  return (
    <div className="relative overflow-hidden bg-[#121212] border-y border-white/10 py-3.5 select-none">
      <div ref={trackRef} className="flex w-max items-center">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex items-center shrink-0">
            {items.map((label, idx) => (
              <div
                key={`${dupIndex}-${idx}`}
                className="flex items-center gap-5 px-3"
              >
                <span className="font-extended text-xs sm:text-sm tracking-wide text-[#E5E7EB] whitespace-nowrap">
                  {label}
                </span>
                <span className="text-[#B886FF] font-mono text-sm">#</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

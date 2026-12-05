import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MARQUEE_ITEMS } from '../data/portfolioData';
import { SparkleIcon } from './ui/SparkleIcon';

/**
 * Tilted diagonal black & emerald-mint offset marquee ribbon matching the reference UI.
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
        duration: 24,
        ease: 'none',
        repeat: -1,
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const sequence = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative overflow-hidden py-7 bg-white select-none">
      <div className="relative -rotate-[1.6deg] scale-[1.04] my-2">
        {/* Vibrant Mint-Green Offset Ribbon underneath */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-y-2.5 bg-[#00E08A]"
        />

        {/* Foreground Obsidian Ribbon */}
        <div className="relative bg-[#0A0A0A] text-white py-4 md:py-5 overflow-hidden">
          <div ref={trackRef} className="flex w-max items-center">
            {[0, 1].map((dupIndex) => (
              <div key={dupIndex} className="flex items-center shrink-0">
                {sequence.map((label, idx) => (
                  <div
                    key={`${dupIndex}-${idx}`}
                    className="flex items-center gap-6 md:gap-9 px-4 md:px-6"
                  >
                    <span className="text-base sm:text-lg md:text-xl font-semibold tracking-tight whitespace-nowrap">
                      {label}
                    </span>
                    <SparkleIcon className="w-4 h-4 md:w-5 md:h-5 text-white shrink-0" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

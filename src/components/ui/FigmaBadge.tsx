import type { ReactNode } from 'react';

interface FigmaBadgeProps {
  children: ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Signature Figma-style selection bounding frame with 4 mint-green corner handles,
 * matching the reference UI badges ("Hi everyone", "Projects", and contact handle).
 */
export function FigmaBadge({
  children,
  variant = 'light',
  className = '',
}: FigmaBadgeProps) {
  const isDark = variant === 'dark';

  return (
    <span
      className={`relative inline-flex items-center gap-2 px-4 py-1.5 text-xs sm:text-sm font-medium border ${
        isDark
          ? 'bg-[#0F0F0F] text-white border-[#00E08A]/70'
          : 'bg-white text-[#0A0A0A] border-[#111111]/85'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 bg-[#00E08A] border border-[#0A0A0A]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 bg-[#00E08A] border border-[#0A0A0A]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 bg-[#00E08A] border border-[#0A0A0A]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 bg-[#00E08A] border border-[#0A0A0A]"
      />
      {children}
    </span>
  );
}

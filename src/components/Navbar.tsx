import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="pointer-events-auto max-w-[1220px] mx-auto bg-white/85 backdrop-blur-xl border border-black/10 rounded-full px-4 sm:px-5 h-16 flex items-center justify-between shadow-[0_10px_30px_rgba(10,10,10,0.06)]">
        {/* Left: Monogram + Brand Name + Live Studio Status */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="inline-flex items-center gap-2.5 group shrink-0"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 64 64" fill="none" className="w-9 h-9">
              <defs>
                <linearGradient
                  id="navOrbGrad"
                  x1="8"
                  y1="8"
                  x2="56"
                  y2="56"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#3AF4A8" />
                  <stop offset="100%" stopColor="#00C474" />
                </linearGradient>
              </defs>
              <circle cx="32" cy="32" r="31" fill="url(#navOrbGrad)" />
              <path
                d="M21 20V44M43 20V44M21 32C26.5 32 28.5 26 32 26C35.5 26 37.5 38 43 38"
                stroke="#FFFFFF"
                strokeWidth="4.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-base sm:text-lg font-bold tracking-tight text-[#0A0A0A]">
            {PROFILE.brandName}
          </span>
          <span className="hidden lg:inline-flex items-center gap-1.5 ml-1 px-2.5 py-0.5 rounded-full bg-[#00E08A]/12 border border-[#00E08A]/40 text-[11px] font-semibold text-[#0A0A0A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00C474] animate-pulse" />
            Studio Open
          </span>
        </a>

        {/* Center: Modern Floating Pill Nav Track */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 bg-neutral-100/90 border border-black/5 rounded-full p-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs lg:text-[13px] transition-all duration-200 ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white font-semibold shadow-sm'
                    : 'font-medium text-[#6B7280] hover:text-[#0A0A0A] hover:bg-white/70'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#00E08A]"
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Quick Action CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold border border-[#0A0A0A] hover:bg-[#00E08A] hover:text-[#0A0A0A] transition-colors duration-200 group"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#00E08A] group-hover:text-[#0A0A0A] transition-colors" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-white text-[#0A0A0A] hover:bg-neutral-100 transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="pointer-events-auto md:hidden mt-2 max-w-[1220px] mx-auto rounded-2xl border border-black/10 bg-white/95 backdrop-blur-xl shadow-xl p-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`flex items-center justify-between py-2.5 px-4 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-[#0A0A0A] font-semibold text-white'
                    : 'font-medium text-[#6B7280] hover:bg-neutral-100 hover:text-[#0A0A0A]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="h-2 w-2 rounded-full bg-[#00E08A]" />
                )}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

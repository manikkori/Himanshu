import { useState } from 'react';
import { Menu, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand Monogram + Name */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="inline-flex items-center gap-3 group"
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
          <span className="text-lg font-bold tracking-tight text-[#0A0A0A]">
            {PROFILE.brandName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`inline-flex items-center gap-2 text-sm transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-[#0A0A0A]'
                    : 'font-medium text-[#6B7280] hover:text-[#0A0A0A]'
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

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-black/10 text-[#0A0A0A] hover:bg-neutral-100 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-black/5 bg-white px-5 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`flex items-center gap-2.5 py-2.5 px-3 rounded-md text-sm transition-colors ${
                  isActive
                    ? 'bg-[#00E08A]/10 font-semibold text-[#0A0A0A]'
                    : 'font-medium text-[#6B7280] hover:bg-neutral-50 hover:text-[#0A0A0A]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? 'bg-[#00E08A]' : 'bg-transparent'
                  }`}
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

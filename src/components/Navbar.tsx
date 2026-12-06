import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

const LEFT_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'projects', label: 'Projects', href: '#projects' },
];

const RIGHT_ITEMS: NavItem[] = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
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

  const renderLink = (item: NavItem) => {
    const isActive = activeSection === item.id;
    return (
      <a
        key={item.id}
        href={item.href}
        onClick={(e) => handleLinkClick(e, item.href)}
        className={`relative py-1 text-xs sm:text-[13px] transition-colors duration-200 ${
          isActive
            ? 'text-[#F5F5F5] font-medium'
            : 'text-[#9CA3AF] hover:text-[#F5F5F5]'
        }`}
      >
        <span>{item.label}</span>
        {isActive && (
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#F5F5F5]"
          />
        )}
      </a>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-[#121212]/85 backdrop-blur-md border-b border-white/[0.06]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Left Nav Group matching Dribbble reference */}
        <div className="flex items-center gap-7 sm:gap-10">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#F5F5F5] sm:hidden"
          >
            <span className="h-2 w-2 rounded-full bg-[#B886FF]" />
            {PROFILE.brandName}
          </a>
          <nav
            aria-label="Primary Left Navigation"
            className="hidden sm:flex items-center gap-8"
          >
            {LEFT_ITEMS.map(renderLink)}
          </nav>
        </div>

        {/* Right Nav Group + Minimalist Drawer Toggle */}
        <div className="flex items-center gap-6 sm:gap-8">
          <nav
            aria-label="Primary Right Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {RIGHT_ITEMS.map(renderLink)}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-9 h-9 text-[#F5F5F5] hover:text-[#B886FF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#151515] px-5 py-5"
        >
          <div className="max-w-[1220px] mx-auto grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[...LEFT_ITEMS, ...RIGHT_ITEMS].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm border transition-colors ${
                    isActive
                      ? 'bg-[#B886FF] text-[#111111] border-[#B886FF] font-semibold'
                      : 'bg-[#1A1A1A] text-[#D1D5DB] border-white/10 hover:border-white/30'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBanner } from './components/MarqueeBanner';
import { AboutEducation, type AboutTab } from './components/AboutEducation';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { ContactFooter } from './components/ContactFooter';
import type { ProjectItem } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['home', 'projects', 'services', 'about', 'education', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [aboutTab, setAboutTab] = useState<AboutTab>('education');
  const [contactService, setContactService] = useState<string>('Commercial Poster');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        gsap.from('.hero-stagger', {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-portrait', {
          y: 26,
          scale: 0.98,
          opacity: 0,
          duration: 0.85,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        const revealEls = gsap.utils.toArray<HTMLElement>('.reveal-up');
        revealEls.forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.68,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });
      }

      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 42%',
          end: 'bottom 42%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (href: string) => {
    const id = href.replace('#', '');
    setActiveSection(id);
    if (id === 'education') {
      setAboutTab('education');
    }
    const el = document.getElementById(id);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForContact = (serviceLabel: string) => {
    setContactService(serviceLabel);
    handleNavigate('#contact');
  };

  const handleRequestSimilar = (project: ProjectItem) => {
    setSelectedProject(null);
    const serviceMap: Record<ProjectItem['category'], string> = {
      'Product & Tech': 'Commercial Poster',
      'Food & Lifestyle': 'Food / Social Ad',
      'Travel & Fashion': 'Travel / Print Flyer',
    };
    handleSelectServiceForContact(serviceMap[project.category]);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#121212] text-[#F5F5F5]">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        <Hero
          onNavigate={handleNavigate}
          onInspectProject={setSelectedProject}
        />
        <MarqueeBanner />
        <Projects
          onInspectProject={setSelectedProject}
          onSelectServiceForContact={handleSelectServiceForContact}
        />
        <Services onSelectServiceForContact={handleSelectServiceForContact} />
        <AboutEducation activeTab={aboutTab} onTabChange={setAboutTab} />
      </main>
      <ContactFooter
        preselectedService={contactService}
        onNavigate={handleNavigate}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import PullCordToggle from './components/PullCordToggle';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DoorsSection from './components/DoorsSection';
import ProjectsCertificates from './components/ProjectsCertificates';
import StoryTimeline from './components/StoryTimeline';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AbilityCardModal from './canvas/AbilityCardModal';

export default function App() {
  // Light Mode (#F4EFEA) as default
  const [isDark, setIsDark] = useState(false);
  const [abilityModalOpen, setAbilityModalOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'projects' | 'certificates'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Unified Portal Transition State
  const [portalInfo, setPortalInfo] = useState(null);
  const portalOverlayRef = useRef(null);
  const portalArchRef = useRef(null);
  const portalTextRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const runPortalTransition = ({ label, title, color, originRect, onSwitch }) => {
    if (portalInfo) return;

    setPortalInfo({ label, title, color: color || '#1E3148' });

    requestAnimationFrame(() => {
      const overlay = portalOverlayRef.current;
      const arch = portalArchRef.current;
      const textEl = portalTextRef.current;

      if (!overlay || !arch) {
        onSwitch();
        setPortalInfo(null);
        return;
      }

      if (originRect) {
        gsap.set(arch, {
          left: originRect.left,
          top: originRect.top,
          width: originRect.width,
          height: originRect.height,
          xPercent: 0,
          yPercent: 0,
          scale: 1,
          opacity: 0,
        });
      } else {
        gsap.set(arch, {
          left: '50%',
          top: '50%',
          width: 220,
          height: 310,
          xPercent: -50,
          yPercent: -50,
          scale: 0.45,
          opacity: 0,
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setPortalInfo(null);
        },
      });

      tl.to(overlay, { opacity: 1, duration: 0.22, ease: 'power1.out' }, 0)
        .to(arch, { opacity: 1, scale: 12, duration: 0.6, ease: 'power3.in' }, 0.06)
        .fromTo(
          textEl,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' },
          0.16
        )
        .add(() => {
          onSwitch();
        })
        .to(overlay, { opacity: 0, duration: 0.42, ease: 'power2.out' }, '+=0.08');
    });
  };

  const handleNavigate = (target, options = {}) => {
    setIsMobileMenuOpen(false);

    if (target === 'projects' || target === 'certificates') {
      const nextFilter = target === 'projects' ? options.filter || 'All' : projectFilter;
      const isAlreadyOnSamePage = currentPage === target && !options.originRect && !options.filter;
      if (isAlreadyOnSamePage) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      runPortalTransition({
        label: options.chamberLabel || 'Entering Gallery',
        title: options.title || (target === 'certificates' ? 'Certificates' : 'Projects'),
        color: options.color || (target === 'certificates' ? '#9B5228' : '#1E3148'),
        originRect: options.originRect || null,
        onSwitch: () => {
          if (target === 'projects') {
            setProjectFilter(nextFilter);
          }
          setCurrentPage(target);
          window.scrollTo({ top: 0, behavior: 'auto' });
        },
      });
      return;
    }

    // Returning to Home or a Home Section
    const sectionSelector = target === 'home' ? '#home' : target;
    if (currentPage !== 'home') {
      runPortalTransition({
        label: 'Returning',
        title: 'Main Portfolio',
        color: '#3E273B',
        onSwitch: () => {
          setCurrentPage('home');
          requestAnimationFrame(() => {
            if (sectionSelector === '#home') {
              window.scrollTo({ top: 0, behavior: 'auto' });
            } else {
              document.querySelector(sectionSelector)?.scrollIntoView({ behavior: 'auto', block: 'start' });
            }
          });
        },
      });
    } else if (sectionSelector === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.querySelector(sectionSelector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDoorSelect = (door, originRect = null) => {
    if (door.targetSection === 'certificates') {
      handleNavigate('certificates', {
        originRect,
        chamberLabel: `Entering Chamber ${door.plateNumber}`,
        title: door.title,
        color: door.color,
      });
    } else {
      handleNavigate('projects', {
        filter: door.filterKey || 'All',
        originRect,
        chamberLabel: `Entering Chamber ${door.plateNumber}`,
        title: door.title,
        color: door.color,
      });
    }
  };

  return (
    <div className="min-h-screen paper-texture transition-colors duration-300">
      {/* Tactile Pull-Cord Theme Switch */}
      <PullCordToggle
        isDark={isDark}
        onToggle={() => setIsDark((prev) => !prev)}
        hiddenByMenu={isMobileMenuOpen}
      />

      {/* Header Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isMenuOpen={isMobileMenuOpen}
        onMenuOpenChange={setIsMobileMenuOpen}
      />

      {/* Main Content */}
      <main>
        {currentPage === 'home' ? (
          <>
            <Hero
              onOpenAbilityCard={() => setAbilityModalOpen(true)}
              onNavigatePage={(page) => handleNavigate(page)}
            />
            <DoorsSection onSelectDoor={handleDoorSelect} />
            <StoryTimeline />
            <ContactSection />
          </>
        ) : (
          <ProjectsCertificates
            activeFilter={projectFilter}
            onFilterChange={setProjectFilter}
            initialSection={currentPage}
            onBackHome={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onSelectCategory={handleDoorSelect} onNavigate={handleNavigate} />

      {/* Fullscreen 3D Collectible Ability Card Modal */}
      <AbilityCardModal
        isOpen={abilityModalOpen}
        onClose={() => setAbilityModalOpen(false)}
      />

      {/* Unified Portal Transition Overlay */}
      {portalInfo && (
        <div
          ref={portalOverlayRef}
          className="fixed inset-0 z-[90] pointer-events-none opacity-0 overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: 'rgba(18, 15, 12, 0.72)' }}
          aria-hidden="true"
        >
          <div
            ref={portalArchRef}
            className="fixed rounded-t-full shadow-[0_0_80px_rgba(253,224,141,0.9)]"
            style={{
              transformOrigin: 'center center',
              background: `radial-gradient(circle, #FFF7E0 0%, #E7C87D 35%, ${portalInfo.color} 90%)`,
            }}
          />

          <div
            ref={portalTextRef}
            className="relative z-10 text-center px-6 py-4 rounded-2xl bg-[#141210]/75 backdrop-blur-md border border-[#C8A45D]/40"
          >
            <span className="block font-mono text-[11px] uppercase tracking-[0.28em] text-[#D4AF37]">
              {portalInfo.label}
            </span>
            <span className="block font-sans font-bold text-3xl sm:text-4xl text-[#F4EFEA] mt-1">
              {portalInfo.title}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

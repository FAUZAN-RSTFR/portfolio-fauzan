import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import SpiralNotepad3D from '../canvas/SpiralNotepad3D';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenAbilityCard, onNavigatePage }) {
  const sectionRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const { personalInfo, roles } = portfolioData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [cursorSpot, setCursorSpot] = useState({ x: 0, y: 0, active: false });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [roles.length]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCycleRole = () => {
    setRoleIndex((prev) => (prev + 1) % roles.length);
  };

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePortraitMove = (e) => {
    const el = portraitWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCursorSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handlePortraitLeave = () => {
    setCursorSpot((prev) => ({ ...prev, active: false }));
  };

  const formattedIndex = `${String(roleIndex + 1).padStart(2, '0')} / ${String(roles.length).padStart(2, '0')}`;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-8"
    >
      <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-6">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-7">
          {/* Status Label */}
          <div className="hero-reveal inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-xs font-mono text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{personalInfo.statusLabel}</span>
          </div>

          {/* Display Greeting */}
          <div className="hero-reveal space-y-1">
            <h1 className="font-serif font-bold text-5xl sm:text-6xl xl:text-7xl tracking-tight text-[var(--text-primary)] leading-[1.03]">
              Hi, I&apos;m {personalInfo.shortName}.
            </h1>
            <p className="font-serif font-medium text-3xl sm:text-4xl xl:text-5xl text-[var(--text-secondary)]">
              I am a
            </p>
          </div>

          {/* 3D WebGL Flipping Spiral Notepad Card */}
          <div className="hero-reveal max-w-md pt-1">
            <SpiralNotepad3D
              role={roles[roleIndex]}
              location={personalInfo.location}
              indexText={formattedIndex}
              onFlip={handleCycleRole}
            />
          </div>

          {/* CTA Pill Buttons */}
          <div className="hero-reveal flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold text-sm hover:opacity-90 transition-all shadow-md"
            >
              <span>Hire me</span>
              <span className="h-8 w-8 rounded-full bg-[var(--bg-primary)] text-[var(--text-primary)] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigatePage?.('projects')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-subtle)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
            >
              <span>See my work</span>
            </button>
          </div>
        </div>

        {/* Right Column: Monochrome Portrait with Cursor-Localized Color Reveal + Floating Pill */}
        <div className="hero-reveal lg:col-span-5 relative flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[360px] flex flex-col items-center">
            {/* Soft radial halo behind portrait */}
            <div
              className="absolute inset-6 rounded-full blur-3xl opacity-30 pointer-events-none"
              style={{
                background: 'radial-gradient(circle, var(--accent-gold) 0%, transparent 70%)',
              }}
            />

            <div
              ref={portraitWrapRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              className="relative z-10 w-full cursor-crosshair select-none"
            >
              {/* Base Monochrome Portrait */}
              <img
                src={personalInfo.portraitMono}
                alt={personalInfo.name}
                className="w-full h-auto object-contain grayscale drop-shadow-[0_22px_35px_rgba(0,0,0,0.18)] pointer-events-none"
              />

              {/* Color Portrait revealed only around the cursor */}
              <img
                src={personalInfo.portraitColor}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none transition-opacity duration-200"
                style={{
                  opacity: cursorSpot.active ? 1 : 0,
                  maskImage: `radial-gradient(circle 115px at ${cursorSpot.x}px ${cursorSpot.y}px, #000 35%, transparent 100%)`,
                  WebkitMaskImage: `radial-gradient(circle 115px at ${cursorSpot.x}px ${cursorSpot.y}px, #000 35%, transparent 100%)`,
                }}
              />
            </div>

            {/* Floating Ability Card Pill Button */}
            <button
              type="button"
              onClick={onOpenAbilityCard}
              className="relative z-20 -mt-7 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#141414] dark:bg-[#F2EFE9] text-[#F4EFEA] dark:text-[#121212] font-mono text-xs uppercase tracking-[0.16em] font-semibold shadow-[0_14px_30px_rgba(0,0,0,0.28)] border border-[#C8A45D]/60 hover:scale-105 transition-transform"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>My ability card</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Micro Labels Row */}
      <div className="hero-reveal pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
        <span>AVAILABLE FOR WORK</span>
        <span>{personalInfo.remoteBadge}</span>
        <button
          type="button"
          onClick={() => scrollTo('#doors')}
          className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}

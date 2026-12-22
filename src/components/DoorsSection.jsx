import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function DoorsSection({ onSelectDoor }) {
  const sectionRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mobileScrollIndex, setMobileScrollIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.arch-door-item', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Mobile / small screen scroll-linked active door effect
      const mm = gsap.matchMedia();
      mm.add('(max-width: 1023px)', () => {
        const cards = gsap.utils.toArray('.arch-door-item');
        cards.forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => setMobileScrollIndex(idx),
            onEnterBack: () => setMobileScrollIndex(idx),
            onLeaveBack: () => {
              if (idx === 0) setMobileScrollIndex(null);
            },
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getDoorItems = (door) => {
    if (door.targetSection === 'certificates') {
      return portfolioData.certificates.map((c) => ({
        id: c.id,
        title: c.title,
        meta: c.year,
      }));
    }
    return portfolioData.projects
      .filter((p) => p.category === door.filterKey)
      .map((p) => ({
        id: p.id,
        title: p.title,
        meta: p.year,
      }));
  };

  const handleDoorClick = (door, e) => {
    const frameEl = e.currentTarget.querySelector('.door-frame-box');
    const rect = frameEl?.getBoundingClientRect() || null;
    setHoveredIndex(null);
    onSelectDoor(door, rect);
  };

  const activeMobileDoor =
    mobileScrollIndex !== null
      ? portfolioData.doorCategories[mobileScrollIndex]
      : portfolioData.doorCategories[0];

  // Index pintu yang sedang aktif (prioritas hover desktop, fallback scroll mobile)
  const activeDoorIndex =
    hoveredIndex !== null ? hoveredIndex : isMobile ? mobileScrollIndex : null;

  return (
    <section
      id="doors"
      ref={sectionRef}
      className="relative pt-24 md:pt-32 pb-16 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-16">
        <span className="font-mono text-xs uppercase tracking-[0.26em] text-[var(--accent-gold)]">
          Curated Chambers
        </span>
        <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-[var(--text-primary)] mt-3 leading-tight tracking-tight">
          Magic happens behind the doors
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)]">
          Arahkan kursor (atau gulir di layar kecil) untuk mengintip daftar karya di balik setiap pintu, lalu klik untuk masuk.
        </p>
      </div>

      {/* Mobile / Small Screen Sticky Chamber Indicator */}
      <div className="lg:hidden sticky top-20 z-30 mb-6 px-4 py-3 rounded-2xl bg-[var(--bg-primary)]/92 backdrop-blur-md border border-[var(--border-subtle)] flex items-center justify-between shadow-sm">
        <div>
          <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">
            Chamber {activeMobileDoor.plateNumber} / 0{portfolioData.doorCategories.length}
          </span>
          <span className="font-sans font-bold text-base text-[var(--text-primary)]">
            {activeMobileDoor.title}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
          {activeMobileDoor.subtitle}
        </span>
      </div>

      {/* Architectural Wall + Flexible Centered Arched Editorial Doors + Floor Corner */}
      <div className="relative rounded-t-3xl pt-10 px-4 sm:px-8 bg-[var(--bg-elevated)]/35 border-t border-x border-[var(--border-subtle)]">
        {/* Subtle vertical architectural wall lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25 rounded-t-3xl"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--border-subtle) 1px, transparent 1px)',
            backgroundSize: '120px 100%',
          }}
          aria-hidden="true"
        />

        {/* Flexible Centered Arched Editorial Doors */}
        <div
          className="relative z-10 flex flex-wrap justify-center items-start gap-10 sm:gap-12 lg:gap-6 xl:gap-10"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {portfolioData.doorCategories.map((door, idx) => {
            const isHovered = hoveredIndex === idx;
            const isMobileActive = isMobile && mobileScrollIndex === idx;
            const isOpen = isHovered || (hoveredIndex === null && isMobileActive);
            const isDimmed = activeDoorIndex !== null && activeDoorIndex !== idx;
            const itemsInside = getDoorItems(door);
            const previewItems = itemsInside.slice(0, 2);
            const remainingCount = itemsInside.length - previewItems.length;
            const totalDoors = portfolioData.doorCategories.length;
            const showOnLeft = totalDoors > 1 && idx >= Math.ceil(totalDoors / 2);

            // Logika geser khusus mode laptop (lg) hanya untuk pintu yang TIDAK di-hover
            let desktopShiftClass = 'lg:translate-x-0';
            if (hoveredIndex !== null && !isHovered) {
              const hoveredOpensLeft =
                totalDoors > 1 && hoveredIndex >= Math.ceil(totalDoors / 2);

              if (!hoveredOpensLeft && idx > hoveredIndex) {
                desktopShiftClass = 'lg:translate-x-36';
              } else if (hoveredOpensLeft && idx < hoveredIndex) {
                desktopShiftClass = 'lg:-translate-x-36';
              }
            }

            return (
              <div
                key={door.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                className={`arch-door-item relative flex flex-col items-center w-full sm:w-[250px] lg:w-[225px] xl:w-[250px] transition-all duration-500 ease-out ${desktopShiftClass} ${
                  isOpen
                    ? 'z-30 opacity-100 blur-0 lg:scale-[1.02]'
                    : isDimmed
                      ? 'z-10 opacity-35 blur-[3px] scale-[0.98]'
                      : 'z-10 opacity-100 blur-0'
                }`}
              >
                <button
                  type="button"
                  onClick={(e) => handleDoorClick(door, e)}
                  className="group relative flex flex-col items-center w-full focus:outline-none"
                >
                  {/* Outer Arch Door Frame */}
                  <div className="door-frame-box door-perspective relative w-full max-w-[250px] h-[350px] rounded-t-full p-2.5 bg-[#2A231D]/20 dark:bg-black/60 border border-[var(--border-subtle)] shadow-inner overflow-hidden">
                    {/* Warm interior light revealed behind swinging door */}
                    <div
                      className={`absolute inset-2 rounded-t-full transition-opacity duration-500 ${
                        isOpen ? 'opacity-100' : 'opacity-25 group-hover:opacity-100'
                      }`}
                      style={{
                        background:
                          'radial-gradient(circle at 72% 45%, rgba(253, 224, 141, 0.95) 0%, rgba(212, 175, 55, 0.45) 45%, rgba(28, 22, 16, 0.92) 95%)',
                      }}
                    />

                    {/* Swinging Door Leaf */}
                    <div
                      className="door-leaf relative z-10 w-full h-full rounded-t-full door-grooves border border-black/25 shadow-2xl flex flex-col items-center justify-center px-5"
                      style={{
                        backgroundColor: door.color,
                        transform: isOpen ? 'rotateY(-28deg)' : undefined,
                      }}
                    >
                      {/* Inner arch molding */}
                      <div className="absolute inset-3 rounded-t-full border border-white/15 pointer-events-none" />

                      {/* Brass Nameplate in Center */}
                      <div className="relative z-10 w-full max-w-[160px] py-3 px-3 rounded-md bg-gradient-to-br from-[#E2C275] via-[#C8A45D] to-[#8C6D3F] border border-[#F5E1A4]/60 shadow-md text-center">
                        <span className="block font-mono text-[9px] tracking-[0.24em] text-[#2A1F0D]/80 uppercase">
                          Chamber {door.plateNumber}
                        </span>
                        <span className="block font-sans font-bold text-base text-[#1A1308] leading-tight mt-0.5">
                          {door.title}
                        </span>
                      </div>

                      <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                        {door.subtitle}
                      </span>

                      {/* Brass Doorknob + Keyhole on right */}
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5">
                        <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#F3D999] to-[#8C6D3F] border border-black/30 shadow" />
                        <div className="w-2 h-3.5 rounded-sm bg-[#8C6D3F] border border-black/30 flex items-center justify-center">
                          <div className="w-0.5 h-1.5 bg-[#1A1308] rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Individual Floor Threshold on Mobile so door always looks grounded */}
                  <div
                    className="lg:hidden w-full max-w-[274px] h-2.5 rounded-full bg-[#D7CEC3] dark:bg-[#1E1C1A] border border-[var(--border-subtle)] shadow-sm"
                    aria-hidden="true"
                  />
                </button>

                {/* Smooth Animated Detail Panel (Slides down BELOW door on Mobile, Side Popover on Desktop) */}
                <div
                  className={`w-full max-w-[260px] lg:max-w-none lg:w-[270px] grid transition-all duration-300 ease-out lg:block lg:absolute lg:top-1/2 lg:-translate-y-1/2 z-40 pointer-events-none ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100 mt-3 lg:mt-0'
                      : 'grid-rows-[0fr] opacity-0 mt-0'
                  } ${
                    isHovered ? 'lg:opacity-100' : 'lg:opacity-0'
                  } ${
                    showOnLeft
                      ? 'lg:right-[calc(100%+16px)]'
                      : 'lg:left-[calc(100%+16px)]'
                  }`}
                >
                  <div className="overflow-hidden lg:overflow-visible">
                    <div className="rounded-2xl border border-[var(--accent-gold)]/60 bg-[var(--bg-primary)]/95 backdrop-blur-xl p-4 lg:p-5 shadow-xl lg:shadow-2xl">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent-gold)] pb-2 border-b border-[var(--border-subtle)]">
                        <span>Inside Chamber {door.plateNumber}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>

                      <p className="font-sans font-bold text-sm lg:text-base text-[var(--text-primary)] mt-2">
                        {door.title}
                      </p>

                      <ul className="mt-2.5 space-y-1.5 lg:space-y-2">
                        {previewItems.map((item, i) => (
                          <li
                            key={item.id}
                            className="flex items-start justify-between gap-2 text-xs text-[var(--text-primary)] bg-[var(--bg-elevated)]/60 px-2.5 py-1.5 lg:px-3 lg:py-2 rounded-xl border border-[var(--border-subtle)]"
                          >
                            <span className="font-medium leading-snug">
                              <span className="font-mono text-[10px] text-[var(--accent-gold)] mr-1.5">
                                0{i + 1}.
                              </span>
                              {item.title}
                            </span>
                            <span className="font-mono text-[10px] text-[var(--text-secondary)] shrink-0">
                              {item.meta}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {remainingCount > 0 && (
                        <p className="mt-2 font-mono text-[10px] text-[var(--accent-gold)]">
                          +{remainingCount} lainnya di dalam
                        </p>
                      )}

                      <p className="mt-2.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                        Klik pintu untuk masuk →
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Wall Baseboard (Plin) + Floor Corner (Siku Lantai) */}
        <div className="relative z-10 -mx-4 sm:-mx-8 mt-6 lg:mt-0" aria-hidden="true">
          <div className="h-3.5 w-full bg-[#D7CEC3] dark:bg-[#1E1C1A] border-y border-[var(--border-subtle)] shadow-sm" />
          <div
            className="h-4 w-full"
            style={{
              background:
                'linear-gradient(to bottom, rgba(0, 0, 0, 0.16) 0%, rgba(0, 0, 0, 0) 100%)',
            }}
          />
          <div
            className="relative h-16 sm:h-20 w-full overflow-hidden"
            style={{
              background:
                'linear-gradient(to bottom, var(--bg-elevated) 0%, var(--bg-primary) 100%)',
              clipPath: 'polygon(3% 0%, 97% 0%, 100% 100%, 0% 100%)',
            }}
          >
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to right, transparent 0px, transparent 110px, var(--border-subtle) 110px, var(--border-subtle) 111px)',
              }}
            />
            <div className="absolute top-1/2 inset-x-0 h-[1px] bg-[var(--border-subtle)] opacity-45" />
          </div>
        </div>
      </div>
    </section>
  );
}
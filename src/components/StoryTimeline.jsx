import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function StoryTimeline() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { timeline } = portfolioData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".timeline-entry");
      items.forEach((item, idx) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 52%",
          end: "bottom 48%",
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = timeline[activeIndex] || timeline[0];
  const counterText = `${String(activeIndex + 1).padStart(2, "0")} / ${String(timeline.length).padStart(2, "0")}`;

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-x-clip border-t border-[var(--border-subtle)]"
    >
      {/* Concentric thin radar / clock dial circles in background */}
      <div
        className="pointer-events-none absolute -left-48 top-1/2 -translate-y-1/2 flex items-center justify-center opacity-35"
        aria-hidden="true"
      >
        <div className="w-[420px] h-[420px] rounded-full border border-[var(--border-subtle)] flex items-center justify-center">
          <div className="w-[310px] h-[310px] rounded-full border border-dashed border-[var(--border-subtle)] flex items-center justify-center">
            <div className="w-[190px] h-[190px] rounded-full border border-[var(--border-subtle)]" />
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Left Sticky Column (works on both mobile and desktop) */}
        <div className="lg:col-span-5 sticky top-20 z-20 bg-[var(--bg-primary)]/92 backdrop-blur-md py-4 lg:py-0 lg:bg-transparent lg:backdrop-blur-none lg:top-28 space-y-3 lg:space-y-5 border-b border-[var(--border-subtle)] lg:border-b-0">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>My story</span>
          </div>

          <h2 className="font-serif font-bold text-4xl sm:text-5xl text-[var(--text-primary)] leading-tight">
            Let&apos;s go back in time.
          </h2>

          {/* Giant Dynamic Year */}
          <div className="pt-1 lg:pt-4 flex lg:block items-baseline justify-between gap-4">
            <div
              key={current.year}
              className="font-serif font-bold text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tighter text-[var(--text-primary)] leading-none transition-all duration-300"
            >
              {current.year}
            </div>

            <div className="lg:mt-4 flex items-center gap-4 lg:justify-between lg:max-w-xs lg:border-t lg:border-[var(--border-subtle)] lg:pt-3 font-mono text-xs text-[var(--text-secondary)]">
              <span className="hidden sm:inline">{current.period}</span>
              <span className="text-[var(--accent-gold)] font-semibold">
                {counterText}
              </span>
            </div>
          </div>
        </div>

        {/* Right Vertical Timeline */}
        <div className="lg:col-span-7 relative pl-8 sm:pl-10 border-l border-[var(--border-subtle)] space-y-12">
          {timeline.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={`${item.year}-${item.title}`}
                className={`timeline-entry relative p-6 sm:p-8 rounded-3xl border transition-all duration-300 ${
                  isActive
                    ? "border-[var(--accent-gold)] bg-[var(--bg-card)] shadow-lg"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)]/60 opacity-80"
                }`}
              >
                {/* Glowing green indicator dot */}
                <span
                  className={`absolute -left-[41px] sm:-left-[49px] top-8 h-4 w-4 rounded-full border-2 border-[var(--bg-primary)] transition-all ${
                    isActive
                      ? "bg-emerald-500 shadow-[0_0_14px_rgba(16,185,129,0.8)] scale-110"
                      : "bg-[var(--text-secondary)]/40"
                  }`}
                />

                {/* <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--accent-gold)]">
                  <span>{item.period}</span>
                  <span>{item.year}</span>
                </div> */}

                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--accent-gold)]">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.type && (
                      <span className="px-2.5 py-0.5 rounded-full border border-[var(--accent-gold)]/40 bg-[var(--accent-gold)]/10 text-[10px] uppercase tracking-wider">
                        {item.type}
                      </span>
                    )}
                    <span>{item.period}</span>
                  </div>
                  <span>{item.year}</span>
                </div>

                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[var(--text-primary)] mt-2">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-[var(--text-secondary)] mt-1">
                  {item.organization}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {item.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

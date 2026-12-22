import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Logo from './Logo';
import { portfolioData } from '../data/portfolioData';

export default function Footer({ onSelectCategory, onNavigate }) {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const str = new Intl.DateTimeFormat('en-US', {
          timeZone: portfolioData.personalInfo.timezone || 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setLocalTime(`${str} WIB`);
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNav = (target) => {
    onNavigate?.(target);
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/45">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14">
        {/* 3 Columns: WORK, NAVIGATE, STATUS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-12 border-b border-[var(--border-subtle)]">
          {/* WORK */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] mb-4">
              WORK
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {portfolioData.doorCategories.map((door) => (
                <li key={door.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(door)}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {door.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* NAVIGATE */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] mb-4">
              NAVIGATE
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {[
                { label: 'Home', target: 'home' },
                { label: 'Projects', target: 'projects' },
                { label: 'Certificates', target: 'certificates' },
                { label: 'My Story', target: '#story' },
                { label: 'Contact', target: '#contact' },
              ].map((link) => (
                <li key={link.target}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.target)}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* STATUS */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] mb-4">
              STATUS
            </h4>
            <div className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              <div className="flex items-center gap-2 text-[var(--text-primary)] font-medium">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{portfolioData.personalInfo.availability}</span>
              </div>
              <p className="font-mono text-xs">Local time: {localTime}</p>
              <p className="font-mono text-xs">{portfolioData.personalInfo.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <Logo size={34} showWordmark />

          <p className="font-mono text-xs text-[var(--text-secondary)] text-center">
            © {new Date().getFullYear()} {portfolioData.personalInfo.name}. Crafted with care.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-subtle)] font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

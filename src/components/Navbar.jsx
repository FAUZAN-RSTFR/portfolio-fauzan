import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { label: 'Home', target: 'home' },
  { label: 'Projects', target: 'projects' },
  { label: 'Certificates', target: 'certificates' },
  { label: 'My Story', target: '#story' },
  { label: 'Contact', target: '#contact' },
];

export default function Navbar({ currentPage, onNavigate }) {
  const [timeText, setTimeText] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const tz = portfolioData.personalInfo.timezone || 'Asia/Jakarta';
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
        .format(now)
        .toLowerCase()
        .replace(' ', '');

      const dateStr = new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(now);

      setTimeText(`Local time ${timeStr} • ${dateStr}`);
    };

    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleNav = (e, target) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate?.(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[var(--bg-primary)]/80 border-b border-[var(--border-subtle)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4 pr-16 sm:pr-20">
        {/* Left: Custom Logo */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, 'home')}
          className="focus:outline-none"
          aria-label="Kembali ke atas"
        >
          <Logo size={38} showWordmark />
        </a>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi Utama">
          {navLinks.map((item) => {
            const isActive =
              (item.target === 'projects' && currentPage === 'projects') ||
              (item.target === 'certificates' && currentPage === 'certificates') ||
              (item.target === 'home' && currentPage === 'home');

            return (
              <a
                key={item.target}
                href={item.target.startsWith('#') ? item.target : `#${item.target}`}
                onClick={(e) => handleNav(e, item.target)}
                className={`text-sm font-medium transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[var(--accent-gold)] after:transition-all after:duration-300 ${
                  isActive
                    ? 'text-[var(--text-primary)] after:w-full'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Local Time Capsule & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 font-mono text-[11px] text-[var(--text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{timeText}</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-4 space-y-2">
          {navLinks.map((item) => (
            <a
              key={item.target}
              href={item.target.startsWith('#') ? item.target : `#${item.target}`}
              onClick={(e) => handleNav(e, item.target)}
              className="block py-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 font-mono text-[11px] text-[var(--text-secondary)]">{timeText}</div>
        </div>
      )}
    </header>
  );
}

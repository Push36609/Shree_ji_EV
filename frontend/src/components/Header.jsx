import React, { useRef, useState, useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const NAV = [
  { label: 'Home', id: 'hero' },
  { label: 'Scooters', id: 'scooters' },
  { label: 'Offers', id: 'experience' },
  { label: 'Why Us', id: 'why-us' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Gallery', id: 'gallery' },
];

const Header = ({ scrollTo, theme, setTheme, onAdminOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pressTimer = useRef(null);
  const longPressFired = useRef(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id) => { setOpen(false); scrollTo(id); };

  const startLogoPress = () => {
    longPressFired.current = false;
    window.clearTimeout(pressTimer.current);
    pressTimer.current = window.setTimeout(() => {
      longPressFired.current = true;
      onAdminOpen?.();
    }, 5000);
  };

  const endLogoPress = () => {
    window.clearTimeout(pressTimer.current);
  };

  const handleLogoClick = () => {
    if (longPressFired.current) {
      longPressFired.current = false;
      return;
    }
    go('hero');
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-400
      ${scrolled
        ? 'py-2 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-2xl border-b border-slate-200 dark:border-white/5'
        : 'py-3 border-b border-slate-200/70 dark:border-white/10'}`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-5 flex items-center justify-between">

        <button
          onClick={handleLogoClick}
          onMouseDown={startLogoPress}
          onMouseUp={endLogoPress}
          onMouseLeave={endLogoPress}
          onTouchStart={startLogoPress}
          onTouchEnd={endLogoPress}
          onTouchCancel={endLogoPress}
          className="flex items-center gap-2 sm:gap-2.5 cursor-pointer bg-transparent border-none p-0 text-left"
          aria-label="Shree Ji EV Motors home. Long press for admin."
        >
          <div className="w-[78px] h-[48px] sm:w-[104px] sm:h-[61px] flex-shrink-0">
            <img
              src="/images/shree-ji-ev-logo.png"
              alt="Shree Ji EV Motors"
              className="w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(34,197,94,.22)]"
            />
          </div>
          <span className="flex flex-col leading-none">
            <span
              className="font-space text-lg sm:text-xl font-extrabold tracking-tight text-text dark:text-dark-text"
            >
              Shree Ji
            </span>
            <span
              className="mt-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-cyan-400"
            >
              EV Motors
            </span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV.map(l => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="relative cursor-pointer text-[0.9rem] font-medium transition-colors duration-200 bg-transparent border-none p-0 header-nav-link text-muted dark:text-dark-muted hover:text-text dark:hover:text-dark-text"
            >
              {l.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="theme-toggle hidden md:inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-dark-muted hover:text-brand-indigo hover:border-indigo-200 dark:hover:text-dark-text transition-all cursor-pointer"
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          onClick={() => go('book-ride')}
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white hover:-translate-y-0.5 transition-all duration-300 btn-shine"
          style={isDark
            ? { background: 'linear-gradient(135deg,#00BCD4 0%,#0097A7 100%)', boxShadow: '0 4px 24px rgba(0,188,212,0.40)' }
            : { background: 'linear-gradient(135deg,#6366F1 0%,#8B5CF6 100%)', boxShadow: '0 4px 24px rgba(99,102,241,0.35)' }}
        >
          Book Test Ride
        </button>

        <button
          onClick={() => setOpen(o => !o)}
          className="md:hidden bg-transparent border-none cursor-pointer text-text dark:text-dark-text"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div
          className="md:hidden flex flex-col gap-4 px-8 pt-4 pb-6 backdrop-blur-2xl border-t border-slate-200 dark:border-white/5 bg-void/97 dark:bg-dark-bg/97"
        >
          {NAV.map(l => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="text-left font-medium py-2 border-b bg-transparent border-l-0 border-r-0 border-t-0 cursor-pointer transition-colors text-muted dark:text-dark-muted border-slate-200 dark:border-white/10"
            >
              {l.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="flex items-center justify-between text-left font-medium py-2 border-b bg-transparent border-l-0 border-r-0 border-t-0 cursor-pointer transition-colors text-muted dark:text-dark-muted border-slate-200 dark:border-white/10"
          >
            {isDark ? 'Light mode' : 'Dark mode'}
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            onClick={() => go('book-ride')}
            className="w-full py-3 rounded-xl font-semibold text-white btn-shine transition-all duration-300"
            style={isDark
              ? { background: 'linear-gradient(135deg,#00BCD4 0%,#0097A7 100%)', boxShadow: '0 4px 24px rgba(0,188,212,0.40)' }
              : { background: 'linear-gradient(135deg,#6366F1 0%,#8B5CF6 100%)', boxShadow: '0 4px 24px rgba(99,102,241,0.35)' }}
          >
            Book Test Ride
          </button>
        </div>
      )}
    </nav>
  );
};

export default Header;


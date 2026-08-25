import React, { useState, useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const NAV = [
  { label: 'Home', id: 'hero' },
  { label: 'Scooters', id: 'scooters' },
  { label: 'Experience', id: 'experience' },
  { label: 'Why Us', id: 'why-us' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Gallery', id: 'gallery' },
];

const Header = ({ scrollTo, theme, setTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id) => { setOpen(false); scrollTo(id); };

  /* ── dynamic styles driven by theme ── */
  const ctaStyle = isDark
    ? { background: 'linear-gradient(135deg,#00BCD4 0%,#0097A7 100%)', boxShadow: '0 4px 24px rgba(0,188,212,0.40)' }
    : { background: 'linear-gradient(135deg,#6366F1 0%,#8B5CF6 100%)', boxShadow: '0 4px 24px rgba(99,102,241,0.35)' };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-400 ${scrolled ? 'py-3 bg-[#010206]/80 backdrop-blur-2xl border-b border-white/5' : 'py-5'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">

        {/* ── Logo – background removed via CSS mix-blend-mode ── */}
        <button
          onClick={() => go('hero')}
          className="flex items-center gap-2 sm:gap-2.5 cursor-pointer bg-transparent border-none p-0 text-left"
          aria-label="Shree Ji EV Motors home"
        >
          {/* Wrapper provides the "canvas" colour the blend mode works against */}
          <div
            className="w-[68px] h-[68px] sm:w-[82px] sm:h-[82px] flex-shrink-0 rounded-xl overflow-hidden"
            style={{ background: isDark ? '#081120' : '#F8FAFC' }}
          >
            <img
              src="/images/shree-ji-ev-logo.jpeg"
              alt="Shree Ji EV Motors"
              className="w-full h-full object-cover"
              style={{ mixBlendMode: isDark ? 'screen' : 'multiply' }}
            />
          </div>
          <span className="flex flex-col leading-none">
            <span
              className="font-['Space_Grotesk',sans-serif] text-lg sm:text-xl font-extrabold tracking-tight"
              style={{ color: isDark ? '#F5F7FB' : '#0F172A' }}
            >
              Shree Ji
            </span>
            <span
              className="mt-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em]"
              style={{ color: isDark ? '#24C6DC' : '#059669' }}
            >
              EV Motors
            </span>
          </span>
        </button>

        {/* ── Desktop nav links ── */}
        <div className="hidden md:flex items-center gap-10">
          {NAV.map(l => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="relative cursor-pointer text-[0.9rem] font-medium transition-colors duration-200 bg-transparent border-none p-0 header-nav-link"
              style={{ color: isDark ? '#B7C3D9' : '#475569' }}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* ── Theme toggle ── */}
        <button
          type="button"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="theme-toggle hidden md:inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer"
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* ── CTA button ── */}
        <button
          onClick={() => go('book-ride')}
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden before:absolute before:inset-0 before:bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,0.18)_50%,transparent_60%)] before:-translate-x-full before:transition-transform before:duration-500 hover:before:translate-x-full"
          style={ctaStyle}
        >
          Book Test Ride
        </button>

        {/* ── Mobile hamburger ── */}
        <button
          onClick={() => setOpen(o => !o)}
          className="md:hidden bg-transparent border-none cursor-pointer"
          style={{ color: isDark ? '#F5F7FB' : '#0F172A' }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {open && (
        <div
          className="md:hidden flex flex-col gap-4 px-8 pt-4 pb-6 backdrop-blur-2xl border-t border-white/5"
          style={{ background: isDark ? 'rgba(8,17,32,0.97)' : 'rgba(248,250,252,0.97)' }}
        >
          {NAV.map(l => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="text-left font-medium py-2 border-b bg-transparent border-l-0 border-r-0 border-t-0 cursor-pointer transition-colors"
              style={{
                color: isDark ? '#B7C3D9' : '#475569',
                borderColor: isDark ? 'rgba(255,255,255,0.07)' : '#E2E8F0',
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className="flex items-center justify-between text-left font-medium py-2 border-b bg-transparent border-l-0 border-r-0 border-t-0 cursor-pointer transition-colors"
            style={{
              color: isDark ? '#B7C3D9' : '#475569',
              borderColor: isDark ? 'rgba(255,255,255,0.07)' : '#E2E8F0',
            }}
          >
            {isDark ? 'Light mode' : 'Dark mode'}
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            onClick={() => go('book-ride')}
            className="w-full py-3 rounded-xl font-semibold text-white relative overflow-hidden before:absolute before:inset-0 before:bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,0.18)_50%,transparent_60%)] before:-translate-x-full before:transition-transform before:duration-500 hover:before:translate-x-full transition-all duration-300"
            style={ctaStyle}
          >
            Book Test Ride
          </button>
        </div>
      )}
    </nav>
  );
};

export default Header;

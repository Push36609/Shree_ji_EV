import React, { useRef, useState } from 'react';
import { ArrowDown, Calendar, Rotate3D, Zap } from 'lucide-react';

const Hero = ({ scrollTo }) => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const stageRef = useRef(null);

  const handlePointerMove = (event) => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setPointer({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    });
  };

  return (
    <section id="hero" className="pt-28 sm:pt-32 sm:pb-20 relative overflow-hidden">
      <div className="w-full mx-auto px-1.5 sm:px-3 lg:px-5 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_.55fr] gap-3 sm:gap-5 items-stretch">
          <div className="poster-frame group relative aspect-[1599/816] rounded-2xl sm:rounded-[28px] overflow-hidden border border-white/50 dark:border-white/15 bg-white dark:bg-slate-950 shadow-[0_28px_80px_rgba(15,23,42,.22)] dark:shadow-[0_28px_80px_rgba(0,0,0,.48)]">
            <img src="/images/Paster.jpeg" alt="Shree Ji EV Motors offers and electric scooters" className="w-full h-full object-contain poster-float dark:hidden" />
            <img src="/images/poster-dark.png" alt="Shree Ji EV Motors offers and electric scooters" className="hidden w-full h-full object-contain poster-float dark:block" />
            <div className="absolute inset-0 poster-sheen pointer-events-none" />
            <div className="absolute left-4 top-4 sm:left-6 sm:top-6 inline-flex items-center gap-2 rounded-full px-3 py-2 bg-white/75 dark:bg-slate-950/45 backdrop-blur-xl border border-white/60 dark:border-white/20 text-[10px] sm:text-xs font-bold uppercase tracking-[.15em] text-slate-700 dark:text-cyan-100">
              <Zap size={14} className="text-emerald-500" /> Authorized EV dealer
            </div>
          </div>

          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setPointer({ x: 0, y: 0 })}
            className="scooter-stage rounded-2xl sm:rounded-[28px] min-h-[300px] sm:min-h-[390px] overflow-hidden relative flex flex-col items-center justify-center"
          >
            <div className="absolute top-5 left-5 sm:top-6 sm:left-6 inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[.16em] text-slate-600 dark:text-cyan-200">
              <Rotate3D size={15} className="text-brand-indigo dark:text-cyan-400" /> 360° showcase
            </div>
            <div className="absolute top-5 right-5 sm:top-6 sm:right-6 text-[10px] font-medium text-muted dark:text-dark-muted">Move your cursor</div>
            <div className="scooter-turntable" style={{ '--tilt-x': `${pointer.x * 11}deg`, '--tilt-y': `${pointer.y * -8}deg` }}>
              <img src="/images/ev-scooter-3d.png" alt="3D electric scooter on a display base" className="scooter-model" draggable="false" />
            </div>
            <div className="absolute bottom-5 sm:bottom-6 flex items-center gap-2 rounded-full px-3 py-1.5 bg-white/55 dark:bg-white/[.08] border border-white/65 dark:border-white/15 backdrop-blur-xl text-[10px] sm:text-xs font-medium text-muted dark:text-dark-muted">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Interactive product view
            </div>
          </div>
        </div>

        <div className="glass-panel mt-5 sm:mt-7 rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-emerald-600 dark:text-cyan-300 text-xs font-bold uppercase tracking-[.18em] mb-2">Ride the future</p>
            <h1 className="font-space text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-.045em] leading-tight text-text dark:text-dark-text">A smarter way to own your <span className="text-gradient-light">electric ride.</span></h1>
            <p className="mt-3 text-sm sm:text-base text-muted dark:text-dark-muted leading-7">Explore reliable electric scooters, flexible finance options, and personal guidance from Shree Ji EV Motors.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-indigo to-brand-violet dark:from-cyan-500 dark:to-cyan-700 shadow-indigo-glow hover:-translate-y-1 transition-all duration-300 btn-shine border-none cursor-pointer text-sm" onClick={() => scrollTo('scooters')}>Explore scooters <ArrowDown size={16} /></button>
            <button className="inline-flex justify-center items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-text dark:text-dark-text glass-button hover:-translate-y-1 transition-all duration-300 cursor-pointer text-sm" onClick={() => scrollTo('book-ride')}><Calendar size={16} /> Book a test ride</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

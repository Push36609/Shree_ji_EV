import React from 'react';
import { ArrowRight, Calendar, Zap } from 'lucide-react';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
};

const Hero = () => (
  <section id="hero" className="min-h-[100svh] pt-28 sm:pt-32 pb-16 sm:pb-20 flex items-center relative overflow-hidden">
    <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">

      {/* LEFT — Copy */}
      <div className="flex flex-col z-10">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 w-fit mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] pulse-dot" />
          <span className="text-cyan-400 font-semibold tracking-wide text-xs uppercase">Next-Gen Electric Mobility</span>
        </div>

        <h1 className="font-['Space_Grotesk',sans-serif] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[.98] tracking-[-0.06em] text-white mb-7">
          <span className="hero-line block overflow-hidden"><span>YOUR NEXT</span></span>
          <span className="hero-line block overflow-hidden"><span className="italic bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">RIDING 🏍️🏍️</span></span>
          <span className="hero-line block overflow-hidden"><span>PARTNER.</span></span>
        </h1>

        <p className="font-['Space_Grotesk',sans-serif] text-lg text-slate-400 max-w-xl leading-8 mb-10">
          Smart. Powerful. Zero-emission. Experience instant torque, intelligent navigation,
          and a ride that redefines urban commuting forever.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_4px_24px_rgba(99,102,241,0.35)] hover:shadow-[0_8px_32px_rgba(139,92,246,0.45)] hover:-translate-y-1 transition-all duration-300 relative overflow-hidden before:absolute before:inset-0 before:bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,0.18)_50%,transparent_60%)] before:-translate-x-full before:transition-transform before:duration-500 hover:before:translate-x-full border-none cursor-pointer text-base" onClick={() => scrollTo('scooters')}>
            Explore Models <ArrowRight size={16} />
          </button>
          <button className="inline-flex justify-center items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer text-base" onClick={() => scrollTo('book-ride')}>
            <Calendar size={16} /> Book Free Ride
          </button>
        </div>

        {/* Key stats */}
        <div className="flex flex-wrap gap-8 lg:gap-12 mt-12 pt-10 border-t border-white/10">
          <div className="flex flex-col gap-1">
            <div className="text-3xl font-['Syne',sans-serif] font-bold text-white">195km</div>
            <div className="text-sm text-slate-400 font-medium">True Range</div>
          </div>
          <div className="hidden sm:block w-px h-12 bg-white/10" />
          <div className="flex flex-col gap-1">
            <div className="text-3xl font-['Syne',sans-serif] font-bold text-white">3.3s</div>
            <div className="text-sm text-slate-400 font-medium">0–40 km/h</div>
          </div>
          <div className="hidden sm:block w-px h-12 bg-white/10" />
          <div className="flex flex-col gap-1">
            <div className="text-3xl font-['Syne',sans-serif] font-bold text-white">₹0.15</div>
            <div className="text-sm text-slate-400 font-medium">Per KM Cost</div>
          </div>
        </div>
      </div>

      {/* RIGHT — Image */}
      <div className="relative lg:h-[600px] flex items-center justify-center">
        <div className="relative w-full max-w-[340px] sm:max-w-lg mx-auto before:absolute before:inset-0 before:bg-gradient-to-b before:from-indigo-500/20 before:to-transparent before:rounded-full before:blur-3xl before:-z-10 after:absolute after:inset-10 after:border after:border-white/10 after:rounded-full after:animate-[ringSpin_12s_linear_infinite]">
          <img
            src="/images/scooter_hero.png"
            alt="Electra Electric Scooter"
            className="w-full h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)] hero-float relative z-10"
          />

          {/* Floating badge — top right */}
          <div className="hidden sm:flex absolute top-10 -right-4 lg:-right-12 bg-[#0D1425]/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 items-center gap-4 shadow-[0_20px_40px_rgba(0,0,0,0.5)] z-20 badge-bob">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl bg-indigo-500/20 text-indigo-400">
              <Zap size={18} />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-0.5">Charge Time</div>
              <div className="text-sm font-bold text-white">5 Hours</div>
            </div>
          </div>

          {/* Floating badge — bottom left */}
          <div className="hidden sm:flex absolute bottom-10 -left-4 lg:-left-12 bg-[#0D1425]/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 items-center gap-4 shadow-[0_20px_40px_rgba(0,0,0,0.5)] z-20 badge-bob-delay">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl bg-amber-500/20 text-amber-400">⭐</div>
            <div>
              <div className="text-xs text-slate-400 font-medium mb-0.5">Happy Riders</div>
              <div className="text-sm font-bold text-white">12,000+</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
);

export default Hero;

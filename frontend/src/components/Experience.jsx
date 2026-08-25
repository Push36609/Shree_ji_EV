import React from 'react';
import { Play, Flame, Leaf, Zap } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative bg-[#010206] overflow-hidden">
      <div className="absolute rounded-full blur-[100px] pointer-events-none z-0" style={{ top: '30%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(0, 242, 254, 0.15)', width: '600px', height: '400px' }}></div>
      
      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 className="font-['Syne',sans-serif] text-4xl lg:text-5xl font-extrabold text-white mb-6">EXPERIENCE <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">ELECTRIC</span></h2>
          <p className="text-slate-400 text-lg leading-relaxed">Ditch the petrol pump and feel the lightning-fast response of direct torque electric motors.</p>
        </div>

        <div className="w-full rounded-[32px] overflow-hidden relative min-h-[500px] bg-[#080D1C] border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.6)] reveal-scale">
          {/* Abstract background for experience visual */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/10 flex flex-col justify-end p-8 md:p-12">
            <div className="max-w-3xl">
              <h3 className="font-['Syne',sans-serif] text-3xl md:text-4xl font-bold text-white mb-4">Feel the Surge of Instant Torque</h3>
              <p className="text-slate-300 text-lg mb-10">Designed to thrill. Engineered to perform. Zero lag, absolute silence, infinite excitement.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:border-indigo-500/50 group">
                <Flame className="text-indigo-400 group-hover:text-indigo-300 transition-colors" size={32} />
                <div className="text-3xl font-bold text-white font-['Syne',sans-serif]">3.3s</div>
                <div className="text-sm text-slate-400">0-40 km/h Acceleration</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:border-indigo-500/50 group">
                <Zap className="text-amber-400 group-hover:text-amber-300 transition-colors" size={32} />
                <div className="text-3xl font-bold text-white font-['Syne',sans-serif]">₹0.15</div>
                <div className="text-sm text-slate-400">Running Cost per KM</div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:border-indigo-500/50 group">
                <Leaf className="text-emerald-400 group-hover:text-emerald-300 transition-colors" size={32} />
                <div className="text-3xl font-bold text-white font-['Syne',sans-serif]">100%</div>
                <div className="text-sm text-slate-400">Eco-Friendly Emission</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

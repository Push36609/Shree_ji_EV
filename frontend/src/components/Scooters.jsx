import React, { useState } from 'react';
import { ArrowRight, BatteryCharging, Gauge, ShieldCheck, Timer, Wifi } from 'lucide-react';

const modelDetails = {
  'Scooty S1 Air': { battery: '3 kWh', label: 'Everyday commuter', features: ['Large boot space', 'Comfort ride', 'Connected display'] },
  'Scooty S1 Pro': { battery: '4 kWh', label: 'Performance edition', features: ['Cruise control', 'Navigation', 'Hyper mode'] },
  'Scooty S1 X': { battery: '3 kWh', label: 'Smart city rider', features: ['Digital display', 'LED lighting', 'Home charging'] }
};

const Scooters = ({ scooters, loading, error, onSelectScooter }) => {
  const [expandedId, setExpandedId] = useState(null);
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  if (loading) {
    return (
      <section id="scooters" className="py-24 relative bg-[#05080F]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <div className="loader"></div>
          <p className="text-slate-400">Loading our premium fleet...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="scooters" className="py-24 relative bg-[#05080F]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <p className="text-rose-500 font-medium">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="scooters" className="py-20 sm:py-24 relative bg-[#05080F]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-indigo-500 text-xs font-bold uppercase tracking-[0.18em] mb-3">Find your perfect ride</p>
          <h2 className="font-['Syne',sans-serif] text-4xl lg:text-5xl font-extrabold text-white mb-5">OUR <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">SCOOTERS</span></h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">Compare essential performance details and choose an electric scooter built for your everyday commute.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {scooters.map((scooter) => {
            const details = modelDetails[scooter.name] || { battery: 'Lithium-ion', label: 'Electric mobility', features: ['Connected tech', 'Home charging', 'Roadside support'] };
            const isExpanded = expandedId === scooter.id;
            return (
              <article key={scooter.id} className="light-card scooter-card rounded-3xl overflow-hidden border flex flex-col relative transition-all duration-300 hover:-translate-y-1.5 group">
                <div className="relative aspect-[16/10] bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center px-5 pt-5 overflow-hidden">
                  <div className="absolute top-4 left-4 inline-flex items-center rounded-full bg-white/90 border border-indigo-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm">{details.label}</div>
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center" title="Available for test ride"><span className="w-2 h-2 rounded-full bg-emerald-500"></span></div>
                  <img src={scooter.image_url} alt={scooter.name} className="w-full h-full object-contain drop-shadow-[0_16px_20px_rgba(30,41,59,0.18)] transition-transform duration-500 group-hover:scale-105 relative z-10" />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div><h3 className="font-['Space_Grotesk',sans-serif] text-2xl font-bold tracking-tight text-white">{scooter.name}</h3><p className="text-slate-500 text-xs font-medium mt-1">{details.battery} battery · Home charging</p></div>
                    <div className="text-right shrink-0"><span className="block text-[10px] uppercase tracking-wider font-bold text-slate-500">Ex-showroom</span><span className="block text-xl font-extrabold tracking-tight text-white">{formatPrice(scooter.price)}</span></div>
                  </div>
                  <div className="grid grid-cols-3 rounded-2xl bg-slate-50 border border-slate-200 divide-x divide-slate-200 mb-5">
                    <div className="p-3 text-center"><BatteryCharging size={17} className="text-indigo-500 mx-auto mb-1.5" /><span className="block text-sm font-bold text-slate-900">{scooter.range_km} km</span><span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wide">IDC range</span></div>
                    <div className="p-3 text-center"><Gauge size={17} className="text-violet-500 mx-auto mb-1.5" /><span className="block text-sm font-bold text-slate-900">{scooter.top_speed}</span><span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wide">km/h speed</span></div>
                    <div className="p-3 text-center"><Timer size={17} className="text-cyan-600 mx-auto mb-1.5" /><span className="block text-sm font-bold text-slate-900">{scooter.charging_time}</span><span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wide">charge time</span></div>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{scooter.description}</p>
                  {isExpanded && <div className="rounded-2xl bg-indigo-50/80 border border-indigo-100 px-4 py-3 mb-4"><div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 mb-2"><Wifi size={14} /> Included highlights</div><div className="flex flex-wrap gap-2">{details.features.map((feature) => <span key={feature} className="text-xs text-indigo-700 bg-white border border-indigo-100 rounded-full px-2.5 py-1">{feature}</span>)}</div><div className="flex items-center gap-1.5 text-xs text-slate-500 mt-3"><ShieldCheck size={14} className="text-emerald-500" /> Warranty and roadside assistance available</div></div>}
                  <div className="grid grid-cols-2 gap-3 mt-auto pt-1"><button type="button" onClick={() => setExpandedId(isExpanded ? null : scooter.id)} className="min-h-12 rounded-xl border border-indigo-200 text-indigo-700 bg-white font-semibold text-sm hover:bg-indigo-50 transition-colors cursor-pointer">{isExpanded ? 'Hide details' : 'View details'}</button><button type="button" className="min-h-12 inline-flex justify-center items-center gap-1.5 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-[0_6px_18px_rgba(99,102,241,0.28)] hover:-translate-y-0.5 transition-all cursor-pointer text-sm" onClick={() => onSelectScooter(scooter.id)}>Test ride <ArrowRight size={16} /></button></div>
                  <p className="text-[10px] leading-4 text-slate-400 text-center mt-3">Price may vary by city, registration and applicable offers.</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Scooters;

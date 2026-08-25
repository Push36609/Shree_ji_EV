import React from 'react';
import { Zap, BatteryCharging, ShieldAlert, Wrench } from 'lucide-react';

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: <Zap size={36} />,
      title: '⚡ Fast Charging',
      desc: 'Get up to 50km of range with just 15 minutes of hyper-charging at our network stations.'
    },
    {
      icon: <BatteryCharging size={36} />,
      title: '🔋 Long Range',
      desc: 'Industry-leading battery capacity provides up to 195km of true certified range on a single charge.'
    },
    {
      icon: <ShieldAlert size={36} />,
      title: '🛡 Warranty',
      desc: 'Ride with peace of mind. We offer 8 years or 80,000 km battery and motor warranty standard.'
    },
    {
      icon: <Wrench size={36} />,
      title: '🔧 Service',
      desc: 'Request maintenance via our App and get door-step servicing done by certified technicians within 24 hours.'
    }
  ];

  return (
    <section id="why-us" className="py-24 relative bg-[#010206]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 className="font-['Syne',sans-serif] text-4xl lg:text-5xl font-extrabold text-white mb-6">WHY <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">CHOOSE US</span></h2>
          <p className="text-slate-400 text-lg leading-relaxed">We are not just building electric vehicles; we are re-engineering the entire ownership ecosystem.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-reveal">
          {benefits.map((benefit, idx) => (
            <div key={idx} className={`p-8 rounded-3xl ${idx % 2 ? 'light-card-cyan' : 'light-card-violet'} bg-[#080D1C] border border-white/5 hover:-translate-y-1.5 hover:border-indigo-500/30 transition-all duration-400 relative overflow-hidden group before:absolute before:-top-[70px] before:-right-[70px] before:w-[180px] before:h-[180px] before:rounded-full before:bg-[radial-gradient(circle,rgba(99,102,241,0.3),transparent_70%)] before:opacity-0 before:transition-opacity before:duration-400 hover:before:opacity-100`}>
              <div className="w-16 h-16 rounded-2xl bg-[#0D1425] text-indigo-400 flex items-center justify-center mb-6 transition-all duration-400 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-violet-500 group-hover:text-white group-hover:shadow-[0_8px_24px_rgba(99,102,241,0.4)]">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-['Syne',sans-serif]">{benefit.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

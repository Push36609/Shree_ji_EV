import React from 'react';
import { BatteryCharging, ShieldAlert, Wrench, Zap } from 'lucide-react';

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
    <section id="why-us" className="py-14 sm:py-16 relative bg-void dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-3 sm:px-5">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 reveal">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text mb-4">WHY <span className="text-gradient-light">CHOOSE US</span></h2>
          <p className="text-muted dark:text-dark-muted text-lg leading-relaxed">We are not just building electric vehicles; we are re-engineering the entire ownership ecosystem.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-reveal">
          {benefits.map((benefit, idx) => (
            <div key={idx} className={`p-5 sm:p-6 rounded-3xl ${idx % 2 ? 'light-card-cyan' : 'light-card-violet'} bg-surface dark:bg-dark-surface border border-slate-200/50 dark:border-white/5 hover:-translate-y-1.5 hover:border-brand-indigo/30 dark:hover:border-indigo-500/30 transition-all duration-400 relative overflow-hidden group before:absolute before:-top-[70px] before:-right-[70px] before:w-[180px] before:h-[180px] before:rounded-full before:bg-mesh-indigo before:opacity-0 before:transition-opacity before:duration-400 hover:before:opacity-100`}>
              <div className="w-16 h-16 rounded-2xl bg-deep dark:bg-dark-surface text-brand-indigo dark:text-indigo-400 flex items-center justify-center mb-6 transition-all duration-400 group-hover:bg-gradient-to-br group-hover:from-brand-indigo group-hover:to-brand-violet group-hover:text-white group-hover:shadow-indigo-glow">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-text dark:text-dark-text mb-3 font-display">{benefit.title}</h3>
              <p className="text-muted dark:text-dark-muted leading-relaxed text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;


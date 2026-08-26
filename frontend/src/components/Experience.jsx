import React from 'react';
import { BadgeIndianRupee, CalendarCheck, ShieldCheck, Sparkles } from 'lucide-react';

const offers = [
  {
    icon: <BadgeIndianRupee size={28} />,
    title: 'Easy EMI Plans',
    text: 'Low down-payment options with quick guidance at the showroom.',
  },
  {
    icon: <Sparkles size={28} />,
    title: 'Exchange Bonus',
    text: 'Upgrade from petrol to electric and ask for available exchange benefits.',
  },
  {
    icon: <CalendarCheck size={28} />,
    title: 'Free Test Ride',
    text: 'Book your preferred scooter and slot before visiting the store.',
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Service Support',
    text: 'Local assistance for purchase, charging, service, and warranty queries.',
  },
];

const Experience = ({ scrollTo }) => {
  return (
    <section id="experience" className="relative overflow-hidden bg-void py-14 dark:bg-dark-bg sm:py-16">
      <div className="relative z-10 mx-auto max-w-7xl px-3 sm:px-5">
        <div className="mb-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="reveal">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 dark:text-cyan-300">Limited showroom benefits</p>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-text dark:text-dark-text sm:text-4xl lg:text-5xl">
              Ride electric with <span className="text-gradient-light">more savings</span>
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted dark:text-dark-muted sm:text-lg">
            Make the decision easier with finance help, exchange guidance, free test rides, and after-sales support from Shree Ji EV Motors.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
          <div className="light-card-violet rounded-3xl p-5 sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {offers.map((offer) => (
                <div key={offer.title} className="glass-panel rounded-2xl p-5">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                    {offer.icon}
                  </div>
                  <h3 className="font-display text-xl font-bold text-text dark:text-dark-text">{offer.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted dark:text-dark-muted">{offer.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="light-card-cyan flex flex-col justify-between rounded-3xl p-5 sm:p-7">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-indigo dark:text-cyan-300">Why customers visit</p>
              <h3 className="mt-3 font-display text-3xl font-extrabold text-text dark:text-dark-text">Compare models, offers, and real riding comfort in one visit.</h3>
              <p className="mt-4 text-sm leading-7 text-muted dark:text-dark-muted">
                A scooter is easier to buy when the range, cost, charging, EMI, and service support are clear before payment.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/60 p-4 text-center dark:bg-white/5">
                <span className="block font-display text-2xl font-extrabold text-text dark:text-dark-text">0</span>
                <span className="text-xs text-muted dark:text-dark-muted">Petrol cost</span>
              </div>
              <div className="rounded-2xl bg-white/60 p-4 text-center dark:bg-white/5">
                <span className="block font-display text-2xl font-extrabold text-text dark:text-dark-text">4+</span>
                <span className="text-xs text-muted dark:text-dark-muted">Offer types</span>
              </div>
              <div className="rounded-2xl bg-white/60 p-4 text-center dark:bg-white/5">
                <span className="block font-display text-2xl font-extrabold text-text dark:text-dark-text">1</span>
                <span className="text-xs text-muted dark:text-dark-muted">Easy visit</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollTo?.('book-ride')}
              className="btn-shine mt-6 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-brand-indigo to-brand-violet px-6 py-3.5 text-sm font-bold text-white shadow-indigo-glow"
            >
              Book free test ride
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;


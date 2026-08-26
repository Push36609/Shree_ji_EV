import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BatteryCharging, Calendar, Gauge, IndianRupee, Palette, Timer } from 'lucide-react';

const formatPrice = (price) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(price || 0);

const ScooterDetail = ({ scooter, scooters, onBack, onBookRide, onViewScooter }) => {
  const images = useMemo(() => {
    const list = scooter?.images?.length ? scooter.images : [scooter?.image_url].filter(Boolean);
    return list.slice(0, 5);
  }, [scooter]);
  const [activeImage, setActiveImage] = useState(images[0]);
  const details = scooter?.details || {};
  const suggestions = scooters.filter(item => String(item.id) !== String(scooter?.id)).slice(0, 3);

  useEffect(() => {
    setActiveImage(images[0]);
  }, [images]);

  if (!scooter) {
    return (
      <main className="relative z-10 min-h-screen px-3 py-24 sm:px-5">
        <div className="glass-panel mx-auto max-w-3xl rounded-3xl p-6 text-center">
          <h1 className="font-display text-3xl font-bold text-text dark:text-dark-text">Scooter not found</h1>
          <button type="button" onClick={onBack} className="btn-shine mt-5 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-violet px-6 py-3 font-bold text-white">
            Back to website
          </button>
        </div>
      </main>
    );
  }

  const specs = [
    ['Range', `${scooter.range_km} km`, <BatteryCharging size={20} />],
    ['Top speed', `${scooter.top_speed} km/h`, <Gauge size={20} />],
    ['Charging', scooter.charging_time, <Timer size={20} />],
    ['Price', formatPrice(scooter.price), <IndianRupee size={20} />],
    ['Color', details.color || 'Ask showroom', <Palette size={20} />],
    ['Model year', details.model_year || 'Latest', <Calendar size={20} />],
    ['Variant', details.variant || 'Standard', null],
    ['Battery', details.battery || 'Lithium-ion', null],
    ['Motor power', details.motor_power || 'Available at showroom', null],
    ['Warranty', details.warranty || 'Available at showroom', null],
    ['Brakes', details.brakes || 'Available at showroom', null],
    ['Tyres', details.tyres || 'Available at showroom', null],
  ];

  return (
    <main className="relative z-10 min-h-screen px-3 py-5 text-text dark:text-dark-text sm:px-5">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={onBack} className="glass-button inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold">
            <ArrowLeft size={18} /> Back
          </button>
          <button type="button" onClick={() => onBookRide(scooter.id)} className="btn-shine rounded-xl bg-gradient-to-r from-brand-indigo to-brand-violet px-5 py-3 text-sm font-bold text-white shadow-indigo-glow">
            Book test ride
          </button>
        </div>

        <section className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="light-card rounded-3xl p-4 sm:p-5">
            <div className="flex min-h-[320px] items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-4 dark:bg-scooter-dark">
              <img src={activeImage || scooter.image_url} alt={scooter.name} className="max-h-[520px] w-full object-contain drop-shadow-[0_22px_32px_rgba(15,23,42,.22)]" />
            </div>
            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-5 gap-2">
                {images.map((image, index) => (
                  <button key={image} type="button" onClick={() => setActiveImage(image)} className={`h-20 rounded-2xl border p-1 ${activeImage === image ? 'border-brand-indigo bg-indigo-50 dark:border-cyan-300 dark:bg-cyan-400/10' : 'border-white/60 bg-white/50 dark:border-white/10 dark:bg-white/5'}`}>
                    <img src={image} alt={`${scooter.name} view ${index + 1}`} className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="light-card-violet rounded-3xl p-5 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-indigo dark:text-cyan-300">{details.label || 'Electric scooter'}</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight text-text dark:text-dark-text lg:text-5xl">{scooter.name}</h1>
            <p className="mt-4 text-base leading-7 text-muted dark:text-dark-muted">{details.long_description || scooter.description}</p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {specs.map(([label, value, icon]) => (
                <div key={label} className="glass-panel rounded-2xl p-4">
                  <div className="mb-2 flex items-center gap-2 text-brand-indigo dark:text-cyan-300">{icon}<span className="text-xs font-bold uppercase tracking-wider">{label}</span></div>
                  <p className="font-display text-lg font-bold text-text dark:text-dark-text">{value}</p>
                </div>
              ))}
            </div>

            {details.features?.length > 0 && (
              <div className="mt-6">
                <h2 className="font-display text-xl font-bold">Highlights</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {details.features.map(feature => (
                    <span key={feature} className="rounded-full border border-indigo-100 bg-white/70 px-3 py-1.5 text-xs font-bold text-brand-indigo dark:border-white/10 dark:bg-white/10 dark:text-cyan-200">{feature}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {suggestions.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-4 font-display text-2xl font-bold text-text dark:text-dark-text">More scooter suggestions</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {suggestions.map(item => (
                <button key={item.id} type="button" onClick={() => onViewScooter(item.id)} className="light-card flex items-center gap-4 rounded-3xl p-4 text-left">
                  <img src={(item.images && item.images[0]) || item.image_url} alt={item.name} className="h-24 w-28 rounded-2xl object-contain" />
                  <div>
                    <p className="font-display text-xl font-bold">{item.name}</p>
                    <p className="mt-1 text-sm text-muted dark:text-dark-muted">{formatPrice(item.price)} | {item.range_km} km</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default ScooterDetail;

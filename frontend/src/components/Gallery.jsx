import React from 'react';

const Gallery = ({ adminImages = [] }) => {
  const defaultImages = [
    {
      url: '/images/scooter_hero.png',
      title: 'Neon Ride',
      category: 'Futuristic'
    },
    {
      url: '/images/scooter_s1_pro.png',
      title: 'S1 Pro Performance',
      category: 'Performance'
    },
    {
      url: '/images/scooter_s1_air.png',
      title: 'S1 Air Design',
      category: 'Commuter'
    },
    {
      url: '/images/scooter_s1_x.png',
      title: 'S1 X Sleek Profile',
      category: 'Minimal'
    },
    {
      url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80',
      title: 'Digital Cluster console',
      category: 'Technology'
    },
    {
      url: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=600&auto=format&fit=crop&q=80',
      title: 'Premium Alloy Wheels',
      category: 'Design'
    }
  ];
  const images = [...adminImages, ...defaultImages];

  return (
    <section id="gallery" className="py-14 sm:py-16 relative bg-deep dark:bg-dark-surface">
      <div className="max-w-7xl mx-auto px-3 sm:px-5">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 reveal">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text dark:text-dark-text mb-4">THE <span className="text-gradient-light">GALLERY</span></h2>
          <p className="text-muted dark:text-dark-muted text-lg leading-relaxed">A visual walkthrough of our state-of-the-art designs, precision engineering, and rider highlights.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-reveal">
          {images.map((img, idx) => (
            <div key={idx} className="relative rounded-3xl overflow-hidden aspect-square bg-surface dark:bg-dark-surface group border border-slate-200/50 dark:border-white/5 shadow-lg">
              <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/75 to-transparent dark:from-dark-bg dark:via-dark-bg/75 dark:to-transparent flex flex-col justify-end p-5 sm:p-7 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                <span className="text-brand-cyan dark:text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2 transform translate-y-4 transition-transform duration-400 group-hover:translate-y-0">{img.category}</span>
                <h3 className="font-display text-2xl font-bold text-text dark:text-dark-text transform translate-y-4 transition-transform duration-400 delay-75 group-hover:translate-y-0">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;


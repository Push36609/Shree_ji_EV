import React from 'react';

const Gallery = () => {
  const images = [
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

  return (
    <section id="gallery" className="py-24 relative bg-[#05080F]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 className="font-['Syne',sans-serif] text-4xl lg:text-5xl font-extrabold text-white mb-6">THE <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">GALLERY</span></h2>
          <p className="text-slate-400 text-lg leading-relaxed">A visual walkthrough of our state-of-the-art designs, precision engineering, and rider highlights.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-reveal">
          {images.map((img, idx) => (
            <div key={idx} className="relative rounded-3xl overflow-hidden aspect-square bg-[#080D1C] group border border-white/5 shadow-lg">
              <img src={img.url} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/75 to-transparent flex flex-col justify-end p-8 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                <span className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2 transform translate-y-4 transition-transform duration-400 group-hover:translate-y-0">{img.category}</span>
                <h3 className="font-['Syne',sans-serif] text-2xl font-bold text-white transform translate-y-4 transition-transform duration-400 delay-75 group-hover:translate-y-0">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

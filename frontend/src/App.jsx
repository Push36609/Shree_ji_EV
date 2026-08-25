import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Scooters from './components/Scooters';
import Experience from './components/Experience';
import WhyChooseUs from './components/WhyChooseUs';
import BookTestRide from './components/BookTestRide';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [scooters, setScooters] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [selectedScooterId, setSelectedScooterId] = useState('');

  useEffect(() => {
    fetch('/api/scooters')
      .then(r => r.json())
      .then(result => {
        if (result.success) setScooters(result.data);
        else setError(result.message);
      })
      .catch(() => setError('Could not connect to backend.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Global scroll reveal — observes all reveal/stagger elements across all sections
  useEffect(() => {
    const initReveal = () => {
      const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
      const staggerEls = document.querySelectorAll('.stagger-reveal');

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
      );

      const staggerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('stagger-revealed');
              staggerObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 }
      );

      revealEls.forEach(el => revealObserver.observe(el));
      staggerEls.forEach(el => staggerObserver.observe(el));

      return () => {
        revealObserver.disconnect();
        staggerObserver.disconnect();
      };
    };

    // Small delay so all components have finished rendering
    const timer = setTimeout(initReveal, 100);
    return () => clearTimeout(timer);
  }, [loading]); // Re-run after scooters load (renders new elements)

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
  };

  const handleSelectScooter = (id) => {
    setSelectedScooterId(String(id));
    scrollTo('book-ride');
  };

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] text-[#0F172A] font-['Inter',sans-serif] overflow-x-hidden">
      {/* Animated gradient mesh orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="mesh-orb absolute w-[600px] h-[600px] bg-indigo-500 opacity-[0.10] -top-40 -left-36" style={{animationDuration:'25s'}} />
        <div className="mesh-orb absolute w-[500px] h-[500px] bg-violet-500 opacity-[0.08] top-[35%] -right-24" style={{animationDuration:'18s',animationDelay:'-8s'}} />
        <div className="mesh-orb absolute w-[400px] h-[400px] bg-cyan-400 opacity-[0.06] bottom-[12%] left-[22%]" style={{animationDuration:'22s',animationDelay:'-4s'}} />
        <div className="mesh-orb absolute w-[280px] h-[280px] bg-amber-400 opacity-[0.05] bottom-[30%] right-[28%]" style={{animationDuration:'30s',animationDelay:'-15s'}} />
      </div>
      {/* Dot-grid texture */}
      <div className="dot-grid" aria-hidden="true" />

      <Header scrollTo={scrollTo} theme={theme} setTheme={setTheme} />
      <main className="relative z-10">
        <Hero scrollTo={scrollTo} />
        <Scooters scooters={scooters} loading={loading} error={error} onSelectScooter={handleSelectScooter} />
        <Experience />
        <WhyChooseUs />
        <BookTestRide scooters={scooters} selectedScooterId={selectedScooterId} setSelectedScooterId={setSelectedScooterId} />
        <Reviews />
        <Gallery />
      </main>
      <Footer scrollTo={scrollTo} />
    </div>
  );
}

export default App;

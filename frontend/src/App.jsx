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
import AdminPanel from './components/AdminPanel';
import ScooterDetail from './components/ScooterDetail';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [scooters, setScooters] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedScooterId, setSelectedScooterId] = useState('');

  const fetchScooters = () => {
    setLoading(true);
    fetch('/api/scooters')
      .then(r => r.json())
      .then(result => {
        if (result.success) setScooters(result.data);
        else setError(result.message);
      })
      .catch(() => setError('Could not connect to backend.'))
      .finally(() => setLoading(false));
  };

  const fetchGallery = () => {
    fetch('/api/gallery')
      .then(r => r.json())
      .then(result => {
        if (result.success) setGalleryImages(result.data);
      })
      .catch(() => {});
  };

  const fetchReviews = () => {
    fetch('/api/reviews')
      .then(r => r.json())
      .then(result => {
        if (result.success) setReviews(result.data);
      })
      .catch(() => {});
  };

  const fetchBookings = async (password) => {
    if (!password) return;
    const response = await fetch('/api/test-ride', { headers: { 'x-admin-password': password } });
    const result = await response.json();
    if (!result.success) throw new Error(result.message || 'Could not load bookings');
    setBookings(result.data);
  };

  useEffect(() => {
    fetchScooters();
    fetchGallery();
    fetchReviews();
  }, []);

  useEffect(() => {
    const handleRouteChange = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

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

    const timer = setTimeout(initReveal, 100);
    return () => clearTimeout(timer);
  }, [loading]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
  };

  const handleSelectScooter = (id) => {
    setSelectedScooterId(String(id));
    if (currentPath !== '/') {
      navigateTo('/');
      setTimeout(() => scrollTo('book-ride'), 50);
      return;
    }
    scrollTo('book-ride');
  };

  const navigateTo = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewScooter = (id) => {
    navigateTo(`/scooter/${id}`);
  };


  const adminRequest = async (path, password, options = {}) => {
    const response = await fetch(path, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': password,
        ...(options.headers || {}),
      },
    });
    const result = await response.json();
    if (!result.success) throw new Error(result.message || 'Admin request failed');
    return result;
  };

  return (
    <div className="relative min-h-screen bg-void text-text font-sans overflow-x-hidden scrollbar-thin dark:bg-dark-bg dark:text-dark-text">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="mesh-orb absolute w-[600px] h-[600px] bg-brand-indigo opacity-10 -top-40 -left-36 animate-orb-float" style={{animationDuration:'25s'}} />
        <div className="mesh-orb absolute w-[500px] h-[500px] bg-brand-violet opacity-8 top-[35%] -right-24 animate-orb-float" style={{animationDuration:'18s',animationDelay:'-8s'}} />
        <div className="mesh-orb absolute w-[400px] h-[400px] bg-brand-cyan opacity-6 bottom-[12%] left-[22%] animate-orb-float" style={{animationDuration:'22s',animationDelay:'-4s'}} />
        <div className="mesh-orb absolute w-[280px] h-[280px] bg-brand-gold opacity-5 bottom-[30%] right-[28%] animate-orb-float" style={{animationDuration:'30s',animationDelay:'-15s'}} />
      </div>
      <div className="dot-grid" aria-hidden="true" />

      {currentPath === '/admin' ? (
        <AdminPanel
          onClose={() => navigateTo('/')}
          scooters={scooters}
          galleryImages={galleryImages}
          reviews={reviews}
          bookings={bookings}
          theme={theme}
          setTheme={setTheme}
          onAddScooter={async (scooter, password) => {
            await adminRequest('/api/scooters', password, { method: 'POST', body: JSON.stringify(scooter) });
            fetchScooters();
          }}
          onDeleteScooter={async (id, password) => {
            await adminRequest(`/api/scooters/${id}`, password, { method: 'DELETE' });
            fetchScooters();
          }}
          onAddGalleryImages={async (images, password) => {
            await adminRequest('/api/gallery', password, { method: 'POST', body: JSON.stringify({ images }) });
            fetchGallery();
          }}
          onDeleteGalleryImage={async (id, password) => {
            await adminRequest(`/api/gallery/${id}`, password, { method: 'DELETE' });
            fetchGallery();
          }}
          onDeleteReview={async (id, password) => {
            await adminRequest(`/api/reviews/${id}`, password, { method: 'DELETE' });
            fetchReviews();
          }}
          onUpdateBookingStatus={async (id, status, password) => {
            await adminRequest(`/api/test-ride/${id}/status`, password, { method: 'PATCH', body: JSON.stringify({ status }) });
            fetchBookings(password);
          }}
          onAuthenticated={async (password) => {
            await adminRequest('/api/admin/verify', password);
            await fetchBookings(password);
          }}
        />
      ) : currentPath.startsWith('/scooter/') ? (
        <ScooterDetail
          scooter={scooters.find(scooter => String(scooter.id) === currentPath.split('/').pop())}
          scooters={scooters}
          onBack={() => navigateTo('/')}
          onBookRide={handleSelectScooter}
          onViewScooter={viewScooter}
        />
      ) : (
        <>
          <Header scrollTo={scrollTo} theme={theme} setTheme={setTheme} onAdminOpen={() => navigateTo('/admin')} />
          <main className="relative z-10">
            <Hero scrollTo={scrollTo} />
            <Scooters scooters={scooters} loading={loading && scooters.length === 0} error={scooters.length ? null : error} onSelectScooter={handleSelectScooter} onViewScooter={viewScooter} />
            <Experience scrollTo={scrollTo} />
            <WhyChooseUs />
            <BookTestRide scooters={scooters} selectedScooterId={selectedScooterId} setSelectedScooterId={setSelectedScooterId} />
            <Reviews reviews={reviews} setReviews={setReviews} onReviewSaved={fetchReviews} />
            <Gallery adminImages={galleryImages} />
          </main>
          <Footer scrollTo={scrollTo} />
        </>
      )}
    </div>
  );
}

export default App;

import React from 'react';
import { Zap, Phone, Mail, MapPin, MessageSquare } from 'lucide-react';

const Footer = () => {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-[#010206] pt-20 border-t border-white/5 relative z-10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
        {/* Brand column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex items-center gap-2 font-['Syne',sans-serif] font-extrabold text-2xl text-white">
            <Zap className="text-indigo-500" />
            <span>ELECTRA</span>
          </div>
          <p className="text-slate-400 leading-relaxed max-w-sm">
            Re-engineering urban transit with high-performance, smart electric scooters. The future is here, and it is silent.
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-indigo-500 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-indigo-500 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <MessageSquare size={20} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-indigo-500 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="Youtube" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-indigo-500 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                <polygon points="9.7 15 14.5 12 9.7 9" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        {/* Links column */}
        <div>
          <h3 className="font-['Syne',sans-serif] text-lg font-bold text-white mb-6">Quick Links</h3>
          <ul className="flex flex-col gap-4 list-none p-0 m-0">
            <li><button onClick={() => handleScrollTo('hero')} className="text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer inline-flex w-fit bg-transparent border-none p-0">Home</button></li>
            <li><button onClick={() => handleScrollTo('scooters')} className="text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer inline-flex w-fit bg-transparent border-none p-0">Our Scooters</button></li>
            <li><button onClick={() => handleScrollTo('experience')} className="text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer inline-flex w-fit bg-transparent border-none p-0">Experience</button></li>
            <li><button onClick={() => handleScrollTo('why-us')} className="text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer inline-flex w-fit bg-transparent border-none p-0">Why Choose Us</button></li>
            <li><button onClick={() => handleScrollTo('book-ride')} className="text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer inline-flex w-fit bg-transparent border-none p-0">Book Test Ride</button></li>
          </ul>
        </div>

        {/* Contact column */}
        <div>
          <h3 className="font-['Syne',sans-serif] text-lg font-bold text-white mb-6">Contact Us</h3>
          <ul className="flex flex-col gap-5 list-none p-0 m-0">
            <li className="flex items-start gap-4 text-slate-400 leading-relaxed">
              <MapPin size={18} className="text-indigo-400 shrink-0 mt-1" />
              <span>102, Innovation Hub, Tech City, Bangalore, KA - 560001</span>
            </li>
            <li className="flex items-start gap-4 text-slate-400 leading-relaxed">
              <Phone size={18} className="text-indigo-400 shrink-0 mt-1" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-start gap-4 text-slate-400 leading-relaxed">
              <Mail size={18} className="text-indigo-400 shrink-0 mt-1" />
              <span>support@electra.co.in</span>
            </li>
            <li className="flex items-start gap-4 text-slate-400 leading-relaxed">
              <MessageSquare size={18} className="text-indigo-400 shrink-0 mt-1" />
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Electra Electric. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

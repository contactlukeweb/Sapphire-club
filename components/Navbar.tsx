
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? 'glass py-4 shadow-2xl' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2">
          <span className="text-3xl font-serif font-bold tracking-tighter text-amber-500">SAPPHIRE</span>
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
        </a>

        <div className="hidden md:flex items-center gap-12 text-sm font-semibold tracking-widest uppercase">
          <a href="#services" className="hover:text-amber-500 transition-colors">Services</a>
          <a href="#gallery" className="hover:text-amber-500 transition-colors">Experience</a>
          <a href="#events" className="hover:text-amber-500 transition-colors">Events</a>
          <a href="#location" className="hover:text-amber-500 transition-colors">Visit</a>
          <button className="px-6 py-2 border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white transition-all rounded-full">
            VIP Booking
          </button>
        </div>

        <button className="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

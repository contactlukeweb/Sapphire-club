
import React from 'react';

interface HeroProps {
  onBookNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookNow }) => {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video/Image Overlay */}
      <div className="absolute inset-0 bg-slate-950">
        <img 
          src="https://images.unsplash.com/photo-1574091414459-002f231792e9?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          alt="Atmosphere"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold mb-6 tracking-tight animate-fade-in">
          Refinement <br />
          <span className="text-amber-600">Meets Desire</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 font-light mb-12 tracking-wide max-w-2xl mx-auto leading-relaxed">
          The Gold Coast's most exclusive destination for premium nightlife, 
          unmatched entertainment, and elite VIP experiences.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={onBookNow}
            className="w-full sm:w-auto px-12 py-5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-xl shadow-amber-900/20 text-lg uppercase tracking-widest"
          >
            Experience Sapphire
          </button>
          <a 
            href="#services"
            className="w-full sm:w-auto px-12 py-5 border border-white/20 hover:bg-white/10 text-white font-bold rounded-full transition-all text-lg uppercase tracking-widest backdrop-blur-sm"
          >
            View Services
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
        <span className="text-[10px] uppercase tracking-widest">Scroll to Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-amber-500/50 to-transparent"></div>
      </div>
    </div>
  );
};

export default Hero;

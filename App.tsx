
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Events from './components/Events';
import AIConcierge from './components/AIConcierge';
import Footer from './components/Footer';
import Gallery from './components/Gallery';

const App: React.FC = () => {
  const [showAI, setShowAI] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-white">
      <Navbar />
      
      <main>
        <Hero onBookNow={() => setShowAI(true)} />
        
        <section id="services">
          <Services />
        </section>

        <section id="gallery" className="bg-slate-900/50 py-24">
          <Gallery />
        </section>

        <section id="events" className="py-24">
          <Events />
        </section>

        <section id="location" className="py-24 bg-slate-900/50 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-serif mb-8 text-amber-500">Visit Us</h2>
            <p className="text-xl text-slate-400 mb-12">
              Level 2, 123 Orchid Avenue, Surfers Paradise, Gold Coast, QLD 4217
            </p>
            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity duration-500">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14088.12345678!2d153.428!3d-28.00!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b910ffc00000000%3A0x0!2sSurfers%20Paradise%2C%20Gold%20Coast%20QLD!5e0!3m2!1sen!2sau!4v1234567890123" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Floating AI Action Button */}
      <button 
        onClick={() => setShowAI(!showAI)}
        className="fixed bottom-8 right-8 z-50 bg-amber-600 hover:bg-amber-500 text-white p-4 rounded-full shadow-[0_0_20px_rgba(217,119,6,0.5)] transition-all hover:scale-110 active:scale-95 flex items-center gap-2 group"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">Chat with VIP Concierge</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
      </button>

      {/* AI Modal */}
      {showAI && (
        <AIConcierge onClose={() => setShowAI(false)} />
      )}
    </div>
  );
};

export default App;

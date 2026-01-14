
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
        <div className="col-span-1 md:col-span-1">
          <a href="#" className="flex items-center gap-2 mb-8">
            <span className="text-3xl font-serif font-bold tracking-tighter text-amber-500">SAPPHIRE</span>
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
          </a>
          <p className="text-slate-400 leading-relaxed mb-8">
            Setting the standard for luxury nightlife in the heart of the Gold Coast since 2012.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-amber-500 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Navigation</h4>
          <ul className="space-y-4 text-slate-400">
            <li><a href="#" className="hover:text-amber-500 transition-colors">Home</a></li>
            <li><a href="#services" className="hover:text-amber-500 transition-colors">Services</a></li>
            <li><a href="#events" className="hover:text-amber-500 transition-colors">Events</a></li>
            <li><a href="#gallery" className="hover:text-amber-500 transition-colors">Gallery</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Information</h4>
          <ul className="space-y-4 text-slate-400">
            <li><a href="#" className="hover:text-amber-500 transition-colors">VIP Memberships</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Dress Code</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-amber-500 transition-colors">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-8">Contact</h4>
          <ul className="space-y-4 text-slate-400">
            <li className="flex gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>+61 7 5555 8888</span>
            </li>
            <li className="flex gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z"/><path d="m22 7-10 7L2 7"/></svg>
              <span>concierge@sapphiregc.com.au</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-sm">
          &copy; 2024 Sapphire Gold Coast. Must be 18+ to enter. ID Required.
        </p>
        <p className="text-slate-500 text-sm italic">
          Drink Responsibly. Management reserves all rights.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

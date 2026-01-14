
import React from 'react';
import { EVENTS } from '../constants';

const Events: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-4xl font-serif font-bold">Upcoming Events</h2>
        <a href="#" className="text-amber-500 font-semibold border-b border-amber-500/30 hover:border-amber-500 transition-all pb-1">All Events</a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {EVENTS.map((event) => (
          <div key={event.id} className="relative group cursor-pointer overflow-hidden rounded-3xl aspect-[16/9]">
            <img 
              src={event.image} 
              alt={event.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-12 flex flex-col justify-end">
              <span className="text-amber-500 font-semibold mb-2">{event.date}</span>
              <h3 className="text-4xl font-serif font-bold mb-4">{event.title}</h3>
              <p className="text-slate-300 text-lg max-w-md line-clamp-2">{event.description}</p>
              
              <div className="mt-8 transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <button className="bg-white text-slate-950 px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-amber-500 hover:text-white transition-colors">
                  Reserve Tickets
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;

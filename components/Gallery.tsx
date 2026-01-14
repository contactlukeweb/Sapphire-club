
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    'https://picsum.photos/seed/vip1/800/1000',
    'https://picsum.photos/seed/vip2/800/1000',
    'https://picsum.photos/seed/vip3/800/1000',
    'https://picsum.photos/seed/vip4/800/1000',
    'https://picsum.photos/seed/vip5/800/1000',
    'https://picsum.photos/seed/vip6/800/1000',
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Visual Journey</h2>
        <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full"></div>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((src, i) => (
          <div key={i} className="relative overflow-hidden rounded-2xl group">
            <img 
              src={src} 
              alt={`Sapphire Experience ${i + 1}`} 
              className="w-full grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110 cursor-pointer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none p-6 flex items-end">
              <span className="text-amber-500 font-semibold uppercase tracking-widest text-xs">Exclusivity Defined</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;

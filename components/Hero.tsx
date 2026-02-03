import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[80vh] min-h-[600px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=2071")'
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 tracking-wide drop-shadow-lg">
          {BUSINESS_INFO.name}
        </h1>
        <p className="text-xl md:text-2xl font-light mb-8 tracking-wider text-cream/90">
          {BUSINESS_INFO.tagline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#menu" 
            className="px-8 py-3 bg-coffee-600 hover:bg-coffee-700 text-white font-semibold rounded-none border-2 border-transparent transition-all duration-300"
          >
            View Menu
          </a>
          <a 
            href="#info" 
            className="px-8 py-3 bg-transparent hover:bg-white/10 text-white font-semibold rounded-none border-2 border-white transition-all duration-300"
          >
            Visit Us
          </a>
        </div>
        
        <div className="mt-12 flex justify-center items-center gap-4 text-sm font-light text-white/80">
           <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Open Now: 6:00 am - 6:00 pm
           </span>
           <span className="h-4 w-px bg-white/40"></span>
           <span>Serving Fairbanks for {BUSINESS_INFO.yearsInBusiness} Years</span>
        </div>
      </div>
    </div>
  );
};

export default Hero;

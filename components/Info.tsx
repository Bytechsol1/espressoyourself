import React from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO, HOURS } from '../constants';

const Info: React.FC = () => {
  return (
    <section id="info" className="py-20 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Location */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-8 h-8 text-coffee-400" />
              <h3 className="text-2xl font-serif font-bold">Find Us</h3>
            </div>
            <p className="text-lg text-stone-300 leading-relaxed">
              {BUSINESS_INFO.address}
            </p>
            <p className="text-stone-400">Located near Fort Wainwright & Ester</p>
            <a 
              href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address)}`} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-coffee-400 hover:text-coffee-300 mt-4 transition-colors"
            >
              Get Directions <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Hours */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-8 h-8 text-coffee-400" />
              <h3 className="text-2xl font-serif font-bold">Hours</h3>
            </div>
            <div className="space-y-4">
              {HOURS.map((item) => (
                <div key={item.day} className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-stone-300 font-medium">{item.day}</span>
                  <span className="text-coffee-100">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Phone className="w-8 h-8 text-coffee-400" />
              <h3 className="text-2xl font-serif font-bold">Contact</h3>
            </div>
            <p className="text-2xl text-stone-300 font-light">{BUSINESS_INFO.phone}</p>
            <div className="mt-8 p-6 bg-stone-800 rounded-lg">
              <h4 className="font-bold text-coffee-200 mb-2">Claim This Business?</h4>
              <p className="text-stone-400 text-sm mb-4">
                If you are the owner, you can customize this page and manage your business listing.
              </p>
              <button className="text-sm border border-stone-600 px-4 py-2 hover:bg-stone-700 transition-colors rounded">
                Manage Listing
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Info;

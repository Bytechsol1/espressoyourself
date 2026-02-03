import React from 'react';
import { BUSINESS_INFO } from '../constants';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-stone-950 text-stone-400 py-12 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-serif font-bold text-white mb-4">{BUSINESS_INFO.name}</h2>
            <p className="max-w-xs mb-6">
              Serving the best coffee in Fairbanks for over {BUSINESS_INFO.yearsInBusiness} years. 
              Come for the caffeine, stay for the community.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#menu" className="hover:text-white transition-colors">Menu</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#info" className="hover:text-white transition-colors">Location & Hours</a></li>
            </ul>
          </div>

          <div>
             <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Legal</h3>
             <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
             <a href={BUSINESS_INFO.website} target="_blank" rel="noreferrer" className="text-stone-500 hover:text-stone-400">
                Official LocalSearch Profile
             </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

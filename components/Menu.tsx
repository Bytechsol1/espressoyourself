import React, { useState } from 'react';
import { MENU_ITEMS, DUMMY_MENU_ITEMS } from '../constants';
import { MenuItem } from '../types';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Espresso', 'Brewed', 'Tea', 'Pastries'];

  const itemsToUse = MENU_ITEMS && MENU_ITEMS.length > 0 ? MENU_ITEMS : DUMMY_MENU_ITEMS;

  const filteredItems = activeCategory === 'All'
    ? itemsToUse
    : itemsToUse.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-coffee-900 mb-4">Our Menu</h2>
          <div className="h-1 w-20 bg-coffee-600 mx-auto"></div>
          <p className="mt-4 text-coffee-600 italic">Handcrafted beverages and fresh pastries</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 text-sm font-medium transition-all duration-300 rounded-full
                ${activeCategory === category
                  ? 'bg-coffee-700 text-white shadow-md'
                  : 'bg-white text-coffee-800 border border-coffee-200 hover:bg-coffee-50'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item: MenuItem) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-coffee-800 font-bold shadow-sm">
                    {item.price}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-coffee-900">{item.name}</h3>
                  </div>
                  <p className="text-stone-600 text-sm leading-relaxed">{item.description}</p>
                  <div className="mt-4">
                    <span className="inline-block bg-stone-100 text-stone-500 text-xs px-2 py-1 rounded uppercase tracking-wide">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-stone-100 italic text-coffee-600">
            No items available in this category at the moment.
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;

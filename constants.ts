import { MenuItem, Review, BusinessHours } from './types';

export const BUSINESS_INFO = {
  name: "Espresso Yourself",
  tagline: "Fueling Fairbanks for 29 Years",
  phone: "(907) 459-6116",
  address: "1103 College Rd, Fairbanks, AK 99701",
  yearsInBusiness: 29,
  website: "http://espressoyourselfak.localsearch.com",
};

export const HOURS: BusinessHours[] = [
  { day: "Mon - Fri", hours: "6:00 am - 6:00 pm" },
  { day: "Sat", hours: "8:00 am - 6:00 pm" },
  { day: "Sun", hours: "8:00 am - 5:00 pm" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Latte',
    description: 'Rich espresso with steamed milk and a light layer of foam.',
    price: '$4.50',
    category: 'Espresso',
    imageUrl: 'https://images.unsplash.com/photo-1570968992193-6e5c969e5227?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and milk foam.',
    price: '$4.25',
    category: 'Espresso',
    imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '3',
    name: 'Caramel Macchiato',
    description: 'Freshly steamed milk with vanilla-flavored syrup marked with espresso and topped with a caramel drizzle.',
    price: '$5.25',
    category: 'Espresso',
    imageUrl: 'https://images.unsplash.com/photo-1485808191679-5f8c7c8606af?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '4',
    name: 'Alaskan Roast Drip',
    description: 'Our signature house blend, brewed fresh all day.',
    price: '$3.00',
    category: 'Brewed',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '5',
    name: 'Chai Tea Latte',
    description: 'Black tea infused with cinnamon, clove, and other warming spices, combined with steamed milk.',
    price: '$4.75',
    category: 'Tea',
    imageUrl: 'https://images.unsplash.com/photo-1576092762791-2f61f29d79d8?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '6',
    name: 'Blueberry Muffin',
    description: 'Freshly baked muffin bursting with blueberries.',
    price: '$3.50',
    category: 'Pastries',
    imageUrl: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '7',
    name: 'Everything Bagel',
    description: 'Toasted bagel with cream cheese.',
    price: '$3.75',
    category: 'Pastries',
    imageUrl: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=400'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah M.',
    rating: 5,
    text: 'Best coffee in Fairbanks! I stop by every morning on my way to work.',
    date: '2 weeks ago'
  },
  {
    id: '2',
    author: 'John D.',
    rating: 4,
    text: 'Great atmosphere and friendly staff. The mocha is delicious.',
    date: '1 month ago'
  },
  {
    id: '3',
    author: 'Alaska Explorer',
    rating: 5,
    text: 'A hidden gem on College Rd. Definitely espresso yourself here!',
    date: '3 months ago'
  }
];

export const DUMMY_MENU_ITEMS: MenuItem[] = [
  {
    id: 'd1',
    name: 'House Blend Coffee',
    description: 'Our signature medium roast, perfectly balanced and smooth.',
    price: '$2.50',
    category: 'Brewed',
    imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'd2',
    name: 'Authentic Espresso',
    description: 'A concentrated shot of our finest beans with a rich crema.',
    price: '$3.00',
    category: 'Espresso',
    imageUrl: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'd3',
    name: 'Morning Pastry',
    description: 'Freshly baked daily assortment of buttery croissants and muffins.',
    price: '$3.25',
    category: 'Pastries',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400'
  }
];

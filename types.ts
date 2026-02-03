export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Espresso' | 'Brewed' | 'Tea' | 'Pastries';
  imageUrl: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface BusinessHours {
  day: string;
  hours: string;
}

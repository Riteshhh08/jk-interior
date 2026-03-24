export type RoomCategory = 'entrance' | 'hall' | 'bedroom' | 'kitchen';
export type AspectRatio = 'landscape' | 'portrait';

export interface PortfolioItem {
  id: string;
  title: string;
  filename: string;
  category: RoomCategory;
  description: string;
  elements: string[];
  featured: boolean;
  aspectRatio: AspectRatio;
}

export interface Service {
  id: string;
  number: string;
  icon: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  project: string;
  rating: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  projectType: 'full-home' | 'hall' | 'bedroom' | 'kitchen' | 'entrance' | 'other';
  budget: 'under-5l' | '5l-10l' | '10l-20l' | 'above-20l' | 'not-sure';
  message: string;
  honeypot?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

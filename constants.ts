
import { Service, Review, BlogPost, GalleryItem } from './types';

export const BUSINESS_INFO = {
  name: "RUDAHIGWA SMART PLUMBING",
  rating: 5.0,
  reviewCount: 7,
  phone: "0791 848 517",
  whatsapp: "+250791848517",
  address: "250, Kigali",
  plusCode: "3346+9Q Kigali",
  hours: "Open 24 hours",
  email: "rudahigwa.plumbing@gmail.com",
};

export const SERVICES: Service[] = [
  {
    id: 'leak-repair',
    title: 'Leak Repair',
    description: 'Expert detection and fixing of water leaks to prevent damage.',
    icon: 'fa-droplet',
    basePrice: 'RWF 15,000'
  },
  {
    id: 'toilet-installation',
    title: 'Toilet & Bath Services',
    description: 'Installation and repair of toilets, sinks, and bathtubs.',
    icon: 'fa-toilet',
    basePrice: 'RWF 25,000'
  },
  {
    id: 'drain-cleaning',
    title: 'Drain Cleaning',
    description: 'Unclogging and professional cleaning of sewer and drain lines.',
    icon: 'fa-faucet-drip',
    basePrice: 'RWF 20,000'
  },
  {
    id: 'pipe-fitting',
    title: 'Pipe Fitting',
    description: 'Modern piping solutions for residential and commercial buildings.',
    icon: 'fa-toolbox',
    basePrice: 'RWF 30,000'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: "Water Link",
    rating: 5,
    content: "I appreciated that you arrived on time. I called you when the water was leaking and you came immediately. May God bless you.",
    date: "2 months ago",
    source: "Google"
  },
  {
    id: '2',
    author: "HORSE RECORD",
    rating: 5,
    content: "Thank you for supporting me toilet leaks. Excellent professional service.",
    date: "A day ago",
    source: "Google"
  },
  {
    id: '3',
    author: "Duhimbaze Elissa",
    rating: 5,
    content: "Your number one thank you for Good service. Highly recommended plumber in Kigali.",
    date: "A day ago",
    source: "Google"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '5 Signs Your Pipes Need Urgent Attention',
    excerpt: 'Don\'t wait for a flood. Learn how to spot early signs of plumbing failure...',
    date: 'June 12, 2024',
    image: 'https://picsum.photos/seed/plumbing1/800/600'
  },
  {
    id: '2',
    title: 'Maintaining Your Water Heater in Kigali',
    excerpt: 'Tips for keeping your water heater running efficiently in our local climate...',
    date: 'May 28, 2024',
    image: 'https://picsum.photos/seed/plumbing2/800/600'
  }
];

export const GALLERY: GalleryItem[] = [
  { id: 'g1', url: 'https://picsum.photos/seed/bath1/800/800', category: 'Bathroom', title: 'Modern Bathroom Finish' },
  { id: 'g2', url: 'https://picsum.photos/seed/pipe1/800/800', category: 'Emergency', title: 'High Pressure Pipe Repair' },
  { id: 'g3', url: 'https://picsum.photos/seed/kitchen1/800/800', category: 'Kitchen', title: 'Luxury Sink Installation' },
  { id: 'g4', url: 'https://picsum.photos/seed/comm1/800/800', category: 'Commercial', title: 'Office Building Plumbing' },
];

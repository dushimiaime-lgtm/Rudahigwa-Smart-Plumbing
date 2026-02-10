
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  basePrice: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  date: string;
  source: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'Bathroom' | 'Kitchen' | 'Commercial' | 'Emergency';
  title: string;
}

export interface BookingData {
  serviceId: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  details: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  avatar: string;
  phone?: string;
  createdAt: Date;
}

export interface Post {
  id: string;
  userId: string;
  user?: User;
  title: string;
  description: string;
  link?: string;
  image?: string;
  category: string;
  tags: string[];
  area: string;
  city: string;
  urgency: 'today' | '2-3days' | 'thisweek' | 'flexible';
  status: 'active' | 'solved' | 'expired';
  pitchCount: number;
  createdAt: Date;
}

export interface Pitch {
  id: string;
  postId: string;
  userId: string;
  user?: User;
  price: number;
  deliveryTime: '1hour' | 'sameday' | 'tomorrow' | 'pickup';
  message?: string;
  shopName?: string;
  location: {
    area: string;
    address?: string;
    mapsLink?: string;
    lat?: number;
    lng?: number;
  };
  isSeller: boolean;
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  tags: string[];
}

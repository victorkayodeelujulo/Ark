export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  imageUrl: string;
  color?: string;
  size?: string | number;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
}

export interface ChatUser {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text?: string;
  imageUrl?: string;
  timestamp: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  productIds: string[];
}

export interface Genre {
    id: string;
    name: string;
    color: string;
    imageUrl: string;
}

export interface Reel {
  id: string;
  userName: string;
  thumbnailUrl: string;
}

export interface QuickLink {
    id: string;
    title: string;
    imageUrls: string[];
    productIds: string[];
}
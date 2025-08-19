export interface Product {
  id: number;
  name: string;
  imageUrl: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  isHot?: boolean;
  category: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
}

export interface Brand {
    id: number;
    name: string;
    imageUrl: string;
}

export interface Slide {
  id: number;
  imageUrl: string;
  title: string;
  subtitle: string;
}
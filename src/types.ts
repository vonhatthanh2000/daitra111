export type Category = 'Tất cả' | 'Bột Matcha' | 'Trà lá' | 'Trà phối';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  category: Exclude<Category, 'Tất cả'>;
  weight: string;
  image: string;
  badge?: string;
  rating: number;
  reviewCount: number;
  description: string;
  details: string[];
  isFeatured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type Page = 'home' | 'about' | 'contact' | 'cart' | 'product';

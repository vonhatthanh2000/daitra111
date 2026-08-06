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

export type OrderStatus = "Mới" | "Đang xử lý" | "Đang giao" | "Hoàn tất" | "Đã hủy";

export interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  productSummary: string;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export type QuestionStatus = "Chưa trả lời" | "Đã trả lời";

export interface UserQuestion {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: QuestionStatus;
  adminReply: string;
  createdAt: string;
}

export type Page = 'home' | 'about' | 'contact' | 'cart' | 'product';

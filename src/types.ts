export type Category = string;

export interface Product {
  id: string;
  displayOrder: number;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  category: Category;
  weight: string;
  image: string;
  images: string[];
  badge?: string;
  rating: number;
  description: string;
  details: string[];
  isFeatured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = "Mới" | "Đang xử lý" | "Đang giao" | "Hoàn tất" | "Đã hủy";
export type PaymentStatus = "Đã thanh toán" | "Chưa thanh toán";

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  productSummary: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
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

export type ArticleStatus = "draft" | "published";

export interface ArticleContent {
  type: string;
  attrs?: Record<string, unknown>;
  content?: ArticleContent[];
  marks?: Array<{ type: string; attrs?: Record<string, unknown> }>;
  text?: string;
}

export interface ArticleSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  status: ArticleStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Article extends ArticleSummary {
  content: ArticleContent;
}

export type ArticleDraft = Pick<
  Article,
  "title" | "excerpt" | "coverImage" | "content"
>;

export type Page =
  | "home"
  | "about"
  | "contact"
  | "cart"
  | "product"
  | "articles"
  | "article";

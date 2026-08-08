import type { AdminOrder, Product, UserQuestion } from "./types";
import { products as defaultProducts } from "./data/products";

const PRODUCTS_KEY = "dai-tin-admin-products";
const CATEGORIES_KEY = "dai-tin-admin-categories";
const ORDERS_KEY = "dai-tin-admin-orders";
const QUESTIONS_KEY = "dai-tin-admin-questions";

const mockOrders: AdminOrder[] = [
  {
    id: "demo-order-1001",
    orderNumber: "DEMO-1001",
    customerName: "Nguyễn Minh Anh",
    email: "minhanh@example.com",
    phone: "0908123456",
    address: "12 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
    productSummary: "Matcha hạng nghi lễ 30g × 1, Trà Genmaicha 80g × 2",
    items: [
      { productId: "ceremonial-matcha-30g", productName: "Matcha hạng nghi lễ", quantity: 1, unitPrice: 700000 },
      { productId: "genmaicha-80g", productName: "Trà Genmaicha", quantity: 2, unitPrice: 400000 },
    ],
    subtotal: 1500000,
    shipping: 0,
    total: 1500000,
    status: "Mới",
    paymentStatus: "Chưa thanh toán",
    createdAt: "2026-08-08T08:30:00+07:00",
  },
  {
    id: "demo-order-1002",
    orderNumber: "DEMO-1002",
    customerName: "Trần Hoàng Nam",
    email: "hoangnam@example.com",
    phone: "0912345678",
    address: "45 Lý Thường Kiệt, Hải Châu, Đà Nẵng",
    productSummary: "Gyokuro che bóng 50g × 1",
    items: [
      { productId: "gyokuro-50g", productName: "Gyokuro che bóng", quantity: 1, unitPrice: 900000 },
    ],
    subtotal: 900000,
    shipping: 147500,
    total: 1047500,
    status: "Đang giao",
    paymentStatus: "Chưa thanh toán",
    createdAt: "2026-08-06T14:15:00+07:00",
  },
  {
    id: "demo-order-1003",
    orderNumber: "DEMO-1003",
    customerName: "Lê Thu Hà",
    email: "thuha@example.com",
    phone: "0987654321",
    address: "10 Lý Tự Trọng, Cao Lãnh, Đồng Tháp",
    productSummary: "Sencha cao cấp 80g × 2, Hojicha rang 70g × 1",
    items: [
      { productId: "sencha-80g", productName: "Sencha cao cấp", quantity: 2, unitPrice: 550000 },
      { productId: "hojicha-70g", productName: "Hojicha rang", quantity: 1, unitPrice: 350000 },
    ],
    subtotal: 1450000,
    shipping: 0,
    total: 1450000,
    status: "Hoàn tất",
    paymentStatus: "Đã thanh toán",
    createdAt: "2026-08-03T10:45:00+07:00",
  },
];

const mockQuestions: UserQuestion[] = [
  {
    id: "demo-question-1001",
    name: "Phạm Ngọc Linh",
    email: "ngoclinh@example.com",
    phone: "0909123456",
    subject: "Câu hỏi về sản phẩm",
    message: "Matcha hạng nghi lễ có thể dùng để pha latte không ạ?",
    status: "Chưa trả lời",
    adminReply: "",
    createdAt: "2026-08-08T09:10:00+07:00",
  },
  {
    id: "demo-question-1002",
    name: "Đỗ Minh Quân",
    email: "minhquan@example.com",
    phone: "",
    subject: "Hỏi về đơn hàng",
    message: "Tôi muốn kiểm tra thời gian giao đơn hàng đến Hà Nội.",
    status: "Đã trả lời",
    adminReply: "Đơn hàng dự kiến sẽ được giao trong 2–5 ngày làm việc ạ.",
    createdAt: "2026-08-07T15:20:00+07:00",
  },
  {
    id: "demo-question-1003",
    name: "Vũ Thanh Tâm",
    email: "",
    phone: "0938123456",
    subject: "Bán sỉ / đại lý",
    message: "Đại Tín 111 có chính sách dành cho quán trà và đại lý không?",
    status: "Chưa trả lời",
    adminReply: "",
    createdAt: "2026-08-05T11:05:00+07:00",
  },
];

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(key, JSON.stringify(value));
  }
}

export function getStoredProducts() {
  const stored = read<Array<Product & { reviewCount?: number }>>(PRODUCTS_KEY, defaultProducts);
  return stored.map(({ reviewCount: _reviewCount, ...product }) => product);
}

export function saveStoredProducts(value: Product[]) {
  write(PRODUCTS_KEY, value);
}

export function getStoredCategories() {
  const productCategories = getStoredProducts().map((product) => product.category);
  const fallback = [...new Set([...defaultProducts.map((product) => product.category), ...productCategories])];
  const stored = read<string[]>(CATEGORIES_KEY, []);
  return [...new Set([...stored, ...fallback])];
}

export function saveStoredCategories(value: string[]) {
  write(CATEGORIES_KEY, value);
}

export function getStoredOrders() {
  const stored = read<AdminOrder[]>(ORDERS_KEY, mockOrders);
  return stored.map((order) => {
    const matchingMockOrder = mockOrders.find((mockOrder) => mockOrder.id === order.id);
    const items = order.items?.length ? order.items : matchingMockOrder?.items || [];
    const subtotal = order.subtotal ?? items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const shipping = order.shipping ?? (subtotal >= 1000000 ? 0 : 147500);
    return { ...order, items, subtotal, shipping, total: order.total || subtotal + shipping, paymentStatus: order.paymentStatus ?? (order.status === "Hoàn tất" ? "Đã thanh toán" : "Chưa thanh toán") };
  });
}

export function saveStoredOrders(value: AdminOrder[]) {
  write(ORDERS_KEY, value);
}

export function addStoredOrder(order: AdminOrder) {
  saveStoredOrders([order, ...getStoredOrders()]);
}

export function getStoredQuestions() {
  const stored = read<UserQuestion[]>(QUESTIONS_KEY, mockQuestions);
  const normalized = stored.map((question) => ({
    ...question,
    subject: question.subject?.toLocaleLowerCase() === "wholesale" ? "Bán sỉ / đại lý" : question.subject,
  }));
  if (normalized.some((question, index) => question.subject !== stored[index]?.subject)) {
    saveStoredQuestions(normalized);
  }
  return normalized;
}

export function saveStoredQuestions(value: UserQuestion[]) {
  write(QUESTIONS_KEY, value);
}

export function addStoredQuestion(question: UserQuestion) {
  saveStoredQuestions([question, ...getStoredQuestions()]);
}

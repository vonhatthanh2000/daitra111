import type { AdminOrder, Product, UserQuestion } from "./types";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...options,
    headers: {
      ...(options?.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options?.headers,
    },
  });

  const result = (await response.json().catch(() => ({}))) as T & {
    error?: string;
  };
  if (!response.ok) {
    throw new Error(result.error || "Không thể kết nối đến máy chủ.");
  }
  return result;
}

export const api = {
  getProducts: () => request<Product[]>("/api/products"),
  createProduct: (product: Product) =>
    request<Product>("/api/products", {
      method: "POST",
      body: JSON.stringify(product),
    }),
  updateProduct: (id: string, product: Product) =>
    request<Product>(`/api/products/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(product),
    }),
  deleteProduct: (id: string) =>
    request<{ success: true }>(`/api/products/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),

  getCategories: () => request<string[]>("/api/categories"),
  createCategory: (name: string) =>
    request<{ name: string }>("/api/categories", {
      method: "POST",
      body: JSON.stringify({ name }),
    }),

  getOrders: () => request<AdminOrder[]>("/api/orders"),
  createOrder: (payload: {
    customerName: string;
    phone: string;
    address: string;
    items: Array<{ productId: string; quantity: number }>;
  }) =>
    request<AdminOrder>("/api/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateOrder: (
    id: string,
    payload: Partial<Pick<AdminOrder, "status" | "paymentStatus">>,
  ) =>
    request<AdminOrder>(`/api/orders/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  getQuestions: () => request<UserQuestion[]>("/api/questions"),
  createQuestion: (
    question: Pick<
      UserQuestion,
      "name" | "email" | "phone" | "subject" | "message"
    >,
  ) =>
    request<UserQuestion>("/api/questions", {
      method: "POST",
      body: JSON.stringify(question),
    }),
  updateQuestion: (id: string, question: UserQuestion) =>
    request<UserQuestion>(`/api/questions/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(question),
    }),
  deleteQuestion: (id: string) =>
    request<{ success: true }>(`/api/questions/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
};

import type {
  AdminOrder,
  Article,
  ArticleDraft,
  ArticleSummary,
  Product,
  UserQuestion,
} from "./types";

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
    if (response.status === 401 && path !== "/api/admin/login") {
      window.dispatchEvent(new Event("admin-auth-expired"));
    }
    throw new Error(result.error || "Không thể kết nối đến máy chủ.");
  }
  return result;
}

export const api = {
  getAdminSession: () =>
    request<{ authenticated: boolean }>("/api/admin/session"),
  loginAdmin: (username: string, password: string) =>
    request<{ authenticated: boolean }>("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  logoutAdmin: () =>
    request<{ authenticated: boolean }>("/api/admin/logout", {
      method: "POST",
    }),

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

  getArticles: () => request<ArticleSummary[]>("/api/articles"),
  getArticle: (slug: string) =>
    request<Article>(`/api/articles/${encodeURIComponent(slug)}`),
  getAdminArticles: () => request<Article[]>("/api/admin/articles"),
  createArticle: (article: ArticleDraft) =>
    request<Article>("/api/admin/articles", {
      method: "POST",
      body: JSON.stringify(article),
    }),
  updateArticle: (id: string, article: ArticleDraft) =>
    request<Article>(`/api/admin/articles/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(article),
    }),
  publishArticle: (id: string) =>
    request<Article>(`/api/admin/articles/${encodeURIComponent(id)}/publish`, {
      method: "POST",
    }),
  unpublishArticle: (id: string) =>
    request<Article>(
      `/api/admin/articles/${encodeURIComponent(id)}/unpublish`,
      { method: "POST" },
    ),
  deleteArticle: (id: string) =>
    request<{ success: true }>(`/api/admin/articles/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
};

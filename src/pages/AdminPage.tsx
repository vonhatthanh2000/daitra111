import { useEffect, useState } from "react";
import { useApp } from "../App";
import { api } from "../api";
import { formatVnd } from "../currency";
import { ArticleManager } from "./ArticleManager";
import type {
  AdminOrder,
  OrderStatus,
  PaymentStatus,
  Product,
  QuestionStatus,
  UserQuestion,
} from "../types";

type AdminTab = "products" | "orders" | "questions" | "articles";
const NEW_CATEGORY_OPTION = "__new_category__";

function getAdminTabFromUrl(): AdminTab {
  const value = new URLSearchParams(window.location.search).get("tab");
  return value === "orders" || value === "questions" || value === "articles"
    ? value
    : "products";
}

const orderStatuses: OrderStatus[] = [
  "Mới",
  "Đang xử lý",
  "Đang giao",
  "Hoàn tất",
  "Đã hủy",
];

const inputClass =
  "w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--primary)]";
const labelClass = "mb-1.5 block text-xs font-semibold text-[var(--muted-foreground)]";

function blankProduct(): Product {
  return {
    id: "",
    displayOrder: 1,
    name: "",
    subtitle: "",
    price: 0,
    originalPrice: undefined,
    category: "",
    weight: "",
    image: "",
    images: [],
    badge: undefined,
    rating: 0,
    description: "",
    details: [],
    isFeatured: false,
  };
}

function blankQuestion(): UserQuestion {
  return {
    id: "",
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    status: "Chưa trả lời",
    adminReply: "",
    createdAt: new Date().toISOString(),
  };
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function orderStatusStyle(status: OrderStatus) {
  const styles: Record<OrderStatus, { background: string; color: string; border: string }> = {
    "Mới": { background: "#dbeafe", color: "#1d4ed8", border: "#93c5fd" },
    "Đang xử lý": { background: "#fef3c7", color: "#b45309", border: "#fcd34d" },
    "Đang giao": { background: "#ede9fe", color: "#6d28d9", border: "#c4b5fd" },
    "Hoàn tất": { background: "#dcfce7", color: "#15803d", border: "#86efac" },
    "Đã hủy": { background: "#fee2e2", color: "#b42318", border: "#fca5a5" },
  };
  return styles[status];
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

function RatingEditor({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="text-3xl leading-none transition-transform hover:scale-110"
          style={{ color: star <= Math.floor(value) ? "#c97a3e" : "var(--border)" }}
          aria-label={`${star} sao`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.loginAdmin(username, password);
      onLogin();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Không thể đăng nhập.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12" style={{ background: "var(--background)" }}>
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl p-8 shadow-xl" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl" style={{ background: "var(--secondary)" }}>🍵</div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--primary)" }}>Đại Tín 111</p>
          <h1 className="text-3xl" style={{ fontFamily: "'Noto Serif', serif" }}>Trang quản trị</h1>
          <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>Đăng nhập để quản lý cửa hàng</p>
        </div>
        <div className="space-y-4">
          <Field label="Tên đăng nhập">
            <input className={inputClass} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" placeholder="admin" />
          </Field>
          <Field label="Mật khẩu">
            <input className={inputClass} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" placeholder="••••••" />
          </Field>
          {error && <p className="rounded-xl px-3 py-2 text-sm" style={{ background: "#fee2e2", color: "#991b1b" }}>{error}</p>}
          <button disabled={loading} type="submit" className="w-full rounded-full py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50" style={{ background: "var(--primary)" }}>{loading ? "Đang đăng nhập..." : "Đăng nhập"}</button>
        </div>
      </form>
    </main>
  );
}

function ProductManager() {
  const { products, saveProducts } = useApp();
  const [categoryList, setCategoryList] = useState<string[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [draft, setDraft] = useState<Product>(blankProduct);
  const [formOpen, setFormOpen] = useState(true);
  const [newCategory, setNewCategory] = useState("");
  const [addingCategory, setAddingCategory] = useState(false);
  const [categoryError, setCategoryError] = useState("");
  const [imageError, setImageError] = useState("");
  const [managerError, setManagerError] = useState("");

  useEffect(() => {
    api.getCategories()
      .then((categories) => {
        setCategoryList(categories);
        setDraft((current) => ({
          ...current,
          category: current.category || categories[0] || "",
        }));
      })
      .catch((error) => {
        setManagerError(
          error instanceof Error ? error.message : "Không thể tải danh mục.",
        );
      });
  }, []);

  const openNew = () => {
    setFormOpen(true);
    setEditing(null);
    setDraft({
      ...blankProduct(),
      category: categoryList[0] || "",
      displayOrder:
        Math.max(0, ...products.map((product) => product.displayOrder)) + 1,
    });
    setNewCategory("");
    setAddingCategory(false);
    setCategoryError("");
    setImageError("");
  };

  const openEdit = (product: Product) => {
    setFormOpen(true);
    setEditing(product);
    setDraft({ ...product, details: [...product.details] });
    setNewCategory("");
    setAddingCategory(false);
    setCategoryError("");
    setImageError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addCategory = async () => {
    const category = newCategory.trim();
    if (!category) return;
    if (categoryList.some((item) => item.toLocaleLowerCase() === category.toLocaleLowerCase())) {
      setCategoryError("Danh mục này đã tồn tại.");
      return;
    }
    try {
      const created = await api.createCategory(category);
      setCategoryList((current) => [...current, created.name]);
      setDraft({ ...draft, category: created.name });
      setNewCategory("");
      setAddingCategory(false);
      setCategoryError("");
    } catch (error) {
      setCategoryError(
        error instanceof Error ? error.message : "Không thể thêm danh mục.",
      );
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;
    if (files.some((file) => !["image/jpeg", "image/png"].includes(file.type))) {
      setImageError("Vui lòng chọn file JPG hoặc PNG.");
      return;
    }
    if (files.some((file) => file.size > 5 * 1024 * 1024)) {
      setImageError("Mỗi ảnh không được lớn hơn 5MB.");
      return;
    }
    setImageError(`Đang tải ${files.length} ảnh lên...`);

    try {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const formData = new FormData();
        formData.append("image", file);
        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const result = (await response.json()) as {
          url?: string;
          error?: string;
        };
        if (!response.ok || !result.url) {
          throw new Error(result.error || `Không thể tải ảnh ${file.name}.`);
        }
        uploadedUrls.push(result.url);
      }

      setDraft((current) => {
        const images = [...new Set([...current.images, ...uploadedUrls])];
        return { ...current, image: images[0] || "", images };
      });
      setImageError("");
      event.target.value = "";
    } catch (error) {
      setImageError(error instanceof Error ? error.message : "Không thể tải ảnh lên.");
    }
  };

  const setPrimaryImage = (image: string) => {
    setDraft((current) => ({
      ...current,
      image,
      images: [image, ...current.images.filter((item) => item !== image)],
    }));
  };

  const removeProductImage = (image: string) => {
    setDraft((current) => {
      const images = current.images.filter((item) => item !== image);
      return { ...current, image: images[0] || "", images };
    });
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.name.trim() || !draft.price || !draft.weight.trim() || !draft.category) return;

    const fallbackImage =
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=600&fit=crop&auto=format&q=80";
    const images = draft.images.length
      ? draft.images
      : [draft.image.trim() || fallbackImage];
    const next = {
      ...draft,
      id: draft.id.trim() || `${draft.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
      name: draft.name.trim(),
      badge: draft.badge?.trim() || undefined,
      originalPrice: draft.originalPrice || undefined,
      image: images[0],
      images,
      details: draft.details.map((detail) => detail.trim()).filter(Boolean),
      rating: Math.max(0, Math.min(5, draft.rating)),
    };
    setManagerError("");
    try {
      const saved = editing
        ? await api.updateProduct(editing.id, next)
        : await api.createProduct(next);
      const updatedProducts = editing
          ? products.map((product) =>
              product.id === editing.id ? saved : product,
            )
          : [...products, saved];
      saveProducts(
        updatedProducts.sort(
          (first, second) =>
            first.displayOrder - second.displayOrder ||
            first.name.localeCompare(second.name, "vi"),
        ),
      );
      openNew();
    } catch (error) {
      setManagerError(
        error instanceof Error ? error.message : "Không thể lưu sản phẩm.",
      );
    }
  };

  const remove = async (product: Product) => {
    if (window.confirm(`Xóa sản phẩm “${product.name}”?`)) {
      try {
        await api.deleteProduct(product.id);
        saveProducts(products.filter((item) => item.id !== product.id));
        if (editing?.id === product.id) openNew();
      } catch (error) {
        setManagerError(
          error instanceof Error ? error.message : "Không thể xóa sản phẩm.",
        );
      }
    }
  };

  const renderProductGrid = (items: Product[]) => (
    <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
      {items.map((product) => (
        <article key={product.id} className="overflow-hidden rounded-2xl" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="relative overflow-hidden" style={{ paddingBottom: "100%", background: "var(--secondary)" }}><img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />{product.badge && <span className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: "var(--primary)", color: "#fff" }}>{product.badge}</span>}</div>
          <div className="flex min-h-32 flex-col gap-2 p-4"><div className="flex items-center justify-between gap-2"><p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>{product.category}</p><span className="shrink-0 text-[10px]" style={{ color: "var(--muted-foreground)" }}>Thứ tự: {product.displayOrder}</span></div><h3 className="line-clamp-2 text-sm font-semibold leading-snug" style={{ fontFamily: "'Noto Serif', serif" }}>{product.name}</h3><p className="mt-auto text-sm font-bold" style={{ color: "var(--primary)" }}>{formatVnd(product.price)} <span className="font-normal" style={{ color: "var(--muted-foreground)" }}>/ {product.weight}</span></p></div>
          <div className="flex gap-2 border-t p-3" style={{ borderColor: "var(--border)" }}><button onClick={() => openEdit(product)} className="flex-1 rounded-lg py-2 text-sm font-semibold" style={{ background: "var(--secondary)", color: "var(--primary)" }}>Chỉnh sửa</button><button onClick={() => remove(product)} className="rounded-lg px-4 py-2 text-sm" style={{ color: "#b42318" }}>Xóa</button></div>
        </article>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h2 className="text-2xl" style={{ fontFamily: "'Noto Serif', serif" }}>Sản phẩm</h2><p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>{products.length} sản phẩm trong cửa hàng</p></div>
        <button onClick={openNew} className="rounded-full px-5 py-2.5 text-sm font-semibold text-white" style={{ background: "var(--primary)" }}>+ Thêm sản phẩm</button>
      </div>

      {managerError && <p className="rounded-xl px-4 py-3 text-sm" style={{ background: "#fee2e2", color: "#991b1b" }}>{managerError}</p>}

      {formOpen && (
        <form onSubmit={save} className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="mb-5 flex items-center justify-between"><h3 className="text-lg font-semibold">{editing ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}</h3>{editing && <button type="button" onClick={openNew} className="text-sm" style={{ color: "var(--muted-foreground)" }}>Hủy chỉnh sửa</button>}</div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Tên sản phẩm *"><input required className={inputClass} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Ví dụ: Trà Sencha" /></Field>
            <Field label="Tên phụ"><input className={inputClass} value={draft.subtitle} onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })} placeholder="Mô tả ngắn" /></Field>
            <Field label="Thứ tự hiển thị *"><input required min="1" step="1" type="number" className={inputClass} value={draft.displayOrder} onChange={(e) => setDraft({ ...draft, displayOrder: Math.max(1, Math.trunc(Number(e.target.value) || 1)) })} /><p className="mt-1 text-xs" style={{ color: "var(--muted-foreground)" }}>Số nhỏ hơn sẽ hiển thị trước.</p></Field>
            <Field label="Danh mục *">
              <select required className={inputClass} value={addingCategory ? NEW_CATEGORY_OPTION : draft.category} onChange={(e) => {
                if (e.target.value === NEW_CATEGORY_OPTION) {
                  setAddingCategory(true);
                  setCategoryError("");
                  setTimeout(() => document.getElementById("new-category-input")?.focus(), 0);
                } else {
                  setAddingCategory(false);
                  setDraft({ ...draft, category: e.target.value });
                }
              }}>
                  <option value="" disabled>Chọn danh mục</option>
                  {categoryList.map((category) => <option key={category}>{category}</option>)}
                  <option value={NEW_CATEGORY_OPTION}>+ Thêm danh mục mới</option>
                </select>
              {addingCategory && <div className="mt-2 flex gap-2">
                <input id="new-category-input" className={inputClass} value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="Tên danh mục mới" />
                <button type="button" onClick={addCategory} className="whitespace-nowrap rounded-xl px-3 text-xs font-semibold" style={{ background: "var(--primary)", color: "#fff" }}>Thêm</button>
              </div>}
              {categoryError && <p className="mt-1 text-xs" style={{ color: "#b42318" }}>{categoryError}</p>}
            </Field>
            <Field label="Nhãn sản phẩm"><input className={inputClass} value={draft.badge || ""} onChange={(e) => setDraft({ ...draft, badge: e.target.value })} placeholder="Bán chạy nhất, Giới hạn..." /></Field>
            <Field label="Giá bán (₫) *"><input required min="0" type="number" className={inputClass} value={draft.price || ""} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} /></Field>
            <Field label="Giá gốc (₫)"><input min="0" type="number" className={inputClass} value={draft.originalPrice || ""} onChange={(e) => setDraft({ ...draft, originalPrice: Number(e.target.value) || undefined })} /></Field>
            <Field label="Khối lượng *"><input required className={inputClass} value={draft.weight} onChange={(e) => setDraft({ ...draft, weight: e.target.value })} placeholder="50g" /></Field>
            <Field label="Đánh giá sản phẩm">
              <div className="flex items-center gap-2">
                <RatingEditor value={draft.rating} onChange={(rating) => setDraft({ ...draft, rating })} />
                <input type="number" min="0" max="5" step="0.1" className={`${inputClass} !w-16 px-2 text-center`} value={draft.rating} onChange={(e) => setDraft({ ...draft, rating: Math.max(0, Math.min(5, Number(e.target.value))) })} aria-label="Điểm đánh giá từ 0 đến 5" />
              </div>
            </Field>
            <Field label="Ảnh chính (URL)"><input className={inputClass} value={draft.image.startsWith("data:") ? "" : draft.image} onChange={(e) => {
              const image = e.target.value;
              setDraft({ ...draft, image, images: image ? [image, ...draft.images.filter((item) => item !== draft.image && item !== image)] : draft.images.filter((item) => item !== draft.image) });
            }} placeholder="https://..." /></Field>
            <Field label="Tải nhiều ảnh JPG/PNG">
              <input multiple type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" onChange={handleImageUpload} className="block w-full rounded-xl border px-3 py-2 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[var(--secondary)] file:px-3 file:py-2 file:text-xs file:font-semibold" />
              {imageError && <p className="mt-1 text-xs" style={{ color: "#b42318" }}>{imageError}</p>}
            </Field>
            {draft.images.length > 0 && <div className="md:col-span-2"><p className={labelClass}>Danh sách ảnh ({draft.images.length})</p><div className="flex flex-wrap gap-3">{draft.images.map((image, index) => <div key={image} className="relative w-28 overflow-hidden rounded-xl border" style={{ borderColor: index === 0 ? "var(--primary)" : "var(--border)", background: "var(--card)" }}><img src={image} alt={`Ảnh sản phẩm ${index + 1}`} className="h-24 w-full object-cover" /><button type="button" onClick={() => removeProductImage(image)} className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold" style={{ background: "rgba(255,255,255,0.92)", color: "#b42318" }} aria-label={`Xóa ảnh ${index + 1}`}>×</button>{index === 0 ? <p className="py-1.5 text-center text-[10px] font-semibold" style={{ color: "var(--primary)" }}>Ảnh chính</p> : <button type="button" onClick={() => setPrimaryImage(image)} className="w-full py-1.5 text-[10px] font-semibold" style={{ color: "var(--primary)" }}>Đặt làm ảnh chính</button>}</div>)}</div></div>}
            <Field label="Mô tả"><textarea className={`${inputClass} min-h-24`} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></Field>
            <Field label="Thông tin chi tiết (mỗi dòng một mục)"><textarea className={`${inputClass} min-h-24`} value={draft.details.join("\n")} onChange={(e) => setDraft({ ...draft, details: e.target.value.split("\n") })} placeholder="Xuất xứ: ...\nNhiệt độ pha: ..." /></Field>
          </div>
          <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.isFeatured} onChange={(e) => setDraft({ ...draft, isFeatured: e.target.checked })} /> Hiển thị trong sản phẩm nổi bật</label>
          <button type="submit" className="mt-5 rounded-full px-6 py-3 text-sm font-semibold text-white" style={{ background: "var(--primary)" }}>{editing ? "Lưu thay đổi" : "Thêm sản phẩm"}</button>
        </form>
      )}

      <div>
        <h2 className="text-2xl" style={{ fontFamily: "'Noto Serif', serif" }}>Xem trước</h2>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>Bố cục sản phẩm giống như trên trang chủ.</p>
      </div>

      <section className="space-y-5">
        <div><p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>Bán chạy nhất</p><h3 className="mt-1 text-2xl" style={{ fontFamily: "'Noto Serif', serif" }}>Sản phẩm nổi bật</h3></div>
        {renderProductGrid(products.filter((product) => product.isFeatured))}
      </section>

      <section className="space-y-5">
        <div><p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>Khám phá bộ sưu tập</p><h3 className="mt-1 text-2xl" style={{ fontFamily: "'Noto Serif', serif" }}>Tất cả sản phẩm</h3></div>
        {renderProductGrid(products)}
      </section>
    </div>
  );
}

function OrderManager() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [orderError, setOrderError] = useState("");

  useEffect(() => {
    let active = true;
    const loadOrders = () => {
      api.getOrders()
        .then((nextOrders) => {
          if (active) {
            setOrders(nextOrders);
            setOrderError("");
          }
        })
        .catch((error) => {
          if (active) {
            setOrderError(
              error instanceof Error ? error.message : "Không thể tải đơn hàng.",
            );
          }
        });
    };
    loadOrders();
    const interval = window.setInterval(loadOrders, 10000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const applyUpdatedOrder = (updated: AdminOrder) => {
    setOrders((current) =>
      current.map((order) => (order.id === updated.id ? updated : order)),
    );
    setSelectedOrder((current) =>
      current?.id === updated.id ? updated : current,
    );
  };
  const updateStatus = async (order: AdminOrder, status: OrderStatus) => {
    try {
      applyUpdatedOrder(await api.updateOrder(order.id, { status }));
      setOrderError("");
    } catch (error) {
      setOrderError(
        error instanceof Error ? error.message : "Không thể cập nhật đơn hàng.",
      );
    }
  };
  const updatePaymentStatus = async (order: AdminOrder, paymentStatus: PaymentStatus) => {
    try {
      applyUpdatedOrder(await api.updateOrder(order.id, { paymentStatus }));
      setOrderError("");
    } catch (error) {
      setOrderError(
        error instanceof Error ? error.message : "Không thể cập nhật thanh toán.",
      );
    }
  };
  const cancelOrder = async (order: AdminOrder) => {
    if (order.status === "Đã hủy") return;
    if (window.confirm(`Hủy đơn ${order.orderNumber}?`)) {
      await updateStatus(order, "Đã hủy");
    }
  };

  return (
    <div className="space-y-6">
      <div><h2 className="text-2xl" style={{ fontFamily: "'Noto Serif', serif" }}>Quản lý đơn hàng</h2><p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>{orders.length} đơn hàng · Xem thông tin, cập nhật trạng thái hoặc hủy đơn</p></div>
      {orderError && <p className="rounded-xl px-4 py-3 text-sm" style={{ background: "#fee2e2", color: "#991b1b" }}>{orderError}</p>}
      <div className="overflow-x-auto rounded-2xl" style={{ background: "var(--card)", border: "1px solid var(--border)" }}><table className="w-full min-w-[980px] text-left text-sm"><thead><tr style={{ borderBottom: "1px solid var(--border)" }}>{["Đơn hàng", "Khách hàng", "Sản phẩm", "Tổng tiền", "Trạng thái", "Thanh toán", "Ngày tạo", "Thao tác"].map((heading) => <th key={heading} className="px-4 py-4 text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>{heading}</th>)}</tr></thead><tbody>{orders.map((order) => { const statusStyle = orderStatusStyle(order.status); return <tr key={order.id} style={{ borderBottom: "1px solid var(--border)" }}><td className="px-4 py-4 font-semibold">{order.orderNumber}<div className="text-xs font-normal" style={{ color: "var(--muted-foreground)" }}>{order.phone}</div></td><td className="px-4 py-4">{order.customerName}<div className="text-xs" style={{ color: "var(--muted-foreground)" }}>{order.address || "Chưa có địa chỉ"}</div></td><td className="max-w-48 truncate px-4 py-4">{order.productSummary || "—"}</td><td className="px-4 py-4 font-semibold" style={{ color: "var(--primary)" }}>{formatVnd(order.total)}</td><td className="px-4 py-4"><select className="rounded-full border px-2 py-1.5 text-xs font-semibold" style={{ background: statusStyle.background, color: statusStyle.color, borderColor: statusStyle.border }} value={order.status} onChange={(e) => updateStatus(order, e.target.value as OrderStatus)}>{orderStatuses.map((status) => <option key={status}>{status}</option>)}</select></td><td className="px-4 py-4"><select className="rounded-full border px-2 py-1.5 text-xs font-semibold" style={{ background: order.paymentStatus === "Đã thanh toán" ? "#dcfce7" : "#fef3c7", color: order.paymentStatus === "Đã thanh toán" ? "#15803d" : "#b45309", borderColor: order.paymentStatus === "Đã thanh toán" ? "#86efac" : "#fcd34d" }} value={order.paymentStatus} onChange={(e) => updatePaymentStatus(order, e.target.value as PaymentStatus)}><option>Đã thanh toán</option><option>Chưa thanh toán</option></select></td><td className="px-4 py-4 text-xs" style={{ color: "var(--muted-foreground)" }}>{formatDate(order.createdAt)}</td><td className="px-4 py-4"><div className="flex gap-2"><button onClick={() => setSelectedOrder(order)} className="rounded-lg px-3 py-2 text-xs font-semibold" style={{ background: "var(--secondary)", color: "var(--primary)" }}>Chi tiết</button><button disabled={order.status === "Đã hủy"} onClick={() => cancelOrder(order)} className="rounded-lg px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40" style={{ background: "#fee2e2", color: "#b42318" }}>Hủy đơn</button></div></td></tr>; })}</tbody></table>{orders.length === 0 && <div className="px-6 py-16 text-center"><p className="text-3xl">📦</p><p className="mt-3 font-semibold">Chưa có đơn hàng</p><p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>Đơn hàng mới từ khách hàng sẽ xuất hiện ở đây.</p></div>}</div>
      {selectedOrder && <div className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}><div className="flex items-start justify-between gap-4"><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>Chi tiết giỏ hàng</p><h3 className="mt-1 text-xl" style={{ fontFamily: "'Noto Serif', serif" }}>{selectedOrder.orderNumber}</h3><p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>{selectedOrder.customerName} · {selectedOrder.phone}</p><div className="mt-3 rounded-xl px-4 py-3 text-sm" style={{ background: "var(--secondary)" }}><p className="text-xs font-semibold" style={{ color: "var(--primary)" }}>Địa chỉ giao hàng</p><p className="mt-1 leading-relaxed">{selectedOrder.address || "Chưa có địa chỉ giao hàng"}</p></div></div><button onClick={() => setSelectedOrder(null)} className="rounded-full px-3 py-1.5 text-sm" style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}>Đóng</button></div><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[500px] text-left text-sm"><thead><tr style={{ borderBottom: "1px solid var(--border)" }}><th className="px-3 py-3 text-xs" style={{ color: "var(--muted-foreground)" }}>Sản phẩm</th><th className="px-3 py-3 text-xs" style={{ color: "var(--muted-foreground)" }}>Đơn giá</th><th className="px-3 py-3 text-xs" style={{ color: "var(--muted-foreground)" }}>Số lượng</th><th className="px-3 py-3 text-right text-xs" style={{ color: "var(--muted-foreground)" }}>Thành tiền</th></tr></thead><tbody>{selectedOrder.items?.length ? selectedOrder.items.map((item) => <tr key={item.productId} style={{ borderBottom: "1px solid var(--border)" }}><td className="px-3 py-3 font-medium">{item.productName}</td><td className="px-3 py-3">{formatVnd(item.unitPrice)}</td><td className="px-3 py-3">{item.quantity}</td><td className="px-3 py-3 text-right font-semibold">{formatVnd(item.unitPrice * item.quantity)}</td></tr>) : <tr><td colSpan={4} className="px-3 py-5 text-sm" style={{ color: "var(--muted-foreground)" }}>{selectedOrder.productSummary || "Chưa có thông tin sản phẩm chi tiết."}</td></tr>}</tbody></table></div><div className="mt-5 ml-auto max-w-xs space-y-2 border-t pt-4 text-sm" style={{ borderColor: "var(--border)" }}><div className="flex justify-between"><span style={{ color: "var(--muted-foreground)" }}>Tạm tính</span><span>{formatVnd(selectedOrder.subtotal)}</span></div><div className="flex justify-between"><span style={{ color: "var(--muted-foreground)" }}>Phí vận chuyển</span><span style={{ color: selectedOrder.shipping === 0 ? "var(--primary)" : "inherit" }}>{selectedOrder.shipping === 0 ? "Miễn phí" : formatVnd(selectedOrder.shipping)}</span></div><div className="flex justify-between border-t pt-3 font-semibold" style={{ borderColor: "var(--border)" }}><span>Tổng cộng</span><span style={{ color: "var(--primary)" }}>{formatVnd(selectedOrder.total)}</span></div></div></div>}
    </div>
  );
}

function QuestionManager() {
  const [questions, setQuestions] = useState<UserQuestion[]>([]);
  const [editing, setEditing] = useState<UserQuestion | null>(null);
  const [draft, setDraft] = useState<UserQuestion>(blankQuestion());
  const [formOpen, setFormOpen] = useState(false);
  const [questionError, setQuestionError] = useState("");

  useEffect(() => {
    let active = true;
    const loadQuestions = () => {
      api.getQuestions()
        .then((nextQuestions) => {
          if (active) {
            setQuestions(nextQuestions);
            setQuestionError("");
          }
        })
        .catch((error) => {
          if (active) {
            setQuestionError(
              error instanceof Error ? error.message : "Không thể tải câu hỏi.",
            );
          }
        });
    };
    loadQuestions();
    const interval = window.setInterval(loadQuestions, 15000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const openEdit = (question: UserQuestion) => { setFormOpen(true); setEditing(question); setDraft(question); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const closeEditor = () => { setFormOpen(false); setEditing(null); };
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!editing || !draft.name.trim() || !draft.message.trim()) return;
    try {
      const updated = await api.updateQuestion(editing.id, draft);
      setQuestions((current) =>
        current.map((question) =>
          question.id === editing.id ? updated : question,
        ),
      );
      setQuestionError("");
      closeEditor();
    } catch (error) {
      setQuestionError(
        error instanceof Error ? error.message : "Không thể lưu câu hỏi.",
      );
    }
  };
  const remove = async (question: UserQuestion) => {
    if (!window.confirm("Xóa lời nhắn này?")) return;
    try {
      await api.deleteQuestion(question.id);
      setQuestions((current) =>
        current.filter((item) => item.id !== question.id),
      );
      setQuestionError("");
    } catch (error) {
      setQuestionError(
        error instanceof Error ? error.message : "Không thể xóa câu hỏi.",
      );
    }
  };
  const updateStatus = async (question: UserQuestion, status: QuestionStatus) => {
    try {
      const updated = await api.updateQuestion(question.id, {
        ...question,
        status,
      });
      setQuestions((current) =>
        current.map((item) => (item.id === question.id ? updated : item)),
      );
      setQuestionError("");
    } catch (error) {
      setQuestionError(
        error instanceof Error ? error.message : "Không thể cập nhật câu hỏi.",
      );
    }
  };

  return (
    <div className="space-y-6">
      <div><h2 className="text-2xl" style={{ fontFamily: "'Noto Serif', serif" }}>Câu hỏi người dùng</h2><p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>{questions.length} lời nhắn · Xem, phản hồi hoặc cập nhật trạng thái câu hỏi</p></div>
      {questionError && <p className="rounded-xl px-4 py-3 text-sm" style={{ background: "#fee2e2", color: "#991b1b" }}>{questionError}</p>}
      {formOpen && <form onSubmit={save} className="rounded-2xl p-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}><div className="mb-5 flex items-center justify-between"><h3 className="text-lg font-semibold">Chỉnh sửa lời nhắn</h3><button type="button" onClick={closeEditor} className="text-sm" style={{ color: "var(--muted-foreground)" }}>Đóng</button></div><div className="grid gap-4 md:grid-cols-2"><Field label="Tên *"><input required className={inputClass} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></Field><Field label="Chủ đề"><input className={inputClass} value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} /></Field><Field label="Email"><input type="email" className={inputClass} value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} /></Field><Field label="Số điện thoại"><input className={inputClass} value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} /></Field><Field label="Trạng thái"><select className={inputClass} value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as QuestionStatus })}><option>Chưa trả lời</option><option>Đã trả lời</option></select></Field><Field label="Phản hồi của admin"><input className={inputClass} value={draft.adminReply} onChange={(e) => setDraft({ ...draft, adminReply: e.target.value })} /></Field><div className="md:col-span-2"><Field label="Lời nhắn *"><textarea required className={`${inputClass} min-h-28`} value={draft.message} onChange={(e) => setDraft({ ...draft, message: e.target.value })} /></Field></div></div><button type="submit" className="mt-5 rounded-full px-6 py-3 text-sm font-semibold text-white" style={{ background: "var(--primary)" }}>Lưu thay đổi</button></form>}
      <div className="space-y-4">{questions.map((question) => <article key={question.id} className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--border)" }}><div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{question.subject || "Không có chủ đề"}</h3><select className="rounded-full border px-2 py-1 text-xs" value={question.status} onChange={(e) => updateStatus(question, e.target.value as QuestionStatus)}><option>Chưa trả lời</option><option>Đã trả lời</option></select></div><p className="mt-1 text-xs" style={{ color: "var(--muted-foreground)" }}>{question.name} · {question.email || question.phone || "Không có thông tin liên hệ"} · {formatDate(question.createdAt)}</p></div><div className="flex gap-3 text-xs"><button onClick={() => openEdit(question)} className="font-semibold" style={{ color: "var(--primary)" }}>Sửa</button><button onClick={() => remove(question)} style={{ color: "#b42318" }}>Xóa</button></div></div><p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{question.message}</p>{question.adminReply && <div className="mt-4 rounded-xl p-3 text-sm" style={{ background: "var(--secondary)" }}><span className="font-semibold">Phản hồi: </span>{question.adminReply}</div>}</article>)}{questions.length === 0 && <div className="rounded-2xl px-6 py-16 text-center" style={{ background: "var(--card)", border: "1px solid var(--border)" }}><p className="text-3xl">💬</p><p className="mt-3 font-semibold">Chưa có câu hỏi</p><p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>Lời nhắn từ trang Liên hệ sẽ xuất hiện ở đây.</p></div>}</div>
    </div>
  );
}

export function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [tab, setTab] = useState<AdminTab>(getAdminTabFromUrl);

  useEffect(() => {
    api
      .getAdminSession()
      .then((session) => setAuthenticated(session.authenticated))
      .catch(() => setAuthenticated(false));
    const expireSession = () => setAuthenticated(false);
    window.addEventListener("admin-auth-expired", expireSession);
    return () => window.removeEventListener("admin-auth-expired", expireSession);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("tab")) {
      url.searchParams.set("tab", tab);
      window.history.replaceState(null, "", url);
    }

    const syncTab = () => setTab(getAdminTabFromUrl());
    window.addEventListener("popstate", syncTab);
    return () => window.removeEventListener("popstate", syncTab);
  }, [tab]);

  if (authenticated === null) {
    return <main className="flex min-h-screen items-center justify-center" style={{ background: "var(--background)" }}>Đang kiểm tra phiên đăng nhập...</main>;
  }
  if (!authenticated) return <AdminLogin onLogin={() => setAuthenticated(true)} />;

  const logout = async () => {
    try {
      await api.logoutAdmin();
    } finally {
      setAuthenticated(false);
    }
  };
  const changeTab = (nextTab: AdminTab) => {
    const url = new URL(window.location.href);
    url.searchParams.set("tab", nextTab);
    window.history.pushState(null, "", url);
    setTab(nextTab);
  };
  const tabs: { id: AdminTab; label: string; icon: string }[] = [
    { id: "products", label: "Sản phẩm", icon: "🍃" },
    { id: "orders", label: "Quản lý đơn hàng", icon: "📦" },
    { id: "questions", label: "Câu hỏi người dùng", icon: "💬" },
    { id: "articles", label: "Bài viết", icon: "✍️" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <header className="border-b" style={{ background: "var(--card)", borderColor: "var(--border)" }}><div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4"><button onClick={() => window.location.assign("/")} className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl text-xl" style={{ background: "var(--secondary)" }}>🍵</span><span className="text-left"><span className="block text-sm font-semibold" style={{ color: "var(--primary)" }}>Đại Tín 111</span><span className="block text-xs" style={{ color: "var(--muted-foreground)" }}>Trang quản trị</span></span></button><div className="flex items-center gap-3"><button onClick={() => window.location.assign("/")} className="rounded-full px-4 py-2 text-sm" style={{ background: "var(--secondary)", color: "var(--primary)" }}>Xem cửa hàng</button><button onClick={logout} className="rounded-full px-4 py-2 text-sm" style={{ color: "var(--muted-foreground)" }}>Đăng xuất</button></div></div></header>
      <div className="mx-auto grid max-w-[1440px] gap-8 px-6 py-8 lg:grid-cols-[240px_1fr]">
        <aside><div className="sticky top-6 rounded-2xl p-3" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>{tabs.map((item) => <button key={item.id} onClick={() => changeTab(item.id)} className="mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition-colors" style={{ background: tab === item.id ? "var(--secondary)" : "transparent", color: tab === item.id ? "var(--primary)" : "var(--muted-foreground)" }}><span>{item.icon}</span>{item.label}</button>)}</div></aside>
        <main>{tab === "products" && <ProductManager />}{tab === "orders" && <OrderManager />}{tab === "questions" && <QuestionManager />}{tab === "articles" && <ArticleManager />}</main>
      </div>
    </div>
  );
}

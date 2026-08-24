import {
  useState,
  useEffect,
  createContext,
  useContext,
  lazy,
  Suspense,
} from "react";
import type { CartItem, Page, Product } from "./types";
import { api } from "./api";
import { Navbar } from "./components/Navbar";
import { CartSidebar } from "./components/CartSidebar";
import { ContactBubble } from "./components/ContactBubble";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { CartPage } from "./pages/CartPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";

const ArticlesPage = lazy(() =>
  import("./pages/ArticlesPage").then((module) => ({
    default: module.ArticlesPage,
  })),
);
const ArticleDetailPage = lazy(() =>
  import("./pages/ArticleDetailPage").then((module) => ({
    default: module.ArticleDetailPage,
  })),
);
const AdminPage = lazy(() =>
  import("./pages/AdminPage").then((module) => ({ default: module.AdminPage })),
);

interface AppContextValue {
  currentPage: Page;
  navigate: (page: Page, target?: Product | string) => void;
  cart: CartItem[];
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  selectedProduct: Product | null;
  cartCount: number;
  cartTotal: number;
  products: Product[];
  saveProducts: (products: Product[]) => void;
}

const AppContext = createContext<AppContextValue | null>(null);
const CART_STORAGE_KEY = "dai-tin-cart";

type StorefrontRoute = {
  page: Page;
  productId: string | null;
  articleSlug: string | null;
};

function getStorefrontRoute(): StorefrontRoute {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/ve-chung-toi") return { page: "about", productId: null, articleSlug: null };
  if (path === "/lien-he") return { page: "contact", productId: null, articleSlug: null };
  if (path === "/gio-hang") return { page: "cart", productId: null, articleSlug: null };
  if (path === "/bai-viet-ve-tra") {
    return { page: "articles", productId: null, articleSlug: null };
  }
  if (path.startsWith("/bai-viet-ve-tra/")) {
    try {
      return {
        page: "article",
        productId: null,
        articleSlug: decodeURIComponent(path.slice("/bai-viet-ve-tra/".length)),
      };
    } catch {
      return { page: "articles", productId: null, articleSlug: null };
    }
  }
  if (path.startsWith("/san-pham/")) {
    try {
      return {
        page: "product",
        productId: decodeURIComponent(path.slice("/san-pham/".length)),
        articleSlug: null,
      };
    } catch {
      return { page: "home", productId: null, articleSlug: null };
    }
  }
  return { page: "home", productId: null, articleSlug: null };
}

function getStorefrontPath(page: Page, target?: Product | string) {
  const paths: Partial<Record<Page, string>> = {
    home: "/",
    about: "/ve-chung-toi",
    contact: "/lien-he",
    cart: "/gio-hang",
    articles: "/bai-viet-ve-tra",
  };

  if (page === "product" && typeof target === "object") {
    return `/san-pham/${encodeURIComponent(target.id)}`;
  }
  if (page === "article" && typeof target === "string") {
    return `/bai-viet-ve-tra/${encodeURIComponent(target)}`;
  }
  return paths[page] || "/";
}

function getStoredCart(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}

export default function App() {
  const initialRoute = getStorefrontRoute();
  const [currentPage, setCurrentPage] = useState<Page>(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    initialRoute.productId,
  );
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(
    initialRoute.articleSlug,
  );
  const [cart, setCart] = useState<CartItem[]>(getStoredCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoaded, setProductsLoaded] = useState(false);

  const saveProducts = (nextProducts: Product[]) => {
    setProducts(nextProducts);
  };

  useEffect(() => {
    api
      .getProducts()
      .then(setProducts)
      .catch((error) => {
        console.error("Không thể tải sản phẩm:", error);
      })
      .finally(() => setProductsLoaded(true));
  }, []);

  const navigate = (page: Page, target?: Product | string) => {
    if (page === "product" && typeof target !== "object") return;
    if (page === "article" && typeof target !== "string") return;
    const path = getStorefrontPath(page, target);
    if (`${window.location.pathname}${window.location.search}` !== path) {
      window.history.pushState(null, "", path);
    }
    setSelectedProductId(
      page === "product" && typeof target === "object" ? target.id : null,
    );
    setSelectedArticleSlug(
      page === "article" && typeof target === "string" ? target : null,
    );
    setCurrentPage(page);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleHistoryChange = () => {
      const route = getStorefrontRoute();
      setCurrentPage(route.page);
      setSelectedProductId(route.productId);
      setSelectedArticleSlug(route.articleSlug);
      setCartOpen(false);
      window.scrollTo({ top: 0 });
    };

    window.addEventListener("popstate", handleHistoryChange);
    return () => window.removeEventListener("popstate", handleHistoryChange);
  }, []);

  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + qty }
            : i,
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) return removeFromCart(productId);
    setCart((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity: qty } : i,
      ),
    );
  };

  const clearCart = () => setCart([]);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0,
  );
  const selectedProduct =
    products.find((product) => product.id === selectedProductId) || null;

  const value: AppContextValue = {
    currentPage,
    navigate,
    cart,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    cartOpen,
    setCartOpen,
    selectedProduct,
    cartCount,
    cartTotal,
    products,
    saveProducts,
  };

  const isAdminPage =
    window.location.pathname.replace(/\/+$/, "") === "/admin-page";

  return (
    <AppContext.Provider value={value}>
      {isAdminPage ? (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Đang mở trang quản trị...</div>}>
          <AdminPage />
        </Suspense>
      ) : (
        <div
          className="min-h-screen"
          style={{ background: "var(--background)" }}
        >
          <Navbar />
          <main>
            {currentPage === "home" && <HomePage />}
            {currentPage === "about" && <AboutPage />}
            {currentPage === "contact" && <ContactPage />}
            {currentPage === "cart" && <CartPage />}
            {currentPage === "articles" && (
              <Suspense fallback={<div className="py-20 text-center">Đang tải trang bài viết...</div>}>
                <ArticlesPage />
              </Suspense>
            )}
            {currentPage === "article" && selectedArticleSlug && (
              <Suspense fallback={<div className="py-20 text-center">Đang tải bài viết...</div>}>
                <ArticleDetailPage slug={selectedArticleSlug} />
              </Suspense>
            )}
            {currentPage === "product" && selectedProduct && (
              <ProductDetailPage product={selectedProduct} />
            )}
            {currentPage === "product" && !selectedProduct && (
              <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
                <div className="text-4xl">🍵</div>
                <h1
                  className="mt-4 text-2xl"
                  style={{ fontFamily: "'Noto Serif', serif" }}
                >
                  {productsLoaded
                    ? "Không tìm thấy sản phẩm"
                    : "Đang tải sản phẩm..."}
                </h1>
                {productsLoaded && (
                  <button
                    onClick={() => navigate("home")}
                    className="mt-6 rounded-full px-6 py-3 text-sm font-semibold text-white"
                    style={{ background: "var(--primary)" }}
                  >
                    Về trang chủ
                  </button>
                )}
              </div>
            )}
          </main>
          <CartSidebar />
          <ContactBubble />
        </div>
      )}
    </AppContext.Provider>
  );
}

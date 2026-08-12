import { useState, useEffect, createContext, useContext } from "react";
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
import { AdminPage } from "./pages/AdminPage";

interface AppContextValue {
  currentPage: Page;
  navigate: (page: Page, product?: Product) => void;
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
};

function getStorefrontRoute(): StorefrontRoute {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/ve-chung-toi") return { page: "about", productId: null };
  if (path === "/lien-he") return { page: "contact", productId: null };
  if (path === "/gio-hang") return { page: "cart", productId: null };
  if (path.startsWith("/san-pham/")) {
    try {
      return {
        page: "product",
        productId: decodeURIComponent(path.slice("/san-pham/".length)),
      };
    } catch {
      return { page: "home", productId: null };
    }
  }
  return { page: "home", productId: null };
}

function getStorefrontPath(page: Page, product?: Product) {
  const paths: Record<Exclude<Page, "product">, string> = {
    home: "/",
    about: "/ve-chung-toi",
    contact: "/lien-he",
    cart: "/gio-hang",
  };

  return page === "product" && product
    ? `/san-pham/${encodeURIComponent(product.id)}`
    : paths[page as Exclude<Page, "product">] || "/";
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

  const navigate = (page: Page, product?: Product) => {
    if (page === "product" && !product) return;
    const path = getStorefrontPath(page, product);
    if (`${window.location.pathname}${window.location.search}` !== path) {
      window.history.pushState(null, "", path);
    }
    setSelectedProductId(page === "product" ? product!.id : null);
    setCurrentPage(page);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleHistoryChange = () => {
      const route = getStorefrontRoute();
      setCurrentPage(route.page);
      setSelectedProductId(route.productId);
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
        <AdminPage />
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

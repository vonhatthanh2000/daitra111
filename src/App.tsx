import {
  useState,
  useEffect,
  createContext,
  useContext,
  lazy,
  Suspense,
} from "react";
import type { Page, Product } from "./types";
import { api } from "./api";
import { Navbar } from "./components/Navbar";
import { ContactBubble } from "./components/ContactBubble";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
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
  selectedProduct: Product | null;
  products: Product[];
  saveProducts: (products: Product[]) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

type StorefrontRoute = {
  page: Page;
  productId: string | null;
  articleSlug: string | null;
};

function getStorefrontRoute(): StorefrontRoute {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/ve-chung-toi") return { page: "about", productId: null, articleSlug: null };
  if (path === "/lien-he") return { page: "contact", productId: null, articleSlug: null };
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleHistoryChange = () => {
      const route = getStorefrontRoute();
      setCurrentPage(route.page);
      setSelectedProductId(route.productId);
      setSelectedArticleSlug(route.articleSlug);
      window.scrollTo({ top: 0 });
    };

    window.addEventListener("popstate", handleHistoryChange);
    return () => window.removeEventListener("popstate", handleHistoryChange);
  }, []);

  const selectedProduct =
    products.find((product) => product.id === selectedProductId) || null;

  const value: AppContextValue = {
    currentPage,
    navigate,
    selectedProduct,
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
          <ContactBubble />
        </div>
      )}
    </AppContext.Provider>
  );
}

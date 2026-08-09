import { useState, useEffect, createContext, useContext } from 'react';
import type { CartItem, Page, Product } from './types';
import { api } from './api';
import { Navbar } from './components/Navbar';
import { CartSidebar } from './components/CartSidebar';
import { ContactBubble } from './components/ContactBubble';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CartPage } from './pages/CartPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AdminPage } from './pages/AdminPage';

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
const CART_STORAGE_KEY = 'dai-tin-cart';

function getStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];

  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>(getStoredCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);

  const saveProducts = (nextProducts: Product[]) => {
    setProducts(nextProducts);
  };

  useEffect(() => {
    api.getProducts().then(setProducts).catch((error) => {
      console.error("Không thể tải sản phẩm:", error);
    });
  }, []);

  const navigate = (page: Page, product?: Product) => {
    if (page === 'product' && product) setSelectedProduct(product);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) return removeFromCart(productId);
    setCart(prev =>
      prev.map(i => i.product.id === productId ? { ...i, quantity: qty } : i)
    );
  };

  const clearCart = () => setCart([]);

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  const value: AppContextValue = {
    currentPage, navigate, cart, addToCart, removeFromCart,
    updateQty, clearCart, cartOpen, setCartOpen, selectedProduct, cartCount, cartTotal,
    products, saveProducts,
  };

  const isAdminPage = window.location.pathname === '/admin-page';

  return (
    <AppContext.Provider value={value}>
      {isAdminPage ? (
        <AdminPage />
      ) : (
        <div className="min-h-screen" style={{ background: 'var(--background)' }}>
          <Navbar />
          <main>
            {currentPage === 'home' && <HomePage />}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'contact' && <ContactPage />}
            {currentPage === 'cart' && <CartPage />}
            {currentPage === 'product' && selectedProduct && (
              <ProductDetailPage product={selectedProduct} />
            )}
          </main>
          <CartSidebar />
          <ContactBubble />
        </div>
      )}
    </AppContext.Provider>
  );
}

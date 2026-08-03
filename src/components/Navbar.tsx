import { useApp } from '../App';
import type { Page } from '../types';

export function Navbar() {
  const { navigate, currentPage, cartCount, setCartOpen, cartOpen } = useApp();

  const navigateToProducts = () => {
    navigate('home');
    window.setTimeout(() => {
      document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  const links: { label: string; page: Page }[] = [
    { label: 'Về chúng tôi', page: 'about' },
    { label: 'Liên hệ', page: 'contact' },
  ];

  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{
        background: 'rgba(245, 242, 235, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2.5 group"
        >
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: 'var(--primary)', color: '#fff' }}
          >
            葉
          </span>
          <span
            className="text-xl tracking-tight"
            style={{ fontFamily: "'Noto Serif', serif", color: 'var(--foreground)' }}
          >
            Hakobu Tea
          </span>
        </button>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => navigate('home')}
            className="text-sm font-medium transition-colors duration-200"
            style={{
              color: currentPage === 'home' ? 'var(--primary)' : 'var(--muted-foreground)',
              fontWeight: currentPage === 'home' ? 600 : 400,
            }}
          >
            Trang chủ
          </button>
          <button
            onClick={navigateToProducts}
            className="text-sm font-medium transition-colors duration-200"
            style={{ color: 'var(--muted-foreground)' }}
          >
            Sản phẩm
          </button>
          {links.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => navigate(page)}
              className="text-sm font-medium transition-colors duration-200"
              style={{
                color: currentPage === page ? 'var(--primary)' : 'var(--muted-foreground)',
                fontWeight: currentPage === page ? 600 : 400,
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Cart button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('cart')}
            className="hidden md:block text-sm font-medium transition-colors duration-200"
            style={{ color: 'var(--muted-foreground)' }}
          >
            Giỏ hàng
          </button>
          <button
            onClick={() => setCartOpen(!cartOpen)}
            className="relative flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{ background: 'var(--primary)', color: '#fff' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && (
              <span
                className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center"
                style={{ background: '#c97a3e', color: '#fff' }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

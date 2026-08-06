import { useState } from 'react';
import { useApp } from '../App';
import { formatVnd } from '../currency';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigate, addToCart } = useApp();
  const [adding, setAdding] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAdding(true);
    addToCart(product);
    setTimeout(() => setAdding(false), 1000);
  };

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(product.rating));

  return (
    <div
      className="group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        boxShadow: '0 2px 8px rgba(26,46,26,0.04)',
      }}
      onClick={() => navigate('product', product)}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ paddingBottom: '100%', background: 'var(--secondary)' }}>
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: 'var(--primary)', color: '#fff', letterSpacing: '0.02em' }}
          >
            {product.badge}
          </span>
        )}
        {product.originalPrice && (
          <span
            className="absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full"
            style={{ background: '#c97a3e', color: '#fff' }}
          >
            Giảm giá
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider mb-1" style={{ color: 'var(--accent)', letterSpacing: '0.08em' }}>
            {product.category}
          </p>
          <h3 className="text-base font-semibold leading-snug" style={{ fontFamily: "'Noto Serif', serif" }}>
            {product.name}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
            {product.subtitle}
          </p>
        </div>

        {/* Stars */}
        <div className="flex items-center gap-1.5">
          <div className="flex gap-0.5">
            {stars.map((filled, i) => (
              <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill={filled ? '#c97a3e' : 'none'} stroke={filled ? '#c97a3e' : 'var(--border)'} strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            ))}
          </div>
          <span className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* Price + Add */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <div>
            <span className="text-base font-bold" style={{ color: 'var(--primary)' }}>
              {formatVnd(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs line-through ml-1.5" style={{ color: 'var(--muted-foreground)' }}>
                {formatVnd(product.originalPrice)}
              </span>
            )}
            <span className="text-xs ml-1" style={{ color: 'var(--muted-foreground)' }}>
              / {product.weight}
            </span>
          </div>
          <button
            onClick={handleAdd}
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: adding ? 'var(--accent)' : 'var(--primary)',
              color: '#fff',
            }}
            title="Thêm vào giỏ hàng"
          >
            {adding ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  );
}

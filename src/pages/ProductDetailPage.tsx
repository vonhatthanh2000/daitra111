import { useState } from "react";
import { useApp } from "../App";
import { ProductCard } from "../components/ProductCard";
import { formatVnd } from "../currency";
import type { Product } from "../types";

interface ProductDetailPageProps {
  product: Product;
}

export function ProductDetailPage({ product }: ProductDetailPageProps) {
  const { navigate, addToCart, products } = useApp();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.isFeatured),
    )
    .slice(0, 4);

  const stars = Array.from(
    { length: 5 },
    (_, i) => i < Math.floor(product.rating),
  );
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <nav
          className="flex items-center gap-2 text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          <button onClick={() => navigate("home")} className="hover:underline">
            Trang chủ
          </button>
          <span>/</span>
          <button onClick={() => navigate("home")} className="hover:underline">
            {product.category}
          </button>
          <span>/</span>
          <span style={{ color: "var(--foreground)" }}>{product.name}</span>
        </nav>
      </div>

      {/* Product hero */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-14 items-start">
          {/* Image */}
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{ background: "var(--secondary)", aspectRatio: "1/1" }}
          >
            <img
              src={product.image.replace("w=600&h=600", "w=900&h=900")}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span
                className="absolute top-5 left-5 text-sm font-semibold px-4 py-1.5 rounded-full"
                style={{ background: "var(--primary)", color: "#fff" }}
              >
                {product.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-2"
                style={{ color: "var(--accent)", letterSpacing: "0.12em" }}
              >
                {product.category}
              </p>
              <h1
                className="leading-tight"
                style={{
                  fontFamily: "'Noto Serif', serif",
                  fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                }}
              >
                {product.name}
              </h1>
              <p
                className="mt-1 text-sm"
                style={{ color: "var(--muted-foreground)" }}
              >
                {product.subtitle}
              </p>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {stars.map((filled, i) => (
                  <svg
                    key={i}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill={filled ? "#c97a3e" : "none"}
                    stroke={filled ? "#c97a3e" : "var(--border)"}
                    strokeWidth="2"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating}</span>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-baseline gap-3">
              <span
                className="text-3xl font-bold"
                style={{
                  fontFamily: "'Noto Serif', serif",
                  color: "var(--primary)",
                }}
              >
                {formatVnd(product.price)}
              </span>
              {product.originalPrice && (
                <span
                  className="text-base line-through"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {formatVnd(product.originalPrice)}
                </span>
              )}
              <span
                className="text-sm"
                style={{ color: "var(--muted-foreground)" }}
              >
                / {product.weight}
              </span>
              {discountPercent > 0 && (
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ background: "#fee2e2", color: "#b42318" }}
                >
                  Giảm giá {discountPercent}%
                </span>
              )}
            </div>

            {/* Description */}
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--muted-foreground)" }}
            >
              {product.description}
            </p>

            {/* Details */}
            <div
              className="p-4 rounded-xl space-y-2"
              style={{
                background: "var(--secondary)",
                border: "1px solid var(--border)",
              }}
            >
              {product.details.map((detail) => {
                const [key, ...rest] = detail.split(": ");
                const value = rest.join(": ");
                return (
                  <div key={detail} className="flex gap-2 text-xs">
                    <span
                      className="font-semibold min-w-[100px]"
                      style={{ color: "var(--foreground)" }}
                    >
                      {key}
                    </span>
                    {value && (
                      <span style={{ color: "var(--muted-foreground)" }}>
                        {value}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4">
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-full"
                style={{
                  background: "var(--muted)",
                  border: "1px solid var(--border)",
                }}
              >
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-6 h-6 flex items-center justify-center font-bold text-sm transition-colors"
                  style={{ color: "var(--primary)" }}
                >
                  −
                </button>
                <span className="text-sm font-semibold w-5 text-center">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-6 h-6 flex items-center justify-center font-bold text-sm transition-colors"
                  style={{ color: "var(--primary)" }}
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="flex-1 py-3.5 rounded-full font-medium text-sm transition-all hover:opacity-90 active:scale-95"
                style={{
                  background: added ? "var(--accent)" : "var(--primary)",
                  color: added ? "var(--foreground)" : "#fff",
                }}
              >
                {added ? "✓ Đã thêm vào giỏ" : "Thêm vào giỏ hàng"}
              </button>
            </div>

            {/* Shopping benefits */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              {[
                {
                  icon: "🚚",
                  title: "Giao hàng miễn phí",
                },
                {
                  icon: "🎁",
                  title: "Giảm giá lần mua sau",
                },
                {
                  icon: "📦",
                  title: "Giao hàng toàn quốc",
                },
                {
                  icon: "💬",
                  title: "Tư vấn 24/7",
                },
              ].map(({ icon, title }) => (
                <div
                  key={title}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-2"
                  style={{
                    background: "var(--secondary)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm"
                    style={{ background: "rgba(255,255,255,0.72)" }}
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                  <p className="text-xs font-semibold leading-snug">{title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="pt-12" style={{ borderTop: "1px solid var(--border)" }}>
          <h2
            className="text-2xl md:text-3xl mb-8"
            style={{ fontFamily: "'Noto Serif', serif" }}
          >
            Có thể bạn cũng thích
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

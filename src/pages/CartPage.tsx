import { useApp } from "../App";
import { formatVnd } from "../currency";

export function CartPage() {
  const { cart, removeFromCart, updateQty, cartTotal, navigate } = useApp();

  const freeShippingThreshold = 1000000;
  const shipping = cartTotal >= freeShippingThreshold ? 0 : 147500;
  const total = cartTotal + shipping;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h1
        className="text-4xl mb-2"
        style={{ fontFamily: "'Noto Serif', serif" }}
      >
        Giỏ hàng của bạn
      </h1>
      <p className="text-sm mb-10" style={{ color: "var(--muted-foreground)" }}>
        {cart.length === 0
          ? "Chưa có sản phẩm nào."
          : `${cart.reduce((s, i) => s + i.quantity, 0)} sản phẩm`}
      </p>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-5">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
            style={{ background: "var(--secondary)" }}
          >
            🍵
          </div>
          <p className="text-lg" style={{ fontFamily: "'Noto Serif', serif" }}>
            Giỏ hàng của bạn đang trống
          </p>
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            Khám phá bộ sưu tập để tìm loại trà dành cho bạn.
          </p>
          <button
            onClick={() => navigate("home")}
            className="mt-2 px-7 py-3.5 rounded-full font-medium text-sm transition-all hover:opacity-90"
            style={{ background: "var(--primary)", color: "#fff" }}
          >
            Xem các loại trà
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-10">
          {/* Items list */}
          <div className="md:col-span-2 space-y-4">
            {cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-5 p-5 rounded-2xl transition-all"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              >
                <button
                  onClick={() => navigate("product", product)}
                  className="flex-shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 rounded-xl object-cover hover:opacity-90 transition-opacity"
                  />
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p
                        className="text-xs font-semibold uppercase tracking-wider mb-1"
                        style={{
                          color: "var(--accent)",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {product.category}
                      </p>
                      <h3
                        className="text-base font-semibold leading-snug cursor-pointer hover:underline"
                        style={{ fontFamily: "'Noto Serif', serif" }}
                        onClick={() => navigate("product", product)}
                      >
                        {product.name}
                      </h3>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {product.weight} · {product.subtitle}
                      </p>
                    </div>
                    <p
                      className="text-base font-bold flex-shrink-0"
                      style={{ color: "var(--primary)" }}
                    >
                      {formatVnd(product.price * quantity)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity */}
                    <div
                      className="flex items-center gap-3 px-3 py-1.5 rounded-full"
                      style={{
                        background: "var(--muted)",
                        width: "fit-content",
                      }}
                    >
                      <button
                        onClick={() => updateQty(product.id, quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center rounded-full font-bold text-sm transition-colors hover:opacity-70"
                        style={{ color: "var(--primary)" }}
                      >
                        −
                      </button>
                      <span className="text-sm font-semibold w-5 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQty(product.id, quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center rounded-full font-bold text-sm transition-colors hover:opacity-70"
                        style={{ color: "var(--primary)" }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="text-xs transition-colors hover:opacity-80"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={() => navigate("home")}
              className="flex items-center gap-2 text-sm font-medium transition-colors mt-2"
              style={{ color: "var(--primary)" }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              Tiếp tục mua sắm
            </button>
          </div>

          {/* Order summary */}
          <div>
            <div
              className="p-6 rounded-2xl sticky top-24"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              <h2
                className="text-xl mb-6"
                style={{ fontFamily: "'Noto Serif', serif" }}
              >
                Tóm tắt đơn hàng
              </h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--muted-foreground)" }}>
                    Tạm tính
                  </span>
                  <span className="font-medium">{formatVnd(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--muted-foreground)" }}>
                    Phí vận chuyển
                  </span>
                  <span
                    className="font-medium"
                    style={{
                      color: shipping === 0 ? "var(--primary)" : "inherit",
                    }}
                  >
                    {shipping === 0 ? "Miễn phí 🎉" : formatVnd(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p
                    className="text-xs"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Thêm {formatVnd(freeShippingThreshold - cartTotal)} để được
                    miễn phí giao hàng
                  </p>
                )}
              </div>

              <div
                className="flex justify-between py-4 mb-5"
                style={{
                  borderTop: "1px solid var(--border)",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <span className="font-semibold">Tổng cộng</span>
                <span
                  className="font-bold text-lg"
                  style={{ color: "var(--primary)" }}
                >
                  {formatVnd(total)}
                </span>
              </div>

              <button
                className="w-full py-4 rounded-full font-medium text-sm transition-all hover:opacity-90 active:scale-98 mb-3"
                style={{ background: "var(--primary)", color: "#fff" }}
              >
                Tiến hành thanh toán
              </button>

              {/* Trust */}
              <div className="flex flex-col gap-2 mt-4">
                {[
                  "🔒 Thanh toán bảo mật",
                  "🚚 Đổi trả miễn phí trong 14 ngày",
                  "🌿 Nguồn trà bền vững",
                ].map((t) => (
                  <p
                    key={t}
                    className="text-xs"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

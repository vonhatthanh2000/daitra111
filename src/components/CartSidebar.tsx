import { useApp } from "../App";
import { formatVnd } from "../currency";

export function CartSidebar() {
  const {
    cartOpen,
    setCartOpen,
    cart,
    removeFromCart,
    updateQty,
    cartTotal,
    navigate,
  } = useApp();

  return (
    <>
      {/* Backdrop */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 transition-opacity duration-300"
          style={{
            background: "rgba(26, 46, 26, 0.35)",
            backdropFilter: "blur(2px)",
          }}
          onClick={() => setCartOpen(false)}
        />
      )}

      {/* Drawer */}
      <aside
        className="fixed top-0 right-0 h-full z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-out"
        style={{
          width: "min(420px, 100vw)",
          background: "var(--card)",
          transform: cartOpen ? "translateX(0)" : "translateX(100%)",
          borderLeft: "1px solid var(--border)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <h2 className="text-xl" style={{ fontFamily: "'Noto Serif', serif" }}>
            Giỏ hàng
          </h2>
          <button
            onClick={() => setCartOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-full transition-colors"
            style={{
              color: "var(--muted-foreground)",
              background: "var(--muted)",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl"
                style={{ background: "var(--secondary)" }}
              >
                🍵
              </div>
              <p
                style={{ color: "var(--muted-foreground)" }}
                className="text-sm"
              >
                Giỏ hàng của bạn đang trống.
                <br />
                Hãy thêm trà để bắt đầu.
              </p>
              <button
                onClick={() => setCartOpen(false)}
                className="mt-2 px-5 py-2 rounded-full text-sm font-medium transition-all hover:opacity-90"
                style={{ background: "var(--primary)", color: "#fff" }}
              >
                Xem các loại trà
              </button>
            </div>
          ) : (
            cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-3 p-3 rounded-xl"
                style={{ background: "var(--muted)" }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold leading-tight truncate">
                    {product.name}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {product.weight}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQty(product.id, quantity - 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
                        style={{
                          background: "var(--card)",
                          color: "var(--primary)",
                        }}
                      >
                        −
                      </button>
                      <span className="text-sm font-medium w-4 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQty(product.id, quantity + 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold transition-colors"
                        style={{ background: "var(--primary)", color: "#fff" }}
                      >
                        +
                      </button>
                    </div>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "var(--primary)" }}
                    >
                      {formatVnd(product.price * quantity)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="self-start mt-1 opacity-40 hover:opacity-80 transition-opacity"
                  style={{ color: "var(--foreground)" }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div
            className="px-6 py-5 space-y-4"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {/* Free shipping notice */}
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
              style={{
                background: "var(--secondary)",
                color: "var(--foreground)",
              }}
            >
              <span>🚚</span>
              <span>Miễn phí giao hàng toàn quốc cho đơn từ 1.000.000 ₫</span>
            </div>

            <div className="flex items-center justify-between">
              <span
                className="text-sm"
                style={{ color: "var(--muted-foreground)" }}
              >
                Tạm tính
              </span>
              <span className="font-semibold">{formatVnd(cartTotal)}</span>
            </div>

            <button
              onClick={() => {
                setCartOpen(false);
                navigate("cart");
              }}
              className="w-full py-3.5 rounded-full font-medium text-sm transition-all hover:opacity-90 active:scale-98"
              style={{ background: "var(--primary)", color: "#fff" }}
            >
              Xem giỏ hàng & thanh toán
            </button>

            <button
              onClick={() => setCartOpen(false)}
              className="w-full py-2.5 text-sm text-center transition-colors"
              style={{ color: "var(--muted-foreground)" }}
            >
              Tiếp tục mua sắm
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

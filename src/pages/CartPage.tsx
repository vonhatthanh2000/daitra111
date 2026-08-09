import { useState, type FormEvent } from "react";
import { useApp } from "../App";
import { api } from "../api";
import { formatVnd } from "../currency";

export function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal, navigate } =
    useApp();
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    address: "",
    phone: "",
  });
  const [submittedOrderNumber, setSubmittedOrderNumber] = useState<
    string | null
  >(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const freeShippingThreshold = 1000000;
  const shipping = cartTotal >= freeShippingThreshold ? 0 : 147500;
  const total = cartTotal + shipping;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      const order = await api.createOrder({
        customerName: customerInfo.name.trim(),
        phone: customerInfo.phone.trim(),
        address: customerInfo.address.trim(),
        items: cart.map(({ product, quantity }) => ({
          productId: product.id,
          quantity,
        })),
      });
      clearCart();
      setSubmittedOrderNumber(order.orderNumber);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Không thể tạo đơn hàng.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <h1
        className="text-4xl mb-2"
        style={{ fontFamily: "'Noto Serif', serif" }}
      >
        Giỏ hàng của bạn
      </h1>
      <p className="text-sm mb-10" style={{ color: "var(--muted-foreground)" }}>
        {submittedOrderNumber
          ? `Mã đơn hàng: ${submittedOrderNumber}`
          : cart.length === 0
            ? "Chưa có sản phẩm nào."
            : `${cart.reduce((s, i) => s + i.quantity, 0)} sản phẩm`}
      </p>

      {submittedOrderNumber ? (
        <div className="flex flex-col items-center justify-center rounded-3xl py-24 text-center">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-full text-4xl"
            style={{ background: "var(--secondary)" }}
          >
            ✓
          </div>
          <h2
            className="mt-6 text-2xl"
            style={{ fontFamily: "'Noto Serif', serif" }}
          >
            Đặt hàng thành công!
          </h2>
          <p
            className="mt-2 text-sm"
            style={{ color: "var(--muted-foreground)" }}
          >
            Đại Tín 111 đã nhận được đơn hàng của bạn và sẽ liên hệ để xác nhận.
          </p>
          <button
            onClick={() => navigate("home")}
            className="mt-7 rounded-full px-7 py-3.5 text-sm font-medium transition-all hover:opacity-90"
            style={{ background: "var(--primary)", color: "#fff" }}
          >
            Tiếp tục mua sắm
          </button>
        </div>
      ) : cart.length === 0 ? (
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
              <form onSubmit={handleSubmit}>
                <div className="mb-7">
                  <h2
                    className="text-xl mb-5"
                    style={{ fontFamily: "'Noto Serif', serif" }}
                  >
                    Thông tin nhận hàng
                  </h2>
                  <div className="space-y-4">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold">
                        Họ và tên
                      </span>
                      <input
                        required
                        type="text"
                        value={customerInfo.name}
                        onChange={(e) =>
                          setCustomerInfo((info) => ({
                            ...info,
                            name: e.target.value,
                          }))
                        }
                        placeholder="Nguyễn Văn A"
                        className="w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition-colors focus:border-[var(--primary)]"
                        style={{
                          background: "var(--background)",
                          borderColor: "var(--border)",
                          color: "var(--foreground)",
                        }}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold">
                        Số điện thoại
                      </span>
                      <input
                        required
                        type="tel"
                        value={customerInfo.phone}
                        onChange={(e) =>
                          setCustomerInfo((info) => ({
                            ...info,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="0909 270 987"
                        className="w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition-colors focus:border-[var(--primary)]"
                        style={{
                          background: "var(--background)",
                          borderColor: "var(--border)",
                          color: "var(--foreground)",
                        }}
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold">
                        Địa chỉ nhận hàng
                      </span>
                      <textarea
                        required
                        rows={3}
                        value={customerInfo.address}
                        onChange={(e) =>
                          setCustomerInfo((info) => ({
                            ...info,
                            address: e.target.value,
                          }))
                        }
                        placeholder="Số nhà, đường, phường/xã, tỉnh/thành phố"
                        className="w-full resize-none rounded-xl border px-3.5 py-3 text-sm outline-none transition-colors focus:border-[var(--primary)]"
                        style={{
                          background: "var(--background)",
                          borderColor: "var(--border)",
                          color: "var(--foreground)",
                        }}
                      />
                    </label>
                  </div>
                </div>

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
                      Thêm {formatVnd(freeShippingThreshold - cartTotal)} để
                      được miễn phí giao hàng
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
                  type="submit"
                  disabled={submitting}
                  className="mb-3 w-full rounded-full py-4 text-sm font-medium transition-all hover:opacity-90 active:scale-98 disabled:cursor-wait disabled:opacity-60"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  {submitting ? "Đang gửi đơn hàng..." : "Đặt hàng"}
                </button>

                {submitError && (
                  <p
                    className="mb-3 rounded-xl px-3 py-2 text-xs"
                    style={{ background: "#fee2e2", color: "#991b1b" }}
                  >
                    {submitError}
                  </p>
                )}

                {/* Trust */}
                <div className="flex flex-col gap-2 mt-4">
                  {[
                    "🚚 Miễn phí giao hàng cho đơn từ 1.000.000 ₫",
                    "🌿 Nguồn trà rõ ràng, minh bạch",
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
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { api } from "../api";

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      await api.createQuestion(form);
      setSent(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Không thể gửi lời nhắn.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    border: "1.5px solid var(--border)",
    background: "var(--card)",
    color: "var(--foreground)",
    fontSize: "14px",
    fontFamily: "'Noto Sans', sans-serif",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <div>
      {/* Hero */}
      <section
        className="py-20 text-center"
        style={{ background: "var(--secondary)" }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <span
            className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1.5 rounded-full"
            style={{
              background: "var(--primary)",
              color: "#fff",
              letterSpacing: "0.12em",
            }}
          >
            Liên hệ
          </span>
          <h1
            className="mb-4"
            style={{
              fontFamily: "'Noto Serif', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
            }}
          >
            Chúng tôi rất mong được lắng nghe bạn.
          </h1>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--muted-foreground)" }}
          >
            Bạn có câu hỏi về trà, đơn hàng hoặc chỉ muốn trò chuyện? Chúng tôi
            sẽ phản hồi trong một ngày làm việc.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-5 gap-12">
          {/* Form */}
          <div className="md:col-span-3">
            {sent ? (
              <div
                className="flex flex-col items-center justify-center text-center py-16 rounded-2xl"
                style={{
                  background: "var(--secondary)",
                  border: "1px solid var(--border)",
                }}
              >
                <span className="text-5xl mb-5">🍵</span>
                <h3
                  className="text-2xl mb-2"
                  style={{ fontFamily: "'Noto Serif', serif" }}
                >
                  Đã nhận được lời nhắn!
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Chúng tôi sẽ phản hồi trong một ngày làm việc. Trong lúc chờ
                  đợi, hãy thưởng thức một tách trà nhé!
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:opacity-90"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  Gửi lời nhắn khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="space-y-1.5">
                    <label
                      className="text-xs font-semibold"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Tên
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="Nguyễn Văn A"
                      style={inputStyle}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "var(--primary)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "var(--border)";
                      }}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      className="text-xs font-semibold"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Địa chỉ email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="emma@email.com"
                      style={inputStyle}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "var(--primary)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "var(--border)";
                      }}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      className="text-xs font-semibold"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Số điện thoại
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      placeholder="0909 270 987"
                      style={inputStyle}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "var(--primary)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "var(--border)";
                      }}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label
                    className="text-xs font-semibold"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Chủ đề
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, subject: e.target.value }))
                    }
                    style={{ ...inputStyle, cursor: "pointer" }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--primary)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "var(--border)";
                    }}
                  >
                    <option value="">Chọn một chủ đề…</option>
                    <option value="Hỏi về đơn hàng">Hỏi về đơn hàng</option>
                    <option value="Câu hỏi về sản phẩm">Câu hỏi về sản phẩm</option>
                    <option value="Bán sỉ / đại lý">Bán sỉ / đại lý</option>
                    <option value="Khác">Khác</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label
                    className="text-xs font-semibold"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Lời nhắn
                  </label>
                  <textarea
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="Hãy cho chúng tôi biết điều bạn cần…"
                    rows={6}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "var(--primary)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "var(--border)";
                    }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full py-4 text-sm font-medium transition-all hover:opacity-90 active:scale-98 disabled:cursor-wait disabled:opacity-60"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  {submitting ? "Đang gửi..." : "Gửi lời nhắn"}
                </button>
                {submitError && (
                  <p
                    className="rounded-xl px-3 py-2 text-sm"
                    style={{ background: "#fee2e2", color: "#991b1b" }}
                  >
                    {submitError}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Info sidebar */}
          <div className="md:col-span-2 space-y-6">
            <div
              className="p-6 rounded-2xl space-y-5"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              {[
                {
                  icon: "📞",
                  title: "Gọi cho chúng tôi",
                  lines: ["0909270987", "Nhắn tin qua Zalo", "7:00–20:00"],
                },
                {
                  icon: "📍",
                  title: "Địa chỉ",
                  lines: [
                    "10 Lý Tự Trọng",
                    "Phường 1, thành phố Cao Lãnh, Đồng Tháp",
                  ],
                },
              ].map(({ icon, title, lines }) => (
                <div key={title} className="flex gap-3">
                  <span className="text-xl mt-0.5">{icon}</span>
                  <div>
                    <p className="text-sm font-semibold mb-1">{title}</p>
                    {lines.map((l) => (
                      <p
                        key={l}
                        className="text-xs"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {l}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="hidden"
              style={{
                background: "var(--secondary)",
                border: "1px solid var(--border)",
              }}
            >
              <h3
                className="mb-5 text-xl"
                style={{ fontFamily: "'Noto Serif', serif" }}
              >
                Thông tin giao hàng
              </h3>
              <div className="space-y-5 text-xs leading-relaxed">
                <div>
                  <h4 className="mb-1 font-semibold">Khu vực giao hàng</h4>
                  <p style={{ color: "var(--muted-foreground)" }}>
                    Đại Tín 111 nhận giao hàng trên toàn quốc thông qua các đơn
                    vị vận chuyển uy tín, đảm bảo sản phẩm được đóng gói cẩn
                    thận và đến tay khách hàng an toàn.
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold">Phí vận chuyển</h4>
                  <p style={{ color: "var(--muted-foreground)" }}>
                    Phí vận chuyển được tính theo khu vực giao hàng và trọng
                    lượng đơn hàng.
                  </p>
                  <p
                    className="mt-1"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Mức phí sẽ được hiển thị khi khách hàng tiến hành đặt hàng
                    hoặc được nhân viên thông báo trước khi xác nhận đơn.
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold">Miễn phí giao hàng</h4>
                  <p style={{ color: "var(--muted-foreground)" }}>
                    Đại Tín 111 áp dụng miễn phí vận chuyển đối với các đơn hàng
                    từ 1 triệu đồng, áp dụng theo từng chương trình hoặc khu vực
                    giao hàng.
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold">Thời gian giao hàng</h4>
                  <p style={{ color: "var(--muted-foreground)" }}>
                    Khu vực nội thành: 1–2 ngày làm việc.
                    <br />
                    Các tỉnh thành khác: 2–5 ngày làm việc, tùy địa điểm và đơn
                    vị vận chuyển.
                  </p>
                </div>
                <div>
                  <h4 className="mb-1 font-semibold">Kiểm tra hàng</h4>
                  <p style={{ color: "var(--muted-foreground)" }}>
                    Quý khách vui lòng kiểm tra tình trạng sản phẩm ngay khi
                    nhận hàng. Nếu phát hiện sản phẩm bị hư hỏng do quá trình
                    vận chuyển hoặc giao sai đơn, vui lòng liên hệ với Đại Tín
                    111 để được hỗ trợ nhanh chóng.
                  </p>
                  <p
                    className="mt-2"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    Đại Tín 111 luôn cam kết mang đến sản phẩm chất lượng, đóng
                    gói cẩn thận và giao hàng đúng hẹn nhằm mang lại trải nghiệm
                    mua sắm tốt nhất cho khách hàng.
                  </p>
                </div>
              </div>
            </div>

            {/* <div
              className="p-6 rounded-2xl"
              style={{ background: 'var(--secondary)', border: '1px solid var(--border)' }}
            >
              <h4 className="text-base mb-3" style={{ fontFamily: "'Noto Serif', serif" }}>Câu hỏi thường gặp</h4>
              {[
                { q: 'Bạn có giao hàng quốc tế không?', a: 'Hiện tại chúng tôi giao hàng trên toàn quốc Việt Nam.' },
                { q: 'Tôi có thể đổi trả trà đã mở không?', a: 'Có, trong vòng 14 ngày nếu bạn chưa hài lòng vì bất kỳ lý do nào.' },
                { q: 'Sản phẩm có hữu cơ không?', a: 'Phần lớn sản phẩm đã được chứng nhận hữu cơ — hãy tìm biểu tượng chiếc lá trên từng sản phẩm.' },
              ].map(({ q, a }) => (
                <div key={q} className="mb-3">
                  <p className="text-xs font-semibold mb-0.5">{q}</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>{a}</p>
                </div>
              ))}
            </div> */}
          </div>
        </div>

        <div
          className="mt-14 rounded-3xl p-8 md:p-10"
          style={{
            background: "var(--secondary)",
            border: "1px solid var(--border)",
          }}
        >
          <h3
            className="mb-8 text-2xl"
            style={{ fontFamily: "'Noto Serif', serif" }}
          >
            Thông tin giao hàng
          </h3>
          <div className="grid gap-8 text-xs leading-relaxed md:grid-cols-2 lg:grid-cols-3">
            <div
              className="rounded-2xl border p-5"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
            >
              <h4 className="mb-1 font-semibold">Khu vực giao hàng</h4>
              <p style={{ color: "var(--muted-foreground)" }}>
                Đại Tín 111 nhận giao hàng trên toàn quốc thông qua các đơn vị
                vận chuyển uy tín, đảm bảo sản phẩm được đóng gói cẩn thận và
                đến tay khách hàng an toàn.
              </p>
            </div>
            <div
              className="rounded-2xl border p-5"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
            >
              <h4 className="mb-1 font-semibold">Phí vận chuyển</h4>
              <p style={{ color: "var(--muted-foreground)" }}>
                Phí vận chuyển được tính theo khu vực giao hàng và trọng lượng
                đơn hàng.
              </p>
              <p className="mt-1" style={{ color: "var(--muted-foreground)" }}>
                Mức phí sẽ được hiển thị khi khách hàng tiến hành đặt hàng hoặc
                được nhân viên thông báo trước khi xác nhận đơn.
              </p>
            </div>
            <div
              className="rounded-2xl border p-5"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
            >
              <h4 className="mb-1 font-semibold">Miễn phí giao hàng</h4>
              <p style={{ color: "var(--muted-foreground)" }}>
                Đại Tín 111 áp dụng miễn phí vận chuyển đối với các đơn hàng từ
                1 triệu đồng, áp dụng theo từng chương trình hoặc khu vực giao
                hàng.
              </p>
            </div>
            <div
              className="rounded-2xl border p-5"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
            >
              <h4 className="mb-1 font-semibold">Thời gian giao hàng</h4>
              <p style={{ color: "var(--muted-foreground)" }}>
                Khu vực nội thành: 1–2 ngày làm việc.
                <br />
                Các tỉnh thành khác: 2–5 ngày làm việc, tùy địa điểm và đơn vị
                vận chuyển.
              </p>
            </div>
            <div
              className="rounded-2xl border p-5 md:col-span-2 lg:col-span-2"
              style={{
                background: "var(--card)",
                borderColor: "var(--border)",
              }}
            >
              <h4 className="mb-1 font-semibold">Kiểm tra hàng</h4>
              <p style={{ color: "var(--muted-foreground)" }}>
                Quý khách vui lòng kiểm tra tình trạng sản phẩm ngay khi nhận
                hàng. Nếu phát hiện sản phẩm bị hư hỏng do quá trình vận chuyển
                hoặc giao sai đơn, vui lòng liên hệ với Đại Tín 111 để được hỗ
                trợ nhanh chóng.
              </p>
              <p className="mt-2" style={{ color: "var(--muted-foreground)" }}>
                Đại Tín 111 luôn cam kết mang đến sản phẩm chất lượng, đóng gói
                cẩn thận và giao hàng đúng hẹn nhằm mang lại trải nghiệm mua sắm
                tốt nhất cho khách hàng.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

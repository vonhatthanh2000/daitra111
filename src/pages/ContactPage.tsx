import { useState } from "react";
import { addStoredQuestion } from "../adminStorage";

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addStoredQuestion({
      id: `question-${Date.now()}`,
      ...form,
      status: "Chưa trả lời",
      adminReply: "",
      createdAt: new Date().toISOString(),
    });
    setSent(true);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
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
                      placeholder="Huong Tran"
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
                    <option value="order">Hỏi về đơn hàng</option>
                    <option value="product">Câu hỏi về sản phẩm</option>
                    <option value="wholesale">Bán sỉ / đại lý</option>
                    <option value="other">Khác</option>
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
                  className="w-full py-4 rounded-full font-medium text-sm transition-all hover:opacity-90 active:scale-98"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  Gửi lời nhắn
                </button>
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
      </section>
    </div>
  );
}

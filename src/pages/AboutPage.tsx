import { useApp } from "../App";

export function AboutPage() {
  const { navigate } = useApp();

  return (
    <div>
      {/* Hero */}
      <section
        className="relative overflow-hidden py-24"
        style={{ background: "var(--secondary)" }}
      >
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span
              className="inline-block text-xs font-semibold uppercase tracking-widest mb-4 px-3 py-1.5 rounded-full"
              style={{
                background: "var(--primary)",
                color: "#fff",
                letterSpacing: "0.12em",
              }}
            >
              Câu chuyện của chúng tôi
            </span>
            <h1
              className="leading-tight mb-6"
              style={{
                fontFamily: "'Noto Serif', serif",
                fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
                color: "var(--foreground)",
              }}
            >
              Đại Tín 111
              <br />
            </h1>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: "var(--muted-foreground)" }}
            >
              Đại Tín 111 được xây dựng trên nền tảng của một gia đình có ba thế
              hệ gắn bó với nghề trà Thái Nguyên. Từ ông bà, đến ba mẹ và nay là
              thế hệ con cháu, nghề trà không chỉ là kế sinh nhai mà còn là niềm
              tự hào và truyền thống được gìn giữ qua nhiều năm.
            </p>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: "var(--muted-foreground)" }}
            >
              Lớn lên cùng hương trà, chúng tôi thấu hiểu giá trị của từng búp
              trà, từng công đoạn tuyển chọn và chế biến. Chính vì vậy, Đại Tín
              111 ra đời với mong muốn mang đến cho khách hàng những sản phẩm
              trà chất lượng, giữ trọn hương vị nguyên bản và giá trị của trà
              Thái Nguyên.
            </p>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: "var(--muted-foreground)" }}
            >
              Chúng tôi tin rằng, một thương hiệu bền vững không chỉ được tạo
              nên từ trà ngon mà còn từ chữ Tín trong từng sản phẩm và từng lần
              phục vụ. Đó cũng là ý nghĩa của cái tên Đại Tín – lấy uy tín làm
              nền tảng, lấy chất lượng làm cam kết và lấy sự hài lòng của khách
              hàng làm mục tiêu lâu dài.
            </p>
            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: "var(--muted-foreground)" }}
            >
              Điểm khác biệt của Đại Tín 111 là sự kết hợp giữa kinh nghiệm
              nhiều thế hệ với tư duy phục vụ hiện đại. Mỗi gói trà đều được
              tuyển chọn kỹ lưỡng, đảm bảo hương thơm tự nhiên, vị trà đậm đà và
              chất lượng ổn định, xứng đáng là món quà ý nghĩa và là thức uống
              dành cho những người yêu trà.
            </p>
          </div>

          <div className="relative">
            <div
              className="rounded-3xl overflow-hidden"
              style={{ background: "#c8dcbc" }}
            >
              <img
                src="https://images.unsplash.com/photo-1764512679985-ad1eb8d58cc4?w=700&h=600&fit=crop&auto=format&q=85"
                alt="Người đánh matcha trong chén gốm truyền thống Nhật Bản"
                className="w-full h-full object-cover"
                style={{ aspectRatio: "7/6" }}
              />
            </div>
            {/* Floating stat */}
            <div
              className="absolute -bottom-5 -left-5 rounded-2xl px-5 py-4"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                boxShadow: "0 8px 32px rgba(26,46,26,0.1)",
              }}
            >
              {/* <p
                className="text-3xl font-bold"
                style={{
                  fontFamily: "'Noto Serif', serif",
                  color: "var(--primary)",
                }}
              >
                6+
              </p> */}
              {/* <p
                className="text-xs mt-0.5"
                style={{ color: "var(--muted-foreground)" }}
              >
                nông trại đối tác
                <br />
                khắp Nhật Bản & Trung Quốc
              </p> */}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2
          className="text-3xl md:text-4xl text-center mb-14"
          style={{ fontFamily: "'Noto Serif', serif" }}
        >
          Điều chúng tôi tin tưởng
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: "🌱",
              title: "Chọn trà từ vùng nguyên liệu",
              body: "Chúng tôi ưu tiên hợp tác trực tiếp với những vùng trồng trà uy tín để mang đến những búp trà tươi, sạch và giữ trọn hương vị tự nhiên.",
            },
            {
              icon: "🔍",
              title: "Rõ nguồn gốc",
              body: "Mỗi sản phẩm đều có thông tin về vùng trồng, thời điểm thu hoạch và cách chế biến. Bạn biết rõ mình đang thưởng thức loại trà nào.",
            },
            {
              icon: "🍃",
              title: "Giữ trọn hương vị tự nhiên",
              body: "Chúng tôi ưu tiên những sản phẩm ít can thiệp, hạn chế hương liệu và phụ gia để giữ được hương thơm và vị trà nguyên bản.",
            },
            {
              icon: "🌿",
              title: "Trà theo từng mùa",
              body: "Mỗi mùa cho ra hương vị khác nhau. Chúng tôi luôn cập nhật những lứa trà mới để bạn thưởng thức đúng hương vị của từng vụ.",
            },
            {
              icon: "🤝",
              title: "Kinh doanh bằng sự tử tế",
              body: "Chúng tôi mong muốn xây dựng mối quan hệ lâu dài với người trồng trà, đối tác và khách hàng bằng sự chân thành và uy tín.",
            },
            {
              icon: "💚",
              title: "Ngon với mức giá hợp lý",
              body: "Một tách trà ngon không cần phải quá đắt. Chúng tôi tối ưu chi phí để nhiều người có thể thưởng thức trà chất lượng mỗi ngày.",
            },
          ].map(({ icon, title, body }) => (
            <div
              key={title}
              className="p-6 rounded-2xl"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
              }}
            >
              <span className="text-3xl mb-4 block">{icon}</span>
              <h3
                className="text-lg mb-2"
                style={{ fontFamily: "'Noto Serif', serif" }}
              >
                {title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--muted-foreground)" }}
              >
                {body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tea sourcing map visual */}
      {/* <section
        className="py-20 relative overflow-hidden"
        style={{ background: "var(--foreground)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div>
              <h2
                className="text-3xl md:text-4xl mb-6 text-white"
                style={{ fontFamily: "'Noto Serif', serif" }}
              >
                Từ nông trại đến cửa nhà bạn
              </h2>
              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                Nông trại của chúng tôi nằm tại các vùng trà danh tiếng — Uji ở
                Kyoto, Yame ở Fukuoka và Shizuoka. Mỗi vùng mang một cá tính
                riêng được tạo nên bởi độ cao, lượng mưa và thổ nhưỡng.
              </p>
              <div className="space-y-4">
                {[
                  {
                    region: "Uji, Kyoto",
                    product: "Matcha hạng nghi lễ",
                    note: "Che bóng, tencha vụ đầu mùa",
                  },
                  {
                    region: "Yame, Fukuoka",
                    product: "Gyokuro",
                    note: "Canh tác che bóng 21 ngày",
                  },
                  {
                    region: "Shizuoka",
                    product: "Sencha & Genmaicha",
                    note: "Chế biến hấp sâu",
                  },
                  {
                    region: "Phúc Kiến, Trung Quốc",
                    product: "Trà viên Ngọc Rồng hoa nhài",
                    note: "Ướp hương nhài năm lần",
                  },
                ].map(({ region, product, note }) => (
                  <div
                    key={region}
                    className="flex items-start gap-4 p-4 rounded-xl"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <span className="text-lg mt-0.5">📍</span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {region}
                      </p>
                      <p className="text-xs" style={{ color: "var(--accent)" }}>
                        {product}
                      </p>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: "rgba(255,255,255,0.45)" }}
                      >
                        {note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="relative rounded-3xl overflow-hidden"
              style={{ background: "#1a3a25" }}
            >
              <img
                src="https://images.unsplash.com/photo-1491497895121-1334fc14d8c9?w=700&h=560&fit=crop&auto=format&q=85"
                alt="Đồi chè xanh mướt lúc bình minh"
                className="w-full object-cover opacity-80"
                style={{ aspectRatio: "5/4" }}
              />
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA */}
      <section
        className="py-20 text-center"
        style={{ background: "var(--secondary)" }}
      >
        <div className="max-w-xl mx-auto px-6">
          <h2
            className="text-3xl md:text-4xl mb-4"
            style={{ fontFamily: "'Noto Serif', serif" }}
          >
            Sẵn sàng tìm tách trà của bạn?
          </h2>
          <p
            className="text-sm mb-8"
            style={{ color: "var(--muted-foreground)" }}
          >
            Khám phá toàn bộ bộ sưu tập và cảm nhận khác biệt từ sự chăm chút.
          </p>
          <button
            onClick={() => navigate("home")}
            className="px-8 py-4 rounded-full font-medium text-sm transition-all hover:opacity-90 active:scale-95"
            style={{ background: "var(--primary)", color: "#fff" }}
          >
            Khám phá các loại trà
          </button>
        </div>
      </section>
    </div>
  );
}

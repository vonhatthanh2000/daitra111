import { useEffect, useRef, useState } from "react";
import { useApp } from "../App";
import { api } from "../api";
import { ProductCard } from "../components/ProductCard";
import hopquaCategory from "../public/hop-qua.webp";

import type { Category } from "../types";

export function HomePage() {
  const { navigate, products } = useApp();
  const [activeCategory, setActiveCategory] = useState<Category>(
    "Tất cả" as Category,
  );
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const categoryBannerTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api
      .getCategories()
      .then((categories) => setCategoryList(categories))
      .catch((error) => {
        console.error("Không thể tải danh mục:", error);
      });
  }, []);

  const productCategories = [
    ...new Set(products.map((product) => product.category)),
  ];
  const categories: Category[] = [
    "Tất cả",
    ...(categoryList.length > 0 ? categoryList : productCategories),
  ];
  const featuredProducts = products.filter((p) => p.isFeatured);
  const filteredProducts =
    activeCategory === ("Tất cả" as Category)
      ? products
      : products.filter((p) => p.category === activeCategory);

  const moveCategoryBanner = (direction: "previous" | "next") => {
    const track = categoryBannerTrackRef.current;
    if (!track) return;

    const animation = track.getAnimations()[0];
    if (animation) {
      const duration = 32000;
      const categoryStep = duration / 4;
      const currentTime = Number(animation.currentTime || 0);
      const delta = direction === "next" ? -categoryStep : categoryStep;
      animation.currentTime = (currentTime + delta + duration) % duration;
      return;
    }

    const firstCard = track.querySelector<HTMLElement>("button");
    track.parentElement?.scrollBy({
      left:
        direction === "next"
          ? (firstCard?.offsetWidth || 320) + 20
          : -((firstCard?.offsetWidth || 320) + 20),
      behavior: "smooth",
    });
  };

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative grid h-[calc(100svh-4rem)] grid-cols-1 grid-rows-[34%_66%] overflow-hidden md:grid-cols-[1.15fr_0.85fr] md:grid-rows-1">
        {/* Left — text */}
        <div
          className="relative order-2 flex flex-col justify-center px-6 py-6 leaf-pattern md:order-1 md:px-10 md:py-12 lg:px-20 lg:py-16"
          style={{ background: "var(--background)", zIndex: 1 }}
        >
          {/* <button
            onClick={() => {
              document
                .getElementById("browse")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="absolute top-6 right-10 lg:right-20 w-44 h-14 rounded-2xl text-base font-semibold text-white shadow-lg transition-all hover:opacity-90 hover:-translate-y-0.5 active:scale-95"
            style={{ background: "var(--primary)" }}
          >
            Sản phẩm
          </button> */}

          {/* Decorative leaf */}
          <div
            className="absolute top-12 right-0 w-32 h-32 rounded-full opacity-30 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
              transform: "translateX(50%)",
            }}
          />

          <span
            className="inline-block self-start mb-3 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest md:mb-4 md:text-xs"
            style={{
              background: "var(--secondary)",
              color: "var(--primary)",
              letterSpacing: "0.12em",
            }}
          >
            Trà xanh tuyển chọn
          </span>

          <h1
            className="mb-4 leading-[1.1] md:mb-6"
            style={{
              fontFamily: "'Noto Serif', serif",
              fontSize: "clamp(1.9rem, 4.5vw, 4.2rem)",
              color: "var(--foreground)",
            }}
          >
            Trọn vị tinh hoa
            <br />
            <em className="not-italic" style={{ color: "var(--primary)" }}>
              Vẹn niềm tin
            </em>
          </h1>

          <p
            className="mb-5 max-w-md text-sm leading-relaxed md:mb-8 md:text-base"
            style={{ color: "var(--muted-foreground)" }}
          >
            Đại Tín 111 được xây dựng trên nền tảng của một gia đình có ba thế
            hệ gắn bó với nghề trà Thái Nguyên. Từ ông bà, đến ba mẹ và nay là
            thế hệ con cháu, nghề trà không chỉ là kế sinh nhai mà còn là niềm
            tự hào và truyền thống được gìn giữ qua nhiều năm.
          </p>

          <div className="flex flex-wrap gap-2 md:gap-3">
            <button
              onClick={() => {
                const el = document.getElementById("browse");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:opacity-90 active:scale-95 md:px-7 md:py-3.5"
              style={{ background: "var(--primary)", color: "#fff" }}
            >
              Khám phá các loại trà
            </button>
            <button
              onClick={() => navigate("about")}
              className="rounded-full border px-5 py-2.5 text-sm font-medium transition-all hover:opacity-80 md:px-7 md:py-3.5"
              style={{
                border: "1.5px solid var(--primary)",
                color: "var(--primary)",
                background: "transparent",
              }}
            >
              Câu chuyện của chúng tôi
            </button>
          </div>
        </div>

        {/* Right — hero image */}
        <div
          className="relative order-1 block md:order-2"
          style={{ background: "var(--secondary)" }}
        >
          <img
            src="https://images.unsplash.com/photo-1702480252250-65df40d4c04c?w=900&h=1200&fit=crop&auto=format&q=85"
            alt="Những luống trà xanh được che bóng tại Nhật Bản"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, var(--background) 0%, transparent 12%), linear-gradient(to top, rgba(26,46,26,0.2) 0%, transparent 40%)",
            }}
          />

          {/* Floating product badge */}
          <div
            className="absolute bottom-10 left-8 rounded-2xl px-5 py-4"
            style={{
              background: "rgba(255,255,255,0.90)",
              backdropFilter: "blur(12px)",
              border: "1px solid var(--border)",
              boxShadow: "0 8px 32px rgba(26,46,26,0.12)",
            }}
          ></div>
        </div>
      </section>

      {/* ── Trust bar ────────────────────────────────────── */}
      <section className="py-5" style={{ background: "var(--primary)" }}>
        <div className="max-w-5xl mx-auto px-6">
          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: "🚚",
                title: "Miễn phí giao hàng toàn quốc",
                body: "Áp dụng cho mọi đơn hàng",
              },
              {
                icon: "🌿",
                title: "Tuyển chọn trực tiếp từ nông trại",
                body: "Nhật Bản, Trung Quốc và hơn thế nữa",
              },
              {
                icon: "♻️",
                title: "Bao bì thân thiện môi trường",
                body: "Túi ủ phân 100%",
              },
            ].map(({ icon, title, body }) => (
              <div key={title} className="flex items-center gap-4 py-2">
                <span className="text-2xl">{icon}</span>
                <div>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#fff" }}
                  >
                    {title}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </section>

      {/* ── Featured products ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-2"
              style={{ color: "var(--accent)", letterSpacing: "0.12em" }}
            >
              Bán chạy nhất
            </p>
            <h2
              className="text-3xl md:text-4xl"
              style={{ fontFamily: "'Noto Serif', serif" }}
            >
              Những loại trà được yêu thích
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ── Category banner ───────────────────────────────── */}
      <section
        className="relative overflow-hidden py-20"
        style={{ background: "var(--secondary)" }}
      >
        <div className="category-banner-marquee">
          <div ref={categoryBannerTrackRef} className="category-banner-track">
            {[false, true].map((isDuplicate) => (
              <div
                key={isDuplicate ? "duplicate" : "primary"}
                className="category-banner-group"
                aria-hidden={isDuplicate || undefined}
              >
                {[
                  {
                    title: "Trà Thái Nguyên",
                    desc: "Trà xanh đậm vị, thơm cốm và hậu ngọt đặc trưng",
                    img: "https://images.unsplash.com/photo-1611836579732-d4dd63dc5492?w=700&h=525&fit=crop&auto=format&q=85",
                    cat: "Trà Thái Nguyên" as Category,
                  },
                  {
                    title: "SET Quà tặng / Hộp trà",
                    desc: "Món quà trà chỉn chu cho người thân và đối tác",
                    img: hopquaCategory,
                    cat: "SET Quà tặng / Hộp trà" as Category,
                  },
                  {
                    title: "Dòng trà hương",
                    desc: "Hương sen, nhài thanh nhã hòa cùng vị trà tinh tuyển",
                    img: "https://bizweb.dktcdn.net/100/025/663/files/uong-tra-xanh-co-tac-dung-gi-5.jpg?v=1620745302979",
                    cat: "Dòng trà hương" as Category,
                  },
                  {
                    title: "Trà Oolong",
                    desc: "Hương hoa tự nhiên, vị êm dịu và hậu ngọt sâu",
                    img: "https://icdn.dantri.com.vn/lsvaPE0d7foDdfJ7sLS/Image/2014/07/2-45aa5.jpg",
                    cat: "Trà Oolong" as Category,
                  },
                ].map(({ title, desc, img, cat }) => (
                  <button
                    key={title}
                    type="button"
                    tabIndex={isDuplicate ? -1 : undefined}
                    onClick={() => {
                      setActiveCategory(cat);
                      document
                        .getElementById("browse")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="group relative w-[78vw] shrink-0 overflow-hidden rounded-2xl text-left transition-all hover:-translate-y-1 hover:shadow-xl sm:w-80 lg:w-[22rem]"
                    style={{ aspectRatio: "4/3", background: "#c8dcbc" }}
                  >
                    <img
                      src={img}
                      alt={title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(26,46,26,0.78) 0%, rgba(26,46,26,0.08) 68%)",
                      }}
                    />
                    <div className="absolute bottom-0 left-0 p-5 text-white">
                      <h3
                        className="text-lg font-semibold"
                        style={{ fontFamily: "'Noto Serif', serif" }}
                      >
                        {title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed opacity-85">
                        {desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => moveCategoryBanner("previous")}
          className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-2xl font-medium shadow-lg transition-transform hover:scale-105 md:left-6"
          style={{
            background: "rgba(255,255,255,0.94)",
            color: "var(--primary)",
          }}
          aria-label="Xem danh mục trước"
        >
          &lt;
        </button>
        <button
          type="button"
          onClick={() => moveCategoryBanner("next")}
          className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-2xl font-medium shadow-lg transition-transform hover:scale-105 md:right-6"
          style={{
            background: "rgba(255,255,255,0.94)",
            color: "var(--primary)",
          }}
          aria-label="Xem danh mục tiếp theo"
        >
          &gt;
        </button>
      </section>

      {/* ── Browse / Filter ───────────────────────────────── */}
      <section id="browse" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end gap-6 mb-10">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-2"
              style={{ color: "var(--accent)", letterSpacing: "0.12em" }}
            >
              Khám phá bộ sưu tập
            </p>
            <h2
              className="text-3xl md:text-4xl"
              style={{ fontFamily: "'Noto Serif', serif" }}
            >
              Tất cả trà
            </h2>
          </div>

          {/* Category filters */}
          <div
            className="flex flex-wrap gap-2 md:ml-auto md:justify-end"
            aria-label="Lọc sản phẩm theo danh mục"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className="rounded-full px-4 py-2 text-sm font-medium transition-all duration-200"
                style={{
                  background:
                    activeCategory === cat ? "var(--primary)" : "var(--card)",
                  color:
                    activeCategory === cat ? "#fff" : "var(--muted-foreground)",
                  border: "1.5px solid",
                  borderColor:
                    activeCategory === cat ? "var(--primary)" : "var(--border)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <section className="py-20" style={{ background: "var(--muted)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <h2
            className="text-3xl md:text-4xl text-center mb-12"
            style={{ fontFamily: "'Noto Serif', serif" }}
          >
            Khách hàng nói gì về chúng tôi
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "Matcha hạng nghi lễ đã thay đổi thói quen buổi sáng của tôi. Vị trà sâu và ngọt rất riêng mà tôi chưa từng tìm thấy ở nơi khác.",
                name: "Minh T.",
                location: "Hà Nội",
              },
              {
                quote:
                  "Tôi rất thích cách cửa hàng chọn trà trực tiếp từ nông trại. Mỗi tách trà đều cho cảm nhận rõ sự chăm chút.",
                name: "Lan N.",
                location: "TP. Hồ Chí Minh",
              },
              {
                quote:
                  "Giao hàng nhanh, bao bì đẹp và Genmaicha thì tuyệt vời. Đây là cửa hàng trà trực tuyến yêu thích của tôi.",
                name: "Anh P.",
                location: "Đà Nẵng",
              },
            ].map(({ quote, name, location }) => (
              <div
                key={name}
                className="p-6 rounded-2xl"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="#c97a3e"
                      stroke="none"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p
                  className="text-sm leading-relaxed italic mb-5"
                  style={{ color: "var(--foreground)" }}
                >
                  "{quote}"
                </p>
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background: "var(--secondary)",
                      color: "var(--primary)",
                    }}
                  >
                    {name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{name}</p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer
        className="py-12"
        style={{
          background: "var(--foreground)",
          color: "rgba(255,255,255,0.7)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-8 mb-10 md:grid-cols-5">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-3">
                <span
                  className="text-white text-lg"
                  style={{ fontFamily: "'Noto Serif', serif" }}
                >
                  Đại Tín 111
                </span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                Đại Tín 111 được xây dựng trên nền tảng của một gia đình có ba
                thế hệ gắn bó với nghề trà Thái Nguyên.
              </p>
            </div>
            {[
              {
                heading: "Mua sắm",
                links: [
                  "Trà Thái Nguyên",
                  "SET QUÀ TẶNG / HỘP TRÀ",
                  "Dòng trà hương",
                  "Trà Oolong",
                ],
              },
              {
                heading: "Về Dai Tin 111",
                links: [
                  "Về chúng tôi",
                  "Bài viết về trà",
                  "Phát triển bền vững",
                  "Liên hệ",
                  "Câu hỏi thường gặp",
                ],
              },
            ].map(({ heading, links }) => (
              <div key={heading}>
                <h4 className="text-white text-sm font-semibold mb-3">
                  {heading}
                </h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      {link === "Bài viết về trà" ? (
                        <button
                          type="button"
                          onClick={() => navigate("articles")}
                          className="text-sm transition-colors hover:text-white"
                        >
                          {link}
                        </button>
                      ) : (
                        <span className="cursor-pointer text-sm transition-colors hover:text-white">
                          {link}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h4 className="mb-3 text-sm font-semibold text-white">
                Thông tin liên hệ
              </h4>
              <div className="space-y-3 text-sm">
                <a
                  href="tel:0909270987"
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <span aria-hidden="true">📞</span>
                  <span>0909.270.987</span>
                </a>
                <p className="flex items-start gap-2.5 leading-relaxed">
                  <span aria-hidden="true">📍</span>
                  <span>10 Lý Tự Trọng, Phường Cao Lãnh, Tỉnh Đồng Tháp</span>
                </p>
              </div>
            </div>
          </div>
          <div
            className="flex flex-col md:flex-row items-center justify-between pt-6 text-xs gap-2"
            style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
          ></div>
        </div>
      </footer>
    </div>
  );
}

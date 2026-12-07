import { useApp } from "../App";
import type { Page } from "../types";
import logo from "../public/logo.png";

export function Navbar() {
  const { navigate, currentPage } = useApp();

  const links: { label: string; page: Page }[] = [
    { label: "Bài viết về trà", page: "articles" },
    { label: "Về chúng tôi", page: "about" },
    { label: "Liên hệ", page: "contact" },
  ];

  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{
        background: "rgba(245, 242, 235, 0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div className="relative max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate("home")}
          className="flex items-center gap-2.5 group"
          aria-label="Về trang chủ Đại Tín 111"
        >
          <img
            src={logo}
            alt="Đại Tín 111"
            className="h-10 w-10 object-contain"
          />
          <span
            className="text-base tracking-tight"
            style={{
              fontFamily: "'Noto Serif', serif",
              color: "var(--primary)",
            }}
          >
            Đại Tín 111
          </span>
        </button>

        {/* Nav links (centered) */}
        <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8">
          <button
            onClick={() => navigate("home")}
            className="text-sm font-medium transition-colors duration-200"
            style={{
              color:
                currentPage === "home"
                  ? "var(--primary)"
                  : "var(--muted-foreground)",
              fontWeight: currentPage === "home" ? 600 : 400,
            }}
          >
            Trang chủ
          </button>
          {links.map(({ label, page }) => (
            <button
              key={page}
              onClick={() => navigate(page)}
              className="text-sm font-medium transition-colors duration-200"
              style={{
                color:
                  currentPage === page
                    ? "var(--primary)"
                    : "var(--muted-foreground)",
                fontWeight: currentPage === page ? 600 : 400,
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

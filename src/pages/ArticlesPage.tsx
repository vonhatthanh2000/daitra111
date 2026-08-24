import { useEffect, useState } from "react";
import { useApp } from "../App";
import { api } from "../api";
import type { ArticleSummary } from "../types";

function formatDate(value: string | null) {
  return value
    ? new Intl.DateTimeFormat("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }).format(new Date(value))
    : "";
}

export function ArticlesPage() {
  const { navigate } = useApp();
  const [articles, setArticles] = useState<ArticleSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getArticles()
      .then(setArticles)
      .catch((requestError) =>
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Không thể tải bài viết.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto min-h-[70vh] max-w-7xl px-6 py-14 md:py-20">
      <div className="max-w-2xl">
        <p
          className="text-xs font-semibold uppercase tracking-[0.16em]"
          style={{ color: "var(--accent)" }}
        >
          Góc thưởng trà
        </p>
        <h1 className="mt-2 text-4xl md:text-5xl">Bài viết về trà</h1>
        <p
          className="mt-4 leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          Câu chuyện, kiến thức và cách thưởng thức trà được chia sẻ từ Đại Tín 111.
        </p>
      </div>

      {loading && <p className="py-16 text-center">Đang tải bài viết...</p>}
      {error && (
        <p className="mt-10 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}
      {!loading && !error && articles.length === 0 && (
        <div className="mt-12 rounded-3xl p-12 text-center" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <p className="text-4xl">🍵</p>
          <h2 className="mt-4 text-xl">Chưa có bài viết</h2>
          <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Những câu chuyện về trà sẽ sớm được cập nhật tại đây.
          </p>
        </div>
      )}

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <button
            key={article.id}
            type="button"
            onClick={() => navigate("article", article.slug)}
            className="group overflow-hidden rounded-3xl text-left transition-all hover:-translate-y-1 hover:shadow-xl"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <img
              src={article.coverImage}
              alt={article.title}
              className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="p-5">
              <p className="text-xs font-semibold" style={{ color: "var(--accent)" }}>
                {formatDate(article.publishedAt)}
              </p>
              <h2 className="mt-2 text-xl leading-snug">{article.title}</h2>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                {article.excerpt}
              </p>
              <span className="mt-5 inline-block text-sm font-semibold" style={{ color: "var(--primary)" }}>
                Đọc bài viết →
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

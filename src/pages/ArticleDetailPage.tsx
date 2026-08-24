import { useEffect, useState } from "react";
import { api } from "../api";
import { ArticleView } from "../components/ArticleView";
import type { Article } from "../types";

export function ArticleDetailPage({ slug }: { slug: string }) {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .getArticle(slug)
      .then(setArticle)
      .catch((requestError) =>
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Không thể tải bài viết.",
        ),
      )
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <div className="flex min-h-[60vh] items-center justify-center">Đang tải bài viết...</div>;
  }
  if (error || !article) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 text-center">
        <p className="text-4xl">🍃</p>
        <h1 className="mt-4 text-2xl">Không tìm thấy bài viết</h1>
        <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Bài viết có thể đã được gỡ xuất bản hoặc đường dẫn không đúng.
        </p>
      </div>
    );
  }

  return <ArticleView {...article} />;
}

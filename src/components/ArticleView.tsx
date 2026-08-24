import { ArticleBody } from "./ArticleBody";
import type { ArticleContent } from "../types";

interface ArticleViewProps {
  title: string;
  excerpt: string;
  coverImage: string;
  content: ArticleContent;
  publishedAt?: string | null;
  preview?: boolean;
}

function formatArticleDate(value?: string | null) {
  if (!value) return "Bản xem trước";
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function ArticleView({
  title,
  excerpt,
  coverImage,
  content,
  publishedAt,
  preview = false,
}: ArticleViewProps) {
  return (
    <article className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <header className="mx-auto max-w-3xl text-center">
        <p
          className="text-xs font-semibold uppercase tracking-[0.16em]"
          style={{ color: "var(--accent)" }}
        >
          {preview ? "Xem trước bài viết" : "Bài viết về trà"}
        </p>
        <h1 className="mt-3 text-3xl leading-tight md:text-5xl">
          {title || "Bài viết chưa có tiêu đề"}
        </h1>
        {excerpt && (
          <p
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed md:text-lg"
            style={{ color: "var(--muted-foreground)" }}
          >
            {excerpt}
          </p>
        )}
        <p
          className="mt-4 text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          Đại Tín 111 · {formatArticleDate(publishedAt)}
        </p>
      </header>

      {coverImage && (
        <img
          src={coverImage}
          alt={title || "Ảnh bìa bài viết"}
          className="mt-10 aspect-[16/9] w-full rounded-3xl object-cover shadow-sm"
        />
      )}

      <div className="mx-auto mt-10 max-w-3xl">
        <ArticleBody content={content} />
      </div>
    </article>
  );
}

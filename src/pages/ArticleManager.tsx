import { useEffect, useState } from "react";
import { api } from "../api";
import { ArticleView } from "../components/ArticleView";
import { RichTextEditor } from "../components/RichTextEditor";
import type { Article, ArticleContent, ArticleDraft } from "../types";

const emptyContent: ArticleContent = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

const blankDraft = (): ArticleDraft => ({
  title: "",
  excerpt: "",
  coverImage: "",
  content: emptyContent,
});

function hasArticleContent(node: ArticleContent): boolean {
  if (node.type === "image" && node.attrs?.src) return true;
  if (node.text?.trim()) return true;
  return node.content?.some(hasArticleContent) || false;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function ArticleManager() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [editing, setEditing] = useState<Article | null>(null);
  const [draft, setDraft] = useState<ArticleDraft>(blankDraft);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorKey, setEditorKey] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const loadArticles = () => {
    api
      .getAdminArticles()
      .then((items) => {
        setArticles(items);
        setError("");
      })
      .catch((requestError) =>
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Không thể tải bài viết.",
        ),
      );
  };

  useEffect(loadArticles, []);

  const openNew = () => {
    setEditing(null);
    setDraft(blankDraft());
    setEditorKey((value) => value + 1);
    setEditorOpen(true);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openEdit = (article: Article) => {
    setEditing(article);
    setDraft({
      title: article.title,
      excerpt: article.excerpt,
      coverImage: article.coverImage,
      content: article.content,
    });
    setEditorKey((value) => value + 1);
    setEditorOpen(true);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateArticleInList = (article: Article) => {
    setArticles((current) => {
      const exists = current.some((item) => item.id === article.id);
      return exists
        ? current.map((item) => (item.id === article.id ? article : item))
        : [article, ...current];
    });
  };

  const persistDraft = async () => {
    const saved = editing
      ? await api.updateArticle(editing.id, draft)
      : await api.createArticle(draft);
    setEditing(saved);
    updateArticleInList(saved);
    return saved;
  };

  const saveDraft = async () => {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await persistDraft();
      setMessage("Đã lưu bài viết.");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Không thể lưu bài viết.",
      );
    } finally {
      setBusy(false);
    }
  };

  const canPublish =
    Boolean(draft.title.trim()) &&
    Boolean(draft.excerpt.trim()) &&
    Boolean(draft.coverImage.trim()) &&
    hasArticleContent(draft.content);

  const publish = async () => {
    if (!canPublish) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const saved = await persistDraft();
      const published = await api.publishArticle(saved.id);
      setEditing(published);
      updateArticleInList(published);
      setMessage("Bài viết đã được xuất bản.");
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Không thể xuất bản bài viết.",
      );
    } finally {
      setBusy(false);
    }
  };

  const unpublish = async (article: Article) => {
    if (!window.confirm("Gỡ bài viết này khỏi trang công khai?")) return;
    try {
      const updated = await api.unpublishArticle(article.id);
      updateArticleInList(updated);
      if (editing?.id === updated.id) setEditing(updated);
      setMessage("Đã gỡ xuất bản bài viết.");
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể gỡ bài viết.");
    }
  };

  const remove = async (article: Article) => {
    if (!window.confirm(`Xóa bài viết “${article.title || "Chưa có tiêu đề"}”?`)) return;
    try {
      await api.deleteArticle(article.id);
      setArticles((current) => current.filter((item) => item.id !== article.id));
      if (editing?.id === article.id) {
        setEditorOpen(false);
        setEditing(null);
      }
      setMessage("Đã xóa bài viết.");
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể xóa bài viết.");
    }
  };

  const uploadCover = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      setError("Ảnh bìa phải là JPG/PNG và không lớn hơn 5MB.");
      return;
    }
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const response = await fetch("/api/admin/article-upload", { method: "POST", body: formData });
      const result = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !result.url) throw new Error(result.error || "Không thể tải ảnh bìa.");
      setDraft((current) => ({ ...current, coverImage: result.url! }));
      setError("");
      event.target.value = "";
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Không thể tải ảnh bìa.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl">Bài viết về trà</h2>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Viết, xem trước và xuất bản nội dung cho khách hàng.
          </p>
        </div>
        <button type="button" onClick={openNew} className="rounded-full px-5 py-2.5 text-sm font-semibold text-white" style={{ background: "var(--primary)" }}>
          + Viết bài mới
        </button>
      </div>

      {message && <p className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800">{message}</p>}
      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}

      {editorOpen && (
        <section className="rounded-3xl p-5 md:p-7" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                {editing ? "Chỉnh sửa bài viết" : "Bài viết mới"}
              </p>
              <h3 className="mt-1 text-xl">{draft.title || "Chưa có tiêu đề"}</h3>
            </div>
            <button type="button" onClick={() => setEditorOpen(false)} className="rounded-full px-4 py-2 text-sm" style={{ background: "var(--muted)" }}>
              Đóng trình soạn thảo
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>Tiêu đề bài viết</span>
              <input maxLength={240} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} className="w-full rounded-xl border px-4 py-3 outline-none focus:border-[var(--primary)]" placeholder="Ví dụ: Cách pha trà Thái Nguyên thơm ngon" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>Ảnh bìa</span>
              <input type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" onChange={uploadCover} className="block w-full rounded-xl border px-3 py-2 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[var(--secondary)] file:px-3 file:py-2 file:text-xs file:font-semibold" />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1.5 block text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>Mô tả ngắn</span>
              <textarea maxLength={1000} value={draft.excerpt} onChange={(event) => setDraft({ ...draft, excerpt: event.target.value })} className="min-h-24 w-full rounded-xl border px-4 py-3 outline-none focus:border-[var(--primary)]" placeholder="Đoạn giới thiệu xuất hiện trên thẻ bài viết..." />
            </label>
          </div>

          {draft.coverImage && <img src={draft.coverImage} alt="Xem trước ảnh bìa" className="mt-5 aspect-[16/6] w-full rounded-2xl object-cover" />}

          <div className="mt-6">
            <p className="mb-2 text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>Nội dung bài viết</p>
            <RichTextEditor key={editorKey} content={draft.content} onChange={(content) => setDraft((current) => ({ ...current, content }))} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" disabled={busy} onClick={saveDraft} className="rounded-full px-5 py-2.5 text-sm font-semibold disabled:opacity-50" style={{ background: "var(--secondary)", color: "var(--primary)" }}>
              {busy ? "Đang lưu..." : editing?.status === "published" ? "Lưu thay đổi" : "Lưu bản nháp"}
            </button>
            <button type="button" onClick={() => setPreviewOpen(true)} className="rounded-full border px-5 py-2.5 text-sm font-semibold" style={{ borderColor: "var(--primary)", color: "var(--primary)" }}>
              Xem trước
            </button>
            {editing?.status === "published" ? (
              <button type="button" onClick={() => unpublish(editing)} className="rounded-full px-5 py-2.5 text-sm font-semibold" style={{ background: "#fef3c7", color: "#92400e" }}>
                Gỡ xuất bản
              </button>
            ) : (
              <button type="button" disabled={busy || !canPublish} onClick={publish} className="rounded-full px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40" style={{ background: "var(--primary)" }} title={canPublish ? "Xuất bản bài viết" : "Cần đủ tiêu đề, mô tả, ảnh bìa và nội dung"}>
                Xuất bản
              </button>
            )}
          </div>
        </section>
      )}

      <div className="space-y-4">
        {articles.map((article) => (
          <article key={article.id} className="flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            {article.coverImage ? <img src={article.coverImage} alt="" className="h-28 w-full rounded-xl object-cover sm:w-44" /> : <div className="flex h-28 w-full items-center justify-center rounded-xl text-3xl sm:w-44" style={{ background: "var(--muted)" }}>🍵</div>}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ background: article.status === "published" ? "#dcfce7" : "#fef3c7", color: article.status === "published" ? "#15803d" : "#92400e" }}>
                  {article.status === "published" ? "Đã xuất bản" : "Bản nháp"}
                </span>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>Cập nhật {formatDate(article.updatedAt)}</span>
              </div>
              <h3 className="mt-2 truncate text-lg font-semibold">{article.title || "Chưa có tiêu đề"}</h3>
              <p className="mt-1 line-clamp-2 text-sm" style={{ color: "var(--muted-foreground)" }}>{article.excerpt || "Chưa có mô tả ngắn."}</p>
            </div>
            <div className="flex flex-wrap gap-2 sm:w-40 sm:flex-col">
              <button type="button" onClick={() => openEdit(article)} className="rounded-lg px-3 py-2 text-xs font-semibold" style={{ background: "var(--secondary)", color: "var(--primary)" }}>Chỉnh sửa</button>
              {article.status === "published" && <button type="button" onClick={() => window.open(`/bai-viet-ve-tra/${article.slug}`, "_blank", "noopener,noreferrer")} className="rounded-lg px-3 py-2 text-xs font-semibold" style={{ background: "var(--muted)" }}>Xem bài đăng</button>}
              <button type="button" onClick={() => remove(article)} className="rounded-lg px-3 py-2 text-xs" style={{ color: "#b42318" }}>Xóa</button>
            </div>
          </article>
        ))}
        {articles.length === 0 && <div className="rounded-2xl px-6 py-14 text-center" style={{ background: "var(--card)", border: "1px solid var(--border)" }}><p className="text-4xl">✍️</p><p className="mt-3 font-semibold">Chưa có bài viết</p><p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>Nhấn “Viết bài mới” để bắt đầu.</p></div>}
      </div>

      {previewOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 p-3 md:p-8">
          <div className="mx-auto min-h-full max-w-6xl overflow-hidden rounded-3xl" style={{ background: "var(--background)" }}>
            <div className="sticky top-0 z-20 flex items-center justify-between border-b px-5 py-3" style={{ background: "rgba(255,255,255,0.96)", borderColor: "var(--border)" }}>
              <p className="text-sm font-semibold">Xem trước bài viết</p>
              <button type="button" onClick={() => setPreviewOpen(false)} className="rounded-full px-4 py-2 text-sm" style={{ background: "var(--muted)" }}>Đóng</button>
            </div>
            <ArticleView {...draft} publishedAt={editing?.publishedAt} preview />
          </div>
        </div>
      )}
    </div>
  );
}

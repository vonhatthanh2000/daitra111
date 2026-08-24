import { useRef, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { createArticleExtensions } from "../articleEditor";
import type { ArticleContent } from "../types";

interface RichTextEditorProps {
  content: ArticleContent;
  onChange: (content: ArticleContent) => void;
}

function ToolButton({
  label,
  title,
  active = false,
  disabled = false,
  onClick,
}: {
  label: string;
  title: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className="min-w-9 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35"
      style={{
        background: active ? "var(--secondary)" : "var(--card)",
        borderColor: active ? "var(--primary)" : "var(--border)",
        color: active ? "var(--primary)" : "var(--foreground)",
      }}
    >
      {label}
    </button>
  );
}

export function RichTextEditor({ content, onChange }: RichTextEditorProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [uploadMessage, setUploadMessage] = useState("");
  const editor = useEditor({
    extensions: createArticleExtensions(),
    content,
    immediatelyRender: false,
    onUpdate: ({ editor: currentEditor }) => {
      onChange(currentEditor.getJSON() as ArticleContent);
    },
  });

  if (!editor) return <div className="min-h-72 p-5">Đang mở trình soạn thảo...</div>;

  const addLink = () => {
    const previousUrl = editor.getAttributes("link").href || "";
    const url = window.prompt("Nhập đường dẫn liên kết:", previousUrl);
    if (url === null) return;
    if (!url.trim()) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run();
  };

  const uploadImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setUploadMessage("Vui lòng chọn ảnh JPG hoặc PNG.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadMessage("Ảnh không được lớn hơn 5MB.");
      return;
    }
    setUploadMessage("Đang tải ảnh lên...");
    try {
      const formData = new FormData();
      formData.append("image", file);
      const response = await fetch("/api/admin/article-upload", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !result.url) {
        throw new Error(result.error || "Không thể tải ảnh lên.");
      }
      editor.chain().focus().setImage({ src: result.url }).run();
      setUploadMessage("");
      event.target.value = "";
    } catch (error) {
      setUploadMessage(
        error instanceof Error ? error.message : "Không thể tải ảnh lên.",
      );
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
      <div className="sticky top-0 z-10 flex flex-wrap gap-2 border-b p-3" style={{ borderColor: "var(--border)", background: "rgba(255,255,255,0.97)" }}>
        <ToolButton label="H2" title="Tiêu đề lớn" active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} />
        <ToolButton label="H3" title="Tiêu đề nhỏ" active={editor.isActive("heading", { level: 3 })} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} />
        <ToolButton label="B" title="In đậm" active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()} />
        <ToolButton label="I" title="In nghiêng" active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()} />
        <ToolButton label="U" title="Gạch chân" active={editor.isActive("underline")} onClick={() => editor.chain().focus().toggleUnderline().run()} />
        <ToolButton label="• Danh sách" title="Danh sách dấu chấm" active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()} />
        <ToolButton label="1. Danh sách" title="Danh sách đánh số" active={editor.isActive("orderedList")} onClick={() => editor.chain().focus().toggleOrderedList().run()} />
        <ToolButton label="❝" title="Trích dẫn" active={editor.isActive("blockquote")} onClick={() => editor.chain().focus().toggleBlockquote().run()} />
        <ToolButton label="🔗" title="Thêm hoặc sửa liên kết" active={editor.isActive("link")} onClick={addLink} />
        <ToolButton label="⇤" title="Căn trái" active={editor.isActive({ textAlign: "left" })} onClick={() => editor.chain().focus().setTextAlign("left").run()} />
        <ToolButton label="↔" title="Căn giữa" active={editor.isActive({ textAlign: "center" })} onClick={() => editor.chain().focus().setTextAlign("center").run()} />
        <ToolButton label="⇥" title="Căn phải" active={editor.isActive({ textAlign: "right" })} onClick={() => editor.chain().focus().setTextAlign("right").run()} />
        <ToolButton label="🖼 Ảnh" title="Chèn ảnh tại vị trí con trỏ" onClick={() => imageInputRef.current?.click()} />
        <ToolButton label="↶" title="Hoàn tác" disabled={!editor.can().chain().focus().undo().run()} onClick={() => editor.chain().focus().undo().run()} />
        <ToolButton label="↷" title="Làm lại" disabled={!editor.can().chain().focus().redo().run()} onClick={() => editor.chain().focus().redo().run()} />
        <input ref={imageInputRef} type="file" accept="image/jpeg,image/png,.jpg,.jpeg,.png" onChange={uploadImage} className="hidden" />
      </div>
      {uploadMessage && <p className="border-b px-4 py-2 text-xs" style={{ borderColor: "var(--border)", color: uploadMessage.startsWith("Đang") ? "var(--primary)" : "#b42318" }}>{uploadMessage}</p>}
      <EditorContent editor={editor} className="article-editor article-content" />
    </div>
  );
}

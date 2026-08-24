import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { createArticleExtensions } from "../articleEditor";
import type { ArticleContent } from "../types";

export function ArticleBody({ content }: { content: ArticleContent }) {
  const editor = useEditor({
    extensions: createArticleExtensions(true),
    content,
    editable: false,
    immediatelyRender: false,
  });

  useEffect(() => {
    if (editor) editor.commands.setContent(content);
  }, [content, editor]);

  return <EditorContent editor={editor} className="article-content" />;
}

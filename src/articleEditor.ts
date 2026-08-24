import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import StarterKit from "@tiptap/starter-kit";

export function createArticleExtensions(openLinks = false) {
  return [
    StarterKit.configure({
      heading: { levels: [2, 3] },
      link: {
        openOnClick: openLinks,
        autolink: true,
        HTMLAttributes: {
          rel: "noopener noreferrer",
          target: "_blank",
        },
      },
    }),
    Image.configure({
      allowBase64: false,
      HTMLAttributes: { loading: "lazy" },
    }),
    TextAlign.configure({ types: ["heading", "paragraph"] }),
  ];
}

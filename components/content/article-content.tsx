import type { ReactNode } from "react";
import { getVideoEmbedUrl } from "@/lib/content/video";
import { isUuid } from "@/lib/content/article-json";
import type { JSONContent } from "@tiptap/core";

type Props = { content?: JSONContent | null; legacyText?: string | null };

function safeHref(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return ["https:", "http:", "mailto:"].includes(url.protocol) ? url.toString() : null;
  } catch {
    return null;
  }
}

function renderText(node: JSONContent, key: string): ReactNode {
  let result: ReactNode = node.text ?? "";
  const marks = [...(node.marks ?? [])].reverse();
  marks.forEach((mark, index) => {
    const markKey = `${key}-mark-${index}`;
    if (mark.type === "bold") result = <strong key={markKey}>{result}</strong>;
    if (mark.type === "italic") result = <em key={markKey}>{result}</em>;
    if (mark.type === "underline") result = <u key={markKey}>{result}</u>;
    if (mark.type === "strike") result = <s key={markKey}>{result}</s>;
    if (mark.type === "link") {
      const href = safeHref(mark.attrs?.href);
      if (href) result = <a key={markKey} href={href} target="_blank" rel="noopener noreferrer">{result}</a>;
    }
  });
  return result;
}

function renderNode(node: JSONContent, key: string): ReactNode {
  const children = node.content?.map((child, index) => renderNode(child, `${key}-${index}`)) ?? [];

  switch (node.type) {
    case "text":
      return renderText(node, key);
    case "paragraph":
      return <p key={key}>{children}</p>;
    case "heading": {
      const level = Number(node.attrs?.level) === 3 ? 3 : 2;
      return level === 3 ? <h3 key={key}>{children}</h3> : <h2 key={key}>{children}</h2>;
    }
    case "bulletList":
      return <ul key={key}>{children}</ul>;
    case "orderedList":
      return <ol key={key}>{children}</ol>;
    case "listItem":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return <blockquote key={key}>{children}</blockquote>;
    case "horizontalRule":
      return <hr key={key} />;
    case "hardBreak":
      return <br key={key} />;
    case "image": {
      const mediaId = node.attrs?.mediaId;
      if (!isUuid(mediaId)) return null;
      const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
      const caption = typeof node.attrs?.title === "string" ? node.attrs.title : "";
      return (
        <figure key={key}>
          <img src={`/api/media/${mediaId}`} alt={alt} loading="lazy" />
          {caption ? <figcaption>{caption}</figcaption> : null}
        </figure>
      );
    }
    case "imageGallery":
      return <div key={key} className="article-image-gallery">{children}</div>;
    case "videoEmbed": {
      const url = typeof node.attrs?.url === "string" ? node.attrs.url : "";
      const embedUrl = getVideoEmbedUrl(url);
      if (!embedUrl) return null;
      if (url.startsWith("/api/media/")) {
        const match = url.match(/^\/api\/media\/([0-9a-f-]{36})$/i);
        if (!match || !isUuid(match[1])) return null;
        return <figure key={key}><video controls preload="metadata" src={embedUrl} /></figure>;
      }
      return (
        <figure key={key}>
          <iframe
            src={embedUrl}
            title="Video inserito nell'articolo"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </figure>
      );
    }
    default:
      return null;
  }
}

export function ArticleContent({ content, legacyText }: Props) {
  if (content?.type === "doc" && Array.isArray(content.content)) {
    return <div className="article-content">{content.content.map((node, index) => renderNode(node, String(index)))}</div>;
  }

  const paragraphs = String(legacyText ?? "").split("\n").filter((line) => line.trim());
  return <div className="article-content">{paragraphs.map((line, index) => <p key={index}>{line}</p>)}</div>;
}

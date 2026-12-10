import type { JSONContent } from "@tiptap/core";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{12}$/i;
const ALLOWED_NODES = new Set([
  "doc", "paragraph", "heading", "text", "hardBreak", "horizontalRule",
  "bulletList", "orderedList", "listItem", "blockquote", "image", "imageGallery", "videoEmbed",
]);
const ALLOWED_MARKS = new Set(["bold", "italic", "underline", "strike", "link"]);

function safeLink(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 2000) return null;
  try {
    const url = new URL(value);
    return ["https:", "http:", "mailto:"].includes(url.protocol) ? url.toString() : null;
  } catch {
    return null;
  }
}

export function isUuid(value: unknown): value is string {
  return typeof value === "string" && UUID.test(value);
}

function cleanNode(value: unknown, depth = 0): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || depth > 16) return null;
  const node = value as Record<string, unknown>;
  if (typeof node.type !== "string" || !ALLOWED_NODES.has(node.type)) return null;

  if (node.type === "imageGallery") {
    if (!Array.isArray(node.content) || node.content.length < 1 || node.content.length > 30) return null;
    if (node.content.some((child) =>
      !child || typeof child !== "object" || (child as Record<string, unknown>).type !== "image"
    )) return null;
  }

  const result: Record<string, unknown> = { type: node.type };

  if (node.type === "text") {
    if (typeof node.text !== "string") return null;
    result.text = node.text.slice(0, 20000);
  }

  if (node.type === "heading") {
    const attrs = node.attrs && typeof node.attrs === "object" ? node.attrs as Record<string, unknown> : {};
    const level = Number(attrs.level);
    result.attrs = { level: level === 3 ? 3 : 2 };
  }

  if (node.type === "image") {
    const attrs = node.attrs && typeof node.attrs === "object" ? node.attrs as Record<string, unknown> : {};
    if (!isUuid(attrs.mediaId)) return null;
    result.attrs = {
      mediaId: attrs.mediaId,
      alt: typeof attrs.alt === "string" ? attrs.alt.slice(0, 500) : "",
      title: typeof attrs.title === "string" ? attrs.title.slice(0, 300) : "",
      src: `/api/media/${attrs.mediaId}`,
    };
  }

  if (node.type === "videoEmbed") {
    const attrs = node.attrs && typeof node.attrs === "object" ? node.attrs as Record<string, unknown> : {};
    const url = typeof attrs.url === "string" ? attrs.url : "";
    const local = url.match(/^\/api\/media\/([0-9a-f-]{36})$/i);
    if (local && isUuid(local[1])) {
      result.attrs = { url: `/api/media/${local[1]}` };
    } else {
      const valid = safeVideoUrl(url);
      if (!valid) return null;
      result.attrs = { url: valid };
    }
  }

  if (Array.isArray(node.marks)) {
    const marks = node.marks.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const mark = item as Record<string, unknown>;
      if (typeof mark.type !== "string" || !ALLOWED_MARKS.has(mark.type)) return [];
      if (mark.type === "link") {
        const attrs = mark.attrs && typeof mark.attrs === "object" ? mark.attrs as Record<string, unknown> : {};
        const href = safeLink(attrs.href);
        if (!href) return [];
        return [{ type: "link", attrs: { href } }];
      }
      return [{ type: mark.type }];
    });
    if (marks.length) result.marks = marks;
  }

  if (Array.isArray(node.content)) {
    const cleaned = node.content.map((child) => cleanNode(child, depth + 1));
    if (cleaned.some((child) => child === null)) return null;
    result.content = cleaned;
  }

  return result;
}

export function safeVideoUrl(value: string): string | null {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    const isYoutube = host === "youtube.com" || host === "www.youtube.com" ||
      host === "m.youtube.com" || host === "youtu.be";
    const isVimeo = host === "vimeo.com" || host === "www.vimeo.com" ||
      host === "player.vimeo.com";
    if (url.protocol !== "https:" || (!isYoutube && !isVimeo)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function parseArticleContent(value: unknown): JSONContent | null {
  let parsed = value;
  if (typeof value === "string") {
    if (value.length > 800000) return null;
    try {
      parsed = JSON.parse(value);
    } catch {
      return null;
    }
  }
  if (!parsed || typeof parsed !== "object") return null;
  const root = cleanNode(parsed);
  if (!root || root.type !== "doc" || !Array.isArray(root.content)) return null;
  return root as JSONContent;
}

export function articleContentToText(content: JSONContent): string {
  const chunks: string[] = [];
  const visit = (node: JSONContent) => {
    if (node.type === "text" && typeof node.text === "string") chunks.push(node.text);
    if (node.type === "hardBreak" || node.type === "paragraph" || node.type === "heading" || node.type === "listItem") chunks.push("\n");
    node.content?.forEach(visit);
  };
  visit(content);
  return chunks.join("").replace(/\n{3,}/g, "\n\n").trim();
}

export function collectMediaIds(content: JSONContent): string[] {
  const found = new Set<string>();
  const visit = (node: JSONContent) => {
    const attrs = node.attrs as Record<string, unknown> | undefined;
    if (node.type === "image" && isUuid(attrs?.mediaId)) found.add(attrs.mediaId);
    if (node.type === "videoEmbed" && typeof attrs?.url === "string") {
      const match = attrs.url.match(/^\/api\/media\/([0-9a-f-]{36})$/i);
      if (match && isUuid(match[1])) found.add(match[1]);
    }
    node.content?.forEach(visit);
  };
  visit(content);
  return [...found];
}

export function legacyTextToContent(value: string | null | undefined): JSONContent {
  const lines = String(value ?? "").split("\n");
  return {
    type: "doc",
    content: lines.filter((line) => line.trim()).map((line) => ({
      type: "paragraph",
      content: [{ type: "text", text: line }],
    })),
  };
}

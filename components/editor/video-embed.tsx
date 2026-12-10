"use client";

import { Node } from "@tiptap/core";
import { NodeViewWrapper, ReactNodeViewRenderer, type NodeViewProps } from "@tiptap/react";
import { safeVideoUrl } from "@/lib/content/article-json";

function getEmbedSource(value: string): string | null {
  if (value.startsWith("/api/media/")) return value;
  const safe = safeVideoUrl(value);
  if (!safe) return null;

  try {
    const url = new URL(safe);
    const host = url.hostname.toLowerCase();
    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0];
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null;
    }
    if (host.endsWith("youtube.com")) {
      const id = url.searchParams.get("v") || url.pathname.split("/").filter(Boolean).pop();
      return id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)
        ? `https://www.youtube-nocookie.com/embed/${id}`
        : null;
    }
    if (host === "vimeo.com" || host === "www.vimeo.com") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^\d{5,15}$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
    }
    if (host === "player.vimeo.com" && /^\/video\/\d+$/.test(url.pathname)) return safe;
  } catch {
    return null;
  }
  return null;
}

function VideoNodeView({ node, deleteNode }: NodeViewProps) {
  const url = typeof node.attrs.url === "string" ? node.attrs.url : "";
  const source = getEmbedSource(url);
  const localVideo = url.startsWith("/api/media/");

  return (
    <NodeViewWrapper className="article-video-node">
      <div contentEditable={false}>
        {source && localVideo ? (
          <video controls preload="metadata" src={source} />
        ) : source ? (
          <iframe
            src={source}
            title="Video inserito nell'articolo"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <p>Indirizzo video non riconosciuto.</p>
        )}
        <button type="button" onClick={deleteNode}>Rimuovi video</button>
      </div>
    </NodeViewWrapper>
  );
}

export const VideoEmbed = Node.create({
  name: "videoEmbed",
  group: "block",
  atom: true,
  draggable: true,
  addAttributes() {
    return { url: { default: null } };
  },
  parseHTML() {
    return [{ tag: "div[data-video-embed]" }];
  },
  renderHTML() {
    return ["div", { "data-video-embed": "true" }];
  },
  addNodeView() {
    return ReactNodeViewRenderer(VideoNodeView);
  },
});

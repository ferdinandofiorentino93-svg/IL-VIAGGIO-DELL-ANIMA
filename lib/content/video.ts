import { safeVideoUrl } from "./article-json";

export function getVideoEmbedUrl(value: string): string | null {
  if (value.startsWith("/api/media/")) return value;
  const safe = safeVideoUrl(value);
  if (!safe) return null;

  try {
    const url = new URL(safe);
    const host = url.hostname.toLowerCase();

    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0];
      return id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)
        ? `https://www.youtube-nocookie.com/embed/${id}`
        : null;
    }

    if (host === "youtube.com" || host === "www.youtube.com" || host === "m.youtube.com") {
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

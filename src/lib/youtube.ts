// YouTube URL helpers, shared by the seeder, the admin panel and the UI.

export interface ParsedYouTube {
  id: string;
  kind: "video" | "playlist";
}

const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const LIST_ID = /^[A-Za-z0-9_-]{10,64}$/;

/** Accepts watch, youtu.be, shorts, embed and playlist URLs, or a bare 11-char video id. */
export function parseYouTubeUrl(input: string): ParsedYouTube | null {
  const raw = input.trim();
  if (VIDEO_ID.test(raw)) return { id: raw, kind: "video" };

  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\.|^m\./, "");
  if (!["youtube.com", "youtu.be", "youtube-nocookie.com", "music.youtube.com"].includes(host)) return null;

  const v = url.searchParams.get("v");
  const list = url.searchParams.get("list");

  if (host === "youtu.be") {
    const id = url.pathname.slice(1).split("/")[0];
    return VIDEO_ID.test(id) ? { id, kind: "video" } : null;
  }
  if (v && VIDEO_ID.test(v)) return { id: v, kind: "video" };
  if (url.pathname.startsWith("/playlist") && list && LIST_ID.test(list)) return { id: list, kind: "playlist" };

  const m = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{11})/);
  if (m) return { id: m[1], kind: "video" };
  if (url.pathname.startsWith("/embed/videoseries") && list && LIST_ID.test(list)) return { id: list, kind: "playlist" };
  return null;
}

export function embedUrl(id: string, kind: "video" | "playlist"): string {
  return kind === "playlist"
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(id)}`
    : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
}

export function watchUrl(id: string, kind: "video" | "playlist"): string {
  return kind === "playlist"
    ? `https://www.youtube.com/playlist?list=${encodeURIComponent(id)}`
    : `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
}

/** Playlists have no stable thumbnail URL, so callers render a placeholder for them. */
export function thumbnailUrl(id: string, kind: "video" | "playlist"): string | null {
  return kind === "video" ? `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg` : null;
}

export function youtubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

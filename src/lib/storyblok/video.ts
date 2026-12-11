/**
 * Video embed URLs. Only YouTube (privacy-enhanced domain) and Vimeo are
 * accepted, so editors can't embed arbitrary pages in an iframe.
 * Pure function: unit-tested in video.test.ts.
 */
export function videoEmbedUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\.|^m\./, "");

  if (host === "youtu.be") {
    const id = url.pathname.slice(1).split("/")[0];
    return youtube(id);
  }
  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (url.pathname === "/watch") return youtube(url.searchParams.get("v"));
    const match = url.pathname.match(/^\/(embed|shorts|live)\/([^/]+)/);
    return youtube(match?.[2]);
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const match = url.pathname.match(/(?:^|\/)(\d{6,})(?:\/([0-9a-f]+))?/);
    if (!match) return null;
    const hash = match[2] ?? url.searchParams.get("h");
    return `https://player.vimeo.com/video/${match[1]}${hash ? `?h=${hash}&dnt=1` : "?dnt=1"}`;
  }
  return null;
}

function youtube(id: string | null | undefined): string | null {
  return id && /^[\w-]{6,20}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}

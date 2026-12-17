/** Aenglish TV: turn the admin's "Title | YouTube link" lines into videos. Lines that are not a YouTube link are skipped. */
export type TvVideo = { title: string; id: string };

const ID = /^[A-Za-z0-9_-]{11}$/;

/** The 11-character YouTube id from a watch, youtu.be, Shorts, live or embed link; null for anything else. */
export function youtubeId(link: string): string | null {
  let u: URL;
  try {
    u = new URL(link.trim());
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const host = u.hostname.replace(/^(www|m|music)\./, "");
  let id: string | null = null;
  if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0];
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (u.pathname === "/watch") id = u.searchParams.get("v");
    else {
      const m = u.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/?#]+)/);
      id = m?.[1] ?? null;
    }
  }
  return id && ID.test(id) ? id : null;
}

export function parseVideos(lines: string[], max = 12): TvVideo[] {
  const out: TvVideo[] = [];
  for (const raw of lines ?? []) {
    const line = String(raw ?? "").trim();
    if (!line) continue;
    const bar = line.lastIndexOf("|");
    const link = bar >= 0 ? line.slice(bar + 1) : line;
    const id = youtubeId(link);
    if (!id || out.some((v) => v.id === id)) continue;
    const title = (bar >= 0 ? line.slice(0, bar).trim() : "") || `Video ${out.length + 1}`;
    out.push({ title: title.slice(0, 80), id });
    if (out.length >= max) break;
  }
  return out;
}

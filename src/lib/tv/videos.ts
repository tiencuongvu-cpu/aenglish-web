/** Aenglish TV: turn the admin's video list (short title, YouTube link, shown or hidden) into videos for the screen. */
import type { TvVideoItem } from "@/lib/content/settings";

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

/** Short titles fit on the screen: up to 40 characters, cut at a word with "…". */
export const TITLE_MAX = 40;
export function shortTitle(t: string, max = TITLE_MAX): string {
  const s = t.replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  return `${(sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,.;:–-]+$/, "")}…`;
}

/** A saved video as an editable row: "Title | link" lines from older saves become rows too. */
export function toItem(v: string | Partial<TvVideoItem> | null | undefined): TvVideoItem {
  if (v && typeof v === "object") return { title: String(v.title ?? ""), url: String(v.url ?? ""), show: v.show !== false };
  const line = String(v ?? "").trim();
  const bar = line.lastIndexOf("|");
  return { title: bar >= 0 ? line.slice(0, bar).trim() : "", url: (bar >= 0 ? line.slice(bar + 1) : line).trim(), show: true };
}

/** The videos to show on the home page, in the admin's order: hidden rows and rows without a YouTube link are skipped. */
export function parseVideos(list: (string | TvVideoItem)[], max = 20): TvVideo[] {
  const out: TvVideo[] = [];
  for (const raw of list ?? []) {
    const v = toItem(raw);
    if (!v.show || !v.url) continue;
    const id = youtubeId(v.url);
    if (!id || out.some((x) => x.id === id)) continue;
    out.push({ title: shortTitle(v.title || `Video ${out.length + 1}`), id });
    if (out.length >= max) break;
  }
  return out;
}

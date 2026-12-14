import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { publishedPosts } from "@/lib/content/cache";
import { levelsCovered } from "@/lib/format";
import type { Post } from "@/lib/posts";

export const alt = "An Aenglish lesson";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Built with the lesson pages and refreshed with them.
export const revalidate = 600;

export async function generateStaticParams() {
  return (await publishedPosts()).map((p) => ({ slug: p.slug }));
}

const KIND: Record<Post["kind"], string> = { news: "English from the News", blog: "Study tip", shoutout: "Hall of Fame" };
const LEVEL_BG: Record<string, string> = { A1: "#f08c00", A2: "#22b573", B1: "#1e9be8", B2: "#5b4bff", C1: "#e83d72", C2: "#7a1fa2" };
const INK = "#121117";
const STAR = "m12 1.8 3.1 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.6l-6.4 3.6 1.5-7.1L1.7 9.2l7.2-.8L12 1.8Z";

/** The site's heading font (Plus Jakarta Sans ExtraBold) from the @fontsource package; the default font if it can't be read. */
async function fonts() {
  try {
    const dir = path.join(process.cwd(), "node_modules/@fontsource/plus-jakarta-sans/files");
    const data = await Promise.all(["latin", "latin-ext", "vietnamese"].map((sub) => readFile(path.join(dir, `plus-jakarta-sans-${sub}-800-normal.woff`))));
    return data.map((d) => ({ name: "Jakarta", data: d, weight: 800 as const, style: "normal" as const }));
  } catch {
    return undefined;
  }
}

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).replace(/\s+\S*$/, "")}…` : s);

/** The picture shown when a lesson link is shared on Facebook, Zalo, Messenger, etc. */
export default async function LessonOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await publishedPosts()).find((p) => p.slug === slug);
  const title = clip(post?.title ?? "Learn English from the news, every week", 100);
  const kind = post ? KIND[post.kind] : "Free English lessons";
  const levels = post?.kind === "shoutout" ? [] : levelsCovered(post?.level);
  const note = post?.kind === "shoutout";
  const font = await fonts();
  const fontSize = title.length <= 36 ? 78 : title.length <= 60 ? 66 : title.length <= 80 ? 56 : 44;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fff6d9", padding: 56, fontFamily: font ? "Jakarta" : "sans-serif", color: INK }}>
        {/* top: logo and kind */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 68, height: 68, borderRadius: 20, background: INK, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 46, fontWeight: 800, position: "relative" }}>
              A
              <div style={{ position: "absolute", top: 3, right: 3, display: "flex" }}>
                <svg width="22" height="22" viewBox="0 0 24 24"><path d={STAR} fill="#ffc629" /></svg>
              </div>
            </div>
            <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1, display: "flex" }}>Aenglish</div>
          </div>
          <div style={{ display: "flex", background: note ? "#ffc629" : "#2643f5", color: note ? INK : "#fff", borderRadius: 999, padding: "10px 26px", fontSize: 28, fontWeight: 700, border: `3px solid ${INK}` }}>{kind}</div>
        </div>

        {/* middle: the title on a card with the site's ink outline and "pop" shadow */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "34px 0 30px" }}>
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              background: note ? "#ffe28a" : "#ffffff",
              border: `4px solid ${INK}`,
              borderRadius: 32,
              boxShadow: `14px 14px 0 ${INK}`,
              padding: "40px 48px",
            }}
          >
            <div style={{ display: "flex", fontSize, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5 }}>{title}</div>
            <div style={{ display: "flex", marginTop: 22, width: 160, height: 12, borderRadius: 6, background: "#ffc629" }} />
          </div>
        </div>

        {/* bottom: levels and the address */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 30, fontWeight: 700 }}>
          {levels.map((l) => (
            <div key={l} style={{ display: "flex", background: LEVEL_BG[l] ?? INK, color: "#fff", borderRadius: 14, padding: "6px 20px" }}>{l}</div>
          ))}
          {levels.length === 0 && <div style={{ display: "flex", color: "#2643f5" }}>{note ? "Congratulations!" : "A1 to C2"}</div>}
          <div style={{ display: "flex", marginLeft: "auto", color: "#646370" }}>aenglish.online</div>
        </div>
      </div>
    ),
    { ...size, fonts: font },
  );
}

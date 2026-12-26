import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Aenglish – English courses from A1 to C2, Academic IELTS and Grade 10 Entrance English";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#121117";
/** The "A" of the logo tile (same drawing as LogoMark in src/components/Logo.tsx). */
const A_PATH = "M8.6 31 16.4 9.5h5.1L29.3 31h-5.2l-1.7-5H15.5l-1.7 5H8.6Zm8.3-9.1h4.1l-2-6.3-2.1 6.3Z";

/** The site's heading font (Plus Jakarta Sans ExtraBold); the default font if it can't be read. */
async function fonts() {
  try {
    const dir = path.join(process.cwd(), "node_modules/@fontsource/plus-jakarta-sans/files");
    const data = await Promise.all(["latin", "latin-ext"].map((sub) => readFile(path.join(dir, `plus-jakarta-sans-${sub}-800-normal.woff`))));
    return data.map((d) => ({ name: "Jakarta", data: d, weight: 800 as const, style: "normal" as const }));
  } catch {
    return undefined;
  }
}

/**
 * The picture shown when someone shares a link to the website on Facebook, Zalo, Messenger, etc.
 * The logo matches the site header (the "A" tile + "English"), and the lines match the current courses.
 */
export default async function OgImage() {
  const font = await fonts();
  const courses: [string, string][] = [
    ["Core English A1–C2", "#2643f5"],
    ["Academic IELTS to Band 8+", "#e83d72"],
    ["Grade 10 Entrance", "#22b573"],
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fff6d9", padding: 64, fontFamily: font ? "Jakarta" : "sans-serif", color: INK }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg width="88" height="88" viewBox="0 0 40 40">
            <rect x="1" y="1" width="38" height="38" rx="11" fill={INK} />
            <path d={A_PATH} fill="#ffffff" />
          </svg>
          <div style={{ display: "flex", fontSize: 56, fontWeight: 800, letterSpacing: -2 }}>English</div>
          <div style={{ display: "flex", marginLeft: "auto", fontSize: 30, fontWeight: 800, color: "#646370" }}>aenglish.online</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", background: "#ffffff", border: `4px solid ${INK}`, borderRadius: 32, boxShadow: `14px 14px 0 ${INK}`, padding: "36px 44px" }}>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2 }}>Real English, real progress.</div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, color: "#4a4957", marginTop: 14 }}>Online courses with your own teacher, from Vietnam.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, fontWeight: 800 }}>
          {courses.map(([t, c]) => (
            <div key={t} style={{ display: "flex", background: c, color: "#fff", borderRadius: 14, padding: "10px 20px", whiteSpace: "nowrap" }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: font },
  );
}

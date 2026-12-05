import { ImageResponse } from "next/og";

export const alt = "An English – Learn English from the news, every week";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when someone shares a link to the website on Facebook, Zalo, etc. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fbf7ef", padding: 72, fontFamily: "Georgia, serif", color: "#17152b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 84, height: 84, borderRadius: 20, background: "#4433f0", border: "4px solid #17152b", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 52, fontStyle: "italic", fontWeight: 700 }}>a</div>
          <div style={{ fontSize: 48, fontWeight: 700, display: "flex", gap: 14 }}>
            An <span style={{ color: "#4433f0", fontStyle: "italic" }}>English</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>Learn English from the news.</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, display: "flex" }}>
            <span style={{ background: "#d6f57d", padding: "0 12px" }}>Grow every week.</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 30, fontFamily: "sans-serif", fontWeight: 700 }}>
          {[["A2", "#79c32b"], ["B1", "#2fa3ea"], ["B2", "#6b5bff"], ["C1", "#f0447c"]].map(([l, c]) => (
            <div key={l} style={{ background: c, color: "#fff", border: "3px solid #17152b", borderRadius: 999, padding: "8px 28px" }}>{l}</div>
          ))}
          <div style={{ marginLeft: "auto", color: "#5d5a73" }}>anenglish.vn</div>
        </div>
      </div>
    ),
    size,
  );
}

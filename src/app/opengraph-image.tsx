import { ImageResponse } from "next/og";

export const alt = "Aenglish – Learn English from the news, every week";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The picture shown when someone shares a link to the website on Facebook, Zalo, etc. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: 72, fontFamily: "sans-serif", color: "#121117" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 84, height: 84, borderRadius: 24, background: "#121117", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 56, fontWeight: 800, position: "relative" }}>
            A<div style={{ position: "absolute", top: 4, right: 4, display: "flex" }}><svg width="26" height="26" viewBox="0 0 24 24"><path d="m12 1.8 3.1 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.6l-6.4 3.6 1.5-7.1L1.7 9.2l7.2-.8L12 1.8Z" fill="#ffc629" /></svg></div>
          </div>
          <div style={{ fontSize: 50, fontWeight: 800, display: "flex", letterSpacing: -1 }}>
            A<div style={{ display: "flex", marginTop: -4 }}><svg width="28" height="28" viewBox="0 0 24 24"><path d="m12 1.8 3.1 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.6l-6.4 3.6 1.5-7.1L1.7 9.2l7.2-.8L12 1.8Z" fill="#ffc629" /></svg></div>&nbsp;English
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>Learn English from the news.</div>
          <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2, display: "flex" }}>
            <span style={{ background: "#ffd659", padding: "0 14px" }}>Aim for the star.</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, fontSize: 30, fontWeight: 700 }}>
          {[["A1", "#f08c00"], ["A2", "#22b573"], ["B1", "#1e9be8"], ["B2", "#5b4bff"], ["C1", "#e83d72"], ["C2", "#7a1fa2"]].map(([l, c]) => (
            <div key={l} style={{ background: c, color: "#fff", borderRadius: 14, padding: "8px 20px" }}>{l}</div>
          ))}
          <div style={{ marginLeft: "auto", color: "#646370" }}>aenglish.online</div>
        </div>
      </div>
    ),
    size,
  );
}

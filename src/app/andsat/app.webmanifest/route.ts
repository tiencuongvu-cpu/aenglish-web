import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/**
 * ADSAT's own app file. A route, not a file in public/andsat: the host sends unknown files as text/plain, and then the
 * browser's install button (navigator.install) refuses it with "DataError". Never change `id`: it names the installed app.
 */
export function GET() {
  const icon = (src: string, sizes: string) => ({ src: `/andsat/icons/${src}.png`, sizes, type: "image/png" });
  const go = (name: string, url: string) => ({ name, url, icons: [icon("192", "192x192")] });
  const manifest: MetadataRoute.Manifest = {
    name: "ADSAT: học và luyện Digital SAT",
    short_name: "ADSAT",
    id: "/adsat",
    start_url: "/andsat/app?mo=app",
    scope: "/andsat/",
    display: "standalone",
    lang: "vi",
    background_color: "#ffffff",
    theme_color: "#121117",
    description: "Học, luyện và thi thử Digital SAT bằng tiếng Việt.",
    icons: [icon("192", "192x192"), icon("512", "512x512"), { ...icon("mask", "512x512"), purpose: "maskable" }],
    // right-click on the taskbar icon (Windows), long press on the icon (Android)
    shortcuts: [
      go("Việc hôm nay", "/andsat/index.html#hom-nay"),
      go("Kho câu hỏi", "/andsat/index.html#kho"),
      go("Sổ lỗi", "/andsat/index.html#so-loi"),
    ],
  };
  return new Response(JSON.stringify(manifest), { headers: { "Content-Type": "application/manifest+json" } });
}

import type { MetadataRoute } from "next";
import { COURSES_TEXT } from "@/lib/course/series";

export const dynamic = "force-static";

/**
 * Lets phones add the website to the home screen with the Aenglish icon. A route, not app/manifest.ts: that file
 * would win over ADSAT's own manifest (src/app/andsat/layout.tsx), and its pages would install as Aenglish.
 */
export function GET() {
  const manifest: MetadataRoute.Manifest = {
    name: "Aenglish",
    short_name: "Aenglish",
    description: `Aenglish: ${COURSES_TEXT}, with free IELTS practice.`,
    id: "/", // keep: it is how phones recognise the installed app
    start_url: "/start",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#121117",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
  return new Response(JSON.stringify(manifest), { headers: { "Content-Type": "application/manifest+json" } });
}

import type { MetadataRoute } from "next";

/** Lets phones add the website to the home screen with the A* English icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "A* English – Aenglish",
    short_name: "A* English",
    description: "Learn English from the news, two lessons a week. CEFR A1–C2.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#121117",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

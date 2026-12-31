import type { MetadataRoute } from "next";
import { COURSES_TEXT } from "@/lib/course/series";

/** Lets phones add the website to the home screen with the Aenglish icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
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
}

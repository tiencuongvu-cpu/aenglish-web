import type { Metadata } from "next";

/** Every ADSAT page installs as the ADSAT app (its own name, icon and start page), not as Aenglish,
    and a shared link shows ADSAT's name and picture. */
const title = "ADSAT: học và luyện Digital SAT", description = "Bài học 30 kỹ năng bằng tiếng Việt, phòng thi thích ứng hai module, lời chữa từng đáp án, hai khóa Basic 1450 và Intensive 1600.";
const image = { url: "https://aenglish.online/andsat/icons/share.png", width: 1200, height: 630, alt: "ADSAT, học Digital SAT để chạm 1450, rồi 1600" };
export const metadata: Metadata = {
  description,
  openGraph: { title, description, siteName: "ADSAT", locale: "vi_VN", type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  manifest: "/andsat/app.webmanifest",
  icons: { icon: "/andsat/icon.svg", apple: "/andsat/icons/180.png" },
  appleWebApp: { capable: true, title: "ADSAT", statusBarStyle: "default" },
};

export default function AdsatRoot({ children }: { children: React.ReactNode }) {
  return children;
}

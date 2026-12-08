import type { Metadata } from "next";
import { Fraunces, Patrick_Hand, Plus_Jakarta_Sans } from "next/font/google";
import DemoBanner from "@/components/DemoBanner";
import PigLauncher from "@/components/pig/PigLauncher";
import { getSettings } from "@/lib/content/settings";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-jakarta",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin", "latin-ext", "vietnamese"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const hand = Patrick_Hand({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: "400",
  variable: "--font-patrick",
  display: "swap",
});

export const viewport = { themeColor: "#fbf7ef" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://anenglish.vn"),
  openGraph: { siteName: "An English", type: "website", locale: "en_GB" },
  title: { default: "An English – Learn English from the news, every week", template: "%s · An English" },
  description:
    "CEFR-aligned English classes (A2–C1) built around real news stories. Weekly lessons, teacher feedback on your speaking and writing, and a dashboard that shows your progress.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { game } = await getSettings();
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${hand.variable}`}>
      <body className="min-h-screen">
        <DemoBanner />
        {children}
        {game.enabled && <PigLauncher showButton={game.launcher} />}
      </body>
    </html>
  );
}

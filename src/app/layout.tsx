import { COURSES_TEXT, COURSES_TITLE } from "@/lib/course/series";
import type { Metadata } from "next";
import { Patrick_Hand, Plus_Jakarta_Sans } from "next/font/google";
import AppShell from "@/components/app/AppShell";
import DemoBanner from "@/components/DemoBanner";
import NavProgress from "@/components/NavProgress";
import PigLauncher from "@/components/pig/PigLauncher";
import { getSettings } from "@/lib/content/settings";
import { Suspense } from "react";
import "./globals.css";

// Only the basic Latin files are preloaded (the site is in English); Vietnamese and other
// letters still display, their font files load only on pages that use them.
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

// Handwriting font is only for Hall of Fame notes: don't preload it on every page.
const hand = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  preload: false,
  variable: "--font-patrick",
  display: "swap",
});

export const viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://aenglish.online"),
  // iPhone and iPad: open from the home screen as an app called Aenglish
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Aenglish", statusBarStyle: "default" },
  openGraph: { siteName: "Aenglish", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  title: { default: `Aenglish – ${COURSES_TITLE}`, template: "%s · Aenglish" },
  description:
    `Aenglish is an online English school from Vietnam: ${COURSES_TEXT}, with your own teacher. Free level check, free IELTS practice with detailed marking, and a dashboard that shows your progress.`,
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { game } = await getSettings();
  return (
    <html lang="en" className={`${sans.variable} ${hand.variable}`}>
      <body className="min-h-screen">
        <Suspense fallback={null}>
          <NavProgress />
        </Suspense>
        {/* Chrome may offer to install the app before our code is ready: keep the offer (src/components/app/install.ts). */}
        <script dangerouslySetInnerHTML={{ __html: 'addEventListener("beforeinstallprompt",function(e){window.__bip=e},{once:true})' }} />
        <DemoBanner />
        {children}
        <AppShell />
        {/* Installed app: opens PDFs and files with a Back button (iPhone shows them full screen with no way out). Shared with ADSAT. */}
        <script src="/andsat/js/file-view.js?v=4" defer />
        {game.enabled && <PigLauncher showButton={game.launcher} />}
      </body>
    </html>
  );
}

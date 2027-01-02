import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { InstallHere, YourDevice } from "@/components/app/InstallHelp";
import { ANDROID_APP } from "@/lib/mobile-app";

export const metadata = {
  title: "Download the Aenglish app: Android, iPhone, iPad, Mac and Windows",
  description: "Install the free Aenglish app: download the Android file, or add Aenglish to your iPhone, iPad, Mac or Windows computer in under a minute.",
  alternates: { canonical: "/get-app" },
};

function Steps({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="mt-5 space-y-3">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-extrabold text-white">{i + 1}</span>
          <span className="pt-0.5 text-ink-2">{s}</span>
        </li>
      ))}
    </ol>
  );
}

const FAQ: [string, React.ReactNode][] = [
  ["How do I update the app?", "Lessons and features arrive by themselves. If we improve the site while your app is open, it shows a small message with an Update button: tap it and you have the newest version."],
  ["Do I need to sign in again?", "Yes, once. After that the app remembers you and opens on your own dashboard. Your classes, scores and homework are the same in the app and on the website."],
  ["Does it work without the internet?", "No. Lessons, sound and marking come from aenglish.online, so you need Wi-Fi or mobile data."],
  ["The microphone doesn't work in the app.", "Allow the microphone when the app asks. On some iPhones and iPads with iOS 27, Apple's speech-to-text stops hearing you, in Safari too. If that happens, type your answer, or do Speaking practice on Android or a computer."],
  ["How do I remove it?", "The same way as any other app: hold the icon and choose Remove or Uninstall. Your account and your work stay safe."],
];

export default function GetAppPage() {
  const mb = (ANDROID_APP.bytes / 1_048_576).toLocaleString("en-GB", { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-brand-600 text-white">
          <div className="container-x grid gap-10 py-12 sm:py-16 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-extrabold tracking-[0.14em] text-tang-400 uppercase">The Aenglish app</p>
              <h1 className="mt-3 max-w-2xl font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">Your English lessons, one tap away.</h1>
              <p className="mt-4 max-w-xl text-lg text-white/85">Aenglish on your home screen, full screen and always up to date. Free, on phones, tablets and computers.</p>
              <YourDevice />
            </div>
            <div className="hidden rounded-3xl bg-white p-5 text-center text-ink md:block">
              <Image src="/icons/get-app-qr.svg" alt="QR code that opens aenglish.online/get-app" width={176} height={176} unoptimized />
              <p className="mt-3 text-sm font-bold">Scan with your phone</p>
            </div>
          </div>
        </header>

        <div className="container-x grid gap-6 py-10 sm:py-14 lg:grid-cols-2">
          <section id="android" className="card-pop scroll-mt-24">
            <p className="eyebrow">Android</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold">Android phones and tablets</h2>
            <a href={ANDROID_APP.file} download className="btn btn-accent btn-lg mt-5" data-android-download>Download for Android</a>
            <p className="mt-2 text-sm font-semibold text-mute">Version {ANDROID_APP.version} · {mb} MB · Android 7 or later</p>
            <Steps
              items={[
                <>Tap <b>Download for Android</b>. If Chrome warns you about this type of file, choose <b>Download anyway</b>.</>,
                <>Open the downloaded file. The first time, your phone asks you to allow installs from Chrome: tap <b>Settings</b>, turn it on and go back.</>,
                <>Tap <b>Install</b>, then <b>Open</b>.</>,
              ]}
            />
            <p className="mt-4 text-sm text-mute">Your phone shows these warnings for every app that comes from a website instead of Google Play. Only install Aenglish from aenglish.online.</p>
            <div className="mt-6 border-t border-line pt-5">
              <h3 className="font-extrabold">Would you rather not download a file?</h3>
              <p className="mt-1 text-ink-2">In Chrome, tap <b>⋮</b>, then <b>Add to home screen</b>, then <b>Install</b>. You get the same app.</p>
              <InstallHere on="android" />
            </div>
          </section>

          <section id="iphone" className="card-pop scroll-mt-24">
            <p className="eyebrow">iPhone and iPad</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold">Add it from Safari</h2>
            <p className="mt-2 text-ink-2">There is nothing to download. Safari puts the app on your home screen.</p>
            <Steps
              items={[
                <>Open <b>aenglish.online/get-app</b> in <b>Safari</b>, not inside Zalo or Facebook.</>,
                <>Tap <b>Share</b> (the square with an arrow pointing up). If you can&apos;t see it, tap <b>⋯</b> first.</>,
                <>Scroll down and tap <b>Add to Home Screen</b>. If it isn&apos;t in the list, tap <b>More</b> or <b>View More</b>.</>,
                <>If you see <b>Open as Web App</b>, keep it on. Tap <b>Add</b>.</>,
                <>Open Aenglish from your home screen and sign in.</>,
              ]}
            />
          </section>

          <section id="mac" className="card-pop scroll-mt-24">
            <p className="eyebrow">Mac</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold">Add it to your Dock</h2>
            <p className="mt-2 text-ink-2">For macOS Sonoma (14) or later.</p>
            <Steps
              items={[
                <>Open <b>aenglish.online/get-app</b> in <b>Safari</b>.</>,
                <>In the menu bar, choose <b>File</b>, then <b>Add to Dock</b>.</>,
                <>Click <b>Add</b>, open Aenglish from the Dock and sign in.</>,
              ]}
            />
            <InstallHere on="mac" />
            <p className="mt-4 text-sm text-mute">On an older Mac, open this page in Chrome and press the install button.</p>
          </section>

          <section id="windows" className="card-pop scroll-mt-24">
            <p className="eyebrow">Windows and Chromebook</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold">Install it from Chrome or Edge</h2>
            <InstallHere on="windows" />
            <Steps
              items={[
                <>Open <b>aenglish.online/get-app</b> in <b>Chrome</b> or <b>Edge</b> and press the install button.</>,
                <>No window? In Chrome, click <b>⋮</b>, <b>Cast, save and share</b>, then <b>Install page as app</b>. In Edge, click <b>⋯</b>, <b>More tools</b>, <b>Apps</b>, then <b>Install this site as an app</b>.</>,
                <>Click <b>Install</b>. Aenglish opens in its own window.</>,
              ]}
            />
          </section>
        </div>

        <section className="container-x pb-16" aria-labelledby="app-questions">
          <h2 id="app-questions" className="section-title">Questions</h2>
          <div className="mt-6 divide-y divide-line rounded-2xl border border-line">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group p-5">
                <summary className="cursor-pointer font-bold">{q}</summary>
                <p className="mt-2 max-w-3xl text-ink-2">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-ink-2">Still stuck? <Link href="/contact" className="font-bold text-brand-600 underline">Send us a message</Link> and tell us which phone or computer you have.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

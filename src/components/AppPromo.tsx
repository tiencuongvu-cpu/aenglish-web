import Link from "next/link";
import { LogoMark } from "@/components/Logo";

const DEVICES = ["Android", "iPhone", "iPad", "Mac", "Windows"];

/** "The Aenglish app" feature on the home and About pages. Hidden inside the installed app itself. */
export default function AppPromo() {
  return (
    <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-brand-600 p-8 text-white sm:p-12 md:grid-cols-[1fr_auto] [@media(display-mode:standalone)]:hidden" data-app-promo>
      <div>
        <p className="text-xs font-extrabold tracking-[0.12em] text-tang-400 uppercase">New: the Aenglish app</p>
        <h2 className="section-title mt-3">Aenglish on your home screen</h2>
        <p className="mt-4 max-w-xl text-lg text-white/85">
          Open your dashboard, lessons and homework with one tap, full screen. The app is free, uses the same account as the website and tells you when there is a new version.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Works on">
          {DEVICES.map((d) => (
            <li key={d} className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm font-bold">{d}</li>
          ))}
        </ul>
        <Link href="/get-app" className="btn btn-accent btn-lg mt-8">Download the app</Link>
      </div>
      {/* A phone home screen with the app on it */}
      <div className="mx-auto w-52 rounded-[2.25rem] border-4 border-ink bg-white p-4 shadow-[0_24px_60px_-20px_rgba(18,17,23,0.6)] md:mr-6" aria-hidden="true">
        <span className="mx-auto block h-1.5 w-14 rounded-full bg-ink/15" />
        <div className="mt-6 grid grid-cols-3 gap-3.5">
          {["bg-sky-100", "bg-butter-300", "bg-rose-100", "bg-lilac-300", "app", "bg-lime-300", "bg-tang-100", "bg-sky-300", "bg-lilac-100"].map((c) =>
            c === "app" ? (
              <span key={c} className="relative flex flex-col items-center">
                <span className="scale-125"><LogoMark size={44} /></span>
              </span>
            ) : (
              <span key={c} className={`h-11 rounded-xl ${c}`} />
            ),
          )}
        </div>
        <div className="mt-6 rounded-2xl bg-paper-2 p-3 text-ink">
          <p className="text-[11px] font-extrabold">Aenglish</p>
          <p className="text-[11px] leading-4 text-mute">Today&apos;s homework is one tap away.</p>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="paper-grid">
        <div className="container-x grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="font-hand text-3xl text-tang-600">Oops!</p>
            <h1 className="section-title mt-2">This page has gone missing.</h1>
            <p className="mt-5 max-w-md text-lg text-ink-2">
              The link may be old, or the page may have moved. Let&apos;s get you back to learning.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-lg">Go to the home page</Link>
              <Link href="/library" className="btn-ghost btn-lg">Browse lessons</Link>
            </div>
          </div>
          <div className="card-pop mx-auto w-full max-w-md rotate-[1.5deg] bg-white">
            <p className="text-xs font-extrabold tracking-[0.14em] text-mute uppercase">Word of the day</p>
            <p className="mt-3 font-display text-5xl font-semibold">missing</p>
            <p className="mt-1 text-sm font-semibold text-mute">/ˈmɪs.ɪŋ/ · adjective · A2</p>
            <p className="mt-4 text-lg">not in the place where it should be</p>
            <p className="mt-3 rounded-xl bg-lime-100 p-3 italic">&ldquo;Sorry, the page you are looking for is missing.&rdquo;</p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

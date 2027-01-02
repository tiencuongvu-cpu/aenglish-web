import Link from "next/link";
import Logo, { LogoMark } from "./Logo";

/** Main menu. A badge says who it is for: "Free" (free to use) or "Enrol" (a paid course you register for). */
const NAV: [string, string, ("free" | "enrol")?][] = [
  ["/library", "News Lessons"],
  ["/courses", "Courses", "enrol"],
  ["/level-test", "Level check"],
  ["/ielts", "IELTS practice", "free"],
  ["/tips", "Study tips"],
  ["/books", "Books"],
  ["/hall-of-fame", "Hall of Fame"],
  ["/about", "About"],
];

/** Left out of the top bar on laptops so the buttons fit; both are always in the footer. */
const WIDE_ONLY = new Set(["/hall-of-fame", "/about"]);

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-x flex h-[70px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-0 text-[14px] font-semibold xl:flex 2xl:gap-0.5 2xl:text-[15px]" aria-label="Main">
          {NAV.map(([href, label, tag]) => (
            <Link key={href} href={href} className={`rounded-lg px-1.5 py-2 whitespace-nowrap text-ink-2 2xl:px-2.5 transition hover:bg-paper-2 hover:text-ink ${WIDE_ONLY.has(href) ? "max-[1700px]:hidden" : ""}`}>
              {label}
              {tag && <NavTag tag={tag} />}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {/* ADSAT is a separate static site (public/andsat), so a plain link, not next/link. */}
          <a href="/andsat/index.html" target="_blank" rel="noopener" className="inline-flex min-h-10 items-center gap-1 rounded-xl border-2 border-ink bg-butter-300 pr-2.5 pl-1.5 text-[16px] font-extrabold tracking-[-0.03em] whitespace-nowrap transition hover:-translate-y-0.5" aria-label="ADSAT: Digital SAT practice">
            <LogoMark size={26} />DSAT
          </a>
          <Link href="/login" className="hidden rounded-lg px-3.5 py-2 text-[15px] font-bold whitespace-nowrap hover:bg-paper-2 sm:inline-flex">Log in</Link>
          <Link href="/join" className="btn btn-accent hidden min-h-10 whitespace-nowrap sm:inline-flex">Start learning</Link>
          <details className="group relative xl:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-line bg-white [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
                <path d="M6 6l12 12M18 6 6 18" className="hidden group-open:block" />
              </svg>
            </summary>
            <div className="card-pop absolute top-14 right-0 w-64 space-y-1 p-3">
              {[...NAV, ["/get-app", "Download the app"] as const, ["/teach", "Teach with us"] as const, ["/contact", "Contact"] as const].map(([href, label, tag]) => (
                <Link key={href} href={href} className="block rounded-xl px-3 py-2.5 font-semibold hover:bg-paper-2">
                  {label}
                  {tag && <NavTag tag={tag} />}
                </Link>
              ))}
              <div className="grid gap-2 border-t border-line pt-3">
                <Link href="/login" className="btn-ghost">Sign in</Link>
                <Link href="/join" className="btn btn-accent">Start learning</Link>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

/** Small label after a menu item: Free (lime) or Enrol (tangerine). */
function NavTag({ tag }: { tag: "free" | "enrol" }) {
  return (
    <span
      className={`ml-1.5 inline-block rounded-full border border-ink px-1.5 py-px align-[2px] text-[10px] leading-tight font-extrabold tracking-wide uppercase ${tag === "free" ? "bg-lime-300" : "bg-tang-400"}`}
    >
      {tag === "free" ? "Free" : "Enrol"}
    </span>
  );
}

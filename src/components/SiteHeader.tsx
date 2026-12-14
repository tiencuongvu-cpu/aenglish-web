import Link from "next/link";
import Logo from "./Logo";

const NAV: [string, string][] = [
  ["/library", "Lessons"],
  ["/courses", "Courses"],
  ["/level-test", "Level check"],
  ["/writing", "IELTS Writing"],
  ["/speaking", "IELTS Speaking"],
  ["/tests", "IELTS Tests"],
  ["/hall-of-fame", "Hall of Fame"],
  ["/about", "About"],
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-x flex h-[70px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-0.5 text-[15px] font-semibold xl:flex" aria-label="Main">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-lg px-2.5 py-2 whitespace-nowrap text-ink-2 transition hover:bg-paper-2 hover:text-ink">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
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
              {[...NAV, ["/teach", "Teach with us"], ["/contact", "Contact"]].map(([href, label]) => (
                <Link key={href} href={href} className="block rounded-xl px-3 py-2.5 font-semibold hover:bg-paper-2">
                  {label}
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

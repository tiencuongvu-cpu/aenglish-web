import Link from "next/link";
import Logo from "./Logo";
import { COURSES_TEXT, COURSES_TITLE } from "@/lib/course/series";

const COLS: [string, [string, string][]][] = [
  ["Learn", [["/library?type=news", "News Lessons"], ["/tips", "Study tips"], ["/courses", `Courses: ${COURSES_TITLE} (enrol)`], ["/course", "Learn online: every course unit"], ["/level-test", "Free level check"], ["/ielts", "Free IELTS practice: learn, practise, test"], ["/andsat", "ADSAT: Digital SAT lessons and tests"], ["/writing", "IELTS Writing practice"], ["/speaking", "IELTS Speaking practice"], ["/tests", "IELTS Reading & Listening tests"], ["/books", "Books: IELTS series, Grammar and Vocabulary (free account)"], ["/points", "Aenglish points: study well, pay less"], ["/play", "Pig Talk speaking game"], ["/dictionary", "Dictionary: every word, UK and US"], ["/word-game", "Word of the Week game"]]],
  ["School", [["/get-app", "Download the app: phone, tablet, computer"], ["/about", "About us"], ["/hall-of-fame", "Hall of Fame"], ["/teach", "Teach with us"], ["/contact", "Contact"]]],
  ["Account", [["/login", "Sign in"], ["/join", "Create a student account"], ["/teach", "Apply as a teacher"]]],
];

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-x grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-5">
          <Logo light />
          <p className="max-w-xs text-sm leading-6 text-paper/70">
            Real stories, real progress. {COURSES_TEXT}, written by our own teachers.
          </p>
          <p className="font-hand text-xl text-tang-400">A little every week, a long way every year.</p>
        </div>
        {COLS.map(([title, links]) => (
          <div key={title} className="space-y-3 text-sm">
            <p className="text-xs font-extrabold tracking-[0.14em] text-paper/50 uppercase">{title}</p>
            {links.map(([href, label]) => {
              const cls = "block text-paper/85 transition hover:text-tang-400";
              // ADSAT is a static site outside the app, so it needs a normal page load.
              return href === "/andsat" ? <a key={label} href="/andsat/index.html" target="_blank" rel="noopener" className={cls}>{label}</a> : <Link key={label} href={href} className={cls}>{label}</Link>;
            })}
          </div>
        ))}
      </div>
      <div className="container-x flex flex-wrap justify-between gap-3 border-t border-paper/15 py-6 text-xs text-paper/55">
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          <span>© {new Date().getFullYear()} Aenglish · aenglish.online</span>
          <Link href="/privacy" className="hover:text-tang-400">Privacy</Link>
          <Link href="/terms" className="hover:text-tang-400">Terms</Link>
        </span>
        <span>Aenglish is an independent school. Cambridge English and IELTS are trademarks of their respective owners.</span>
      </div>
    </footer>
  );
}

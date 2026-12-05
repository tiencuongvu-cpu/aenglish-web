import Link from "next/link";
import PostCard from "@/components/PostCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { createClient } from "@/lib/supabase/server";
import { KIND_LABEL, type Post } from "@/lib/posts";

const ORDER = ["A2", "B1", "B2", "C1"];
/** "B1–C1" covers B1, B2 and C1. */
function levelsCovered(l: string | null) {
  const [a, b] = (l ?? "").split(/[–-]/).map((x) => ORDER.indexOf(x.trim()));
  if (a < 0) return [];
  return ORDER.slice(a, (b >= a ? b : a) + 1);
}

export const metadata = { title: "Lesson library" };

const monthLabel = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(new Date(iso));
const shortMonth = (label: string) => label.slice(0, 3);
const anchor = (label: string) => label.toLowerCase().replace(/\s+/g, "-");

type SP = { type?: string; level?: string; q?: string };

export default async function LibraryPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const kind = sp.type === "news" || sp.type === "blog" || sp.type === "shoutout" ? sp.type : null;
  const level = ["A2", "B1", "B2", "C1"].includes(sp.level ?? "") ? sp.level! : null;
  const q = (sp.q ?? "").trim().slice(0, 60);

  const supabase = await createClient();
  let query = supabase.from("posts").select("*").eq("published", true).order("published_at", { ascending: false });
  if (kind) query = query.eq("kind", kind);
  if (q) query = query.ilike("title", `%${q.replace(/[%_,]/g, " ")}%`);
  const { data } = await query;
  let posts = (data as Post[]) ?? [];
  if (level) posts = posts.filter((p) => levelsCovered(p.level).includes(level));

  // Many lessons (one a week): group them by month, unless the list is short or a search is active.
  const byMonth = new Map<string, Post[]>();
  if (!q && posts.length > 9) {
    for (const p of posts) {
      const label = monthLabel(p.published_at ?? p.created_at);
      byMonth.set(label, [...(byMonth.get(label) ?? []), p]);
    }
  }
  const groups = [...byMonth.entries()];
  const thisYear = String(new Date().getFullYear());

  const intro: Record<string, string> = {
    news: "One real story every week, rewritten for your level, with vocabulary, a quiz and speaking and writing tasks.",
    blog: "Study methods, exam strategies and practical advice from our teachers.",
    shoutout: "The students who made us proud this week.",
  };
  const href = (o: Partial<SP>) => {
    const p = new URLSearchParams();
    const t = "type" in o ? o.type : kind;
    const l = "level" in o ? o.level : level;
    if (t) p.set("type", t);
    if (l) p.set("level", l);
    if (q) p.set("q", q);
    const s = p.toString();
    return s ? `/library?${s}` : "/library";
  };

  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b-2 border-ink bg-white">
          <div className="container-x py-12 sm:py-16">
            <p className="eyebrow">Lesson library</p>
            <h1 className="section-title mt-3 max-w-3xl">{kind ? KIND_LABEL[kind] : "Read, listen, practise"}</h1>
            <p className="mt-4 max-w-2xl text-lg text-mute">{kind ? intro[kind] : "News lessons, study tips and the Hall of Fame, all in one place. Free to read."}</p>

            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <nav className="flex flex-wrap gap-2" aria-label="Type">
                {([["", "Everything"], ...Object.entries(KIND_LABEL)] as [string, string][]).map(([k, label]) => (
                  <Link
                    key={k}
                    href={href({ type: k || undefined })}
                    className={`rounded-full border-2 border-ink px-4 py-2 text-sm font-bold transition ${(kind ?? "") === k ? "bg-ink text-paper" : "bg-white hover:bg-paper-2"}`}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
              <form className="flex gap-2" action="/library">
                {kind && <input type="hidden" name="type" value={kind} />}
                {level && <input type="hidden" name="level" value={level} />}
                <input className="input min-w-0 sm:w-64" name="q" defaultValue={q} placeholder="Search lessons…" aria-label="Search lessons" />
                <button className="btn">Search</button>
              </form>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
              <span className="text-mute">Level:</span>
              {[null, "A2", "B1", "B2", "C1"].map((l) => (
                <Link
                  key={l ?? "all"}
                  href={href({ level: l ?? undefined })}
                  className={`rounded-full px-3 py-1 transition ${level === l ? "bg-brand-600 text-white" : "bg-paper-2 hover:bg-line"}`}
                >
                  {l ?? "All"}
                </Link>
              ))}
            </div>
          </div>
        </header>
        <div className="container-x py-14">
          {groups.length > 1 && (
            <nav className="mb-10 flex flex-wrap items-center gap-2 text-sm font-semibold" aria-label="Months">
              <span className="text-mute">Jump to:</span>
              {groups.map(([label, list]) => (
                <a key={label} href={`#${anchor(label)}`} className="rounded-full border-2 border-ink bg-white px-3 py-1 transition hover:bg-paper-2" title={`${label}: ${list.length}`}>
                  {shortMonth(label)} {label.slice(-4) !== thisYear ? label.slice(-4) : ""}
                </a>
              ))}
            </nav>
          )}
          {groups.length > 1 ? (
            <div className="space-y-14">
              {groups.map(([label, list]) => (
                <section key={label} id={anchor(label)} className="scroll-mt-24">
                  <h2 className="flex items-baseline gap-3 border-b-2 border-ink pb-3 font-display text-3xl font-semibold tracking-tight">
                    {label}
                    <span className="text-sm font-semibold text-mute">
                      {list.length} {list.length === 1 ? "post" : "posts"}
                    </span>
                  </h2>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((p, i) => (
                      <PostCard key={p.id} post={p} index={i} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <PostCard key={p.id} post={p} index={i} />
              ))}
            </div>
          )}
          {!posts.length && (
            <div className="card text-center">
              <p className="font-display text-2xl font-semibold">Nothing here yet</p>
              <p className="mt-2 text-mute">Try another filter, or come back next week for a new lesson.</p>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

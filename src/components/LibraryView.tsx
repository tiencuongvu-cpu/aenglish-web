import Form from "next/form";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { publishedPosts } from "@/lib/content/cache";
import { CEFR, levelColor, levelsCovered } from "@/lib/format";
import { KIND_LABEL, type Post } from "@/lib/posts";
import { TOPICS, TOPIC_LABEL, isTopic, searchScore, topicsOf } from "@/lib/topics";



const monthLabel = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" }).format(new Date(iso));
const shortMonth = (label: string) => label.slice(0, 3);
const anchor = (label: string) => label.toLowerCase().replace(/\s+/g, "-");

export type LibrarySearch = { type?: string; level?: string; topic?: string; q?: string };

/**
 * The library list. /library with no filters is rewritten (next.config.ts) to the ready-made copy in
 * /lesson-index, so the most visited view is served instantly and links can prefetch it; any filter or
 * search comes here and is worked out per request.
 */
export default async function LibraryView({ sp }: { sp: LibrarySearch }) {
  const kind = sp.type === "news" || sp.type === "blog" || sp.type === "shoutout" ? sp.type : null;
  const level = (CEFR as readonly string[]).includes(sp.level ?? "") ? sp.level! : null;
  const topic = isTopic(sp.topic) ? sp.topic : null;
  const q = (sp.q ?? "").trim().slice(0, 60);

  let posts = await publishedPosts();
  if (kind) posts = posts.filter((p) => p.kind === kind);
  if (level) posts = posts.filter((p) => levelsCovered(p.level).includes(level));
  if (q) {
    // Search title, summary and lesson text; best matches (title hits) first.
    posts = posts
      .map((p) => ({ p, s: searchScore(p, q) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((x) => x.p);
  }
  // Topic counts follow the other filters, so each chip says how many lessons it will show.
  const topicCount = new Map<string, number>();
  for (const p of posts) for (const t of topicsOf(p)) topicCount.set(t, (topicCount.get(t) ?? 0) + 1);
  if (topic) posts = posts.filter((p) => topicsOf(p).includes(topic));
  const filtered = Boolean(level || topic || q);

  // Many lessons (at least one a week): group them by month, unless the list is short or a search is active.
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
    news: "Learn English through today's news. Two new News Lessons every week from A1 to C2, built on real stories and IELTS themes, with vocabulary, a quiz and speaking and writing tasks.",
    blog: "Study methods, exam strategies and practical advice from our teachers.",
    shoutout: "The students who made us proud this week.",
  };
  const href = (o: Partial<LibrarySearch>) => {
    const p = new URLSearchParams();
    const t = "type" in o ? o.type : kind;
    const l = "level" in o ? o.level : level;
    const tp = "topic" in o ? o.topic : topic;
    const qq = "q" in o ? o.q : q;
    if (t) p.set("type", t);
    if (l) p.set("level", l);
    if (tp) p.set("topic", tp);
    if (qq) p.set("q", qq);
    const s = p.toString();
    return s ? `/library?${s}` : "/library";
  };
  const pill = (on: boolean) => `rounded-full px-3 py-1 transition ${on ? "bg-brand-600 text-white" : "bg-paper-2 hover:bg-line"}`;

  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x py-12 sm:py-16">
            <p className="eyebrow">News Lessons</p>
            <h1 className="section-title mt-3 max-w-3xl">{kind ? KIND_LABEL[kind] : "Learn English through today's news"}</h1>
            <p className="mt-4 max-w-2xl text-lg text-mute">{kind ? intro[kind] : "Two new News Lessons every week, plus study tips and the Hall of Fame, all in one place. Free to read."}</p>

            <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <nav className="flex flex-wrap gap-2" aria-label="Type">
                {([["", "Everything"], ...Object.entries(KIND_LABEL)] as [string, string][]).map(([k, label]) => (
                  <Link prefetch={false}
                    key={k}
                    href={href({ type: k || undefined })}
                    className={`rounded-full border border-line px-4 py-2 text-sm font-bold transition ${(kind ?? "") === k ? "bg-ink text-paper" : "bg-white hover:bg-paper-2"}`}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
              <Form className="flex gap-2" action="/library">
                {kind && <input type="hidden" name="type" value={kind} />}
                {level && <input type="hidden" name="level" value={level} />}
                {topic && <input type="hidden" name="topic" value={topic} />}
                <input
                  className="input min-w-0 sm:w-72"
                  type="search"
                  name="q"
                  defaultValue={q}
                  placeholder="Search by keyword…"
                  aria-label="Search lessons by keyword"
                />
                <button className="btn">Search</button>
              </Form>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
              <span className="text-mute">Level:</span>
              {[null, ...CEFR].map((l) => (
                <Link prefetch={false}
                  key={l ?? "all"}
                  href={href({ level: l ?? undefined })}
                  className={pill(level === l)}
                >
                  {l && <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${levelColor(l).solid}`} aria-hidden="true" />}
                  {l ?? "All"}
                </Link>
              ))}
            </div>
            <div className="-mx-4 mt-3 flex items-center gap-2 overflow-x-auto px-4 pb-1 text-sm font-semibold whitespace-nowrap sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:whitespace-normal">
              <span className="text-mute">Topic:</span>
              <Link prefetch={false} href={href({ topic: undefined })} className={pill(!topic)}>
                All
              </Link>
              {/* The chosen topic comes first so it stays visible in the scrolling row on phones. */}
              {[...TOPICS].sort((a, b) => Number(b.id === topic) - Number(a.id === topic)).map((t) => {
                const n = topicCount.get(t.id) ?? 0;
                if (!n && topic !== t.id) return null;
                return (
                  <Link prefetch={false} key={t.id} href={href({ topic: t.id })} className={pill(topic === t.id)}>
                    {t.label} <span className={topic === t.id ? "text-white/75" : "text-mute"}>{n}</span>
                  </Link>
                );
              })}
            </div>
            {filtered && (
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold" aria-live="polite">
                <span>
                  {posts.length} {posts.length === 1 ? "result" : "results"}
                  {q && <> for “{q}”</>}
                  {topic && <> in {TOPIC_LABEL[topic]}</>}
                  {level && <> at level {level}</>}
                </span>
                <Link prefetch={false} href={href({ level: undefined, topic: undefined, q: undefined })} className="text-brand-600 hover:underline">
                  Clear filters
                </Link>
              </p>
            )}
          </div>
        </header>
        <div className="container-x py-14">
          {groups.length > 1 && (
            <nav className="mb-10 flex flex-wrap items-center gap-2 text-sm font-semibold" aria-label="Months">
              <span className="text-mute">Jump to:</span>
              {groups.map(([label, list]) => (
                <a key={label} href={`#${anchor(label)}`} className="rounded-full border border-line bg-white px-3 py-1 transition hover:bg-paper-2" title={`${label}: ${list.length}`}>
                  {shortMonth(label)} {label.slice(-4) !== thisYear ? label.slice(-4) : ""}
                </a>
              ))}
            </nav>
          )}
          {groups.length > 1 ? (
            <div className="space-y-14">
              {groups.map(([label, list]) => (
                <section key={label} id={anchor(label)} className="scroll-mt-24">
                  <h2 className="flex items-baseline gap-3 border-b border-line pb-3 font-display text-3xl font-bold tracking-tight">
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
              <p className="font-display text-2xl font-bold">{filtered ? "No lessons found" : "Nothing here yet"}</p>
              <p className="mt-2 text-mute">
                {filtered ? "Try a shorter or different word, or another level or topic." : "Come back next week for a new News Lesson."}
              </p>
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

import Link from "next/link";
import LevelChip from "@/components/LevelChip";
import PostCard from "@/components/PostCard";
import ShoutoutBoard, { Star } from "@/components/ShoutoutBoard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SayButton } from "@/components/Speak";
import PigBoard from "@/components/pig/PigBoard";
import { getSettings } from "@/lib/content/settings";
import { levelColor } from "@/lib/format";
import { parseLesson } from "@/lib/lesson";
import { postDate, readingMinutes, type Post } from "@/lib/posts";
import { createClient } from "@/lib/supabase/server";

async function loadPosts(): Promise<Post[]> {
  try {
    const supabase = await createClient();
    // one query per kind, so a long news archive never pushes tips or shout-outs off the page
    const res = await Promise.all(
      (["news", "blog", "shoutout"] as const).map((kind) =>
        supabase.from("posts").select("*").eq("published", true).eq("kind", kind).order("published_at", { ascending: false }).limit(6),
      ),
    );
    return res.flatMap((r) => (r.data as Post[]) ?? []);
  } catch {
    return [];
  }
}

function Ticker({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-b-2 border-ink bg-ink py-2.5 text-sm font-semibold text-paper" aria-label="This week at An English">
      <div className="animate-ticker flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <span className="text-lime-300" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** The headline with one word drawn in the lime highlighter (the admin chooses the word). */
function Highlight({ text, word }: { text: string; word: string }) {
  const i = word.trim() ? text.toLowerCase().indexOf(word.trim().toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  const n = word.trim().length;
  return (
    <>
      {text.slice(0, i)}
      <em className="marker font-medium">{text.slice(i, i + n)}</em>
      {text.slice(i + n)}
    </>
  );
}

export default async function Home() {
  const [posts, settings] = await Promise.all([loadPosts(), getSettings()]);
  const { home, faq: FAQ, levels: LEVEL_INFO, loop: WEEKLY_LOOP, word: WORD_OF_THE_WEEK, game } = settings;
  const news = posts.filter((p) => p.kind === "news");
  const tips = posts.filter((p) => p.kind === "blog").slice(0, 3);
  const shoutouts = posts.filter((p) => p.kind === "shoutout").slice(0, 3);
  const lead = news[0];
  const leadBlocks = lead ? parseLesson(lead.body) : [];
  const leadVocab = leadBlocks.flatMap((b) => (b.type === "vocab" ? b.items : [])).slice(0, 5);
  const leadQuiz = leadBlocks.flatMap((b) => (b.type === "quiz" ? b.items : [])).length;
  const w = WORD_OF_THE_WEEK;

  return (
    <>
      <SiteHeader />
      <Ticker
        items={[
          lead ? `This week: ${lead.title}` : "A new news lesson every week",
          `Word of the week: ${w.word} ${w.ipa}`,
          shoutouts[0] ? `Hall of Fame: ${shoutouts[0].title}` : "Celebrate your progress in the Hall of Fame",
          ...home.ticker.filter(Boolean),
        ]}
      />
      {home.announcement.trim() && (
        <div className="border-b-2 border-ink bg-butter-300 px-4 py-2.5 text-center text-sm font-bold" role="status">
          {home.announcement}
        </div>
      )}
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="container-x relative grid items-center gap-16 py-14 lg:grid-cols-[1.08fr_1fr] lg:py-20">
            <div>
              <p className="chip bg-white">
                <span className="flex gap-0.5" aria-hidden="true">
                  {["bg-lv-a2", "bg-lv-b1", "bg-lv-b2", "bg-lv-c1"].map((c) => (
                    <span key={c} className={`h-2 w-2 rounded-full ${c}`} />
                  ))}
                </span>
                {home.chip}
              </p>
              <h1 className="mt-7 font-display text-[46px] leading-[1.02] font-semibold tracking-tight text-balance sm:text-[64px] lg:text-[70px]">
                <Highlight text={home.headline} word={home.highlight} />
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-ink-2">{home.subline}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/join" className="btn btn-accent btn-lg">Start learning free</Link>
                <Link href="/level-test" className="btn-ghost btn-lg">Find my level in 3 minutes</Link>
              </div>
              <dl className="mt-11 grid max-w-lg grid-cols-3 gap-3">
                {[
                  ["4", "CEFR levels"],
                  ["4", "skills each week"],
                  ["52", "lessons a year"],
                ].map(([n, t]) => (
                  <div key={t} className="rounded-2xl border-2 border-ink bg-white px-4 py-3">
                    <dd className="font-display text-3xl font-semibold">{n}</dd>
                    <dt className="text-xs font-semibold text-mute">{t}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <ShoutoutBoard shoutouts={shoutouts} />
          </div>
        </section>

        {/* THIS WEEK'S STORY */}
        <section id="this-week" className="scroll-mt-24 border-y-2 border-ink bg-white py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">English from the News</p>
                <h2 className="section-title mt-3">This week&apos;s story</h2>
              </div>
              <Link href="/library?type=news" className="btn-soft">All news lessons →</Link>
            </div>
            {lead ? (
              <div className="mt-10 grid gap-6 lg:grid-cols-[1.65fr_1fr]">
                <article className="relative overflow-hidden rounded-[32px] border-2 border-ink bg-paper p-7 shadow-[7px_7px_0_0_var(--color-ink)] sm:p-10">
                  <div className="flex flex-wrap items-center gap-2 border-b-2 border-ink pb-4 text-xs font-bold tracking-[0.12em] uppercase">
                    <span>An English Weekly</span>
                    <span className="text-mute">·</span>
                    <span className="text-mute">{postDate(lead)}</span>
                    <span className="ml-auto text-mute normal-case tracking-normal">{readingMinutes(lead.body)} min read</span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {lead.level && <LevelChip level={lead.level} />}
                    <span className="chip bg-sky-100">Education</span>
                    <span className="chip bg-lilac-100">Technology</span>
                  </div>
                  <h3 className="mt-5 font-display text-[34px] leading-[1.08] font-semibold tracking-tight text-balance sm:text-[46px]">{lead.title}</h3>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-2">{lead.excerpt}</p>
                  {leadVocab.length > 0 && (
                    <div className="mt-7">
                      <p className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">Words you&apos;ll learn</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {leadVocab.map((v) => (
                          <span key={v.word} className="rounded-full border-2 border-ink bg-white px-3.5 py-1 text-sm font-semibold">{v.word}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link href={`/library/${lead.slug}`} className="btn btn-lg">Read &amp; practise</Link>
                    <span className="text-sm font-semibold text-mute">
                      Listen · {leadVocab.length ? `${leadBlocks.flatMap((b) => (b.type === "vocab" ? b.items : [])).length} words · ` : ""}
                      {leadQuiz ? `${leadQuiz} quiz questions · ` : ""}speaking &amp; writing tasks
                    </span>
                  </div>
                </article>

                <div className="flex flex-col gap-6">
                  <div className="relative rounded-[28px] border-2 border-ink bg-lime-300 p-7">
                    <Star className="absolute -top-5 -right-2 sm:-right-4 h-11 w-11 rotate-12" fill="#fff" />
                    <p className="text-xs font-extrabold tracking-[0.12em] uppercase">Word of the week</p>
                    <div className="mt-3 flex items-center gap-3">
                      <p className="font-display text-[40px] leading-none font-semibold">{w.word}</p>
                      <SayButton text={w.word} />
                    </div>
                    <p className="mt-2 text-sm font-semibold">{w.ipa} · {w.type} · {w.level}</p>
                    <p className="mt-4 text-[17px] font-semibold">{w.meaning}</p>
                    <p className="mt-2 text-ink-2 italic">“{w.example}”</p>
                  </div>
                  <div className="flex-1 rounded-[28px] border-2 border-ink bg-white p-7">
                    <p className="font-display text-xl font-semibold">Inside every lesson</p>
                    <ul className="mt-4 space-y-3.5">
                      {[
                        ["The story at your level", "A2, B1–B2 and C1 versions of the same news", "bg-lv-a2"],
                        ["Words and grammar", "Flashcards with audio, plus one grammar spot", "bg-lv-b1"],
                        ["Speaking", "IELTS Part 2 and 3 style questions, recorded online", "bg-lv-b2"],
                        ["Writing", "Cambridge and IELTS style tasks, marked by your teacher", "bg-lv-c1"],
                      ].map(([t, d, c]) => (
                        <li key={t} className="flex gap-3">
                          <span className={`mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-ink ${c}`} />
                          <span>
                            <span className="block text-sm font-bold">{t}</span>
                            <span className="block text-sm text-mute">{d}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-8 text-mute">Our first lesson is coming soon.</p>
            )}
          </div>
        </section>

        {/* PIG TALK */}
        {game.enabled && (
          <section className="paper-grid border-b-2 border-ink py-20">
            <div className="container-x">
              <PigBoard limit={3} compact />
            </div>
          </section>
        )}

        {/* HOW A WEEK WORKS */}
        <section className="bg-ink py-20 text-paper">
          <div className="container-x">
            <div className="max-w-2xl">
              <p className="eyebrow text-paper">How it works</p>
              <h2 className="section-title mt-3 text-paper">One story. Five steps. Real progress.</h2>
              <p className="mt-4 text-lg text-paper/75">A simple weekly routine you can actually keep, built on how people really learn a language: meet it, use it, get feedback.</p>
            </div>
            <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {WEEKLY_LOOP.map((s) => (
                <li key={s.n} className="rounded-3xl border-2 border-paper/20 bg-ink-2 p-5">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl font-display text-lg font-semibold text-ink ${s.c}`}>{s.n}</span>
                  <p className="mt-5 font-display text-2xl font-semibold">{s.t}</p>
                  <p className="mt-2 text-sm leading-6 text-paper/70">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* DASHBOARD SHOWCASE */}
        <section className="py-20">
          <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="eyebrow">Your dashboard</p>
              <h2 className="section-title mt-3">See your progress, not just your scores.</h2>
              <ul className="mt-8 space-y-5">
                {[
                  ["Weekly streak and points", "Every task you hand in earns points. Keep your streak going week after week."],
                  ["Strengths and next steps", "Your four skills on one chart, so you know exactly what to practise next."],
                  ["Feedback you can act on", "Scores and personal comments from your teacher on every piece of work."],
                  ["Class leaderboard", "A friendly ranking that rewards effort as well as results."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink font-bold ${["bg-lime-300", "bg-sky-300", "bg-butter-300", "bg-lilac-300"][i]}`}>{i + 1}</span>
                    <span>
                      <span className="block font-bold">{t}</span>
                      <span className="block text-mute">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <Link href="/join" className="btn mt-9">Create a student account</Link>
            </div>

            {/* Illustration made of real UI pieces */}
            <div className="relative" aria-hidden="true">
              <div className="rotate-[1deg] rounded-[30px] border-2 border-ink bg-white p-5 shadow-[8px_8px_0_0_var(--color-ink)] sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-mute">Good evening,</p>
                    <p className="font-display text-2xl font-semibold">Minh Anh</p>
                  </div>
                  <span className="chip bg-tang-100">🔥 6-week streak</span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    ["840", "points", "bg-lime-100"],
                    ["82%", "average", "bg-sky-100"],
                    ["#2", "in class", "bg-butter-100"],
                  ].map(([n, t, c]) => (
                    <div key={t} className={`rounded-2xl border-2 border-ink p-3 ${c}`}>
                      <p className="font-display text-2xl font-semibold">{n}</p>
                      <p className="text-xs font-semibold text-mute">{t}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-3">
                  {[
                    ["Reading", 86, "bg-lv-a2"],
                    ["Listening", 78, "bg-lv-b1"],
                    ["Speaking", 74, "bg-tang-500"],
                    ["Writing", 64, "bg-lv-b2"],
                  ].map(([s, v, c]) => (
                    <div key={s as string} className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-3 text-sm font-semibold">
                      <span>{s}</span>
                      <span className="h-3 overflow-hidden rounded-full border-2 border-ink bg-paper">
                        <span className={`block h-full ${c}`} style={{ width: `${v}%` }} />
                      </span>
                      <span className="text-right">{v}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-10 -left-2 w-72 -rotate-[3deg] rounded-2xl border-2 border-ink bg-butter-100 p-4 shadow-[5px_5px_0_0_var(--color-ink)] sm:-left-8">
                <p className="text-xs font-extrabold tracking-wide text-tang-600 uppercase">Teacher feedback · 7.5/9</p>
                <p className="mt-1.5 text-sm leading-6">Very fluent and natural. Great use of linking phrases. Work on stress in longer words.</p>
              </div>
            </div>
          </div>
        </section>

        {/* COURSES */}
        <section id="courses" className="scroll-mt-24 border-t-2 border-ink bg-paper-2 py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="eyebrow">Courses</p>
                <h2 className="section-title mt-3">A clear path from A2 to C1</h2>
                <p className="mt-4 text-lg text-mute">Every class follows the Common European Framework (CEFR) and practises Cambridge English and IELTS task types.</p>
              </div>
              <Link href="/courses" className="btn-soft">Compare courses →</Link>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LEVEL_INFO.map((l, i) => {
                const c = levelColor(l.code);
                return (
                  <Link
                    key={l.code}
                    href={`/courses#${l.code.toLowerCase()}`}
                    className="group flex flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-white transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_var(--color-ink)]"
                  >
                    <div className={`flex items-end justify-between border-b-2 border-ink p-5 ${c.solid}`}>
                      <span className="font-display text-5xl font-semibold text-white">{l.code}</span>
                      <span className="flex items-end gap-1" aria-hidden="true">
                        {[0, 1, 2, 3].map((b) => (
                          <span key={b} className={`w-2.5 rounded-sm border-2 border-ink ${b <= i ? "bg-white" : "bg-white/30"}`} style={{ height: `${10 + b * 6}px` }} />
                        ))}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-display text-xl font-semibold">{l.name}</p>
                      <p className="text-sm font-semibold text-mute">{l.tagline}</p>
                      <ul className="mt-4 space-y-2 text-sm">
                        {l.can.slice(0, 2).map((x) => (
                          <li key={x} className="flex gap-2"><span className={c.text}>✓</span>{x}</li>
                        ))}
                      </ul>
                      <p className={`mt-auto rounded-xl px-3 py-2 text-xs font-bold ${c.soft}`}>Exam focus: {l.exams}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
            <p className="mt-8 text-center text-xs text-mute">Courses are written by An English to the CEFR. An English is not an official Cambridge or IELTS exam centre.</p>
          </div>
        </section>

        {/* LEVEL CHECK */}
        <section className="py-20">
          <div className="container-x">
            <div className="grid items-center gap-10 overflow-hidden rounded-[36px] border-2 border-ink bg-brand-600 p-8 text-white shadow-[8px_8px_0_0_var(--color-ink)] sm:p-12 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="font-hand text-2xl text-lime-300">Not sure where to start?</p>
                <h2 className="mt-2 font-display text-4xl leading-tight font-semibold sm:text-5xl">Find your level in about 3 minutes.</h2>
                <p className="mt-4 max-w-lg text-lg text-white/80">12 quick questions from A2 to C1. Free, instant, no account needed. We&apos;ll suggest the right class for you.</p>
                <Link href="/level-test" className="btn btn-lime btn-lg mt-8">Start the level check</Link>
              </div>
              <div className="rotate-[2deg] rounded-3xl border-2 border-ink bg-white p-6 text-ink" aria-hidden="true">
                <p className="text-xs font-bold text-mute">Question 7 of 12</p>
                <p className="mt-3 font-display text-2xl font-semibold">By the time we arrived, the film <span className="inline-block w-14 border-b-4 border-tang-500" />.</p>
                <div className="mt-5 grid gap-2">
                  {["has already started", "had already started", "already started"].map((o, i) => (
                    <span key={o} className={`rounded-xl border-2 px-3 py-2 text-sm font-semibold ${i === 1 ? "border-ink bg-lime-100" : "border-line"}`}>{o}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STUDY TIPS */}
        {tips.length > 0 && (
          <section className="pb-20">
            <div className="container-x">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Study tips</p>
                  <h2 className="section-title mt-3">Learn smarter</h2>
                </div>
                <Link href="/library?type=blog" className="btn-soft">All tips →</Link>
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {tips.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-t-2 border-ink bg-white py-20">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="section-title mt-3">Good to know</h2>
              <p className="mt-4 text-mute">Can&apos;t find your answer? <Link href="/contact" className="font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">Send us a message</Link> and we&apos;ll get back to you within a day.</p>
            </div>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details key={f.q} className="group rounded-2xl border-2 border-ink bg-paper p-5 open:bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-white text-lg transition group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 leading-7 text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20">
          <div className="container-x grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between gap-8 rounded-[32px] border-2 border-ink bg-tang-500 p-8 sm:p-10">
              <div>
                <p className="font-display text-4xl font-semibold">I want to learn</p>
                <p className="mt-2 text-lg text-ink/80">Create your account, enter the class code from your teacher and start this week&apos;s story.</p>
              </div>
              <Link href="/join" className="btn btn-white self-start">Join as a student</Link>
            </div>
            <div className="flex flex-col justify-between gap-8 rounded-[32px] border-2 border-ink bg-lilac-300 p-8 sm:p-10">
              <div>
                <p className="font-display text-4xl font-semibold">I want to teach</p>
                <p className="mt-2 text-lg text-ink/80">Run your classes with ready-made news lessons, online marking and progress reports.</p>
              </div>
              <Link href="/teach" className="btn btn-white self-start">Apply to teach</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

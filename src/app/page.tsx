import AnAvatar from "@/components/AnAvatar";
import { PosTag, PronPair } from "@/components/dictionary/DictLine";
import { lookup } from "@/lib/dictionary";
import AppPromo from "@/components/AppPromo";
import BookPromo from "@/components/BookPromo";
import PromoBanner from "@/components/PromoBanner";
import HomeTV from "@/components/tv/HomeTV";
import { parseVideos } from "@/lib/tv/videos";
import { fillPrices, offerEndsAt, offerLabel, offerOpen, offerPrice, priceTokens, shownPrice, type Pricing } from "@/lib/course/pricing";
import { COURSES, courseColor, coursesIn, introHref, vnd } from "@/lib/course/catalogue";
import { capital, EXTRA_SERIES, numberWord, SERIES } from "@/lib/course/series";
import { fillLines, fillTokens } from "@/lib/course/price-tokens";

const IELTS_COURSES = COURSES.filter((c) => c.series === "ielts");
/** "3,000,000đ a course · 2,100,000đ if you register by 31 March 2027" (follows Admin > Prices and offers). */
const seriesPriceLine = (price: number, p: Pricing) =>
  offerOpen(p) ? `${vnd(price)} a course · ${vnd(offerPrice(price, p))} if you register by ${offerLabel(p)}` : `${vnd(price)} a course`;
import { testCounts } from "@/lib/ielts-tests/ready";
import { TASK1, TASK2 } from "@/lib/writing";
import { PART1, PART2 } from "@/lib/speaking";
import Link from "next/link";
import LevelChip from "@/components/LevelChip";
import PostCard from "@/components/PostCard";
import ShoutoutBoard, { Star } from "@/components/ShoutoutBoard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { SayButton } from "@/components/Speak";
import PigBoard from "@/components/pig/PigBoard";
import { LogoMark } from "@/components/Logo";
import { introOfferMatches } from "@/lib/tv/intro-offer";
import { getSettings, promoView } from "@/lib/content/settings";
import { levelColor } from "@/lib/format";
import { parseLesson } from "@/lib/lesson";
import { HELLO_SLUG, postDate, readingMinutes, type Post } from "@/lib/posts";
import { currentWord } from "@/lib/content/word-list";
import { pickWord } from "@/lib/word-game";
import { publishedPosts } from "@/lib/content/cache";

async function loadPosts(): Promise<{ posts: Post[]; helloHref: string }> {
  // up to 6 of each kind, so a long news archive never pushes tips or shout-outs off the page
  const all = await publishedPosts();
  return {
    posts: (["news", "blog", "shoutout"] as const).flatMap((kind) => all.filter((p) => p.kind === kind).slice(0, 6)),
    // An's hello letter is a blog post; until it is live, the link goes to An's note on the About page.
    helloHref: all.some((p) => p.slug === HELLO_SLUG) ? `/library/${HELLO_SLUG}` : "/about#founder",
  };
}

function Ticker({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-b border-line bg-paper-2 py-2 text-[13px] font-semibold text-ink-2" aria-label="This week at Aenglish">
      <div className="animate-ticker flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-tang-500" aria-hidden="true" />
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
      <em className="marker not-italic">{text.slice(i, i + n)}</em>
      {text.slice(i + n)}
    </>
  );
}

export default async function Home() {
  const [{ posts, helloHref }, settings] = await Promise.all([loadPosts(), getSettings()]);
  // Banner words follow Admin > Prices and offers (price codes filled in; hides when its offer ends).
  const tokens = priceTokens(settings.pricing);
  const banner = promoView(settings.promo, tokens);
  // The TV's spoken offer ending plays only while the prices still match the recording.
  const tvOffer = offerOpen(settings.pricing) && introOfferMatches(settings.pricing);
  const { home, faq: FAQ, levels: LEVEL_INFO, loop: WEEKLY_LOOP, word: WORD_OF_THE_WEEK, game } = settings;
  const news = posts.filter((p) => p.kind === "news");
  const tips = posts.filter((p) => p.kind === "blog" && p.slug !== HELLO_SLUG).slice(0, 3);
  const shoutouts = posts.filter((p) => p.kind === "shoutout").slice(0, 3);
  const lead = news[0];
  const leadBlocks = lead ? parseLesson(lead.body) : [];
  const leadVocab = leadBlocks.flatMap((b) => (b.type === "vocab" ? b.items : [])).slice(0, 5);
  const leadQuiz = leadBlocks.flatMap((b) => (b.type === "quiz" ? b.items : [])).length;
  // Changes by itself every Monday unless cô An shows her own word (Admin > Site text > Word of the week).
  // The game's answer is skipped so the card never gives it away.
  const w = currentWord(WORD_OF_THE_WEEK, pickWord(await publishedPosts())?.word);
  const wd = lookup(w.word, w.meaning).uk ? lookup(w.word, w.meaning) : lookup(w.word);

  return (
    <>
      <SiteHeader />
      {settings.tv.enabled && <HomeTV videos={parseVideos(settings.tv.videos)} offerEnds={tvOffer ? offerEndsAt(settings.pricing) : "2000-01-01T00:00:00Z"} autoplay={settings.tv.autoplay} />}
      {banner.live && (
        <PromoBanner promo={banner.promo} stats={testCounts()} />
      )}
      <Ticker
        items={[
          lead ? `This week: ${lead.title}` : "Two new News Lessons every week",
          `Word of the week: ${w.word} ${w.ipa}`,
          shoutouts[0] ? `Hall of Fame: ${shoutouts[0].title}` : "Celebrate your progress in the Hall of Fame",
          ...fillLines(home.ticker.filter(Boolean), tokens),
        ]}
      />
      {home.announcement.trim() && (
        <div className="border-b border-line bg-butter-300 px-4 py-2.5 text-center text-sm font-bold" role="status">
          {home.announcement}
        </div>
      )}
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-white">
          <div className="container-x relative grid items-center gap-14 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
            <div>
              <Link
                href={helloHref}
                className="group mb-5 inline-flex items-center gap-3 rounded-full border border-line bg-white py-1.5 pr-4 pl-1.5 shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] transition hover:border-tang-400"
              >
                <AnAvatar size={44} className="shrink-0 transition group-hover:rotate-[-6deg]" />
                <span className="text-[15px] leading-tight">
                  <span className="block font-bold text-ink">Hi, I&apos;m An! 👋</span>
                  <span className="text-mute">Founder &amp; teacher · <span className="font-semibold text-brand-600 group-hover:underline">Read my hello →</span></span>
                </span>
              </Link>
              <br />
              <p className="chip">
                <span className="flex gap-0.5" aria-hidden="true">
                  {["bg-lv-a1", "bg-lv-a2", "bg-lv-b1", "bg-lv-b2", "bg-lv-c1", "bg-lv-c2"].map((c) => (
                    <span key={c} className={`h-2 w-2 rounded-full ${c}`} />
                  ))}
                </span>
                {fillTokens(home.chip, tokens)}
              </p>
              <h1 className="mt-6 font-display text-[44px] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-[56px] lg:text-[60px]">
                <Highlight text={home.headline} word={home.highlight} />
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-ink-2">{fillTokens(home.subline, tokens)}</p>

              {/* Level finder: the first thing a new student does */}
              <div className="mt-8 max-w-xl rounded-2xl border border-line bg-white p-2 shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)]">
                <p className="px-3 pt-2 text-sm font-bold text-mute">What&apos;s your level?</p>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-8">
                  {LEVEL_INFO.map((l) => (
                    <Link
                      key={l.code}
                      href={`/courses/${l.code.toLowerCase()}`}
                      className="flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-3 font-extrabold transition hover:border-ink hover:bg-paper-2"
                    >
                      <span className={`h-2.5 w-2.5 rounded-full ${levelColor(l.code).solid}`} />
                      {l.code}
                    </Link>
                  ))}
                  <Link href="/courses#ielts" className="flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-3 font-extrabold transition hover:border-ink hover:bg-paper-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />
                    IELTS
                  </Link>
                  <Link href="/level-test" className="col-span-2 flex items-center justify-center rounded-xl bg-tang-500 px-3 py-3 text-sm font-extrabold transition hover:bg-tang-400 sm:col-span-1">
                    Not sure?
                  </Link>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/join" className="btn btn-lg">Start learning free</Link>
                <Link href="/level-test" className="btn-ghost btn-lg">Take the free level check</Link>
              </div>
              <p className="mt-3 text-sm text-ink-2">
                Want to meet the teacher first? <Link href="/trial" className="font-bold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">Book a free trial lesson</Link>
              </p>
            </div>

            {/* A real lesson card, the way students see it */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
              <div className="absolute -top-6 -right-4 hidden h-40 w-40 rounded-full bg-tang-100 sm:block" />
              <div className="absolute -bottom-8 -left-6 hidden h-32 w-32 rounded-3xl bg-brand-50 sm:block" />
              <div className="card-pop relative p-0">
                <div className="flex items-center justify-between border-b border-line px-5 py-3 text-xs font-bold text-mute">
                  <span>This week&apos;s lesson</span>
                  {lead?.level && <span className={`badge text-white ${levelColor(lead.level).solid}`}>{lead.level}</span>}
                </div>
                <div className="p-5 sm:p-6">
                  <p className="font-display text-2xl leading-tight font-extrabold tracking-tight text-balance">{lead?.title ?? "A new story every week"}</p>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-mute">{lead?.excerpt}</p>
                  <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-bold">
                    {[
                      ["🎧", "Listen"],
                      ["🗣️", "Speak"],
                      ["✍️", "Write"],
                    ].map(([i, t]) => (
                      <span key={t} className="rounded-xl bg-paper-2 px-2 py-3">
                        <span className="block text-lg">{i}</span>
                        {t}
                      </span>
                    ))}
                  </div>
                  {leadVocab.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {leadVocab.slice(0, 4).map((v) => (
                        <span key={v.word} className="rounded-lg border border-line px-2.5 py-1 text-xs font-bold">{v.word}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="card-pop relative mt-4 flex items-center gap-3 p-4 sm:absolute sm:-bottom-10 sm:-right-6 sm:mt-0 sm:w-72">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime-100 text-lg">💬</span>
                <span>
                  <span className="block text-xs font-extrabold tracking-wide text-lime-700 uppercase">Teacher feedback · 7.5</span>
                  <span className="block text-sm leading-5 text-ink-2">Fluent and natural. Work on word stress.</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* NUMBERS */}
        <section className="border-y border-line bg-white">
          <dl className="container-x grid grid-cols-2 divide-line py-8 sm:grid-cols-4 sm:divide-x">
            {[
              ["6", "CEFR levels, A1 to C2"],
              ["100+", "lessons a year, 2 every week"],
              ["4", "skills practised each week"],
              ["Free", "level check and Pig Talk"],
            ].map(([n, t]) => (
              <div key={t} className="px-4 py-3 sm:px-6">
                <dd className="font-display text-3xl font-extrabold tracking-tight">{n}</dd>
                <dt className="mt-1 text-sm font-semibold text-mute">{t}</dt>
              </div>
            ))}
          </dl>
        </section>

        {/* THIS WEEK'S STORY */}
        <section id="this-week" className="scroll-mt-24 border-y border-line bg-white py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">News Lessons</p>
                <h2 className="section-title mt-3">This week&apos;s story</h2>
                <Link href="/word-game" className="mt-3 inline-block text-sm font-bold text-brand-600 underline decoration-2 underline-offset-4 hover:text-brand-700">Play the Word of the Week →</Link>
              </div>
              <Link href="/library?type=news" className="btn-soft">All News Lessons →</Link>
            </div>
            {lead ? (
              <div className="mt-10 grid gap-6 lg:grid-cols-[1.65fr_1fr]">
                <article className="relative overflow-hidden rounded-3xl border border-line bg-paper p-7 shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] sm:p-10">
                  <div className="flex flex-wrap items-center gap-2 border-b border-line pb-4 text-xs font-bold tracking-[0.12em] uppercase">
                    <span>Aenglish Weekly</span>
                    <span className="text-mute">·</span>
                    <span className="text-mute">{postDate(lead)}</span>
                    <span className="ml-auto text-mute normal-case tracking-normal">{readingMinutes(lead.body)} min read</span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {lead.level && <LevelChip level={lead.level} />}
                    <span className="chip bg-sky-100">Education</span>
                    <span className="chip bg-lilac-100">Technology</span>
                  </div>
                  <h3 className="mt-5 font-display text-[34px] leading-[1.08] font-bold tracking-tight text-balance sm:text-[46px]">{lead.title}</h3>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-2">{lead.excerpt}</p>
                  {leadVocab.length > 0 && (
                    <div className="mt-7">
                      <p className="text-xs font-extrabold tracking-[0.12em] text-mute uppercase">Words you&apos;ll learn</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {leadVocab.map((v) => (
                          <span key={v.word} className="rounded-full border border-line bg-white px-3.5 py-1 text-sm font-semibold">{v.word}</span>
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
                  <div className="relative rounded-3xl border border-line bg-lime-300 p-7">
                    <Star className="absolute -top-5 -right-2 sm:-right-4 h-11 w-11 rotate-12" fill="#fff" />
                    <p className="text-xs font-extrabold tracking-[0.12em] uppercase">Word of the week</p>
                    <div className="mt-3 flex items-center gap-3">
                      <p className="font-display text-[40px] leading-none font-bold">{w.word}</p>
                      {!(wd.uk || wd.us) && <SayButton text={w.word} />}
                    </div>
                    {wd.uk || wd.us ? (
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold" data-dict>
                        {wd.pos ? <PosTag pos={wd.pos} className="font-bold italic" /> : <span>{w.type}</span>}
                        <span>{w.level}</span>
                        <PronPair word={w.word} uk={wd.uk} us={wd.us} />
                      </div>
                    ) : (
                      <p className="mt-2 text-sm font-semibold">{w.ipa} · {w.type} · {w.level}</p>
                    )}
                    <p className="mt-4 text-[17px] font-semibold">{w.meaning}</p>
                    <p className="mt-2 text-ink-2 italic">“{w.example}”</p>
                  </div>
                  <div className="flex-1 rounded-3xl border border-line bg-white p-7">
                    <p className="font-display text-xl font-bold">Inside every lesson</p>
                    <ul className="mt-4 space-y-3.5">
                      {[
                        ["The story at your level", "Lessons for every level from A1 to C2, two a week", "bg-lv-a2"],
                        ["Words and grammar", "Flashcards with audio, plus one grammar spot", "bg-lv-b1"],
                        ["Speaking", "IELTS Part 2 and 3 style questions, recorded online", "bg-lv-b2"],
                        ["Academic IELTS practice", "True / False / Not Given, headings, gap fills, Task 1 and Task 2 writing", "bg-lv-c1"],
                      ].map(([t, d, c]) => (
                        <li key={t} className="flex gap-3">
                          <span className={`mt-1 h-3.5 w-3.5 shrink-0 rounded-full border border-line ${c}`} />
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

        {/* IELTS CENTRE */}
        {(() => {
          const c = testCounts();
          const skills: [string, string, string, string][] = [
            ["Writing", `${TASK1.length + TASK2.length} Task 1 and Task 2 questions. A panel of AI examiners gives a band for each criterion and shows, line by line, what a Band 9 answer does differently.`, "/ielts/learn/writing", "/writing"],
            ["Speaking", `${PART1.length + PART2.length} Part 1 topics and Part 2 cards. Speak into your phone, get a band for each criterion and a better version of every answer.`, "/ielts/learn/speaking", "/speaking"],
            ["Reading", `${c.reading} full Academic tests, plus practice by question type: True/False/Not Given, headings, matching and more.`, "/ielts/learn/reading", "/tests"],
            ["Listening", `${c.listening} full tests with natural voices, plus practice by part and question type, with the script for every answer.`, "/ielts/learn/listening", "/tests"],
          ];
          return (
            <section className="bg-white py-20">
              <div className="container-x">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div className="max-w-2xl">
                    <p className="eyebrow">Academic IELTS · free with an account</p>
                    <h2 className="section-title mt-3">Free IELTS practice: learn, practise, test</h2>
                    <p className="mt-4 text-lg text-ink-2">
                      Learn each question type, practise it, then take a full test. Writing and Speaking are marked in about a minute, with clear steps from your band to Band 9.
                    </p>
                  </div>
                  <Link href="/ielts" className="btn btn-accent btn-lg">Open free IELTS practice</Link>
                </div>
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {skills.map(([name, text, learn, practise]) => (
                    <div key={name} className="card flex flex-col p-6">
                      <h3 className="font-display text-2xl font-bold">{name}</h3>
                      <p className="mt-2 flex-1 text-sm text-ink-2">{text}</p>
                      <div className="mt-5 flex gap-2">
                        <Link href={learn} className="btn-soft">Learn</Link>
                        <Link href={practise} className="btn-ghost">Practise</Link>
                      </div>
                    </div>
                  ))}
                </div>
                {c.mock > 0 && (
                  <div className="card-pop mt-8 flex flex-col gap-4 bg-butter-100 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-lg font-semibold">
                      Full mock tests of all four skills, with new ones added over time. Each ends with an Aenglish Predicted Score Report: a band for every skill, your overall band and what to work on next.
                    </p>
                    <Link href="/tests" className="btn shrink-0">Try a mock test</Link>
                  </div>
                )}
              </div>
            </section>
          );
        })()}

        {/* OUR BOOKS */}
        <section className="bg-paper-2 py-20">
          <div className="container-x">
            <BookPromo />
          </div>
        </section>

        {/* HALL OF FAME */}
        {shoutouts.length > 0 && (
          <section className="bg-paper-2 py-20">
            <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="eyebrow">Hall of Fame</p>
                <h2 className="section-title mt-3">Real students, real progress.</h2>
                <p className="mt-4 max-w-lg text-lg text-mute">Every week our teachers celebrate a student who worked hard. Your name could be here next.</p>
                <Link href="/hall-of-fame" className="btn-ghost mt-8">See the Hall of Fame</Link>
              </div>
              <ShoutoutBoard shoutouts={shoutouts} />
            </div>
          </section>
        )}

        {/* PIG TALK */}
        {game.enabled && (
          <section className="border-y border-line bg-white py-20">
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
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl font-display text-lg font-bold text-ink ${s.c}`}>{s.n}</span>
                  <p className="mt-5 font-display text-2xl font-bold">{s.t}</p>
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
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line font-bold ${["bg-lime-300", "bg-sky-300", "bg-butter-300", "bg-lilac-300"][i]}`}>{i + 1}</span>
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
              <div className=" rounded-3xl border border-line bg-white p-5 shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-mute">Good evening,</p>
                    <p className="font-display text-2xl font-bold">Minh Anh</p>
                  </div>
                  <span className="chip bg-tang-100">🔥 6-week streak</span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    ["840", "points", "bg-lime-100"],
                    ["82%", "average", "bg-sky-100"],
                    ["#2", "in class", "bg-butter-100"],
                  ].map(([n, t, c]) => (
                    <div key={t} className={`rounded-2xl border border-line p-3 ${c}`}>
                      <p className="font-display text-2xl font-bold">{n}</p>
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
                      <span className="h-3 overflow-hidden rounded-full border border-line bg-paper">
                        <span className={`block h-full ${c}`} style={{ width: `${v}%` }} />
                      </span>
                      <span className="text-right">{v}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-10 -left-2 w-72 rounded-2xl border border-line bg-butter-100 p-4 shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] sm:-left-8">
                <p className="text-xs font-extrabold tracking-wide text-tang-600 uppercase">Teacher feedback · 7.5/9</p>
                <p className="mt-1.5 text-sm leading-6">Very fluent and natural. Great use of linking phrases. Work on stress in longer words.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ANDSAT: the Digital SAT site (static, public/andsat; Vu, 31 Dec 2026) */}
        <section className="pb-20">
          <div className="container-x">
            <div className="card-pop flex flex-col gap-6 bg-ink p-8 text-paper md:flex-row md:items-center md:justify-between md:p-10">
              <div className="max-w-2xl space-y-3">
                <p className="flex items-center gap-1.5 font-display text-[22px] leading-none font-extrabold tracking-[-0.03em] text-white" aria-label="ADSAT"><LogoMark light />DSAT</p>
                <h2 className="font-display text-3xl font-extrabold tracking-tight">Taking the Digital SAT? Open ADSAT.</h2>
                <p className="text-paper/80">
                  30 skill lessons explained in Vietnamese, adaptive mock tests in English, and a 1600 course for the hardest questions. Lessons and videos are open to everyone; practice and mock tests open with a free ADSAT account.
                </p>
              </div>
              <a href="/andsat/index.html" target="_blank" rel="noopener" className="btn btn-lg btn-accent shrink-0">Go to ADSAT</a>
            </div>
          </div>
        </section>

        {/* THE APP */}
        <section className="pb-20 [@media(display-mode:standalone)]:hidden">
          <div className="container-x">
            <AppPromo />
          </div>
        </section>

        {/* COURSES: every series in src/lib/course/series.ts; a new one appears here by itself */}
        <section id="courses" className="scroll-mt-24 border-t border-line bg-paper-2 py-20">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="eyebrow">Courses</p>
                <h2 className="section-title mt-3">{capital(numberWord(COURSES.length))} courses, {numberWord(SERIES.length)} clear paths</h2>
                <p className="mt-4 text-lg text-mute">
                  {SERIES.map((x) => (
                    <span key={x.id}><b className="text-ink">{x.name}</b> {x.lead} </span>
                  ))}
                  Every course has small online classes with a teacher, a unit online each week and homework for every day.
                </p>
              </div>
              <Link href="/courses" className="btn-soft">Compare all courses →</Link>
            </div>

            <div className="mt-12 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-bold">Core English A1–C2</h3>
              <p className="text-sm font-semibold text-ink-2" data-home-price="core">{seriesPriceLine(settings.pricing.core, settings.pricing)}</p>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {LEVEL_INFO.map((l, i) => {
                const c = levelColor(l.code);
                return (
                  <Link
                    key={l.code}
                    href={`/courses/${l.code.toLowerCase()}`}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 "
                  >
                    <div className={`flex items-end justify-between border-b border-line p-5 ${c.solid}`}>
                      <span className="font-display text-5xl font-bold text-white">{l.code}</span>
                      <span className="flex items-end gap-1" aria-hidden="true">
                        {LEVEL_INFO.map((_, b) => (
                          <span key={b} className={`w-2.5 rounded-sm border border-line ${b <= i ? "bg-white" : "bg-white/30"}`} style={{ height: `${8 + b * 5}px` }} />
                        ))}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-display text-xl font-bold">{l.name}</p>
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

            <div className="mt-14 flex flex-wrap items-baseline justify-between gap-2" id="ielts-courses">
              <h3 className="font-display text-2xl font-bold">Academic IELTS: three steps to Band 9</h3>
              <p className="text-sm font-semibold text-ink-2" data-home-price="ielts">{seriesPriceLine(settings.pricing.ielts, settings.pricing)}</p>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {IELTS_COURSES.map((ic, i) => {
                const col = courseColor(ic);
                return (
                  <Link
                    key={ic.slug}
                    href={introHref(ic)}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1"
                    data-home-ielts-course
                  >
                    <div className={`flex items-end justify-between border-b border-line p-5 text-white ${col.solid}`}>
                      <span className="font-display text-4xl font-bold">{ic.short}</span>
                      <span className="flex items-end gap-1" aria-hidden="true">
                        {IELTS_COURSES.map((_, b) => (
                          <span key={b} className={`w-2.5 rounded-sm border border-line ${b <= i ? "bg-white" : "bg-white/30"}`} style={{ height: `${10 + b * 8}px` }} />
                        ))}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-display text-xl font-bold">Aim: IELTS {ic.plan.ielts}</p>
                      <p className="text-sm font-semibold text-mute">{ic.weeks} weeks · {ic.classes} classes of {ic.classMinutes / 60} hours</p>
                      <p className="mt-4 text-sm text-ink-2">{ic.plan.aim}</p>
                      <p className={`mt-auto rounded-xl px-3 py-2 text-xs font-bold ${col.soft}`}>For: {ic.entry[0]}</p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {EXTRA_SERIES.map((x) => {
              const list = coursesIn(x.id);
              return (
                <div key={x.id}>
                  <div className="mt-14 flex flex-wrap items-baseline justify-between gap-2 scroll-mt-24" id={x.anchor}>
                    <h3 className="font-display text-2xl font-bold">{x.name}</h3>
                    <p className="text-sm font-semibold text-ink-2" data-home-price={x.id}>{seriesPriceLine(shownPrice(x.id, settings.pricing), settings.pricing)}</p>
                  </div>
                  {list.map((c) => (
                    <Link key={c.slug} href={introHref(c)} className="mt-5 grid overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 md:grid-cols-[220px_1fr]" data-home-series-course={x.id}>
                      <div className={`flex flex-col justify-end p-6 text-white ${courseColor(c).solid}`}>
                        <span className="font-display text-4xl font-bold">{c.short}</span>
                        <span className="mt-1 text-sm font-bold text-white/90">{x.page.cover}</span>
                      </div>
                      <div className="p-6">
                        <p className="font-display text-xl font-bold">{x.page.aim}</p>
                        <p className="text-sm font-semibold text-mute">{c.weeks} weeks · {c.classes} classes of {c.classMinutes} minutes · {x.page.extra}</p>
                        <p className="mt-3 text-sm text-ink-2">{c.plan.aim}</p>
                        <p className={`mt-4 inline-block rounded-xl px-3 py-2 text-xs font-bold ${courseColor(c).soft}`}>For: {c.entry[0]}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              );
            })}
            <p className="mt-8 text-center text-xs text-mute">
              Not sure which course? <Link href="/level-test" className="font-semibold underline">Take a free level check</Link> for English (A1 to C2) or IELTS. Courses are written by Aenglish to the CEFR and the IELTS band descriptors. Aenglish is not an official Cambridge or IELTS exam centre.
            </p>
          </div>
        </section>

        {/* LEVEL CHECK */}
        <section className="py-20">
          <div className="container-x">
            <div className="grid items-center gap-10 overflow-hidden rounded-3xl border border-line bg-brand-600 p-8 text-white shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)] sm:p-12 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="font-hand text-2xl text-tang-400">Not sure where to start?</p>
                <h2 className="mt-2 font-display text-4xl leading-tight font-bold sm:text-5xl">Find your level in 20 to 45 minutes.</h2>
                <p className="mt-4 max-w-lg text-lg text-white/80">Two free checks: Core English A1 to C2 (20 to 30 minutes) and Academic IELTS (about 45 minutes). You get your result and a detailed explanation straight away: your level, a report on each skill and the course that fits you. No account needed.</p>
                <Link href="/level-test" className="btn btn-lime btn-lg mt-8">Start the level check</Link>
              </div>
              <div className=" rounded-3xl border border-line bg-white p-6 text-ink" aria-hidden="true">
                <p className="text-xs font-bold text-mute">Grammar and vocabulary · question 7</p>
                <p className="mt-3 font-display text-2xl font-bold">By the time we arrived, the film <span className="inline-block w-14 border-b-4 border-tang-500" />.</p>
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
                <Link href="/tips" className="btn-soft">All tips →</Link>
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
        <section id="faq" className="scroll-mt-20 border-t border-line bg-white py-20">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="section-title mt-3">Good to know</h2>
              <p className="mt-4 text-mute">Can&apos;t find your answer? <Link href="/contact" className="font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-brand-700">Send us a message</Link> and we usually reply within one working day.</p>
            </div>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-line bg-paper p-5 open:bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-lg transition group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 leading-7 text-ink-2">{fillPrices(f.a, settings.pricing)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20">
          <div className="container-x grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between gap-8 rounded-3xl border border-line bg-tang-500 p-8 sm:p-10">
              <div>
                <p className="font-display text-4xl font-bold">I want to learn</p>
                <p className="mt-2 text-lg text-ink/80">Create your account, enter the class code from your teacher and start this week&apos;s story.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/join" className="btn btn-white">Join as a student</Link>
                <Link href="/trial" className="btn-ghost">Book a free trial</Link>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-8 rounded-3xl border border-line bg-lilac-300 p-8 sm:p-10">
              <div>
                <p className="font-display text-4xl font-bold">I want to teach</p>
                <p className="mt-2 text-lg text-ink/80">Run your classes with ready-made News Lessons, online marking and progress reports.</p>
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

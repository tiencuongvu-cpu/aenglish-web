import Link from "next/link";
import LessonBody from "@/components/LessonBody";
import LevelChip from "@/components/LevelChip";
import PostCard from "@/components/PostCard";
import { Star } from "@/components/ShoutoutBoard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { ListenBar } from "@/components/Speak";
import { parseLesson, readingText } from "@/lib/lesson";
import { enrichVocab } from "@/lib/dictionary/enrich";
import CoursesNow from "@/components/CoursesNow";
import { HELLO_SLUG, KIND_LABEL, postDate, readingMinutes, type Post } from "@/lib/posts";
import { COURSE_LABEL, readTags, SKILL_LABEL, TYPE_LABEL } from "@/lib/tips/taxonomy";

/** A study tip's skill, question type and courses, each linking to the matching /tips filter. */
function tipChips(tags: Post["tags"]): [string, string][] {
  const t = readTags(tags);
  return [
    ...t.skills.map((x) => [`/tips?skill=${x}`, SKILL_LABEL[x]] as [string, string]),
    ...t.types.map((x) => [`/tips?type=${x}`, TYPE_LABEL[x]] as [string, string]),
    ...t.courses.map((x) => [`/tips?course=${x}`, COURSE_LABEL[x]] as [string, string]),
  ];
}
import { publishedPosts } from "@/lib/content/cache";
import { TOPIC_LABEL, topicsOf } from "@/lib/topics";
import { exercisesOf } from "@/lib/progress/study";
import { writingPartsOf } from "@/lib/lesson-writing";
import { LessonProgressProvider, LessonScoreCard } from "@/components/progress/LessonProgress";
import ShareLesson from "@/components/ShareLesson";
import StoryPracticeLoader from "@/components/story-practice/StoryPracticeLoader";
import ViewBeacon from "@/components/ViewBeacon";
import { fmtVnShort, isLive, isScheduled } from "@/lib/schedule";

async function getRelated(post: Post) {
  const list = (await publishedPosts()).filter((p) => p.id !== post.id).slice(0, 60);
  // Prefer lessons on the same topic, newest first.
  const mine = topicsOf(post);
  const shared = (p: Post) => topicsOf(p).filter((t) => mine.includes(t)).length;
  return list
    .map((p, i) => ({ p, i, s: shared(p) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, 3)
    .map((x) => x.p);
}

/** A lesson / post page. Used by /library/[slug] (published, pre-built) and its /preview (drafts). */
export default async function LessonPage({ post }: { post: Post }) {
  const related = await getRelated(post);
  const blocks = parseLesson(post.body);
  const sections = blocks.flatMap((b) => (b.type === "h2" ? [b] : []));
  const isNote = post.kind === "shoutout";
  const listenText = readingText(blocks);
  const exerciseCount = exercisesOf(blocks).length;
  // Only live lessons save scores and count views (drafts, scheduled lessons and previews are for the teacher).
  const live = isLive(post);
  const saves = live && !isNote && (exerciseCount > 0 || blocks.some((b) => b.type === "vocab") || writingPartsOf(blocks).length > 0);

  return (
    <>
      <SiteHeader />
      <main>
        <header className={`border-b border-line ${isNote ? "paper-grid" : "bg-white"}`}>
          <div className="container-x py-10 sm:py-14">
            <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-mute" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-ink">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href={isNote ? "/hall-of-fame" : post.kind === "blog" ? "/tips" : `/library?type=${post.kind}`} className="text-brand-600 hover:underline">{KIND_LABEL[post.kind]}</Link>
            </nav>
            {isNote ? (
              <div className="relative mt-8 max-w-2xl">
                <Star className="absolute -top-6 -right-6 z-10 h-14 w-14 rotate-12" />
                <div className="relative -rotate-1 rounded-md bg-butter-300 p-8 shadow-[0_20px_32px_-18px_rgba(23,21,43,0.6)] sm:p-10">
                  <span className="absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-3 bg-white/70 shadow-sm" aria-hidden="true" />
                  <p className="font-hand text-2xl text-tang-600">Congratulations!</p>
                  <h1 className="mt-1 font-hand text-[42px] leading-tight text-ink sm:text-5xl">{post.title}</h1>
                  {post.excerpt && <p className="mt-4 font-hand text-2xl leading-snug text-ink/75">{post.excerpt}</p>}
                </div>
              </div>
            ) : (
              <div className="mt-6 max-w-4xl">
                <div className="flex flex-wrap items-center gap-2">
                  {post.level && <LevelChip level={post.level} />}
                  <span className="chip bg-paper-2">{readingMinutes(post.body)} min read</span>
                  {!post.published && <span className="chip bg-butter-300">Draft</span>}
                  {isScheduled(post) && post.published_at && <span className="chip bg-sky-100">Scheduled · {fmtVnShort(post.published_at)}</span>}
                  {post.kind === "blog" &&
                    tipChips(post.tags).map(([href, label]) => (
                      <Link key={href} href={href} className="chip bg-tang-100 hover:bg-butter-300" title="More study tips like this">
                        {label}
                      </Link>
                    ))}
                  {post.kind !== "blog" && topicsOf(post).map((t) => (
                    <Link key={t} href={`/library?topic=${t}`} className="chip bg-paper-2 hover:bg-line" title="More lessons on this topic">
                      # {TOPIC_LABEL[t]}
                    </Link>
                  ))}
                </div>
                <h1 className="mt-5 font-display text-[38px] leading-[1.06] font-bold tracking-tight text-balance sm:text-[58px]">{post.title}</h1>
                {post.excerpt && <p className="mt-5 max-w-3xl text-xl leading-8 text-ink-2">{post.excerpt}</p>}
                <p className="mt-5 text-sm font-semibold text-mute">Aenglish · {postDate(post)}</p>
              </div>
            )}
            {live && <ShareLesson path={`/library/${post.slug}`} title={post.title} className="mt-6" />}
          </div>
        </header>

        <Saves on={saves} slug={post.slug}>
        <div className="container-x grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <article id="top" className="max-w-[46rem] scroll-mt-28">
            {!isNote && listenText && (
              <div className="mb-8">
                <ListenBar text={listenText} />
              </div>
            )}
            {post.kind === "news" && listenText && <StoryPracticeLoader text={listenText} />}
            <LessonBody blocks={enrichVocab(blocks)} dropCap={post.kind === "news"} letters={post.kind === "news"} />
            {post.slug === HELLO_SLUG && <CoursesNow />}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {saves && <LessonScoreCard exercises={exerciseCount} />}
            {sections.length > 1 && (
              <nav className="rounded-3xl border border-line bg-white p-6" aria-label="In this lesson">
                <p className="font-display text-lg font-bold">In this lesson</p>
                <ol className="mt-3 space-y-1">
                  <li><a href="#top" className="block rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-paper-2">{post.kind === "news" ? "The story" : "Top"}</a></li>
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="block rounded-lg px-2 py-1.5 text-sm font-semibold hover:bg-paper-2">{s.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="rounded-3xl border border-line bg-brand-600 p-6 text-white shadow-[0_2px_4px_rgba(18,17,23,0.04),0_16px_40px_-20px_rgba(18,17,23,0.28)]">
              <p className="font-hand text-2xl text-lime-300">Learn with a teacher</p>
              <p className="mt-1 font-display text-xl leading-snug font-bold">Hand in your speaking and writing, get personal feedback, and watch your progress grow.</p>
              <Link href="/join" className="btn btn-white mt-5">Join a class</Link>
            </div>
          </aside>
        </div>
        </Saves>

        {related.length > 0 && (
          <section className="border-t border-line bg-paper-2 py-16">
            <div className="container-x">
              <h2 className="section-title">Keep reading</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {related.map((p, i) => (
                  <PostCard key={p.id} post={p} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
      {live && <ViewBeacon slug={post.slug} />}
    </>
  );
}

function Saves({ on, slug, children }: { on: boolean; slug: string; children: React.ReactNode }) {
  return on ? <LessonProgressProvider slug={slug}>{children}</LessonProgressProvider> : <>{children}</>;
}

import Form from "next/form";
import Link from "next/link";
import PostCard from "@/components/PostCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSessionProfile } from "@/lib/auth";
import { publishedPosts } from "@/lib/content/cache";
import { HELLO_SLUG, type Post } from "@/lib/posts";
import { COURSE_LABEL, isCourse, isSkill, isType, readTags, SKILLS, skillOfType, SKILL_LABEL, TIP_COURSES, TYPES, TYPE_LABEL } from "@/lib/tips/taxonomy";
import { searchScore } from "@/lib/topics";

export const metadata = {
  title: "Study tips",
  description: "Clear, step-by-step study tips for Academic IELTS and Core English A1 to C2, sorted by skill, question type and course, each with an exam-style worked example.",
};

type Search = { skill?: string; type?: string; course?: string; q?: string };

/**
 * Study tips (Vu, 17 Dec 2026): every tip sorted by skill, question type (official IELTS names) and course,
 * so a student can find e.g. "Listening › Map and plan labelling › IELTS Band 5–7". Tags live in posts.tags.
 */
export default async function TipsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const type = isType(sp.type) ? sp.type : null;
  const skill = type ? skillOfType(type) : isSkill(sp.skill) ? sp.skill : null;
  const course = isCourse(sp.course) ? sp.course : null;
  const q = (sp.q ?? "").trim().slice(0, 60);

  const [all, session] = await Promise.all([publishedPosts(), getSessionProfile()]);
  const role = session.profile?.status === "active" ? session.profile.role : null;
  const newTipHref = role === "admin" ? "/admin/posts/new?kind=blog" : role === "teacher" ? "/teacher/posts?kind=blog" : null;

  const tips = all.filter((p) => p.kind === "blog" && p.slug !== HELLO_SLUG).map((p) => ({ p, t: readTags(p.tags) }));
  let shown = tips;
  if (skill) shown = shown.filter((x) => x.t.skills.includes(skill));
  if (type) shown = shown.filter((x) => x.t.types.includes(type));
  // A tip with no course ticked suits everyone, so it stays in every course.
  if (course) shown = shown.filter((x) => !x.t.courses.length || x.t.courses.includes(course));
  if (q) {
    shown = shown
      .map((x) => ({ ...x, s: searchScore(x.p, q) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s);
  }
  const filtered = Boolean(skill || type || course || q);

  // Counts follow the other filters, so each chip says how many tips it will show.
  const base = tips.filter((x) => (!course || !x.t.courses.length || x.t.courses.includes(course)) && (!q || searchScore(x.p, q) > 0));
  const skillCount = (id: string) => base.filter((x) => x.t.skills.includes(id as never)).length;
  const typeCount = (id: string) => base.filter((x) => x.t.types.includes(id)).length;

  const href = (o: Partial<Search>) => {
    const p = new URLSearchParams();
    const sk = "skill" in o ? o.skill : skill;
    const ty = "type" in o ? o.type : type;
    const co = "course" in o ? o.course : course;
    const qq = "q" in o ? o.q : q;
    if (ty) p.set("type", ty);
    else if (sk) p.set("skill", sk);
    if (co) p.set("course", co);
    if (qq) p.set("q", qq);
    const s = p.toString();
    return s ? `/tips?${s}` : "/tips";
  };
  const pill = (on: boolean) => `rounded-full px-3 py-1 transition ${on ? "bg-brand-600 text-white" : "bg-paper-2 hover:bg-line"}`;

  // Without a filter, the tips are grouped by skill, in the order of the skill list.
  const groups: [string, Post[]][] = filtered
    ? []
    : [
        ...SKILLS.map((s) => [s.label, shown.filter((x) => x.t.skills[0] === s.id).map((x) => x.p)] as [string, Post[]]),
        ["More tips", shown.filter((x) => !x.t.skills.length).map((x) => x.p)] as [string, Post[]],
      ].filter(([, list]) => list.length);

  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b border-line bg-white">
          <div className="container-x py-12 sm:py-16">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Study tips</p>
                <h1 className="section-title mt-3 max-w-3xl">Learn smarter, one task at a time</h1>
                <p className="mt-4 max-w-2xl text-lg text-mute">
                  Step-by-step tips for every Academic IELTS question type and for Core English A1 to C2. Each one explains the task, shows a worked exam-style example and ends with a quick check. Free to read.
                </p>
              </div>
              {newTipHref && (
                <Link href={newTipHref} className="btn btn-accent">
                  + New tip
                </Link>
              )}
            </div>

            <Form className="mt-8 flex max-w-xl gap-2" action="/tips">
              {type ? <input type="hidden" name="type" value={type} /> : skill && <input type="hidden" name="skill" value={skill} />}
              {course && <input type="hidden" name="course" value={course} />}
              <input className="input min-w-0 flex-1" type="search" name="q" defaultValue={q} placeholder="Search tips, e.g. map, headings, Part 2…" aria-label="Search study tips" />
              <button className="btn">Search</button>
            </Form>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm font-semibold">
              <span className="text-mute">Skill:</span>
              <Link prefetch={false} href={href({ skill: undefined, type: undefined })} className={pill(!skill)}>
                All
              </Link>
              {SKILLS.map((s) => {
                const n = skillCount(s.id);
                if (!n && skill !== s.id) return null;
                return (
                  <Link prefetch={false} key={s.id} href={href({ skill: s.id, type: undefined })} className={pill(skill === s.id)}>
                    {s.label} <span className={skill === s.id ? "text-white/75" : "text-mute"}>{n}</span>
                  </Link>
                );
              })}
            </div>

            {skill && (
              <div className="-mx-4 mt-3 flex items-center gap-2 overflow-x-auto px-4 pb-1 text-sm font-semibold whitespace-nowrap sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:whitespace-normal">
                <span className="text-mute">Question type:</span>
                <Link prefetch={false} href={href({ type: undefined })} className={pill(!type)}>
                  All {SKILL_LABEL[skill]}
                </Link>
                {TYPES[skill].map((t) => {
                  const n = typeCount(t.id);
                  if (!n && type !== t.id) return null;
                  return (
                    <Link prefetch={false} key={t.id} href={href({ type: t.id })} className={pill(type === t.id)}>
                      {t.label} <span className={type === t.id ? "text-white/75" : "text-mute"}>{n}</span>
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold">
              <span className="text-mute">Course:</span>
              <Link prefetch={false} href={href({ course: undefined })} className={pill(!course)}>
                All
              </Link>
              {TIP_COURSES.map((c) => (
                <Link prefetch={false} key={c.id} href={href({ course: c.id })} className={pill(course === c.id)}>
                  {c.label}
                </Link>
              ))}
            </div>

            {filtered && (
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold" aria-live="polite">
                <span>
                  {shown.length} {shown.length === 1 ? "tip" : "tips"}
                  {q && <> for “{q}”</>}
                  {type ? <> on {TYPE_LABEL[type]}</> : skill && <> on {SKILL_LABEL[skill]}</>}
                  {course && <> for {COURSE_LABEL[course]}</>}
                </span>
                <Link prefetch={false} href="/tips" className="text-brand-600 hover:underline">
                  Clear filters
                </Link>
              </p>
            )}
          </div>
        </header>

        <div className="container-x py-14">
          {filtered ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((x, i) => (
                <PostCard key={x.p.id} post={x.p} index={i} />
              ))}
            </div>
          ) : (
            <div className="space-y-14">
              {groups.map(([label, list]) => (
                <section key={label}>
                  <h2 className="flex items-baseline gap-3 border-b border-line pb-3 font-display text-3xl font-bold tracking-tight">
                    {label}
                    <span className="text-sm font-semibold text-mute">
                      {list.length} {list.length === 1 ? "tip" : "tips"}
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
          )}
          {!shown.length && (
            <div className="card text-center">
              <p className="font-display text-2xl font-bold">{filtered ? "No tips found" : "Tips are on the way"}</p>
              <p className="mt-2 text-mute">{filtered ? "Try another skill, question type or course, or a shorter search word." : "Our teachers are writing the first tips. Come back soon."}</p>
              {!filtered && role === "admin" && (
                <Link href="/admin/posts?kind=blog" className="btn btn-accent mt-4">Add the ready-made study tips</Link>
              )}
            </div>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

import Link from "next/link";
import { isCourse, isSkill, isType, makeTags } from "@/lib/tips/taxonomy";
import { notFound } from "next/navigation";
import AdminPostEditor, { type EditablePost } from "@/components/admin/AdminPostEditor";
import ConfirmButton from "@/components/ConfirmButton";
import { requireRole } from "@/lib/auth";
import { fmtVnShort, fromVn, isLive, isScheduled } from "@/lib/schedule";
import { deletePostAndReturn } from "../../actions";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "Edit post" };

const TEMPLATES: Record<string, Pick<EditablePost, "title" | "excerpt" | "body" | "level">> = {
  news: {
    title: "",
    level: "B1–B2",
    excerpt: "",
    body: `## The story

Write the story here in 3–5 short paragraphs, at the students' level.

## Key vocabulary

word :: meaning :: example sentence from the story
word :: meaning :: example sentence from the story

## Check your understanding

? A question about the story?
( ) a wrong answer
(x) the right answer
( ) another wrong answer

## Speak and write

- A speaking question (IELTS Part 3 style)
- A writing task

> A tip about a grammar point from the story.`,
  },
  blog: {
    title: "",
    level: null,
    excerpt: "",
    body: "## Why it matters\n\nWhat the task is and why students lose marks.\n\n## How to do it\n\n- Step 1: ...\n- Step 2: ...\n\n## Worked example\n\nAn original exam-style example, then the answer and why.\n\n## Common mistakes\n\n- Mistake, and the fix\n\n> The one habit to keep.\n\n## Useful language\n\nword :: meaning :: example sentence\n\n## Quick check\n\n? Your question?\n( ) a wrong answer\n(x) the right answer",
  },
  shoutout: { title: "", level: null, excerpt: "", body: "Write a few warm sentences about what this student achieved and how they did it." },
};

export default async function EditPost({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ kind?: string; saved?: string; ai?: string; date?: string; skill?: string; type?: string; course?: string }> }) {
  const { supabase } = await requireRole("admin");
  const { id } = await params;
  const { kind = "news", saved, ai, date, skill, type, course } = await searchParams;
  let post: EditablePost;
  if (id === "new") {
    const k = TEMPLATES[kind] ? kind : "news";
    // From the content calendar: "+ add lesson" on a day opens a draft planned for that day (7:00).
    post = { id: "new", kind: k, slug: "", published: false, published_at: date ? fromVn(date, "07:00") : null, ...TEMPLATES[k] };
    // From Study tips: "New tip" can arrive with a skill, question type or course already chosen.
    if (k === "blog") post.tags = makeTags({ skills: isSkill(skill) ? [skill] : [], types: isType(type) ? [type] : [], courses: isCourse(course) ? [course] : [] });
  } else {
    const { data } = await supabase.from("posts").select("id, kind, title, slug, excerpt, body, level, published, published_at, tags").eq("id", id).maybeSingle();
    if (!data) notFound();
    post = data as EditablePost;
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/admin/posts" className="text-sm font-bold text-mute hover:text-ink">← All posts</Link>
          <h1 className="h1 mt-2">{id === "new" ? "New post" : "Edit post"}</h1>
          {saved && <p className="mt-2 font-semibold text-lime-700">Saved.</p>}
          {isScheduled(post) && post.published_at && <p className="mt-2"><span className="badge bg-sky-100">Scheduled · {fmtVnShort(post.published_at)}</span></p>}
          {ai && !post.published && (
            <p className="mt-3 max-w-2xl rounded-xl border-2 border-ink bg-butter-300 p-3 text-sm">
              <strong>AI draft.</strong> Read it all before you publish: check the facts and names, the right answers (x), the gap-fill answers and the Task 1 table. Use Preview to see it as students will. When it is ready, choose Publish now or Schedule and save.
            </p>
          )}
        </div>
        {id !== "new" && (
          <div className="flex gap-2">
            <Link href={isLive(post) ? `/library/${post.slug}` : `/library/${post.slug}/preview`} target="_blank" className="btn-ghost">{isLive(post) ? "View on website" : "Preview page"}</Link>
            <ActionForm action={deletePostAndReturn.bind(null, post.id)}>
              <ConfirmButton message="Delete this post for good?">Delete</ConfirmButton>
            </ActionForm>
          </div>
        )}
      </div>
      <AdminPostEditor key={post.id} post={post} />
    </>
  );
}

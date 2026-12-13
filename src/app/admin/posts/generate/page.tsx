import Link from "next/link";
import LessonGenerator from "@/components/admin/LessonGenerator";
import { requireRole } from "@/lib/auth";
import { DEMO } from "@/lib/demo/mode";
import { lessonAiReady, lessonDailyLimit } from "@/lib/lesson-gen/generate";

export const metadata = { title: "Make a lesson with AI" };

export default async function GenerateLesson() {
  await requireRole("admin");
  return (
    <>
      <div>
        <p><Link href="/admin/posts" className="text-sm font-bold text-mute hover:text-ink">← All posts</Link></p>
        <p className="eyebrow mt-3">Posts & lessons</p>
        <h1 className="h1 mt-2">Make a lesson with AI</h1>
        <p className="mt-2 max-w-2xl text-mute">
          Choose a topic and a level. The free AI writes a complete lesson in the usual Aenglish format and saves it as a draft for you to check, change and publish.
        </p>
      </div>
      <LessonGenerator aiReady={lessonAiReady() || DEMO} dailyLimit={lessonDailyLimit()} />
    </>
  );
}

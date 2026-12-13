import Link from "next/link";
import IeltsGenerator from "@/components/admin/IeltsGenerator";
import { requireRole } from "@/lib/auth";
import { DEMO } from "@/lib/demo/mode";
import { STEPS } from "@/lib/ielts-gen/generate";
import { lessonAiReady } from "@/lib/lesson-gen/generate";

export const metadata = { title: "Add an IELTS question" };

export default async function NewIeltsItem() {
  await requireRole("admin");
  return (
    <>
      <div>
        <p><Link href="/admin/ielts" className="text-sm font-bold text-mute hover:text-ink">← IELTS questions</Link></p>
        <p className="eyebrow mt-3">IELTS Writing & Speaking</p>
        <h1 className="h1 mt-2">Add a question with AI</h1>
        <p className="mt-2 max-w-2xl text-mute">
          Type, paste or photograph a Writing question or a Speaking set. The free AI fills in everything in the same format as the questions already on the website, and saves it as a draft for you to check and publish.
        </p>
      </div>
      <IeltsGenerator aiReady={lessonAiReady() || DEMO} dailyLimit={Number(process.env.IELTS_AI_DAILY_LIMIT ?? 10) || 0} steps={STEPS} />
    </>
  );
}

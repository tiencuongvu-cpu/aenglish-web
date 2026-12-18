import { notFound } from "next/navigation";
import { ClassTaskBanner, classTaskFor } from "@/components/ClassTask";
import { membersGate } from "@/components/MembersOnly";
import { createClient } from "@/lib/supabase/server";
import TestRunner from "@/components/tests/TestRunner";
import { getTest } from "@/lib/ielts-tests";
import { audioFor, listeningMinutes } from "@/lib/ielts-tests/audio";
import { publicTest } from "@/lib/ielts-tests/marking";
import { isMockId } from "@/lib/ielts-tests/mock";

type P = { params: Promise<{ skill: string; id: string }>; searchParams: Promise<{ review?: string; mock?: string; exam?: string; task?: string }> };

export async function generateMetadata({ params }: P) {
  const { skill, id } = await params;
  const t = skill === "reading" || skill === "listening" ? getTest(skill, id) : undefined;
  return { title: t ? t.title : "Practice test", robots: { index: false } };
}

export default async function TestPage({ params, searchParams }: P) {
  const gate = await membersGate("Tests");
  if (gate) return gate;
  const { skill, id } = await params;
  const { review, mock: m, exam: e, task } = await searchParams;
  const mock = isMockId(m) ? m : undefined;
  const t = skill === "reading" || skill === "listening" ? getTest(skill, id) : undefined;
  if (!t) notFound();
  // The browser gets the questions only: answers, explanations and the script stay on the server until marking.
  const pub = publicTest(t);
  // Mock tests always use the timed exam view; any test can be opened that way with ?exam=1.
  const exam = !!mock || e === "1";
  // Opened from a class task (?task=<assignment id>): the full test's result is handed in automatically.
  const classTask = !mock && task ? await classTaskFor(await createClient(), task, t.skill, t.id) : null;
  const runner =
    t.skill === "listening" ? (
      <TestRunner test={pub} audio={audioFor(t)} minutes={listeningMinutes(t)} reviewId={review?.slice(0, 60)} mock={mock} exam={exam} taskId={classTask?.id} />
    ) : (
      <TestRunner test={pub} minutes={60} reviewId={review?.slice(0, 60)} mock={mock} exam={exam} taskId={classTask?.id} />
    );
  if (!classTask || review) return runner;
  return (
    <>
      <div className="container-x pt-6">
        <ClassTaskBanner task={classTask} what="result (score, band and answers)" />
      </div>
      {runner}
    </>
  );
}

import { notFound } from "next/navigation";
import { membersGate } from "@/components/MembersOnly";
import TestRunner from "@/components/tests/TestRunner";
import { getTest } from "@/lib/ielts-tests";
import { audioFor, listeningMinutes } from "@/lib/ielts-tests/audio";
import { publicTest } from "@/lib/ielts-tests/marking";
import { isMockId } from "@/lib/ielts-tests/mock";

type P = { params: Promise<{ skill: string; id: string }>; searchParams: Promise<{ review?: string; mock?: string; exam?: string }> };

export async function generateMetadata({ params }: P) {
  const { skill, id } = await params;
  const t = skill === "reading" || skill === "listening" ? getTest(skill, id) : undefined;
  return { title: t ? t.title : "Practice test", robots: { index: false } };
}

export default async function TestPage({ params, searchParams }: P) {
  const gate = await membersGate("Tests");
  if (gate) return gate;
  const { skill, id } = await params;
  const { review, mock: m, exam: e } = await searchParams;
  const mock = isMockId(m) ? m : undefined;
  const t = skill === "reading" || skill === "listening" ? getTest(skill, id) : undefined;
  if (!t) notFound();
  // The browser gets the questions only: answers, explanations and the script stay on the server until marking.
  const pub = publicTest(t);
  // Mock tests always use the timed exam view; any test can be opened that way with ?exam=1.
  const exam = !!mock || e === "1";
  if (t.skill === "listening") return <TestRunner test={pub} audio={audioFor(t)} minutes={listeningMinutes(t)} reviewId={review?.slice(0, 60)} mock={mock} exam={exam} />;
  return <TestRunner test={pub} minutes={60} reviewId={review?.slice(0, 60)} mock={mock} exam={exam} />;
}

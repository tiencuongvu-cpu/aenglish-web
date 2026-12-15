import { notFound } from "next/navigation";
import { membersGate } from "@/components/MembersOnly";
import TestRunner from "@/components/tests/TestRunner";
import { getTest } from "@/lib/ielts-tests";
import { audioFor } from "@/lib/ielts-tests/audio";
import { publicTest, sliceTest } from "@/lib/ielts-tests/marking";

type P = { params: Promise<{ skill: string; id: string; part: string }>; searchParams: Promise<{ type?: string }> };

export async function generateMetadata({ params }: P) {
  const { skill, id, part } = await params;
  const t = skill === "reading" || skill === "listening" ? getTest(skill, id) : undefined;
  return { title: t ? `Practice: ${t.title}, ${skill === "reading" ? "Passage" : "Part"} ${part}` : "Practice", robots: { index: false } };
}

/** One passage or one part of a test, marked at once and not counted as a test attempt. */
export default async function PracticePage({ params, searchParams }: P) {
  const gate = await membersGate("Tests");
  if (gate) return gate;
  const { skill, id, part } = await params;
  const { type } = await searchParams;
  const n = Number(part);
  const t = skill === "reading" || skill === "listening" ? getTest(skill, id) : undefined;
  const slice = t && Number.isInteger(n) ? sliceTest(t, n - 1) : undefined;
  if (!t || !slice) notFound();
  const back = `/ielts/practice#${type && /^[a-z]{2,10}$/.test(type) ? `${skill}-${type}` : skill}`;
  const practice = { part: n, back };
  if (t.skill === "listening") {
    const a = audioFor(t);
    if (!a) notFound();
    const pa = a[n - 1];
    return <TestRunner test={publicTest(slice)} audio={[pa]} minutes={Math.ceil(pa.duration / 60) + 2} practice={practice} />;
  }
  return <TestRunner test={publicTest(slice)} minutes={20} practice={practice} />;
}

import { membersGate } from "@/components/MembersOnly";
import Link from "next/link";
import { ClassTaskBanner, classTaskFor } from "@/components/ClassTask";
import { SpeakingTabs } from "@/components/speaking/parts";
import SpeakingRoom, { type RoomStep } from "@/components/speaking/SpeakingRoom";
import { WritingShell } from "@/components/writing/parts";
import { getSessionProfile, isMember } from "@/lib/auth";
import { mockPart1, mockSet, PART1, PART2, PART_RUBRIC } from "@/lib/speaking";
import { PART3_LEAD } from "@/lib/speaking/examiner";
import { getMock, isMockId } from "@/lib/ielts-tests/mock";

export const dynamic = "force-dynamic";
export const metadata = { title: "IELTS Speaking mock test", description: "A full IELTS Speaking practice test built like the real one (Parts 1, 2 and 3, 11 to 14 minutes) with an examiner voice, a real 1-minute preparation for Part 2 and AI marking on all four criteria." };

export default async function MockPage({ searchParams }: { searchParams: Promise<{ set?: string; task?: string; p1?: string; p2?: string; mock?: string }> }) {
  const gate = await membersGate("Speaking");
  if (gate) return gate;
  const sp = await searchParams;
  const m = mockSet(sp.set ?? (sp.p1 && sp.p2 ? `mock-${sp.p1}--${sp.p2}` : null));
  const fullMock = isMockId(sp.mock) ? getMock(sp.mock) : undefined;
  const session = await getSessionProfile();
  const supabase = session.supabase;
  // Students waiting for approval are treated like visitors.
  const user = isMember(session.profile) ? session.user : null;
  const classTask = user ? await classTaskFor(supabase, sp.task, "speaking", m.id) : null;
  const steps: RoomStep[] = [
    ...mockPart1(m).map((x) => ({ part: 1 as const, q: x.q, lead: x.lead })),
    { part: 2, q: m.p2.cue, card: { title: m.p2.title, cue: m.p2.cue, points: m.p2.points, explain: m.p2.explain } },
    ...m.p2.part3.map((x, k) => ({ part: 3 as const, q: x.q, lead: k === 0 ? [PART3_LEAD] : undefined })),
  ];
  const shuffle = `/speaking/mock?p1=${PART1[(PART1.indexOf(m.p1) + 7) % PART1.length].id}&p2=${PART2[(PART2.indexOf(m.p2) + 5) % PART2.length].id}`;

  return (
    <WritingShell>
      <main className="bg-paper-2/60">
        <div className="container-x space-y-6 py-8 sm:py-10">
          {fullMock ? <Link href={`/tests/mock/${fullMock.id}`} className="text-sm font-semibold text-mute hover:text-ink">← {fullMock.title}</Link> : <SpeakingTabs active="mock" signedIn={!!user} />}
          <section className="card-pop space-y-4 p-6 sm:p-8">
            <p className="eyebrow">Full mock test · 11 to 14 minutes, like the real test</p>
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Part 1: {m.opener.title}, {m.p1.title}, {m.third.title} · Part 2: {m.p2.title}</h1>
            <div className="grid gap-3 md:grid-cols-3">
              {([1, 2, 3] as const).map((p) => (
                <div key={p} className="rounded-2xl bg-paper p-4 text-sm leading-6">
                  <p className="font-bold">Part {p} · {PART_RUBRIC[p].time}</p>
                  <p className="text-ink-2">{PART_RUBRIC[p].what}</p>
                </div>
              ))}
            </div>
            {fullMock ? (
              <p className="text-sm text-ink-2">Find a quiet place and use headphones if you can. Answer like in the real test: natural, extended answers, and keep going in Part 2 until the timer passes 1:30. When you finish, your band goes into {fullMock.title}.</p>
            ) : (
            <p className="text-sm text-ink-2">
              Find a quiet place and use headphones if you can. Answer like in the real test: natural, extended answers, and keep going in Part 2 until the timer passes 1:30. Want to prepare first? Study{" "}
              <Link href={`/speaking/${m.p1.id}`} className="font-bold underline">{m.p1.title}</Link> and <Link href={`/speaking/${m.p2.id}`} className="font-bold underline">{m.p2.title}</Link>, or <Link href={shuffle} className="font-bold underline">try a different test</Link>.
            </p>
            )}
          </section>
          {classTask && <ClassTaskBanner task={classTask} />}
          <SpeakingRoom mode="mock" setId={m.id} steps={steps} signedIn={!!user} assignmentId={fullMock ? null : (classTask?.id ?? null)} loginHref="/login" mockTest={fullMock?.id} />
        </div>
      </main>
    </WritingShell>
  );
}

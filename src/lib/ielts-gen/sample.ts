/**
 * Demo mode without an AI key: "generated" parts are copied from a built-in item of the same kind,
 * with the admin's question text, so the whole add → review → publish flow can be tried out.
 */
import { PART1, PART2 } from "@/lib/speaking";
import { TASK1, TASK2 } from "@/lib/writing";
import type { GenInput, StepName, StepResult } from "./generate";

export function demoStep(i: GenInput, step: StepName): StepResult {
  const ok = (data: Record<string, unknown>, notes: string[] = []): StepResult => ({ ok: true, data: structuredClone(data), notes, model: "demo sample" });
  const firstLine = i.question.split("\n").find((l) => l.trim())?.trim() ?? "New question";
  const title = firstLine.replace(/^(describe|some people|the (bar|line|pie) (chart|graph)s? (below )?shows?)\s*/i, "").slice(0, 60).replace(/[.?!]$/, "");
  const note = ["Demo mode: the answers are copied from a built-in question, not written by the AI."];
  if (i.kind === "t1" || i.kind === "t2") {
    const src = i.kind === "t1" ? TASK1.find((p) => p.type === "bar") ?? TASK1[0] : TASK2[0];
    if (step === "frame") return ok({ title: title[0]?.toUpperCase() + title.slice(1), topic: src.topic, type: src.type, prompt: i.question.trim(), ...("visuals" in src ? { visuals: src.visuals } : {}), plan: src.plan }, note);
    if (step === "sample1") return ok(src.samples[0] as unknown as Record<string, unknown>);
    if (step === "sample2") return ok(src.samples[1] as unknown as Record<string, unknown>);
  }
  if (i.kind === "p1") {
    const src = PART1[PART1.length - 1];
    if (step === "frame") return ok({ title: title || src.title, topic: src.topic, questions: src.questions, language: src.language }, note);
    if (step === "study") return ok({ study: src.study });
  }
  if (i.kind === "p2") {
    const src = PART2[PART2.length - 1];
    if (step === "frame") return ok({ title: title || src.title, topic: src.topic, cue: src.cue, points: src.points, explain: src.explain, thinking: src.thinking, language: src.language }, note);
    if (step === "sample1") return ok(src.samples[0] as unknown as Record<string, unknown>);
    if (step === "sample2") return ok(src.samples[1] as unknown as Record<string, unknown>);
    if (step === "part3") return ok({ part3: src.part3, part3Study: src.part3Study });
  }
  return { ok: false, error: "Unknown step." };
}

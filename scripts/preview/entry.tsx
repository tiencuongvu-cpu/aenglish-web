/* eslint-disable */
import React from "react";
import { createRoot } from "react-dom/client";
import PigLauncher from "@/components/pig/PigLauncher";
import PigGame from "@/components/pig/PigGame";
import { coach } from "@/lib/pig/coach";
import { computeDelta, TARGETS } from "@/lib/pig/engine";
import STORIES from "./stories.json";

const stories: any[] = STORIES as any;
const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { "Content-Type": "application/json" } });
async function handle(b: any): Promise<Response> {
  const action = b.action ?? "state";
  if (action === "state")
    return json({ signedIn: false, role: null, ai: false, defaultName: "Bun", pen: null, note: null,
      stories: stories.map((s) => ({ slug: s.slug, title: s.title, excerpt: s.excerpt, level: s.level, date: s.date })) });
  if (action === "rename" || action === "visibility") return json({ error: "Sign in as a student to save your pig." }, 401);
  const story = b.slug ? stories.find((s) => s.slug === b.slug) ?? null : null;
  const target = TARGETS.some((t) => t.code === b.target) ? b.target : "B1";
  const history = (b.history ?? []).slice(-6);
  const base = { pigName: String(b.guestName || "Bun").slice(0, 24), target, story, history, turn: Number(b.turn) || 0 };
  if (action === "open" || action === "skip") return json({ reply: await coach({ ...base, kind: action, question: b.question ?? "" } as any), pen: null });
  const answer = String(b.answer ?? "").trim();
  if (!answer) return json({ error: "Say or type an answer first." }, 400);
  const reply = await coach({ ...base, kind: "answer", question: b.question, questionType: b.questionType ?? "personal", answer, spoken: !!b.spoken, conf: b.conf ?? null } as any);
  return json({ reply, delta: computeDelta(reply as any, !!b.spoken), pen: null, note: null });
}
const orig = window.fetch.bind(window);
window.fetch = (async (input: any, init?: any) => {
  if (String(input).includes("/api/pig")) return handle(JSON.parse(init?.body ?? "{}"));
  return orig(input, init);
}) as any;

const w = window as any;
const launcher = document.createElement("div");
document.body.appendChild(launcher);
createRoot(launcher).render(<PigLauncher showButton={!!w.__pigButton} />);
const page = document.getElementById("pig-page");
if (page) createRoot(page).render(<PigGame variant="page" />);
document.addEventListener("click", (e) => {
  const t = (e.target as HTMLElement).closest("[data-pig-open]");
  if (t) { e.preventDefault(); window.dispatchEvent(new Event("open-pig-talk")); }
});

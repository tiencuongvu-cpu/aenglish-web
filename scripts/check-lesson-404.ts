/** Checks the visitor 404 for lesson addresses (src/lib/lesson-404.ts) with a stand-in for Supabase. */
import { NextRequest } from "next/server";
import { missingLesson } from "@/lib/lesson-404";

const rows: unknown = [{ slug: "real-lesson" }, { slug: "café-talk" }];
let ok = true;
let calls = 0;
globalThis.fetch = (async () => {
  calls++;
  if (rows === "down") throw new Error("down");
  return new Response(JSON.stringify(rows), { status: 200 });
}) as typeof fetch;
process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon";
const req = (p: string) => new NextRequest(new URL(p, "https://aenglish.online"));
const check = async (name: string, path: string, want404: boolean) => {
  const r = await missingLesson(req(path), new URL(path, "https://x").pathname);
  const got = r?.status === 404;
  if (got !== want404) ok = false;
  console.log(got === want404 ? "ok  " : "FAIL", name, r ? r.status : "pass");
};
await check("real lesson passes", "/library/real-lesson", false);
await check("real lesson with slash passes", "/library/real-lesson/", false);
await check("encoded slug passes", "/library/caf%C3%A9-talk", false);
await check("missing lesson 404", "/library/no-such-lesson", true);
await check("library home untouched", "/library", false);
await check("other page untouched", "/about", false);
await check("bad encoding passes", "/library/%E0%A4%A", false);
console.log(calls === 1 ? "ok   cached (1 read)" : `FAIL reads ${calls}`);
if (calls !== 1) ok = false;
if (!ok) process.exit(1);

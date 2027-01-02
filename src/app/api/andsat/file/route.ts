/**
 * ADSAT's question bank, books and PDFs: /api/andsat/file?p=bank.json | bank/<part>.json | ex/… (full explanations) | books/… | pdf/… (who may open what: src/lib/andsat/access.ts).
 * bank.json is a light list of every question (fast to open on a phone); the questions themselves come in parts, and a part asked for
 * with its current version (&v=) may stay on the device. rw.json is the whole bank in one file, for pages opened before this change.
 * The name is in the query, not the path, because the middleware (session refresh, school) skips addresses that end in .json or .pdf.
 */
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse, type NextRequest } from "next/server";
import { adsatAccess, freeBank, freeFull } from "@/lib/andsat/access";
import { Eng } from "@/lib/andsat/engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const DIR = path.join(process.cwd(), "private", "andsat");
const KIND: [RegExp, "all" | "bank" | "part" | "ex" | "book" | "pdf"][] = [[/^(rw|bank)\.json$/, "bank"], [/^bank\/[A-Z\d]{1,6}\.json$|^bank\/t\d{1,3}\.json$/, "part"], [/^ex\/[a-z]{1,2}\d{0,3}[a-z]?\.json$/, "ex"], [/^books\/index\.json$/, "all"], [/^books\/words\.json$/, "book"], [/^books\/[a-z]{1,8}\/[\w-]{1,90}\.md$/, "book"], [/^pdf\/adsat-[a-z]{1,8}\.pdf$/, "pdf"]];

type Packed = { body: Uint8Array<ArrayBuffer>; tag: string };
const packed = new Map<string, Promise<Packed>>();
/** Read once per server start. Next.js zips it on the way out (a Content-Encoding set here would be dropped). */
const pack = (key: string, read: () => Promise<string | Buffer>) => {
  let p = packed.get(key);
  if (!p) {
    p = read().then(async (raw) => ({ body: new Uint8Array(Buffer.from(raw)), tag: createHash("sha1").update(raw).digest("hex").slice(0, 16) }));
    p.catch(() => packed.delete(key));
    packed.set(key, p);
  }
  return p;
};

type Bank = { list: Packed; parts: Record<string, Packed> };
const sha = (s: string) => createHash("sha1").update(s).digest("hex").slice(0, 16);
const bytes = (s: string): Packed => ({ body: new Uint8Array(Buffer.from(s)), tag: sha(s) });
const banks: { free?: Bank; full?: Bank } = {};
/** The list and its parts, made once per server start for visitors and once for accounts. */
const bankOf = (locked: boolean): Bank => (banks[locked ? "free" : "full"] ??= (() => {
  const { q, parts } = Eng.split(locked ? freeBank() : Eng.RW);
  const p = Object.fromEntries(Object.entries(parts).map(([k, a]) => [k, bytes(JSON.stringify(a))]));
  return { list: bytes(JSON.stringify({ v: Object.fromEntries(Object.entries(p).map(([k, x]) => [k, x.tag])), q })), parts: p };
})());

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams.get("p") ?? "";
  const kind = KIND.find(([re]) => re.test(p))?.[1];
  if (!kind) return new NextResponse("Not found", { status: 404 });
  const a = await adsatAccess(kind === "bank");
  const staffOnly = /^(books\/gv\/|pdf\/adsat-gv)/.test(p);
  const allowed = kind === "all" || kind === "bank" || kind === "part" || kind === "ex" || (staffOnly ? a.level === "staff" : a.level !== "free");
  if (!allowed) {
    // A link opened in the browser goes somewhere useful; the page's own requests get a plain "no".
    if (kind === "pdf") return NextResponse.redirect(new URL(!a.signedIn ? "/andsat/login" : a.waiting ? "/andsat/cho-duyet" : "/andsat/index.html#sach", req.url));
    return NextResponse.json({ error: "members" }, { status: a.signedIn ? 403 : 401, headers: { "Cache-Control": "no-store" } });
  }
  try {
    if (kind === "pdf") {
      const file = path.join(DIR, p), { size } = await stat(file);
      return new NextResponse(Readable.toWeb(createReadStream(file)) as ReadableStream, { headers: { "Content-Type": "application/pdf", "Content-Length": String(size), "Content-Disposition": `attachment; filename="${path.basename(p)}"`, "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
    }
    if (kind === "part") {
      const f = bankOf(a.level === "free").parts[p.slice(5, -5)];
      if (!f) return new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
      return new NextResponse(f.body, { headers: { "Cache-Control": req.nextUrl.searchParams.get("v") === f.tag ? "private, max-age=31536000, immutable" : "no-store", "Content-Type": "application/json; charset=utf-8" } });
    }
    const locked = (kind === "bank" || kind === "ex") && a.level === "free";
    const f = p === "bank.json" ? bankOf(locked).list : await pack(locked ? `free:${p}` : p, async () => (!locked ? readFile(path.join(DIR, p)) : JSON.stringify(kind === "bank" ? freeBank() : freeFull(p.slice(3, -5), JSON.parse(await readFile(path.join(DIR, p), "utf8"))))));
    const who = kind === "bank" ? `${a.level}${a.waiting ? "-wait" : ""}.${a.courses.join("")}` : "", tag = `"${f.tag}${who}"`;
    const headers: Record<string, string> = { "Cache-Control": "private, no-cache", ETag: tag, Vary: "Cookie" };
    if (kind === "bank") Object.assign(headers, { "X-Adsat": a.waiting ? "waiting" : a.level, "X-Adsat-Courses": a.courses.join(",") });
    if ((req.headers.get("if-none-match") ?? "").replace(/W\//g, "").includes(tag)) return new NextResponse(null, { status: 304, headers });
    return new NextResponse(f.body, { headers: { ...headers, "Content-Type": p.endsWith(".md") ? "text/plain; charset=utf-8" : "application/json; charset=utf-8" } });
  } catch {
    return new NextResponse("This file is being updated. Please try again in a few minutes.", { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}

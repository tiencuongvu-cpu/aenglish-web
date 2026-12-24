/**
 * Looks up the Band 9 models of the Writing & Speaking book by unit code (T2-70, P1-46, P2-50)
 * so the language books can quote them, and checks that every quotation is exact.
 * Server-only: imports the whole question bank.
 */
import { allUnits, bookParts, unitTitle, type Unit } from "../book/build";
import type { Block, Cite, LangChapterBody } from "./types";

let cache: Map<string, Unit> | null = null;
function units() {
  if (!cache) cache = new Map(allUnits(bookParts("complete")).map((u) => [u.code, u]));
  return cache;
}

export function unitByCode(code: string): Unit | undefined {
  return units().get(code);
}

export function titleOf(code: string): string {
  const u = unitByCode(code);
  return u ? unitTitle(u) : code;
}

/** The full text at a place in a unit, or undefined if the place does not exist. */
export function sourceText(code: string, where: string): string | undefined {
  const u = unitByCode(code);
  if (!u) return undefined;
  if (u.kind === "w" || u.kind === "p2") {
    const m = /^([AB])$/.exec(where);
    if (m) return (u.kind === "w" ? u.p.samples : u.c.samples)[m[1] === "A" ? 0 : 1]?.text;
  }
  if (u.kind === "p1") {
    const m = /^Q(\d)([AB])$/.exec(where);
    if (m) {
      const q = u.t.questions[Number(m[1]) - 1];
      return m[2] === "A" ? q?.sample : q?.sample2;
    }
  }
  if (u.kind === "p2") {
    const m = /^P3Q(\d)([AB])$/.exec(where);
    if (m) {
      const q = u.c.part3[Number(m[1]) - 1];
      return m[2] === "A" ? q?.sample : q?.sample2;
    }
  }
  return undefined;
}

/** "T2-70 · Model A", "P1-46 · Question 3, Answer A", "P2-50 · Long turn A", "P2-50 · Part 3, Q2". */
export function citeLabel(code: string, where: string): string {
  const u = unitByCode(code);
  if (!u) return code;
  if (u.kind === "w") return `${code} · Model ${where}`;
  if (u.kind === "p1") {
    const m = /^Q(\d)([AB])$/.exec(where);
    return m ? `${code} · Q${m[1]}, Answer ${m[2]}` : code;
  }
  const m = /^P3Q(\d)([AB])$/.exec(where);
  if (m) return `${code} · Part 3, Q${m[1]}${m[2] === "B" ? " (B)" : ""}`;
  return `${code} · Long turn ${where}`;
}

const norm = (s: string) => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();

/** Problems with one quotation (empty list = fine). */
export function citeIssues(c: Cite, label = ""): string[] {
  const text = sourceText(c.code, c.where);
  if (text === undefined) return [`${label}${c.code} ${c.where}: no such model`];
  const out: string[] = [];
  if (!norm(text).includes(norm(c.quote))) out.push(`${label}${c.code} ${c.where}: quote not found: "${c.quote.slice(0, 70)}"`);
  for (const m of c.mark ?? []) if (!norm(c.quote).includes(norm(m))) out.push(`${label}${c.code} ${c.where}: mark "${m}" not in quote`);
  return out;
}

/** Every quotation in a chapter, including sentence diagrams that carry a code. */
export function chapterIssues(body: LangChapterBody, chapter: string): string[] {
  const out: string[] = [];
  const walk = (blocks: Block[], where: string) => {
    for (const b of blocks) {
      if (b.k === "cites") for (const c of b.items) out.push(...citeIssues(c, `${where}: `));
      if (b.k === "panel") walk(b.body, where);
      if (b.k === "parse")
        for (const it of b.items)
          if (it.code && it.where) out.push(...citeIssues({ code: it.code, where: it.where, quote: it.segs.map((s) => s[1]).join("") }, `${where} diagram: `));
      if (b.k === "learn") for (const it of b.items) if (it.code) {
        const [code, w] = it.code.split(" ");
        out.push(...citeIssues({ code, where: w, quote: it.text }, `${where} learn: `));
      }
      if (b.k === "exercise" && b.items.length !== b.answers.length) out.push(`${where} exercise ${b.id}: ${b.items.length} items but ${b.answers.length} answers`);
      if (b.k === "exam") {
        let next = b.groups[0]?.from ?? 1;
        for (const g of b.groups) {
          const n = g.to - g.from + 1;
          if (g.from !== next) out.push(`${where} ${b.id}: Questions ${g.from}–${g.to} should start at ${next}`);
          next = g.to + 1;
          if (g.answers.length !== n) out.push(`${where} ${b.id}: Questions ${g.from}–${g.to} have ${g.answers.length} answers`);
          const covered = g.items.reduce((s, it) => s + (it.span ?? 1), 0);
          if (covered !== n) out.push(`${where} ${b.id}: Questions ${g.from}–${g.to} have items for ${covered} questions`);
          if (g.notes) for (let q = g.from; q <= g.to; q++) if (!g.notes.lines.some((l) => l.includes(`**${q}** __`))) out.push(`${where} ${b.id}: no gap for question ${q} in the notes`);
          for (const it of g.items) if (it.opts && it.opts.length < 3) out.push(`${where} ${b.id}: a multiple-choice item has fewer than 3 options`);
        }
      }
    }
  };
  for (const u of body.units) walk(u.blocks, `${chapter} ${u.code}`);
  if (body.review) walk(body.review, `${chapter} review`);
  out.push(...evidenceIssues(body, chapter));
  for (const s of body.sources ?? []) for (const code of s.codes) if (!unitByCode(code)) out.push(`${chapter}: source ${code} does not exist`);
  return out;
}

const plain = (s: string) => norm(s.replace(/\[\[|\]\]|\*\*|\{\{|\}\}/g, ""));

/** Every string inside a list of blocks (for the evidence check). */
function stringsIn(x: unknown, acc: string[] = []): string[] {
  if (typeof x === "string") acc.push(x);
  else if (Array.isArray(x)) for (const y of x) stringsIn(y, acc);
  else if (x && typeof x === "object") for (const y of Object.values(x)) stringsIn(y, acc);
  return acc;
}

/**
 * Listening and Reading books: every {{evidence}} must be copied exactly from a passage or script
 * in the same chapter, and passage and script ids must be unique in the chapter.
 */
export function evidenceIssues(body: LangChapterBody, chapter: string): string[] {
  const out: string[] = [];
  const sources: string[] = [];
  const ids = new Set<string>();
  const collect = (blocks: Block[]) => {
    for (const b of blocks) {
      if (b.k === "panel") collect(b.body);
      if (b.k === "passage" || b.k === "script") {
        if (ids.has(b.id)) out.push(`${chapter}: duplicate passage or script id ${b.id}`);
        ids.add(b.id);
        sources.push(plain(b.k === "passage" ? b.paras.map((x) => x.text).join(" ") : b.lines.map((x) => x.text).join(" ")));
      }
      if (b.k === "exam" && b.script) {
        if (ids.has(b.script.id)) out.push(`${chapter}: duplicate passage or script id ${b.script.id}`);
        ids.add(b.script.id);
        sources.push(plain(b.script.lines.map((x) => x.text).join(" ")));
        for (const x of b.script.lines) if (x.who && !(x.who in b.script.speakers)) out.push(`${chapter} ${b.id}: speaker ${x.who} has no voice`);
      }
    }
  };
  for (const u of body.units) collect(u.blocks);
  if (body.review) collect(body.review);
  const all = stringsIn([body.units.map((u) => u.blocks), body.review ?? []]);
  for (const s of all)
    for (const m of s.matchAll(/\{\{(.+?)\}\}/g)) {
      const ev = plain(m[1]);
      if (!sources.some((t) => t.includes(ev))) out.push(`${chapter}: evidence not found in any passage or script: "${m[1].slice(0, 70)}"`);
    }
  return out;
}

/** The page on aenglish.online where the whole model answer can be read (members only). */
export function sourceHref(code: string): string | undefined {
  const u = unitByCode(code);
  if (!u) return undefined;
  const id = u.kind === "w" ? u.p.id : u.kind === "p1" ? u.t.id : u.c.id;
  return `https://aenglish.online/${u.kind === "w" ? "writing" : "speaking"}/${id}`;
}

/* eslint-disable @typescript-eslint/no-explicit-any -- quick content checker, run by hand */
/**
 * Checks the IELTS Writing question bank: unique ids, chart data, pie totals, sample lengths,
 * notes on every criterion. Run: node --experimental-strip-types scripts/check-writing-bank.ts
 */
import { readdirSync } from "node:fs";

const dir = new URL("../src/lib/writing/bank/", import.meta.url);
const all: any[] = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts")).sort()) {
  const mod = await import(new URL(f, dir).href);
  for (const v of Object.values(mod)) if (Array.isArray(v)) all.push(...(v as any[]));
}
// "Language to remember" notes: inline on a sample, or in src/lib/writing/study/*.ts keyed "<id>#<n>"
const { studyIssues } = await import(new URL("../src/lib/study.ts", import.meta.url).href);
const { classifyFigures } = await import(new URL("../src/lib/band-proof.ts", import.meta.url).href);
const sdir = new URL("../src/lib/writing/study/", import.meta.url);
const STUDY: Record<string, any> = {};
for (const f of readdirSync(sdir).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  const mod = await import(new URL(f, sdir).href);
  for (const v of Object.values(mod)) if (v && typeof v === "object" && !Array.isArray(v)) Object.assign(STUDY, v);
}
let missingStudy = 0;
const words = (s: string) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’\-%.,]*/g) ?? []).length;
const problems: string[] = [];
const ids = new Set<string>();
const count: Record<string, number> = {};
for (const p of all) {
  const at = p.id;
  if (ids.has(p.id)) problems.push(`${at}: duplicate id`);
  ids.add(p.id);
  count[`T${p.task} ${p.type}`] = (count[`T${p.task} ${p.type}`] ?? 0) + 1;
  if (!p.title || !p.prompt || !p.topic) problems.push(`${at}: missing title/prompt/topic`);
  if (p.plan.paragraphs.length < 4) problems.push(`${at}: plan has ${p.plan.paragraphs.length} paragraphs`);
  if (p.samples.length !== 2) problems.push(`${at}: needs 2 samples`);
  const min = p.task === 1 ? 150 : 250;
  for (const [i, s] of p.samples.entries()) {
    const w = words(s.text);
    if (w < min) problems.push(`${at}: sample ${i + 1} has ${w} words (< ${min})`);
    if (w > (p.task === 1 ? 260 : 400)) problems.push(`${at}: sample ${i + 1} is long (${w} words)`);
    if (s.text.split(/\n\s*\n/).length < 4) problems.push(`${at}: sample ${i + 1} has fewer than 4 paragraphs`);
    for (const c of ["ta", "cc", "lr", "gra"]) if (!s.notes[c] || s.notes[c].length < 60 || /PLACEHOLDER/.test(s.notes[c])) problems.push(`${at}: sample ${i + 1} note ${c} missing`);
    if (/PLACEHOLDER|\.\.\./.test(s.text)) problems.push(`${at}: sample ${i + 1} contains a placeholder or "..."`);
    const study = s.study ?? STUDY[`${p.id}#${i + 1}`];
    if (!study) missingStudy++;
    else problems.push(...studyIssues(study, s.text, `${at} sample ${i + 1}`));
  }
  if (p.task === 1) {
    if (!p.visuals?.length) problems.push(`${at}: no visual`);
    for (const v of p.visuals ?? []) {
      if (v.kind === "line") v.series.forEach((s: any) => s.values.length !== v.x.length && problems.push(`${at}: ${s.name} has ${s.values.length} values for ${v.x.length} x labels`));
      if (v.kind === "bar") v.series.forEach((s: any) => s.values.length !== v.categories.length && problems.push(`${at}: ${s.name} length mismatch`));
      if (v.kind === "pie") v.pies.forEach((pie: any) => { const t = pie.slices.reduce((a: number, x: any) => a + x.value, 0); if (Math.abs(t - 100) > 0.6) problems.push(`${at}: pie ${pie.label} totals ${t}`); });
      if (v.kind === "table") v.rows.forEach((r: any[], i: number) => r.length !== v.columns.length && problems.push(`${at}: table row ${i} has ${r.length} cells`));
      if (v.kind === "map") v.maps.forEach((m: any) => m.features.forEach((f: any) => (f.x < 0 || f.y < 0 || f.x + f.w > 100 || f.y + f.h > 70) && problems.push(`${at}: map feature ${f.label ?? f.type} outside the grid`)));
    }
    // Every number in a data report must come from the visual (directly, or as a difference, total or ratio).
    if (!["process", "map"].includes(p.type)) p.samples.forEach((s: any, i: number) => {
      for (const u of classifyFigures(s.text, p.visuals).unknown) problems.push(`${at}: sample ${i + 1} figure not found in the visual: ${u}`);
    });
  }
}
for (const k of Object.keys(STUDY)) if (!ids.has(k.split("#")[0])) problems.push(`study note for unknown sample ${k}`);
console.log(`${all.length} prompts`, count);
console.log(`Language to remember: ${all.length * 2 - missingStudy}/${all.length * 2} samples done`);
console.log(problems.length ? problems.join("\n") : "No problems found.");
process.exitCode = problems.length ? 1 : 0;

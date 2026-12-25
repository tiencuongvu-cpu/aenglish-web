/**
 * Checks the Grade 10 Entrance English course files (src/lib/course/units/g9-*.ts) with no packages installed.
 * Run: node --experimental-strip-types scripts/course-book/check-g9.mjs [file-prefix]   e.g. g9-03 or g9-m
 * Errors = must fix. Warnings = look at it.
 */
import { readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, "../../src/lib/course/units");
const { EXAM10_FRAMEWORK, EXAM_PARTS } = await import(pathToFileURL(join(here, "../../src/lib/course/framework-exam10.ts")).href);
const only = process.argv[2] ?? "g9-";
const files = readdirSync(dir).filter((f) => /^g9-.*\.ts$/.test(f) && f.startsWith(only));
const errors = [], warns = [];
const words = (s) => (String(s).replace(/\^\^/g, "").replace(/\[\[([^\]|]*)(\|[^\]]*)?\]\]/g, "$1").match(/[A-Za-zÀ-ỹ0-9]+(?:['’-][A-Za-zÀ-ỹ0-9]+)*/g) ?? []).length;
const plan = EXAM10_FRAMEWORK[0];
const VN_PLACE = /\b(Hà Nội|Ha Noi|Hanoi|Sài Gòn|Saigon|Hồ Chí Minh|Ho Chi Minh|Đà Nẵng|Da Nang|Huế|Hue|Hội An|Hoi An|Hạ Long|Ha Long|Nam Định|Sa Pa|Sapa|Hải Phòng|Vietnam|Viet Nam|Vietnamese|Tết|Tet)\b/;
const VN_NAME = /\b(Nguyễn|Nguyen|Trần|Tran|Lê|Phạm|Pham|Hoàng|Hoang|Minh|Lan|Mai|Hùng|Hung|Linh|Nam|Hoa|Tuấn|Tuan|Huy|Trang|Phương|Phuong|Duc|Đức|Anh|Thảo|Thao|Ngọc|Ngoc|Long|Quân|Quan|Vy|Khánh|Khanh|Bảo|Bao)\b/;

function checkEx(w0, ex, opts = {}) {
  const w = `${w0} / ${ex.title}`;
  if (!ex.title || !ex.instruction) errors.push(`${w}: title and instruction needed`);
  if (ex.kind === "choice") {
    if (!ex.items?.length) errors.push(`${w}: no items`);
    ex.items.forEach((it, i) => {
      if (it.options.length < 2) errors.push(`${w} #${i + 1}: fewer than 2 options`);
      if (opts.exam && it.options.length !== 4) errors.push(`${w} #${i + 1}: exam items need 4 options (A–D)`);
      if (opts.exam && !it.why) errors.push(`${w} #${i + 1}: exam items need a "why" explanation`);
      if (!(it.answer >= 0 && it.answer < it.options.length)) errors.push(`${w} #${i + 1}: answer index out of range`);
      if (new Set(it.options).size !== it.options.length) errors.push(`${w} #${i + 1}: duplicate options`);
      const u = it.options.filter((o) => /\^\^.+?\^\^/.test(o)).length;
      if (u && u !== it.options.length) errors.push(`${w} #${i + 1}: every option must mark its underlined part with ^^ ^^`);
      if (/\^\^/.test(it.options.join("")) && it.options.some((o) => (o.match(/\^\^/g) || []).length % 2)) errors.push(`${w} #${i + 1}: unbalanced ^^`);
    });
    if (ex.passage) {
      const text = ex.passage.paras.join("\n");
      const gaps = [...text.matchAll(/\((\d+)\)\s*_{3,}/g)].map((m) => +m[1]);
      const blank = /(^|\s)_{4,}/.test(text.replace(/\(\d+\)\s*_{3,}/g, ""));
      if (gaps.length && gaps.length !== ex.items.length) errors.push(`${w}: passage has ${gaps.length} numbered gaps but ${ex.items.length} items`);
      if (opts.numbers && gaps.length) {
        const want = opts.numbers.slice(0, ex.items.length);
        if (gaps.join(",") !== want.join(",")) errors.push(`${w}: gap numbers ${gaps.join(",")} should be ${want.join(",")}`);
      }
      if (!gaps.length && !blank && ex.items.some((it) => !it.q.trim())) warns.push(`${w}: items with no question text but the passage has no gaps`);
    } else ex.items.forEach((it, i) => { if (!it.q.trim() && !/\^\^/.test(it.options.join("")) && !opts.stress) errors.push(`${w} #${i + 1}: empty question`); });
  } else if (ex.kind === "gaps") {
    ex.items.forEach((s, i) => { if (!/\[\[[^\]]+\]\]/.test(s)) errors.push(`${w} #${i + 1}: no [[gap]]`); if (opts.source) for (const g of s.matchAll(/\[\[([^\]]+)\]\]/g)) if (!g[1].split("|").some((a) => opts.source.toLowerCase().includes(a.toLowerCase()))) warns.push(`${w} #${i + 1}: "${g[1]}" not word for word in the text`); });
  } else if (ex.kind === "tfng") {
    ex.items.forEach((it, i) => { if (!["TRUE", "FALSE", "NOT GIVEN"].includes(it.answer)) errors.push(`${w} #${i + 1}: bad answer`); });
  } else if (ex.kind === "open") {
    ex.items.forEach((it, i) => { if (!it.q || !it.answer) errors.push(`${w} #${i + 1}: question and model answer needed`); });
  } else if (ex.kind === "headings" || ex.kind === "match") {
    errors.push(`${w}: use choice, gaps, tfng or open in this course`);
  }
}

function spread(w, items) {
  const pos = items.map((i) => i.answer);
  const n = [0, 1, 2, 3].map((k) => pos.filter((p) => p === k).length);
  if (items.length >= 30 && n.some((c) => c < items.length / 4 - 3 || c > items.length / 4 + 3)) warns.push(`${w}: answer spread A–D is ${n.join("/")} (aim near even)`);
  if (items.length >= 8 && n.filter((c) => c).length < 3) warns.push(`${w}: answers only use ${n.filter((c) => c).length} letters`);
  let run = 1;
  for (let i = 1; i < pos.length; i++) { run = pos[i] === pos[i - 1] ? run + 1 : 1; if (run === 4) warns.push(`${w}: four answers in a row are the same letter (from item ${i - 2})`); }
}

function names(w, obj) {
  const s = JSON.stringify(obj).replace(/"vn(Tip)?":"(?:[^"\\]|\\.)*"/g, "").replace(/"ielts":/g, '"focus":').replace(/Hà Nội Grade 10 entrance exam/g, "Grade 10 entrance exam");
  const p = s.match(VN_PLACE), n = s.match(VN_NAME);
  if (p) warns.push(`${w}: Vietnamese place "${p[0]}" (use invented or international places)`);
  if (n) warns.push(`${w}: Vietnamese-looking name "${n[0]}" (use English names)`);
  if (/\bTODO\b|lorem|\.\.\.\.|…\s*$/i.test(s)) errors.push(`${w}: placeholder text`);
  if (/Cambridge|IELTS/i.test(s)) warns.push(`${w}: mentions Cambridge/IELTS (this course is about the Grade 10 exam)`);
}

function numbered(w, exs) {
  let n = 0;
  return exs.map((ex) => { const nums = ex.kind === "choice" ? ex.items.map(() => ++n) : (n += ex.items.length, []); return nums; });
}

for (const f of files.sort()) {
  const mod = await import(pathToFileURL(join(dir, f)).href);
  const v = Object.values(mod)[0];
  const w = v.code;
  const want = f.replace(".ts", "").toUpperCase().replace(/^G9-(\d\d)$/, "G9-$1").replace(/^G9-TEST$/, "G9-T");
  if (w !== want) errors.push(`${f}: code ${w} should be ${want}`);
  if (v.level !== "G9") errors.push(`${w}: level must be "G9"`);
  names(w, v);
  if ("no" in v) {
    const p = v.no === 0 ? plan.starter : plan.units.find((u) => u.no === v.no);
    if (!p) errors.push(`${w}: not in the framework`); else if (p.title !== v.title) errors.push(`${w}: title "${v.title}" ≠ "${p.title}"`);
    const rw = v.reading.paras.reduce((a, b) => a + words(b), 0);
    if (rw < 240 || rw > 340) warns.push(`${w}: reading ${rw} words (aim 250–320)`);
    const lw = v.listening.script.reduce((a, [, l]) => a + words(l), 0);
    if (lw < 200 || lw > 330) warns.push(`${w}: listening ${lw} words (aim 220–300)`);
    for (const [sp] of v.listening.script) if (!v.listening.speakers[sp]) errors.push(`${w}: speaker "${sp}" not in speakers`);
    const sw = words(v.speaking.model.text);
    if (sw < 85 || sw > 140) warns.push(`${w}: speaking model ${sw} words (aim 90–130)`);
    const rt = v.reading.paras.join(" "), lt = v.listening.script.map(([, l]) => l).join(" ");
    v.reading.tasks.forEach((ex) => checkEx(`${w} reading`, ex, { source: ex.kind === "gaps" ? rt : undefined }));
    v.listening.tasks.forEach((ex) => checkEx(`${w} listening`, ex, { source: ex.kind === "gaps" ? lt : undefined }));
    v.vocab.practice.forEach((ex) => checkEx(`${w} vocab`, ex));
    v.grammar.practice.forEach((ex) => checkEx(`${w} grammar`, ex));
    v.pron.practice.forEach((ex) => checkEx(`${w} pron`, ex, { stress: true }));
    const nums = numbered(w, v.review);
    v.review.forEach((ex, i) => checkEx(`${w} exam practice`, ex, { exam: ex.kind === "choice", numbers: nums[i], stress: true }));
    spread(`${w} exam practice`, v.review.flatMap((e) => (e.kind === "choice" ? e.items : [])));
    const rc = v.review.reduce((a, e) => a + e.items.length, 0);
    if (rc < 12) warns.push(`${w}: exam practice has ${rc} questions (aim 14–16)`);
    if (v.vocab.items.length < 12) warns.push(`${w}: ${v.vocab.items.length} vocabulary items (aim 12–14)`);
    for (const [word] of v.vocab.items) { const st = word.toLowerCase().replace(/\(.*?\)/g, "").trim().split(/[ /]/)[0].slice(0, 5); if (st && !rt.toLowerCase().includes(st) && !lt.toLowerCase().includes(st)) warns.push(`${w}: vocab "${word}" not in reading or listening`); }
    const all = [rt, lt, v.speaking.model.text, ...v.writing.tasks.map((t) => t.model)].join(" ");
    for (const s of v.study.sentences ?? []) if (!all.includes(s.replace(/\.$/, ""))) warns.push(`${w}: study sentence not an exact quote: "${s.slice(0, 60)}"`);
    for (const [, ex] of v.study.grammar) if (!all.includes(ex.replace(/\.$/, ""))) warns.push(`${w}: study grammar example not an exact quote: "${ex.slice(0, 60)}"`);
    for (const t of v.writing.tasks) { if (!t.model.trim()) errors.push(`${w}: writing model missing`); const mw = words(t.model); if (mw < 90 || mw > 150) warns.push(`${w}: writing model ${mw} words (aim 100–130)`); }
    if (!v.goals?.length || !v.warmup?.questions?.length) errors.push(`${w}: goals and warm-up needed`);
  } else {
    if (v.kind === "mock" || (v.kind === "test")) {
      if (v.minutes !== 60) errors.push(`${w}: minutes must be 60`);
      const nums = numbered(w, v.exercises);
      if (v.exercises.length !== EXAM_PARTS.length) errors.push(`${w}: ${v.exercises.length} parts, the paper has ${EXAM_PARTS.length}`);
      EXAM_PARTS.forEach((p, i) => {
        const ex = v.exercises[i]; if (!ex) return;
        const n = p.to - p.from + 1;
        if (ex.kind !== "choice") errors.push(`${w} part ${i + 1}: must be choice`);
        if (ex.items.length !== n) errors.push(`${w} part ${i + 1} (${p.name}): ${ex.items.length} questions, should be ${n}`);
        if (nums[i][0] !== p.from) errors.push(`${w} part ${i + 1}: starts at ${nums[i][0]}, should start at ${p.from}`);
      });
      v.exercises.forEach((ex, i) => checkEx(`${w}`, ex, { exam: true, numbers: nums[i], stress: true }));
      spread(w, v.exercises.flatMap((e) => e.items));
      const total = v.exercises.reduce((a, e) => a + e.items.length, 0);
      if (total !== 40) errors.push(`${w}: ${total} questions, should be 40`);
      const reading = v.exercises[0]?.passage ? v.exercises[0].passage.paras.reduce((a, b) => a + words(b), 0) : 0;
      if (reading < 220 || reading > 320) warns.push(`${w}: reading passage ${reading} words (aim 230–290)`);
      const rq = (v.exercises[0]?.items ?? []).map((it) => it.q).join(" | ");
      if (!/OPPOSITE/.test(rq)) warns.push(`${w}: reading needs a word OPPOSITE in meaning question (Q1–6 of the 2026 paper)`);
      if (!/CLOSEST/.test(rq)) warns.push(`${w}: reading needs a word CLOSEST in meaning question`);
      if (!/refers to/.test(rq)) warns.push(`${w}: reading needs a reference question ("refers to")`);
      if (!/TRUE/.test(rq)) warns.push(`${w}: reading needs a "which is TRUE" question`);
      if (!/mainly about|main idea|best title/i.test(rq)) warns.push(`${w}: reading needs a main idea question`);
      if (v.speaking.length || v.writing.prompt || v.writing.model) errors.push(`${w}: an exam paper has no speaking or writing (use [] and empty strings)`);
    } else {
      if (v.reading) { const rt = v.reading.paras.join(" "); v.reading.tasks.forEach((ex) => checkEx(`${w} reading`, ex, { source: ex.kind === "gaps" ? rt : undefined })); }
      const nums = numbered(w, v.exercises);
      v.exercises.forEach((ex, i) => checkEx(w, ex, { exam: ex.kind === "choice" && /exam/i.test(ex.title), numbers: nums[i], stress: true }));
      if (!v.writing.model.trim()) errors.push(`${w}: writing model missing`);
    }
  }
}
console.log(`Checked ${files.length} files.`);
warns.forEach((m) => console.log("WARN  " + m));
errors.forEach((m) => console.log("ERROR " + m));
console.log(errors.length ? `${errors.length} errors` : "No errors.");
process.exit(errors.length ? 1 : 0);

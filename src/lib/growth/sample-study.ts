/**
 * Invented data for the sample paper under Research > Project. Nothing here comes from a real student:
 * a fixed random seed makes 200 made-up Writing Task 2 scripts with two rater bands and one AI band, and the
 * numbers are worked out with the same functions the Reports tab uses on real data. So the sample paper shows
 * exactly what Study 1 will report, in the same form, once real scripts are rated.
 */
import { agreement, type Agreement } from "./agreement";

export type SampleScript = { code: string; r1: number; r2: number; ai: number; mean: number };

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const half = (x: number) => Math.min(9, Math.max(0, Math.round(x * 2) / 2));

export const SAMPLE_SEED = 20270520;
export const SAMPLE_N = 200;
export const SAMPLE_STUDENTS = 146;

/** The made-up scripts: a "true" level, two raters with small random error, and an AI that marks weak scripts a little high. */
export function sampleScripts(seed = SAMPLE_SEED, n = SAMPLE_N): SampleScript[] {
  const r = rng(seed);
  const normal = () => {
    const u = Math.max(r(), 1e-9);
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
  };
  const out: SampleScript[] = [];
  for (let i = 0; i < n; i++) {
    const level = Math.min(8.2, Math.max(4, 6 + normal() * 0.85));
    const r1 = half(level + normal() * 0.3);
    const r2 = half(level + normal() * 0.3);
    const lean = level < 5.75 ? 0.3 : level >= 7 ? -0.15 : 0.05;
    const ai = half(level + lean + normal() * 0.35);
    out.push({ code: `S1-${String(i + 1).padStart(3, "0")}`, r1, r2, ai, mean: (r1 + r2) / 2 });
  }
  return out;
}

export type BandGroup = { label: string; n: number; a: Agreement | null };

export type SampleResults = {
  scripts: SampleScript[];
  aiMean: Agreement;
  aiR1: Agreement;
  aiR2: Agreement;
  r1r2: Agreement;
  groups: BandGroup[];
  meanBand: { ai: number; raters: number; sdRaters: number; min: number; max: number };
};

/** Every number the sample paper prints, from the same agreement() the Reports tab uses. */
export function sampleResults(): SampleResults {
  const s = sampleScripts();
  const a = (p: [number, number][]) => agreement(p) as Agreement;
  const groupOf = (m: number) => (m < 5.5 ? 0 : m < 7 ? 1 : 2);
  const labels = ["Below 5.5", "5.5 to 6.5", "7.0 and above"];
  const groups = labels.map((label, g) => {
    const rows = s.filter((x) => groupOf(x.mean) === g);
    return { label, n: rows.length, a: agreement(rows.map((x) => [x.ai, x.mean])) };
  });
  const means = s.map((x) => x.mean);
  const avg = (xs: number[]) => xs.reduce((t, x) => t + x, 0) / xs.length;
  const mr = avg(means);
  return {
    scripts: s,
    aiMean: a(s.map((x) => [x.ai, x.mean])),
    aiR1: a(s.map((x) => [x.ai, x.r1])),
    aiR2: a(s.map((x) => [x.ai, x.r2])),
    r1r2: a(s.map((x) => [x.r1, x.r2])),
    groups,
    meanBand: {
      ai: avg(s.map((x) => x.ai)),
      raters: mr,
      sdRaters: Math.sqrt(avg(means.map((m) => (m - mr) ** 2))),
      min: Math.min(...means),
      max: Math.max(...means),
    },
  };
}

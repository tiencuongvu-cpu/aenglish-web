/**
 * Agreement between two sets of IELTS bands (AI against a human rater, or rater 1 against rater 2),
 * the numbers Study 1 reports: exact match, within half a band, mean absolute difference, mean
 * difference (positive = the first set marks higher), quadratic weighted kappa and Pearson's r.
 */
export type Agreement = { n: number; exact: number; within05: number; mae: number; bias: number; kappa: number | null; r: number | null };

const toStep = (b: number) => Math.round(b * 2); // half bands → whole steps 0..18

export function agreement(pairs: [number, number][]): Agreement | null {
  const ps = pairs.filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b));
  const n = ps.length;
  if (!n) return null;
  const diffs = ps.map(([a, b]) => a - b);
  const exact = ps.filter(([a, b]) => toStep(a) === toStep(b)).length / n;
  const within05 = ps.filter(([a, b]) => Math.abs(toStep(a) - toStep(b)) <= 1).length / n;
  const mae = diffs.reduce((s, d) => s + Math.abs(d), 0) / n;
  const bias = diffs.reduce((s, d) => s + d, 0) / n;
  return { n, exact, within05, mae, bias, kappa: weightedKappa(ps), r: pearson(ps) };
}

/** Quadratic weighted kappa over the half-band steps that appear in the data. */
export function weightedKappa(ps: [number, number][]): number | null {
  if (ps.length < 2) return null;
  const a = ps.map(([x]) => toStep(x));
  const b = ps.map(([, y]) => toStep(y));
  const lo = Math.min(...a, ...b);
  const hi = Math.max(...a, ...b);
  const k = hi - lo + 1;
  if (k < 2) return 1;
  const n = ps.length;
  const O = Array.from({ length: k }, () => new Array<number>(k).fill(0));
  const ha = new Array<number>(k).fill(0);
  const hb = new Array<number>(k).fill(0);
  for (let i = 0; i < n; i++) {
    O[a[i] - lo][b[i] - lo]++;
    ha[a[i] - lo]++;
    hb[b[i] - lo]++;
  }
  let num = 0;
  let den = 0;
  for (let i = 0; i < k; i++)
    for (let j = 0; j < k; j++) {
      const w = ((i - j) * (i - j)) / ((k - 1) * (k - 1));
      num += w * O[i][j];
      den += (w * ha[i] * hb[j]) / n;
    }
  return den === 0 ? null : 1 - num / den;
}

export function pearson(ps: [number, number][]): number | null {
  const n = ps.length;
  if (n < 3) return null;
  const ma = ps.reduce((s, [x]) => s + x, 0) / n;
  const mb = ps.reduce((s, [, y]) => s + y, 0) / n;
  let sab = 0;
  let saa = 0;
  let sbb = 0;
  for (const [x, y] of ps) {
    sab += (x - ma) * (y - mb);
    saa += (x - ma) ** 2;
    sbb += (y - mb) ** 2;
  }
  return saa && sbb ? sab / Math.sqrt(saa * sbb) : null;
}

/** How strong a kappa is, in the words most papers use (Landis and Koch). */
export function kappaWord(k: number | null) {
  if (k === null) return "not enough data";
  if (k >= 0.81) return "almost perfect";
  if (k >= 0.61) return "substantial";
  if (k >= 0.41) return "moderate";
  if (k >= 0.21) return "fair";
  return "slight";
}

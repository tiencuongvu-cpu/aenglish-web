/**
 * Every IELTS rounding rule on the site, in one place (31 Dec 2026).
 *
 * Published by IELTS (ielts.org, "IELTS scoring in detail"):
 * - Overall band = the average of the four skills to the nearest half band; .25 goes up to the next half
 *   band and .75 up to the next whole band.
 * - A Writing task and the Speaking test = the average of four equally weighted whole-band criteria.
 * - Writing Task 2 carries more weight than Task 1 (IDP: twice as much).
 * IELTS does not publish how a criteria average that is not a half band is rounded. IELTS teachers describe
 * rounding it DOWN (6.25 = 6.0, 6.75 = 6.5), so that is our rule, and our pages say it is an estimate.
 */

/** To the nearest half band: .25 goes up to .5 and .75 up to the next band. */
export const roundBand = (x: number) => Math.round((x + 1e-9) * 2) / 2;

/** One Writing task or a Speaking test: the average of the four whole-band criteria SHOWN, down to the half band. */
export function criteriaBand(bands: number[]) {
  return Math.floor((bands.reduce((a, b) => a + b, 0) / bands.length + 1e-9) * 2) / 2;
}

/** Writing: Task 2 counts twice as much as Task 1. */
export const writingBand = (t1: number, t2: number) => roundBand((t1 + 2 * t2) / 3);

/** The overall band from the four skills. */
export const overallBand = (l: number, r: number, w: number, s: number) => roundBand((l + r + w + s) / 4);

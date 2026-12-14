import { readFileSync } from "node:fs";
import path from "node:path";
import type { ListeningTest } from "./types";

export type PartAudio = { src: string; starts: number[]; duration: number };

/** The recorded audio of each part (public/listening/<test>/partN.mp3 + .json with line start times). */
export function audioFor(t: ListeningTest): PartAudio[] | undefined {
  try {
    return t.parts.map((_, i) => {
      const meta = JSON.parse(readFileSync(path.join(process.cwd(), "public", "listening", t.id, `part${i + 1}.json`), "utf8")) as { duration: number; starts: number[] };
      return { src: `/listening/${t.id}/part${i + 1}.mp3`, starts: meta.starts, duration: meta.duration };
    });
  } catch {
    return undefined;
  }
}

export function listeningMinutes(t: ListeningTest) {
  const a = audioFor(t);
  return a ? Math.round(a.reduce((s, p) => s + p.duration, 0) / 60) : 30;
}

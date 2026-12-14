/** Mock test results kept in the browser, so a student can do the sections on different days. */
import type { MockStep } from "./mock";

export type MockPart = { band: number; href: string; at: string; detail?: string };
export type MockRecord = Partial<Record<MockStep, MockPart>> & { startedAt?: string };

const KEY = "aenglish.mock.v1";

export function readMocks(): Record<string, MockRecord> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, MockRecord>;
  } catch {
    return {};
  }
}

export function saveMockPart(mockId: string, step: MockStep, part: MockPart) {
  try {
    const all = readMocks();
    all[mockId] = { startedAt: all[mockId]?.startedAt ?? part.at, ...all[mockId], [step]: part };
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
}

export function resetMock(mockId: string) {
  try {
    const all = readMocks();
    delete all[mockId];
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {}
}

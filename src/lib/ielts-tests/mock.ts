/** Full IELTS Academic mock tests: one Listening test, one Reading test, Writing Task 1 + 2 and a Speaking mock. */
export type MockStep = "listening" | "reading" | "writing1" | "writing2" | "speaking";
export const MOCK_STEPS: MockStep[] = ["listening", "reading", "writing1", "writing2", "speaking"];

export type MockTest = { id: string; title: string; listening: string; reading: string; writing1: string; writing2: string; speaking: string };

export const MOCK_TESTS: MockTest[] = [
  { id: "mock-1", title: "Mock Test 1", listening: "listening-01", reading: "reading-01", writing1: "t1-line-01", writing2: "t2-opinion-01", speaking: "mock-p1-walking--p2-museum-visit" },
  { id: "mock-2", title: "Mock Test 2", listening: "listening-02", reading: "reading-02", writing1: "t1-bar-01", writing2: "t2-discussion-01", speaking: "mock-p1-crowds--p2-crowded-place" },
  { id: "mock-3", title: "Mock Test 3", listening: "listening-03", reading: "reading-03", writing1: "t1-pie-01", writing2: "t2-advantages-01", speaking: "mock-p1-hometown--p2-teacher" },
  { id: "mock-4", title: "Mock Test 4", listening: "listening-04", reading: "reading-04", writing1: "t1-process-01", writing2: "t2-problem-01", speaking: "mock-p1-music--p2-journey" },
  { id: "mock-5", title: "Mock Test 5", listening: "listening-05", reading: "reading-05", writing1: "t1-map-01", writing2: "t2-twopart-01", speaking: "mock-p1-reading--p2-book" },
  { id: "mock-6", title: "Mock Test 6", listening: "listening-06", reading: "reading-06", writing1: "t1-table-01", writing2: "t2-opinion-02", speaking: "mock-p1-sport--p2-healthy-habit" },
  { id: "mock-7", title: "Mock Test 7", listening: "listening-07", reading: "reading-07", writing1: "t1-mixed-01", writing2: "t2-discussion-02", speaking: "mock-p1-languages--p2-foreign-language-use" },
  { id: "mock-8", title: "Mock Test 8", listening: "listening-08", reading: "reading-08", writing1: "t1-line-02", writing2: "t2-advantages-02", speaking: "mock-p1-work-study--p2-teamwork" },
  { id: "mock-9", title: "Mock Test 9", listening: "listening-09", reading: "reading-09", writing1: "t1-bar-02", writing2: "t2-problem-02", speaking: "mock-p1-transport--p2-technology" },
  { id: "mock-10", title: "Mock Test 10", listening: "listening-10", reading: "reading-10", writing1: "t1-pie-02", writing2: "t2-opinion-03", speaking: "mock-p1-food--p2-tradition" },
];

export const getMock = (id: string) => MOCK_TESTS.find((m) => m.id === id);
export const isMockId = (id: unknown): id is string => typeof id === "string" && MOCK_TESTS.some((m) => m.id === id);

export const STEP_INFO: Record<MockStep, { label: string; time: string; what: string }> = {
  listening: { label: "Listening", time: "about 30 minutes", what: "Four recordings, 40 questions. You hear each recording once." },
  reading: { label: "Reading", time: "60 minutes", what: "Three Academic passages, 40 questions. The test ends when the time runs out." },
  writing1: { label: "Writing Task 1", time: "20 minutes", what: "Describe the chart or diagram in at least 150 words." },
  writing2: { label: "Writing Task 2", time: "40 minutes", what: "An essay of at least 250 words. Task 2 counts twice as much as Task 1." },
  speaking: { label: "Speaking", time: "about 12 minutes", what: "Parts 1, 2 and 3 with an examiner voice. Use headphones in a quiet room." },
};

export function stepHref(m: MockTest, s: MockStep) {
  const q = `mock=${m.id}`;
  if (s === "listening") return `/tests/listening/${m.listening}?${q}`;
  if (s === "reading") return `/tests/reading/${m.reading}?${q}`;
  if (s === "writing1") return `/writing/${m.writing1}?${q}`;
  if (s === "writing2") return `/writing/${m.writing2}?${q}`;
  return `/speaking/mock?set=${m.speaking}&${q}`;
}

/** IELTS rounding: to the nearest half band, with .25 going up to .5 and .75 up to the next band. */
export const roundBand = (x: number) => Math.round(x * 2) / 2;

/** Writing: Task 2 counts twice as much as Task 1. */
export const writingBand = (t1: number, t2: number) => roundBand((t1 + 2 * t2) / 3);

export const overallBand = (l: number, r: number, w: number, s: number) => roundBand((l + r + w + s) / 4);

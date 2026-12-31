/** Full Academic IELTS mock tests: one Listening test, one Reading test, Writing Task 1 + 2 and a Speaking mock. */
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
  { id: "mock-11", title: "Mock Test 11", listening: "listening-11", reading: "reading-11", writing1: "t1-line-03", writing2: "t2-opinion-04", speaking: "mock-p1-weather--p2-extreme-weather" },
  { id: "mock-12", title: "Mock Test 12", listening: "listening-12", reading: "reading-12", writing1: "t1-bar-03", writing2: "t2-discussion-03", speaking: "mock-p1-friends--p2-helpful-person" },
  { id: "mock-13", title: "Mock Test 13", listening: "listening-13", reading: "reading-13", writing1: "t1-pie-03", writing2: "t2-advantages-03", speaking: "mock-p1-shopping--p2-small-business" },
  { id: "mock-14", title: "Mock Test 14", listening: "listening-14", reading: "reading-14", writing1: "t1-process-02", writing2: "t2-problem-03", speaking: "mock-p1-phones--p2-app" },
  { id: "mock-15", title: "Mock Test 15", listening: "listening-15", reading: "reading-15", writing1: "t1-map-02", writing2: "t2-twopart-02", speaking: "mock-p1-travel--p2-return-place" },
  { id: "mock-16", title: "Mock Test 16", listening: "listening-16", reading: "reading-16", writing1: "t1-table-02", writing2: "t2-opinion-05", speaking: "mock-p1-parks--p2-nature-place" },
  { id: "mock-17", title: "Mock Test 17", listening: "listening-17", reading: "reading-17", writing1: "t1-mixed-02", writing2: "t2-discussion-04", speaking: "mock-p1-photos--p2-special-photo" },
  { id: "mock-18", title: "Mock Test 18", listening: "listening-18", reading: "reading-18", writing1: "t1-line-04", writing2: "t2-advantages-04", speaking: "mock-p1-school-days--p2-learned-outside-school" },
  { id: "mock-19", title: "Mock Test 19", listening: "listening-19", reading: "reading-19", writing1: "t1-bar-04", writing2: "t2-problem-04", speaking: "mock-p1-films-tv--p2-film" },
  { id: "mock-20", title: "Mock Test 20", listening: "listening-20", reading: "reading-20", writing1: "t1-pie-04", writing2: "t2-opinion-06", speaking: "mock-p1-neighbours--p2-neighbourhood-change" },
  // Mock Tests 21–35 use the remaining tests. Listening 22 and Reading 26 stay out (the IELTS level check uses them), and so does Reading 22 (same topic as Reading 5, in Mock Test 5).
  { id: "mock-21", title: "Mock Test 21", listening: "listening-21", reading: "reading-21", writing1: "t1-line-05", writing2: "t2-opinion-07", speaking: "mock-p1-art--p2-building" },
  { id: "mock-22", title: "Mock Test 22", listening: "listening-23", reading: "reading-37", writing1: "t1-bar-05", writing2: "t2-discussion-05", speaking: "mock-p1-birthdays--p2-celebration" },
  { id: "mock-23", title: "Mock Test 23", listening: "listening-24", reading: "reading-23", writing1: "t1-pie-05", writing2: "t2-advantages-05", speaking: "mock-p1-bicycles--p2-outdoor-first" },
  { id: "mock-24", title: "Mock Test 24", listening: "listening-25", reading: "reading-24", writing1: "t1-process-03", writing2: "t2-problem-05", speaking: "mock-p1-childhood--p2-childhood-toy" },
  { id: "mock-25", title: "Mock Test 25", listening: "listening-26", reading: "reading-25", writing1: "t1-map-03", writing2: "t2-twopart-03", speaking: "mock-p1-clothes--p2-important-object" },
  { id: "mock-26", title: "Mock Test 26", listening: "listening-27", reading: "reading-27", writing1: "t1-table-03", writing2: "t2-opinion-08", speaking: "mock-p1-coffee-tea--p2-favourite-cafe" },
  { id: "mock-27", title: "Mock Test 27", listening: "listening-28", reading: "reading-28", writing1: "t1-mixed-03", writing2: "t2-discussion-06", speaking: "mock-p1-computers--p2-online-course" },
  { id: "mock-28", title: "Mock Test 28", listening: "listening-29", reading: "reading-29", writing1: "t1-line-06", writing2: "t2-advantages-06", speaking: "mock-p1-festivals--p2-good-news" },
  { id: "mock-29", title: "Mock Test 29", listening: "listening-30", reading: "reading-30", writing1: "t1-bar-06", writing2: "t2-problem-06", speaking: "mock-p1-games--p2-hobby" },
  { id: "mock-30", title: "Mock Test 30", listening: "listening-31", reading: "reading-31", writing1: "t1-pie-06", writing2: "t2-twopart-04", speaking: "mock-p1-gifts--p2-gift" },
  { id: "mock-31", title: "Mock Test 31", listening: "listening-32", reading: "reading-32", writing1: "t1-process-04", writing2: "t2-opinion-09", speaking: "mock-p1-history--p2-older-person" },
  { id: "mock-32", title: "Mock Test 32", listening: "listening-33", reading: "reading-33", writing1: "t1-map-04", writing2: "t2-discussion-07", speaking: "mock-p1-internet--p2-news-story" },
  { id: "mock-33", title: "Mock Test 33", listening: "listening-34", reading: "reading-34", writing1: "t1-table-04", writing2: "t2-advantages-07", speaking: "mock-p1-pets--p2-protect-environment" },
  { id: "mock-34", title: "Mock Test 34", listening: "listening-35", reading: "reading-35", writing1: "t1-mixed-04", writing2: "t2-problem-07", speaking: "mock-p1-sleep--p2-relax-place" },
  { id: "mock-35", title: "Mock Test 35", listening: "listening-36", reading: "reading-36", writing1: "t1-line-07", writing2: "t2-twopart-05", speaking: "mock-p1-time-management--p2-goal" },
  // Mock Tests 36–40 use brand-new tests written to the real-exam standard (Listening 37–41, Reading 38–42).
  { id: "mock-36", title: "Mock Test 36", listening: "listening-37", reading: "reading-38", writing1: "t1-bar-07", writing2: "t2-opinion-10", speaking: "mock-p1-colours--p2-helped-someone" },
  { id: "mock-37", title: "Mock Test 37", listening: "listening-38", reading: "reading-39", writing1: "t1-pie-07", writing2: "t2-discussion-08", speaking: "mock-p1-plants--p2-skill-to-learn" },
  { id: "mock-38", title: "Mock Test 38", listening: "listening-39", reading: "reading-40", writing1: "t1-table-05", writing2: "t2-advantages-08", speaking: "mock-p1-handwriting--p2-city-recommend" },
  { id: "mock-39", title: "Mock Test 39", listening: "listening-40", reading: "reading-41", writing1: "t1-process-05", writing2: "t2-problem-08", speaking: "mock-p1-museums--p2-good-advice" },
  { id: "mock-40", title: "Mock Test 40", listening: "listening-41", reading: "reading-42", writing1: "t1-map-05", writing2: "t2-twopart-06", speaking: "mock-p1-noise--p2-project-proud" },
  // Mock Tests 41–45: brand-new tests (Listening 42–46, Reading 43–47).
  { id: "mock-41", title: "Mock Test 41", listening: "listening-42", reading: "reading-43", writing1: "t1-line-08", writing2: "t2-opinion-11", speaking: "mock-p1-names--p2-sport" },
  { id: "mock-42", title: "Mock Test 42", listening: "listening-43", reading: "reading-44", writing1: "t1-bar-08", writing2: "t2-discussion-09", speaking: "mock-p1-maps--p2-interesting-stranger" },
  { id: "mock-43", title: "Mock Test 43", listening: "listening-44", reading: "reading-45", writing1: "t1-pie-08", writing2: "t2-advantages-09", speaking: "mock-p1-beach--p2-difficult-decision" },
  { id: "mock-44", title: "Mock Test 44", listening: "listening-45", reading: "reading-46", writing1: "t1-table-06", writing2: "t2-problem-09", speaking: "mock-p1-sky--p2-meaningful-song" },
  { id: "mock-45", title: "Mock Test 45", listening: "listening-46", reading: "reading-47", writing1: "t1-mixed-05", writing2: "t2-twopart-07", speaking: "mock-p1-advertising--p2-important-rule" },

  { id: "mock-46", title: "Mock Test 46", listening: "listening-47", reading: "reading-48", writing1: "t1-line-09", writing2: "t2-opinion-12", speaking: "mock-p1-daily-routine--p2-job" },
  { id: "mock-47", title: "Mock Test 47", listening: "listening-48", reading: "reading-49", writing1: "t1-bar-09", writing2: "t2-discussion-10", speaking: "mock-p1-weekends--p2-family-member" },
  { id: "mock-48", title: "Mock Test 48", listening: "listening-49", reading: "reading-50", writing1: "t1-pie-09", writing2: "t2-advantages-10", speaking: "mock-p1-social-media--p2-late" },
  { id: "mock-49", title: "Mock Test 49", listening: "listening-50", reading: "reading-51", writing1: "t1-table-07", writing2: "t2-problem-10", speaking: "mock-p1-celebrities--p2-lost-something" },
  { id: "mock-50", title: "Mock Test 50", listening: "listening-51", reading: "reading-52", writing1: "t1-process-06", writing2: "t2-twopart-08", speaking: "mock-p1-home--p2-changed-mind" },
  { id: "mock-51", title: "Mock Test 51", listening: "listening-52", reading: "reading-53", writing1: "t1-map-06", writing2: "t2-opinion-13", speaking: "mock-p1-rain--p2-long-wait" },
  { id: "mock-52", title: "Mock Test 52", listening: "listening-53", reading: "reading-54", writing1: "t1-mixed-06", writing2: "t2-discussion-11", speaking: "mock-p1-libraries--p2-invention" },
  { id: "mock-53", title: "Mock Test 53", listening: "listening-54", reading: "reading-55", writing1: "t1-line-10", writing2: "t2-advantages-11", speaking: "mock-p1-science--p2-language-speaker" },
  { id: "mock-54", title: "Mock Test 54", listening: "listening-55", reading: "reading-56", writing1: "t1-bar-10", writing2: "t2-problem-11", speaking: "mock-p1-snacks--p2-street-market" },
  { id: "mock-55", title: "Mock Test 55", listening: "listening-56", reading: "reading-57", writing1: "t1-process-07", writing2: "t2-twopart-09", speaking: "mock-p1-patience--p2-taught-someone" },
  { id: "mock-56", title: "Mock Test 56", listening: "listening-57", reading: "reading-58", writing1: "t1-pie-10", writing2: "t2-opinion-14", speaking: "mock-p1-swimming--p2-artwork" },
  { id: "mock-57", title: "Mock Test 57", listening: "listening-58", reading: "reading-59", writing1: "t1-table-08", writing2: "t2-discussion-12", speaking: "mock-p1-concentration--p2-advert" },
  { id: "mock-58", title: "Mock Test 58", listening: "listening-59", reading: "reading-60", writing1: "t1-map-07", writing2: "t2-advantages-12", speaking: "mock-p1-hats--p2-saved-for" },
  { id: "mock-59", title: "Mock Test 59", listening: "listening-60", reading: "reading-61", writing1: "t1-mixed-07", writing2: "t2-problem-12", speaking: "mock-p1-rivers-lakes--p2-public-facility" },
  { id: "mock-60", title: "Mock Test 60", listening: "listening-61", reading: "reading-62", writing1: "t1-line-11", writing2: "t2-twopart-10", speaking: "mock-p1-robots--p2-creative-person" },
  { id: "mock-61", title: "Mock Test 61", listening: "listening-62", reading: "reading-63", writing1: "t1-process-08", writing2: "t2-opinion-15", speaking: "mock-p1-flowers--p2-apology" },
  { id: "mock-62", title: "Mock Test 62", listening: "listening-63", reading: "reading-64", writing1: "t1-map-08", writing2: "t2-discussion-13", speaking: "mock-p1-jewellery--p2-house-visited" },
  { id: "mock-63", title: "Mock Test 63", listening: "listening-64", reading: "reading-65", writing1: "t1-pie-11", writing2: "t2-advantages-13", speaking: "mock-p1-dancing--p2-funny-event" },
  { id: "mock-64", title: "Mock Test 64", listening: "listening-65", reading: "reading-66", writing1: "t1-table-09", writing2: "t2-problem-13", speaking: "mock-p1-maths--p2-good-at-job" },
  { id: "mock-65", title: "Mock Test 65", listening: "listening-66", reading: "reading-67", writing1: "t1-mixed-08", writing2: "t2-twopart-11", speaking: "mock-p1-emails--p2-wild-animal" },
  { id: "mock-66", title: "Mock Test 66", listening: "listening-67", reading: "reading-68", writing1: "t1-line-12", writing2: "t2-opinion-16", speaking: "mock-p1-cars--p2-podcast" },
  { id: "mock-67", title: "Mock Test 67", listening: "listening-68", reading: "reading-69", writing1: "t1-bar-11", writing2: "t2-discussion-14", speaking: "mock-p1-singing--p2-pleasant-surprise" },
  { id: "mock-68", title: "Mock Test 68", listening: "listening-69", reading: "reading-70", writing1: "t1-map-09", writing2: "t2-advantages-14", speaking: "mock-p1-trees--p2-history-period" },
  { id: "mock-69", title: "Mock Test 69", listening: "listening-70", reading: "reading-71", writing1: "t1-process-09", writing2: "t2-problem-14", speaking: "mock-p1-puzzles--p2-borrowed-item" },
  { id: "mock-70", title: "Mock Test 70", listening: "listening-71", reading: "reading-72", writing1: "t1-table-10", writing2: "t2-twopart-12", speaking: "mock-p1-picnics--p2-presentation" },
  { id: "mock-71", title: "Mock Test 71", listening: "listening-72", reading: "reading-73", writing1: "t1-line-13", writing2: "t2-opinion-17", speaking: "mock-p1-cooking--p2-shop-like" },
  { id: "mock-72", title: "Mock Test 72", listening: "listening-73", reading: "reading-74", writing1: "t1-pie-12", writing2: "t2-discussion-15", speaking: "mock-p1-mirrors--p2-polite-person" },
  { id: "mock-73", title: "Mock Test 73", listening: "listening-74", reading: "reading-75", writing1: "t1-map-10", writing2: "t2-advantages-15", speaking: "mock-p1-boats--p2-water-place" },
  { id: "mock-74", title: "Mock Test 74", listening: "listening-75", reading: "reading-76", writing1: "t1-process-10", writing2: "t2-problem-15", speaking: "mock-p1-staying-up-late--p2-plans-changed" },
  { id: "mock-75", title: "Mock Test 75", listening: "listening-76", reading: "reading-77", writing1: "t1-mixed-09", writing2: "t2-twopart-13", speaking: "mock-p1-chocolate--p2-useful-website" },
  { id: "mock-76", title: "Mock Test 76", listening: "listening-77", reading: "reading-78", writing1: "t1-bar-12", writing2: "t2-opinion-18", speaking: "mock-p1-tidiness--p2-generous-person" },
  { id: "mock-77", title: "Mock Test 77", listening: "listening-78", reading: "reading-79", writing1: "t1-table-11", writing2: "t2-discussion-16", speaking: "mock-p1-bags--p2-study-place" },
  { id: "mock-78", title: "Mock Test 78", listening: "listening-79", reading: "reading-80", writing1: "t1-line-14", writing2: "t2-advantages-16", speaking: "mock-p1-volunteering--p2-handmade-item" },
  { id: "mock-79", title: "Mock Test 79", listening: "listening-80", reading: "reading-81", writing1: "t1-pie-13", writing2: "t2-problem-16", speaking: "mock-p1-fruit--p2-first-day" },
  { id: "mock-80", title: "Mock Test 80", listening: "listening-81", reading: "reading-82", writing1: "t1-map-11", writing2: "t2-twopart-14", speaking: "mock-p1-smiling--p2-documentary" },
  { id: "mock-81", title: "Mock Test 81", listening: "listening-82", reading: "reading-83", writing1: "t1-line-15", writing2: "t2-opinion-19", speaking: "mock-p1-breakfast--p2-time-offline" },
  { id: "mock-82", title: "Mock Test 82", listening: "listening-83", reading: "reading-84", writing1: "t1-bar-13", writing2: "t2-discussion-17", speaking: "mock-p1-shoes--p2-pleasant-sound" },
  { id: "mock-83", title: "Mock Test 83", listening: "listening-84", reading: "reading-85", writing1: "t1-table-12", writing2: "t2-advantages-17", speaking: "mock-p1-headphones--p2-competition" },
  { id: "mock-84", title: "Mock Test 84", listening: "listening-85", reading: "reading-86", writing1: "t1-mixed-10", writing2: "t2-problem-17", speaking: "mock-p1-guests--p2-favourite-clothing" },
  { id: "mock-85", title: "Mock Test 85", listening: "listening-86", reading: "reading-87", writing1: "t1-process-11", writing2: "t2-twopart-15", speaking: "mock-p1-numbers--p2-memorable-meal" },
  { id: "mock-86", title: "Mock Test 86", listening: "listening-87", reading: "reading-88", writing1: "t1-line-16", writing2: "t2-opinion-20", speaking: "mock-p1-umbrellas--p2-busy-day" },
  { id: "mock-87", title: "Mock Test 87", listening: "listening-88", reading: "reading-89", writing1: "t1-bar-14", writing2: "t2-discussion-18", speaking: "mock-p1-stationery--p2-park" },
  { id: "mock-88", title: "Mock Test 88", listening: "listening-89", reading: "reading-90", writing1: "t1-table-13", writing2: "t2-problem-18", speaking: "mock-p1-mountains--p2-hard-subject" },
  { id: "mock-89", title: "Mock Test 89", listening: "listening-90", reading: "reading-91", writing1: "t1-mixed-11", writing2: "t2-twopart-16", speaking: "mock-p1-sharing--p2-habit-change" },
  { id: "mock-90", title: "Mock Test 90", listening: "listening-91", reading: "reading-92", writing1: "t1-bar-15", writing2: "t2-advantages-18", speaking: "mock-p1-evenings--p2-old-friend" },
  { id: "mock-91", title: "Mock Test 91", listening: "listening-92", reading: "reading-93", writing1: "t1-process-12", writing2: "t2-advantages-19", speaking: "mock-p1-housework--p2-bad-service" },
  { id: "mock-92", title: "Mock Test 92", listening: "listening-93", reading: "reading-94", writing1: "t1-bar-16", writing2: "t2-opinion-21", speaking: "mock-p1-trains--p2-early-start" },
  { id: "mock-93", title: "Mock Test 93", listening: "listening-94", reading: "reading-95", writing1: "t1-map-12", writing2: "t2-problem-19", speaking: "mock-p1-postcards--p2-sky-event" },
  { id: "mock-94", title: "Mock Test 94", listening: "listening-95", reading: "reading-96", writing1: "t1-line-17", writing2: "t2-twopart-17", speaking: "mock-p1-ice-cream--p2-cook-dish" },
  { id: "mock-95", title: "Mock Test 95", listening: "listening-96", reading: "reading-97", writing1: "t1-table-14", writing2: "t2-discussion-19", speaking: "mock-p1-memory--p2-noisy-place" },
  { id: "mock-96", title: "Mock Test 96", listening: "listening-97", reading: "reading-98", writing1: "t1-line-18", writing2: "t2-opinion-22", speaking: "mock-p1-haircuts--p2-got-lost" },
  { id: "mock-97", title: "Mock Test 97", listening: "listening-98", reading: "reading-99", writing1: "t1-bar-17", writing2: "t2-opinion-23", speaking: "mock-p1-watches--p2-good-leader" },
  { id: "mock-98", title: "Mock Test 98", listening: "listening-99", reading: "reading-100", writing1: "t1-mixed-12", writing2: "t2-discussion-20", speaking: "mock-p1-fixing-things--p2-sports-event" },
  { id: "mock-99", title: "Mock Test 99", listening: "listening-100", reading: "reading-101", writing1: "t1-line-19", writing2: "t2-opinion-24", speaking: "mock-p1-being-alone--p2-disappointing-attraction" },
  { id: "mock-100", title: "Mock Test 100", listening: "listening-101", reading: "reading-102", writing1: "t1-bar-18", writing2: "t2-opinion-25", speaking: "mock-p1-smells--p2-unused-purchase" },
];

export const getMock = (id: string) => MOCK_TESTS.find((m) => m.id === id);
export const isMockId = (id: unknown): id is string => typeof id === "string" && MOCK_TESTS.some((m) => m.id === id);

export const STEP_INFO: Record<MockStep, { label: string; time: string; what: string }> = {
  listening: { label: "Listening", time: "about 25 minutes", what: "One recording with all four parts and 40 questions, with time to read the questions before each part, then 2 minutes to check. You hear it once and the clock runs like the real test." },
  reading: { label: "Reading", time: "60 minutes", what: "Three Academic passages on one page, 40 questions. The test ends when the 60 minutes run out." },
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

export { overallBand, roundBand, writingBand } from "../ielts-rounding";

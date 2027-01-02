/**
 * Demo classroom data. Used by demo mode (NEXT_PUBLIC_DEMO_MODE=1) and to generate
 * supabase/demo-data.sql (scripts/build-demo-sql.ts). Keep it plain TypeScript with no imports.
 * Times are relative to "now" so the demo always looks fresh.
 */

export const DEMO_PASSWORD = "Demo@2026";

export type FxProfile = {
  id: string;
  email: string | null;
  username: string | null;
  full_name: string;
  role: "admin" | "teacher" | "student";
  status: "active" | "pending" | "rejected";
  bio: string;
  /** Only on ADSAT's people (update 040); everyone else belongs to Aenglish. */
  school?: "aenglish" | "adsat";
};

const T = (n: number) => `d0000000-0000-4000-8000-00000000000${n}`;
const S = (n: number) => `d1000000-0000-4000-8000-0000000000${String(n).padStart(2, "0")}`;

export const FX_PROFILES: FxProfile[] = [
  { id: T(1), email: "an@demo.aenglish.online", username: null, full_name: "An Vũ", role: "admin", status: "active", bio: "Founder and head teacher of Aenglish. English teacher-training student at the University of Languages and International Studies (ULIS), Vietnam National University, Hanoi." },
  { id: T(2), email: "ha@demo.aenglish.online", username: null, full_name: "Trần Thu Hà", role: "teacher", status: "active", bio: "Lower-secondary English teacher with four years of experience teaching grades 6–9. TKT certificate." },
  { id: T(3), email: "huy@demo.aenglish.online", username: null, full_name: "Lê Quang Huy", role: "teacher", status: "pending", bio: "Final-year English teacher-training student, IELTS 8.0 (Speaking 8.5). I would like to run an evening B2 Speaking class." },
  { id: T(4), email: "mai@demo.aenglish.online", username: null, full_name: "Phạm Ngọc Mai", role: "teacher", status: "pending", bio: "Primary English teacher for three years. I would like to open an A2 class for students in grades 5–6." },
  ...(
    [
      ["minhanh", "Nguyễn Minh Anh"],
      ["ducthang", "Trần Đức Thắng"],
      ["thuytrang", "Lê Thùy Trang"],
      ["quocbao", "Phạm Quốc Bảo"],
      ["khanhlinh", "Đỗ Khánh Linh"],
      ["hoanglong", "Vũ Hoàng Long"],
      ["ngochan", "Bùi Ngọc Hân"],
      ["tuanphong", "Ngô Tuấn Phong"],
      ["phuongvy", "Hồ Phương Vy"],
      ["giabao", "Đặng Gia Bảo"],
      ["bichngoc", "Mai Bích Ngọc"],
      ["thanhdat", "Lý Thành Đạt"],
    ] as const
  ).map(([username, full_name], i): FxProfile => ({
    id: S(i + 1),
    email: null,
    username,
    full_name,
    role: "student",
    status: "active",
    bio: "",
  })),
  // Signed up on /join and waiting for the teacher's approval.
  { id: S(51), email: "linh.tran@demo.aenglish.online", username: null, full_name: "Trần Mỹ Linh", role: "student", status: "pending", bio: "" },
  { id: S(52), email: "khoa.nguyen@demo.aenglish.online", username: null, full_name: "Nguyễn Đăng Khoa", role: "student", status: "pending", bio: "" },
  // Signed up on /join and approved as a free learner: active, in no class.
  { id: S(53), email: "tam.phan@demo.aenglish.online", username: null, full_name: "Phan Thanh Tâm", role: "student", status: "active", bio: "" },
];

/** ADSAT has its own teachers and students (Vu, 31 Dec 2026). Demo mode only: not part of supabase/demo-data.sql. */
const AT = (n: number) => `d4000000-0000-4000-8000-00000000000${n}`;
const adsatStudent = (n: number, username: string, full_name: string): FxProfile => ({ id: `d5000000-0000-4000-8000-00000000000${n}`, email: null, username, full_name, role: "student", status: "active", bio: "", school: "adsat" });
export const FX_ADSAT: FxProfile[] = [
  { id: AT(1), email: "lan@demo.adsat", username: null, full_name: "Đỗ Ngọc Lan", role: "teacher", status: "active", bio: "Giáo viên Toán, SAT 1560.", school: "adsat" },
  adsatStudent(1, "nam.adsat", "Vũ Hoài Nam"),
  adsatStudent(2, "thao.adsat", "Trịnh Phương Thảo"),
  adsatStudent(3, "duy.adsat", "Lâm Khánh Duy"),
  adsatStudent(4, "linh.adsat", "Phạm Gia Linh"),
  adsatStudent(5, "quan.adsat", "Đặng Minh Quân"),
  adsatStudent(6, "chi.adsat", "Hoàng Mai Chi"),
  adsatStudent(7, "bach.adsat", "Ngô Việt Bách"),
  adsatStudent(8, "an.adsat", "Trương Bảo An"),
  { id: "d5000000-0000-4000-8000-000000000009", email: "vy@demo.adsat", username: null, full_name: "Cao Tường Vy", role: "student", status: "pending", bio: "", school: "adsat" },
  { ...adsatStudent(1, "my.adsat", "Lê Hà My"), id: "d5000000-0000-4000-8000-000000000010" }, // approved, no class, nothing done yet
];

export const C1 = "dc000000-0000-4000-8000-000000000001";
export const C2 = "dc000000-0000-4000-8000-000000000002";
export const C3 = "dc000000-0000-4000-8000-000000000003";

export const FX_CLASSES = [
  { id: C1, teacher_id: T(1), name: "IELTS B1–B2 · Cohort 1", level: "B2", description: "Tuesdays and Fridays, 7:30–9:00 pm. Target: IELTS 6.0–6.5.", join_code: "ANB201" },
  { id: C2, teacher_id: T(1), name: "Speaking Club B1", level: "B1", description: "Sundays, 9:00–10:30 am. Speak about the week's news topic.", join_code: "SPK101" },
  { id: C3, teacher_id: T(2), name: "A2 Key for Lower-Secondary", level: "A2", description: "Saturdays, 2:00–3:30 pm. Students in grades 6–7.", join_code: "KEY201" },
];

export const FX_MEMBERS: { class_id: string; student_id: string }[] = [
  ...[1, 2, 3, 4, 5, 6].map((i) => ({ class_id: C1, student_id: S(i) })),
  ...[4, 5, 6, 7, 8].map((i) => ({ class_id: C2, student_id: S(i) })),
  ...[9, 10, 11, 12].map((i) => ({ class_id: C3, student_id: S(i) })),
];

const M = (n: number) => `de000000-0000-4000-8000-00000000000${n}`;
export const FX_MATERIALS = [
  { id: M(1), class_id: C1, title: "Lesson 1 – Teaching the Teachers: AI Lessons (B1–B2)", kind: "link", url: "/library/teaching-the-teachers-ai-colombia", daysAgo: 2 },
  { id: M(2), class_id: C1, title: "Topic vocabulary: Education and Technology (20 words)", kind: "file", url: null, daysAgo: 3 },
  { id: M(3), class_id: C1, title: "Writing Task 2 structure: introduction, two body paragraphs, conclusion", kind: "link", url: "/library/5-writing-task-2-mistakes", daysAgo: 6 },
  { id: M(4), class_id: C1, title: "Study tip: learn vocabulary from the news", kind: "link", url: "/library/learn-vocabulary-from-the-news", daysAgo: 8 },
  { id: M(5), class_id: C2, title: "Topic of the week: Should schools teach AI?", kind: "link", url: "/library/teaching-the-teachers-ai-colombia", daysAgo: 2 },
  { id: M(6), class_id: C2, title: "Phrases for giving opinions and disagreeing politely", kind: "file", url: null, daysAgo: 5 },
  { id: M(7), class_id: C3, title: "Lesson 1 – My school day (A2)", kind: "file", url: null, daysAgo: 4 },
  { id: M(8), class_id: C3, title: "A2 vocabulary: things in the classroom", kind: "link", url: "/library", daysAgo: 7 },
] as const;

const A = (n: number) => `da000000-0000-4000-8000-00000000000${n}`;
/** dueDays: negative = already past; createdDays: days ago */
export const FX_ASSIGNMENTS = [
  { id: A(1), class_id: C1, title: "Reading – Teaching the Teachers", instructions: "Read the article and answer 10 True / False / Not Given questions.", skill: "reading", max_score: 10, dueDays: -9, createdDays: 16 },
  { id: A(2), class_id: C1, title: "Listening – Part 2: A school tour", instructions: "Listen and complete 10 gaps. Write no more than two words in each gap.", skill: "listening", max_score: 10, dueDays: -6, createdDays: 12 },
  { id: A(3), class_id: C1, title: "Writing Task 2 – Online learning", instructions: "Some people think online learning is as effective as classroom learning. To what extent do you agree or disagree?\n\nWrite at least 250 words.", skill: "writing", max_score: 9, dueDays: -2, createdDays: 8 },
  { id: A(4), class_id: C1, title: "Speaking Part 3 – Who should teach AI?", instructions: "Record a 2-minute answer: Who should teach young people about AI: schools, parents or technology companies?", skill: "speaking", max_score: 9, dueDays: 4, createdDays: 1 },
  { id: A(5), class_id: C2, title: "Speaking – Describe a useful app", instructions: "Record a 1–2 minute answer in the style of IELTS Speaking Part 2.", skill: "speaking", max_score: 9, dueDays: -3, createdDays: 10 },
  { id: A(6), class_id: C2, title: "Listening – News headlines", instructions: "Listen to five short news reports and choose the right headline for each.", skill: "listening", max_score: 10, dueDays: 3, createdDays: 2 },
  { id: A(7), class_id: C3, title: "Reading – A2 Key Part 1: Notices", instructions: "Read six short notices and choose the correct meaning.", skill: "reading", max_score: 6, dueDays: -5, createdDays: 12 },
  { id: A(8), class_id: C3, title: "Writing – An email to a friend (25 words)", instructions: "Write a short email to a friend about your first day at school.", skill: "writing", max_score: 5, dueDays: 5, createdDays: 1 },
] as const;

const FEEDBACK: Record<string, [string, string, string]> = {
  writing: [
    "Excellent work! Your position is clear from the start and every paragraph has a strong example. Next step: use a few more complex sentences, for example relative clauses.",
    "Good effort. Your ideas are clear, but each body paragraph needs a specific example. Also check your verb tenses in paragraph 2.",
    "Keep going! Review the essay structure in this week's materials and use the topic vocabulary, then try rewriting your introduction.",
  ],
  speaking: [
    "Very fluent and natural. Great use of linking phrases like 'on the other hand'. Work on stress in longer words such as 'education'.",
    "Clear answer with a good main idea. Try to extend it with a reason and an example (use PEEL), and slow down a little.",
    "Good try! Plan for 30 seconds before you speak, and use the useful language from the lesson to give your opinion.",
  ],
  reading: [
    "Excellent! You found the key details quickly and understood the writer's opinion.",
    "Well done on the detail questions. Look again at the Not Given answers: the text must say it clearly.",
    "Read the questions first, then scan for key words. Check the vocabulary list before the next text.",
  ],
  listening: [
    "Great listening! All gaps correct except one spelling mistake.",
    "Good work. Watch your spelling and check the word limit (no more than two words).",
    "Listen for signpost words like 'however' and 'finally'. Try the audio again with the transcript.",
  ],
};

/** Small deterministic hash so demo scores are stable. */
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export type FxSubmission = {
  id: string;
  assignment_id: string;
  student_id: string;
  text_answer: string;
  submittedHoursAgo: number;
  score: number | null;
  feedback: string | null;
  gradedHoursAgo: number | null;
};

export const FX_SUBMISSIONS: FxSubmission[] = (() => {
  const out: FxSubmission[] = [];
  let k = 0;
  for (const a of FX_ASSIGNMENTS) {
    const members = FX_MEMBERS.filter((m) => m.class_id === a.class_id);
    members.forEach((m, idx) => {
      const n = idx + 1;
      // leave a few gaps so progress differs between students
      if ((a.dueDays > 0 && n % 2 === 1) || (n === 5 && a.skill === "writing")) return;
      const past = a.dueDays < 0;
      const ungraded = a.skill === "writing" && n === 2; // one essay waits for marking
      // ability of each student + harder/easier skills + steady improvement over time + a little noise
      const sNum = Number(m.student_id.slice(-2));
      const ability = [0, 0.7, 0.62, 0.84, 0.66, 0.55, 0.76, 0.8, 0.6, 0.78, 0.64, 0.72, 0.57][sNum];
      const skillAdj = { reading: 0.03, listening: 0.02, speaking: 0, writing: -0.04 }[a.skill];
      const timeAdj = (16 - a.createdDays) / 120; // everyone improves a little each week
      const ratio = Math.min(0.97, Math.max(0.45, ability + skillAdj + timeAdj + ((hash(m.student_id + a.id) % 7) - 3) / 100));
      const score = Math.round(a.max_score * ratio * 2) / 2;
      const band = ratio >= 0.8 ? 0 : ratio >= 0.65 ? 1 : 2;
      k++;
      out.push({
        id: `db000000-0000-4000-8000-${String(k).padStart(12, "0")}`,
        assignment_id: a.id,
        student_id: m.student_id,
        text_answer:
          a.skill === "writing"
            ? "In recent years, online learning has become increasingly popular. While it offers flexibility, I believe classroom learning remains more effective for most students because teachers can give immediate feedback and students learn from each other..."
            : a.skill === "speaking"
              ? "Recording submitted (sample data)."
              : "Answers completed on the website.",
        submittedHoursAgo: Math.max(-a.dueDays * 24, 0) + 24 + (n % 3) * 5,
        score: past && !ungraded ? score : null,
        feedback: past && !ungraded ? FEEDBACK[a.skill][band] : null,
        gradedHoursAgo: past && !ungraded ? 12 : null,
      });
    });
  }
  return out;
})();

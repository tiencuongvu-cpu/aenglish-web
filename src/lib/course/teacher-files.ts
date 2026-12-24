/**
 * Teacher-only downloads (Vu, 17 Dec 2026: teacher materials on teacher accounts, for teachers and cô An only).
 * Files live in private/downloads and are served by /downloads/teacher/[key] to teachers and the admin.
 * They are not listed in /books or /downloads, which students see.
 */
export type TeacherFile = { key: string; title: string; about: string; file: string; course?: string };

const CORE = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;
const IELTS = { i5: "Band 5–7", i7: "Band 7–8", i8: "Band 8+" } as const;

export const TEACHER_FILES: TeacherFile[] = [
  ...CORE.map((lv) => ({
    key: `teachers-book-${lv}`,
    course: lv,
    title: `Core English ${lv.toUpperCase()}: Teacher's book`,
    about: "Course programme, a lesson plan for every unit with timings, Before class and Extra practice, and all answer keys.",
    file: `aenglish-core-english-teachers-book-${lv}.pdf`,
  })),
  ...(Object.keys(IELTS) as (keyof typeof IELTS)[]).map((lv) => ({
    key: `teachers-book-${lv}`,
    course: lv,
    title: `Academic IELTS ${IELTS[lv]}: Teacher's book`,
    about: "Course programme, a lesson plan for every unit with timings, Before class and Extra practice, and all answer keys.",
    file: `aenglish-academic-ielts-teachers-book-${lv}.pdf`,
  })),
  {
    key: "teachers-book-g9",
    course: "g9",
    title: "Grade 10 Entrance English: Teacher's book",
    about: "Course programme, a lesson plan for every unit with timings, the six mock exams with explanations, assessment forms and all answer keys.",
    file: "aenglish-grade-10-entrance-teachers-book-g9.pdf",
  },
  {
    key: "writing-speaking-teachers-notes",
    title: "Academic IELTS Writing & Speaking: Teacher's notes",
    about: "A 90-minute lesson for every chapter of the Writing & Speaking book, three lessons on developing and linking ideas, and where each chapter fits in the IELTS courses.",
    file: "aenglish-academic-ielts-writing-speaking-teachers-notes.pdf",
  },
];

export const teacherFile = (key: string) => TEACHER_FILES.find((f) => f.key === key);

/**
 * The one list of what Aenglish teaches (Vu, 31 Dec 2026: "sau này ví dụ có thêm DSAT thì mình cũng tự cho vào
 * giới thiệu luôn chứ"). Every introduction on the site reads this list: home page, top banner, news ticker, FAQ, About,
 * An's hello letter, Courses, Learn online, Books, level checks, Teach with us, the user guides, the footer, page titles,
 * the picture shown when a link is shared, prices and the class forms.
 *
 * To add a new course series (for example Digital SAT): add ONE entry here and its courses to COURSES in catalogue.ts.
 * Nothing else has to be written by hand; `JITI_ALIAS='{"@":"'$PWD'/src"}' npx jiti scripts/check-course-intros.ts` checks it. Not automatic, because
 * it is recorded sound: the Aenglish TV intro (src/lib/tv/intro.json).
 * No imports here, so browser forms can use it too.
 */

export type SeriesInfo = {
  id: string;
  /** "Grade 10 Entrance English" */
  name: string;
  /** The name with the school in it: "Aenglish Exam English" */
  school: string;
  /** Short label for chips, page titles and the share picture: "Grade 10 Entrance" */
  tag: string;
  /** Inside a list of courses: "Core English from A1 to C2" */
  inText: string;
  /** One longer line, for the FAQ, About and page descriptions. */
  detail: string;
  /** In a price list: "Academic IELTS Band 5–7, 7–8 and 8+" */
  priceName: string;
  /** Follows the name in bold: "trains you for the exam in three steps…" */
  lead: string;
  /** For the news ticker when this is the newest series: "with 20 full mock exams" */
  news?: string;
  /** Exam practice it gives, for "What you can count on" on the About page. */
  exam: string;
  /** Its book or books, for the About page and the user guides (English and Vietnamese). */
  books: string;
  booksVi: string;
  /** First price of one course, in VND; the admin changes it in Admin > Prices and offers. */
  price: number;
  /** Colour behind its label on the share picture. */
  hex: string;
  /** Place on /courses, /books and the home page: "/courses#grade-10" */
  anchor: string;
  /** Which free level check fits, and who it is for (added to that check's card). */
  check: "english" | "ielts";
  checkTag: string;
  checkWho?: string;
  /** Text for its own sections. Core English and Academic IELTS have hand-made sections, so they leave this out. */
  page?: {
    /** Under the big name on its card: "Hà Nội entrance exam" */
    cover: string;
    aim: string;
    /** After weeks and classes on the card: "20 full mock exams" */
    extra: string;
    /** The exam in a few words: "40 questions · 60 minutes" */
    facts: string;
    /** On /courses; classes and homework minutes are added after it. */
    about: string;
    /** On /course (Learn online). */
    online: string;
    /** On /books, after "The book of the … course:" */
    book: string;
    colour: { solid: string; soft: string; text: string };
  };
};

export const SERIES = [
  {
    id: "core",
    name: "Core English",
    school: "Aenglish Core English",
    tag: "Core English A1–C2",
    inText: "Core English from A1 to C2",
    detail: "Core English at all six CEFR levels, from A1 (Beginner) to C2 (Proficiency)",
    priceName: "Core English A1–C2",
    lead: "takes you through the six CEFR levels from A1 to C2, with lessons set in the UK and practice in the Cambridge English exam formats at every level, from A2 Key to C2 Proficiency.",
    exam: "Cambridge English at every level (A2 Key, B1 Preliminary, B2 First, C1 Advanced, C2 Proficiency)",
    books: "the Core English books from A1 to C2",
    booksVi: "bộ sách Core English từ A1 đến C2",
    price: 3_000_000,
    hex: "#2643f5",
    anchor: "core",
    check: "english",
    checkTag: "Core English A1 to C2",
  },
  {
    id: "ielts",
    name: "Academic IELTS",
    school: "Aenglish Academic IELTS",
    tag: "Academic IELTS",
    inText: "Academic IELTS up to Band 8+",
    detail: "Academic IELTS in three steps (Band 5–7, Band 7–8 and Band 8+)",
    priceName: "Academic IELTS Band 5–7, 7–8 and 8+",
    lead: "trains you for the exam in three steps: Band 5–7, Band 7–8 and Band 8+.",
    exam: "Academic IELTS",
    books: "the Academic IELTS books",
    booksVi: "bộ sách Academic IELTS",
    price: 6_000_000,
    hex: "#e83d72",
    anchor: "ielts",
    check: "ielts",
    checkTag: "Academic IELTS Band 5–7, 7–8, 8+",
  },
  {
    id: "exam10",
    name: "Grade 10 Entrance English",
    school: "Aenglish Exam English",
    tag: "Grade 10 Entrance",
    inText: "Grade 10 Entrance English",
    detail: "Grade 10 Entrance English for Grade 9 students who sit the Hà Nội entrance exam",
    priceName: "Grade 10 Entrance English",
    lead: "prepares Grade 9 students for the Hà Nội Grade 10 entrance exam.",
    news: "with 20 full mock exams",
    exam: "the Hà Nội Grade 10 entrance exam",
    books: "the Grade 10 Entrance English book",
    booksVi: "sách luyện thi vào lớp 10 (Grade 10 Entrance English)",
    price: 3_000_000,
    hex: "#22b573",
    anchor: "grade-10",
    check: "english",
    checkTag: "Grade 10 Entrance",
    checkWho: "Grade 9 students choosing Grade 10 Entrance English",
    page: {
      cover: "Hà Nội entrance exam",
      aim: "Aim: 9 points or more",
      extra: "20 full mock exams",
      facts: "40 questions · 60 minutes",
      about:
        "16 weeks for Grade 9 students: a Starter week on how the paper works, 12 units on the Grade 6–9 topics, each ending with exam practice in the exact question types of the Hà Nội paper, two review weeks and a test week. 20 full mock exams of 40 questions in 60 minutes, with every answer explained.",
      online:
        "For Grade 9 students who sit the Hà Nội Grade 10 entrance exam: a Starter unit on how the paper works, 12 units on the Grade 6–9 topics that end with exam practice, two reviews, a final test and 20 full mock exams of 40 questions in 60 minutes.",
      book: "a Starter unit on the Hà Nội paper, 12 units with exam practice, two reviews, an end-of-course test and 20 full mock exams of 40 questions, with answers and explanations, and a homework book.",
      colour: { solid: "bg-tang-600", soft: "bg-butter-100", text: "text-tang-600" },
    },
  },
] as const satisfies readonly SeriesInfo[];

export type Series = (typeof SERIES)[number]["id"];

const ALL: readonly (SeriesInfo & { id: Series })[] = SERIES;
export const seriesInfo = (id: Series) => ALL.find((s) => s.id === id)!;
/** Series whose sections are built from `page` above (all but Core English and Academic IELTS). */
export const EXTRA_SERIES = ALL.filter((s): s is SeriesInfo & { id: Series; page: NonNullable<SeriesInfo["page"]> } => !!s.page);

/** "a, b and c" */
export const andList = (items: readonly string[], word = "and") => (items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${word} ${items.at(-1)}`);

/** "Core English from A1 to C2, Academic IELTS up to Band 8+ and Grade 10 Entrance English" */
export const COURSES_TEXT = andList(ALL.map((s) => s.inText));
/** "Core English A1–C2, Academic IELTS and Grade 10 Entrance English": page titles. */
export const COURSES_TITLE = andList(ALL.map((s) => (s.id === "core" ? s.tag : s.name)));
/** "Core English A1–C2 · Academic IELTS · Grade 10 Entrance" */
export const COURSES_TAGS = ALL.map((s) => s.tag).join(" · ");
/** One longer line for each series, joined by semicolons. */
export const COURSES_DETAIL = `${ALL.slice(0, -1).map((s) => s.detail).join("; ")}; and ${ALL.at(-1)!.detail}`;
/** "Grade 10 Entrance English, with 20 full mock exams": the series added last. */
export const NEWEST_COURSE = [ALL.at(-1)!.name, ALL.at(-1)!.news].filter(Boolean).join(", ");

const WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
/** 10 -> "ten"; past twenty, the figure. */
export const numberWord = (n: number) => WORDS[n] ?? String(n);
export const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

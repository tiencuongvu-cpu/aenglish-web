/**
 * The start of a course, for the students of a class (Vu, 2 Jan 2027: "vào khóa nào thì nên có giới thiệu chương trình,
 * cách học, các nhắc nhở sử dụng tài khoản"). The page is /welcome/<class id>. English with Vietnamese underneath.
 * Numbers (weeks, classes, units, hours) come from the course catalogue; only the words special to a course are here.
 */
import { unitNosOf, unitPlanOf } from "./framework";
import type { RefLink } from "./program";

export type Bi = { en: string; vi: string };
export type Tip = { title: Bi; text: Bi; links?: RefLink[] };

/** What each course is for and how to study it well. One entry for every course in COURSES (checked by check-timetable.ts). */
export const COURSE_WELCOME: Record<string, { aim: string; tips: Tip[] }> = {
  A1: {
    aim: "Hiểu và dùng được những từ quen thuộc, những câu rất đơn giản về bản thân, gia đình và một ngày của bạn.",
    tips: [
      { title: { en: "Listen first, then say it aloud", vi: "Nghe trước, rồi nói to theo" }, text: { en: "Press Listen on every new word and sentence, then repeat it three times. Short and often is best: 20 minutes a day.", vi: "Bấm Listen ở mỗi từ, mỗi câu mới rồi nhắc lại ba lần. Học ít mà đều là tốt nhất: mỗi ngày 20 phút." } },
      { title: { en: "Learn whole sentences", vi: "Học cả câu, không học từ rời" }, text: { en: "Learn “I live in Hà Nội”, not only “live”. Change one word and you have a new sentence about you.", vi: "Hãy học “I live in Hà Nội”, đừng chỉ học “live”. Đổi một từ là bạn có ngay một câu mới về mình." } },
      { title: { en: "Mistakes are welcome", vi: "Đừng sợ sai" }, text: { en: "Speak in class even with two or three words. Your teacher helps you finish the sentence.", vi: "Cứ nói trong lớp, dù chỉ hai ba từ. Thầy cô sẽ giúp bạn nói trọn câu." } },
    ],
  },
  A2: {
    aim: "Xử lý được những tình huống hằng ngày: mua sắm, đi lại, kể chuyện đã qua, viết tin nhắn và email ngắn.",
    tips: [
      { title: { en: "Tell one small story a day", vi: "Mỗi ngày kể một chuyện nhỏ" }, text: { en: "Say or write three sentences about yesterday and three about tomorrow. This is the grammar of the whole level.", vi: "Nói hoặc viết ba câu về hôm qua và ba câu về ngày mai. Đó chính là ngữ pháp của cả trình độ này." } },
      { title: { en: "Listen twice", vi: "Nghe hai lần" }, text: { en: "First for the idea, without reading. Then read the script, and listen again for the words you missed.", vi: "Lần đầu nghe lấy ý, không nhìn chữ. Sau đó đọc lời bài nghe, rồi nghe lại để bắt những từ bị lỡ." } },
      { title: { en: "Write, check, write again", vi: "Viết, xem lại, viết lại" }, text: { en: "After each message or email, compare it with the model in the unit and correct two things.", vi: "Sau mỗi tin nhắn hay email, hãy so với bài mẫu trong bài học và sửa hai chỗ." } },
    ],
  },
  B1: {
    aim: "Theo được ý chính của những bài nói, bài đọc rõ ràng; nói và viết liền mạch về trải nghiệm, kế hoạch và ý kiến của mình.",
    tips: [
      { title: { en: "Always add a reason", vi: "Luôn thêm một lý do" }, text: { en: "Answer, say why, give an example. Three sentences instead of one is the step from A2 to B1.", vi: "Trả lời, nói vì sao, cho một ví dụ. Nói ba câu thay vì một câu chính là bước từ A2 lên B1." } },
      { title: { en: "Save words in pairs", vi: "Lưu từ theo cụm" }, text: { en: "Save “make a decision”, not “decision”. Use each new pair once in your homework that week.", vi: "Hãy lưu “make a decision”, đừng chỉ lưu “decision”. Dùng mỗi cụm mới một lần trong bài tập tuần đó." } },
      { title: { en: "Read one thing you like", vi: "Đọc một bài bạn thích" }, text: { en: "One News Lesson a week at your level. Guess a word first, then look it up.", vi: "Mỗi tuần một bài News Lesson đúng trình độ. Hãy đoán nghĩa từ trước rồi mới tra." }, links: [{ label: "News Lessons", href: "/library" }] },
    ],
  },
  B2: {
    aim: "Hiểu các bài nói và bài viết dài hơn, tranh luận có lý lẽ, viết bài rõ ràng và chi tiết; sẵn sàng bước vào IELTS.",
    tips: [
      { title: { en: "Argue both sides", vi: "Nói cả hai phía" }, text: { en: "For every unit question, say one reason for and one against, then your own view. You will need this in essays too.", vi: "Với mỗi câu hỏi của bài, hãy nêu một lý do ủng hộ, một lý do phản đối, rồi ý kiến của bạn. Viết luận cũng cần kỹ năng này." } },
      { title: { en: "Say it another way", vi: "Diễn đạt lại bằng cách khác" }, text: { en: "Take one sentence from the text each day and write it again with different words and grammar.", vi: "Mỗi ngày lấy một câu trong bài đọc và viết lại bằng từ và cấu trúc khác." } },
      { title: { en: "Start timing yourself", vi: "Bắt đầu bấm giờ" }, text: { en: "The IELTS tests and the Writing and Speaking practice in your plan are free. Do them against the clock.", vi: "Các bài thi IELTS và phần luyện Viết, Nói trong kế hoạch đều miễn phí. Hãy làm có bấm giờ." }, links: [{ label: "IELTS tests", href: "/tests" }] },
    ],
  },
  C1: {
    aim: "Dùng tiếng Anh linh hoạt trong học tập và công việc: theo các bài nói dài, đọc hiểu ẩn ý, viết bài chặt chẽ, tự nhiên.",
    tips: [
      { title: { en: "Look for what is not said", vi: "Tìm điều tác giả không nói thẳng" }, text: { en: "After each text, ask what the writer thinks and which words show it.", vi: "Sau mỗi bài đọc, hãy hỏi: tác giả nghĩ gì, và những từ nào cho thấy điều đó?" } },
      { title: { en: "Collect precise words", vi: "Gom những từ chính xác" }, text: { en: "Replace “good”, “bad” and “important” in your own writing. Check the collocation in the Vocabulary book.", vi: "Thay những từ như “good”, “bad”, “important” trong bài của bạn. Tra cách kết hợp từ trong sách Vocabulary." }, links: [{ label: "Vocabulary book", href: "/books/vocabulary" }] },
      { title: { en: "Record a two-minute talk", vi: "Ghi âm bài nói hai phút" }, text: { en: "Once a week, record, listen, then record again. The second try shows your progress.", vi: "Mỗi tuần một lần: ghi âm, nghe lại, rồi ghi lần nữa. Lần thứ hai cho bạn thấy tiến bộ." }, links: [{ label: "Speaking practice", href: "/speaking" }] },
    ],
  },
  C2: {
    aim: "Hiểu gần như mọi điều nghe và đọc được, diễn đạt tự nhiên, chính xác, đúng sắc thái trong cả những chủ đề khó.",
    tips: [
      { title: { en: "Study style, not only meaning", vi: "Học cả văn phong, không chỉ nghĩa" }, text: { en: "Notice how a good writer opens, links and ends. Borrow one pattern for your next text.", vi: "Để ý cách một người viết giỏi mở bài, nối ý và kết bài. Mượn một mẫu cho bài viết sau của bạn." } },
      { title: { en: "Edit yourself", vi: "Tự biên tập bài mình" }, text: { en: "Leave your text for a day, then cut ten words and make two sentences clearer.", vi: "Để bài viết qua một ngày, rồi cắt mười từ và sửa hai câu cho rõ hơn." } },
      { title: { en: "Mix registers on purpose", vi: "Chủ động đổi giọng văn" }, text: { en: "Say the same idea to a friend, a manager and an audience. That control is what C2 means.", vi: "Nói cùng một ý với bạn bè, với quản lý và trước khán giả. Làm chủ được điều đó chính là C2." } },
    ],
  },
  I5: {
    aim: "Hiểu từng phần của bài thi Academic IELTS, xây độ chính xác và vốn diễn đạt để đi từ khoảng Band 5 lên 6.5–7.0.",
    tips: [
      { title: { en: "Learn from every wrong answer", vi: "Học từ từng câu sai" }, text: { en: "After a Reading or Listening exercise, open the explanation and find the words in the text that give the answer.", vi: "Sau mỗi bài Đọc hoặc Nghe, hãy mở phần giải thích và tìm đúng những từ trong bài cho ra đáp án." } },
      { title: { en: "Accuracy before long words", vi: "Đúng trước, từ khó sau" }, text: { en: "In Writing, clear correct sentences lift you to Band 6.5 faster than rare vocabulary. Plan for five minutes first.", vi: "Trong bài Viết, câu rõ và đúng giúp bạn lên 6.5 nhanh hơn từ hiếm. Hãy dành năm phút lập dàn ý trước." }, links: [{ label: "Writing practice", href: "/writing" }] },
      { title: { en: "Speak every week", vi: "Tuần nào cũng nói" }, text: { en: "Record one Speaking answer, read the feedback, then answer the same question again.", vi: "Ghi âm một câu trả lời Speaking, đọc nhận xét, rồi trả lời lại chính câu đó." }, links: [{ label: "Speaking practice", href: "/speaking" }] },
    ],
  },
  I7: {
    aim: "Từ Band 7 chắc chắn lên khoảng Band 8: chính xác khi đọc và nghe, linh hoạt và làm chủ khi viết và nói.",
    tips: [
      { title: { en: "Find your pattern of mistakes", vi: "Tìm kiểu lỗi của riêng bạn" }, text: { en: "Keep a short list of the question types you lose marks on. Practise those first, not the ones you like.", vi: "Ghi lại những dạng câu hỏi hay mất điểm. Hãy luyện những dạng đó trước, đừng chỉ luyện dạng mình thích." }, links: [{ label: "My test results", href: "/tests/progress" }] },
      { title: { en: "Compare with Band 9 answers", vi: "So với bài Band 9" }, text: { en: "Write first. Then open the Band 9 answer and note two ways it is more precise than yours.", vi: "Hãy tự viết trước. Sau đó mở bài Band 9 và ghi lại hai chỗ bài đó chính xác hơn bài bạn." }, links: [{ label: "Writing practice", href: "/writing" }] },
      { title: { en: "Work under exam time", vi: "Luyện đúng giờ thi" }, text: { en: "Do each passage in 20 minutes and each Task 2 in 40, so the real test feels normal.", vi: "Làm mỗi bài đọc trong 20 phút, mỗi Task 2 trong 40 phút, để ngày thi thật thấy quen." } },
    ],
  },
  I8: {
    aim: "Từ khoảng Band 7.5 lên 8.5–9.0: diễn đạt tự nhiên, chính xác, tinh tế và gần như không còn lỗi lặp lại.",
    tips: [
      { title: { en: "Hunt the last few errors", vi: "Săn những lỗi cuối cùng" }, text: { en: "At this level two careless answers cost half a band. Check every wrong answer until you can explain it to a friend.", vi: "Ở mức này, sai hai câu vì vội cũng có thể mất nửa band. Xem lại từng câu sai cho tới khi giải thích được cho bạn mình." } },
      { title: { en: "Edit like an examiner", vi: "Sửa bài như giám khảo" }, text: { en: "Mark your own essay on the four criteria before you read the feedback, then compare.", vi: "Tự chấm bài viết theo bốn tiêu chí trước khi đọc nhận xét, rồi so sánh." }, links: [{ label: "The four criteria", href: "/writing/guide" }] },
      { title: { en: "Be natural, not rehearsed", vi: "Tự nhiên, đừng học thuộc" }, text: { en: "In Speaking, answer the question you hear with your own example. Memorised answers lower the mark.", vi: "Khi nói, hãy trả lời đúng câu vừa nghe bằng ví dụ của chính bạn. Câu học thuộc làm điểm thấp đi." }, links: [{ label: "Speaking mock test", href: "/speaking/mock" }] },
    ],
  },
  G9: {
    aim: "Nắm 12 chủ đề và ngữ pháp Tiếng Anh 9, làm chắc từng phần của đề thi vào lớp 10 Hà Nội, lấp lỗ hổng từ lớp 6 đến lớp 8, hướng tới 9 điểm trở lên.",
    tips: [
      { title: { en: "Know the paper", vi: "Thuộc cấu trúc đề" }, text: { en: "40 questions in 60 minutes: about one and a half minutes each. The Starter unit shows every part, so begin there.", vi: "40 câu trong 60 phút: khoảng một phút rưỡi mỗi câu. Bài khởi động giới thiệu từng phần của đề, hãy bắt đầu từ đó." } },
      { title: { en: "Keep a notebook of mistakes", vi: "Giữ một cuốn sổ lỗi sai" }, text: { en: "Write the question, the right answer and why. Read it again before every mock exam.", vi: "Ghi câu hỏi, đáp án đúng và lý do. Đọc lại trước mỗi đề thi thử." } },
      { title: { en: "Do mocks like the real day", vi: "Thi thử như thi thật" }, text: { en: "One sitting, 60 minutes, no dictionary. Then read the explanation of every question you were not sure about.", vi: "Làm một mạch 60 phút, không tra từ điển. Sau đó đọc giải thích của mọi câu bạn còn phân vân." } },
    ],
  },
};

/** What a student sets up once. Each step ticks itself from saved work; nothing new is stored. */
export type StartFacts = {
  email: boolean;
  /** null: not asked of this student. */
  details: boolean | null;
  levelCheck: boolean;
  words: number;
  handedIn: number;
  /** Slugs of the lessons with a saved result. */
  lessons: string[];
};
export type StartStep = { id: string; done: boolean; title: Bi; why: Bi; href: string; link: string };

/** The unit a course opens with: the Starter unit, or Unit 1. */
const firstNo = (level: string) => (unitPlanOf(level, 0) ? 0 : unitNosOf(level)[0]);
const firstCode = (level: string) => `${level}-${String(firstNo(level)).padStart(2, "0")}`;
/** The saved results that tick the "Before class" step. */
export const firstSlugs = (level: string) => [`course-${firstCode(level).toLowerCase()}-prep`, `course-${firstCode(level).toLowerCase()}`];

export function startSteps(level: string, f: StartFacts): StartStep[] {
  const no = firstNo(level);
  const code = firstCode(level);
  const at = `/course/${level.toLowerCase()}/${code.toLowerCase()}`;
  const first = firstSlugs(level);
  return [
    { id: "email", done: f.email, title: { en: "Add an email you read", vi: "Thêm email bạn hay đọc" }, why: { en: "New tasks, reminders and your teacher's feedback come here.", vi: "Bài mới, lời nhắc và nhận xét của thầy cô sẽ gửi tới đây." }, href: "/account", link: "My account" },
    ...(f.details === null ? [] : [{ id: "details", done: f.details, title: { en: "Fill in your date of birth and parent details", vi: "Điền ngày sinh và thông tin phụ huynh" }, why: { en: "Needed once. Lesson pages and class homework open after this; parent details are only for students under 18.", vi: "Chỉ điền một lần. Trang buổi học và bài tập của lớp mở ra sau bước này; thông tin phụ huynh chỉ cần khi bạn dưới 18 tuổi." }, href: "/student?details=1#parent-details", link: "Fill in the form" }]),
    { id: "level", done: f.levelCheck, title: { en: "Take the free level check", vi: "Làm bài kiểm tra trình độ miễn phí" }, why: { en: "It shows where you start, so you can see how far you have come at the end.", vi: "Bài này cho biết điểm xuất phát, để cuối khóa bạn thấy mình đã tiến xa tới đâu." }, href: "/level-test", link: "Level check" },
    { id: "prep", done: f.lessons.some((s) => first.includes(s)), title: { en: "Do the first “Before class” page", vi: "Làm trang “Before class” đầu tiên" }, why: { en: "30 minutes with the words and the text, and the first lesson feels easy.", vi: "30 phút làm quen với từ vựng và bài đọc, buổi học đầu sẽ nhẹ nhàng hơn nhiều." }, href: `${at}-prep`, link: "Before class" },
    { id: "words", done: f.words >= 5, title: { en: "Save your first five words", vi: "Lưu năm từ đầu tiên" }, why: { en: "My words brings each one back on the right day, so you don't forget it.", vi: "My words nhắc lại từng từ đúng ngày cần ôn, nên bạn không quên." }, href: "/student/words", link: "My words" },
    { id: "homework", done: f.handedIn > 0, title: { en: "Hand in your first homework", vi: "Nộp bài tập đầu tiên" }, why: { en: "Press Check after each exercise: it marks itself and goes to your teacher.", vi: "Bấm Check sau mỗi bài: bài tự chấm và tự gửi tới thầy cô." }, href: at, link: unitPlanOf(level, no)?.title ?? code },
  ];
}

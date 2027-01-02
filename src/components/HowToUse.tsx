/**
 * A short "how to use Aenglish" guide for each role, shown on that role's dashboard
 * (Vu, 15 Dec 2026; updated 17 Dec 2026 with online lessons, assessment forms, class teams and study tips).
 * Closed by default so it never gets in the way; tap to open, tap again to close.
 * Students and parents read it in English with Vietnamese underneath (Vu, 17 Dec 2026).
 */
import Link from "next/link";
import { COURSES } from "@/lib/course/catalogue";
import { andList, COURSES_TEXT, numberWord, SERIES } from "@/lib/course/series";

/** These follow the one list of courses (series.ts), so a new course appears in every guide by itself. */
const COUNT = numberWord(COURSES.length);
const BOOKS = andList(SERIES.map((s) => s.books));
const BOOKS_VI = andList(SERIES.map((s) => s.booksVi), "và");
const COURSES_VI = SERIES.map((s) => s.tag).join(", ");

export type GuideRole = "student" | "teacher" | "admin" | "parent";

type Step = { title: string; text: string; vi?: { title: string; text: string }; href?: string; link?: string };
type Guide = { title: string; titleVi?: string; intro: string; introVi?: string; steps: Step[] };

/** Steps every student sees, free or in a course. */
const STUDENT_PRACTICE: Step[] = [
  {
    title: "Practise IELTS Writing and Speaking",
    text: "Learn each task in free IELTS practice, then write or speak your answer and get a band score with clear steps to Band 9 in about a minute.",
    vi: { title: "Luyện Viết và Nói IELTS", text: "Học từng dạng bài trong phần luyện IELTS miễn phí, rồi viết hoặc nói câu trả lời và nhận điểm band cùng các bước cụ thể để lên Band 9, chỉ trong khoảng một phút." },
    href: "/ielts",
    link: "IELTS practice",
  },
  {
    title: "Take Reading and Listening tests",
    text: "Full Academic IELTS tests that run like the real computer test, with instant scores and an explanation for every answer. When you are ready, try a full mock test of all four skills.",
    vi: { title: "Làm bài thi Đọc và Nghe", text: "Đề Academic IELTS đầy đủ, chạy như bài thi thật trên máy tính, có điểm ngay và giải thích cho từng đáp án. Khi đã sẵn sàng, hãy làm một bài thi thử đủ bốn kỹ năng." },
    href: "/tests",
    link: "IELTS tests",
  },
  {
    title: "Read the study tips",
    text: "Short, clear tips for each skill and each question type, with worked examples in the style of the real test. Filter by skill, course or question type.",
    vi: { title: "Đọc mẹo học tập", text: "Các mẹo ngắn, rõ ràng cho từng kỹ năng và từng dạng câu hỏi, có ví dụ giải mẫu theo kiểu đề thi thật. Lọc theo kỹ năng, khóa học hoặc dạng câu hỏi." },
    href: "/tips",
    link: "Study tips",
  },
  {
    title: "Learn with News Lessons and books",
    text: `Two new News Lessons every week, plus ${BOOKS}, online and as PDFs.`,
    vi: { title: "Học với News Lessons và sách", text: `Mỗi tuần có hai bài News Lessons mới, cùng ${BOOKS_VI}, đọc trên web hoặc tải PDF.` },
    href: "/books",
    link: "Books",
  },
  {
    title: "Keep your streak and earn points",
    text: "Study a little every day. Every study day, lesson, essay, test and homework task earns Aenglish points: 100 points = 1% off a course, up to 20%.",
    vi: { title: "Giữ chuỗi ngày học và tích điểm", text: "Mỗi ngày học một chút. Mỗi ngày học, bài học, bài viết, bài thi và bài tập về nhà đều được cộng điểm Aenglish: 100 điểm = giảm 1% học phí, tối đa 20%." },
    href: "/points",
    link: "How points work",
  },
  {
    title: "Put the app on your phone or computer",
    text: "The free Aenglish app opens straight on this dashboard. It works on Android, iPhone, iPad, Mac and Windows, with the same account.",
    vi: { title: "Cài app lên điện thoại hoặc máy tính", text: "App Aenglish miễn phí, mở thẳng vào trang này. App dùng được trên Android, iPhone, iPad, Mac và Windows, với cùng một tài khoản." },
    href: "/get-app",
    link: "Download the app",
  },
];

const STUDENT_CLASS: Step[] = [
  {
    title: "Do your teacher's tasks first",
    text: "Tasks and today's homework are in the Overview and under My tasks, with their deadlines. Open one, do it and hand it in on time.",
    vi: { title: "Làm bài giáo viên giao trước", text: "Bài giáo viên giao và bài tập về nhà hôm nay nằm ở đầu trang, kèm hạn nộp. Mở bài, làm và nộp đúng hạn." },
    href: "#tasks",
    link: "See my tasks",
  },
  {
    title: "Join your class",
    text: "Your next lesson shows its date and time. If your teacher made a timetable, the Timetable tab has every lesson with its homework, the book pages to read and more practice, and Day by day says what to do each day. For an online lesson, the Join class button opens shortly before the start and marks you present. After class, the lesson page keeps the teacher's notes and files.",
    vi: { title: "Vào lớp học", text: "Buổi học tiếp theo hiện ngày và giờ học. Nếu giáo viên đã lập lịch, mục Timetable có đủ các buổi học, kèm bài về nhà, phần cần đọc trong sách và bài luyện thêm; mục Day by day ghi rõ việc của từng ngày. Với buổi học trực tuyến, nút Join class mở ngay trước giờ học và tự ghi bạn có mặt. Sau buổi học, trang buổi học lưu ghi chú và tài liệu của giáo viên." },
    href: "#today",
    link: "My next lesson",
  },
  {
    title: "Open your course",
    text: "My courses shows each course you study, with its start page (the programme and how to study it), units done and today's homework. In more than one course? Everything is shown together; tap a course name to see only that course.",
    vi: { title: "Mở khóa học của bạn", text: "Mục My courses hiện từng khóa bạn đang học, số bài đã xong và bài tập hôm nay. Nếu học nhiều khóa, mọi thứ được gộp chung; bấm tên khóa để chỉ xem khóa đó." },
    href: "#my-courses",
    link: "My courses",
  },
  {
    title: "Read your feedback and assessments",
    text: "Every piece of work you hand in is saved in My work, with its score and comments. Your teacher's assessments after lessons and units appear on this page, so you always know what to work on next.",
    vi: { title: "Xem nhận xét và đánh giá", text: "Mọi bài bạn đã nộp được lưu trong My work, kèm điểm và nhận xét. Đánh giá của giáo viên sau các buổi học và mỗi bài lớn hiện trên trang này, để bạn luôn biết cần cố gắng gì tiếp theo." },
    href: "/student/work",
    link: "My work",
  },
];

const STUDENT_FREE: Step[] = [
  {
    title: "Find your level",
    text: "Take the free level check (Core English A1 to C2, or Academic IELTS). You get a full report at once and the course that fits you.",
    vi: { title: "Tìm trình độ của bạn", text: "Làm bài kiểm tra trình độ miễn phí (Core English A1 đến C2, hoặc Academic IELTS). Bạn nhận ngay báo cáo đầy đủ và khóa học phù hợp." },
    href: "/level-test",
    link: "Level check",
  },
  {
    title: "Start with what's new for you",
    text: "New News Lessons and lessons picked for your level appear on this page. Each one you finish earns points.",
    vi: { title: "Bắt đầu với bài mới dành cho bạn", text: "Các bài News Lessons mới và bài học hợp với trình độ của bạn hiện trên trang này. Hoàn thành mỗi bài đều được cộng điểm." },
  },
  {
    title: "Join a class or a course",
    text: `Got a class code from a teacher? Enter it under Join a class. To study a full course with a teacher, choose one of the ${COUNT} courses (${COURSES_TEXT}) and register.`,
    vi: { title: "Vào lớp hoặc đăng ký khóa học", text: `Có mã lớp từ giáo viên? Nhập mã ở mục Join a class. Muốn học trọn một khóa với giáo viên, hãy chọn một trong ${COURSES.length} khóa học (${COURSES_VI}) và đăng ký.` },
    href: "/courses",
    link: "Courses",
  },
];

const GUIDES: Record<GuideRole, Guide> = {
  student: {
    title: "How to use Aenglish: a 2-minute guide",
    titleVi: "Hướng dẫn dùng Aenglish trong 2 phút",
    intro: "Your dashboard has four parts: Today (tasks, lessons, homework and fees), Practice, Progress and My work.",
    introVi: "Trang của bạn có bốn phần: Today (bài được giao, buổi học, bài tập về nhà và học phí), Practice (luyện tập), Progress (tiến bộ) và My work (bài đã làm).",
    steps: [...STUDENT_CLASS, ...STUDENT_PRACTICE],
  },
  teacher: {
    title: "How to use Aenglish: a 2-minute guide for teachers",
    intro: "You teach the classes the school gives you, as lead teacher or teaching assistant. Here is the usual week.",
    steps: [
      { title: "Open a class", text: "Each card in the class list opens the class page: students, the join code, the class team, the timetable, tasks, results and the course materials.", href: "#classes", link: "My classes" },
      { title: "Know your role", text: "Lead teachers do everything in the class. Teaching assistants see the materials and students, take attendance, write lesson notes and mark work, but can't change the course, timetable, tasks, students or fees. Your role shows on each class." },
      { title: "Make the timetable once", text: "Open a class, then Timetable > Make the timetable. Choose the first day and the class days: every lesson of the course gets a date, public holidays stay free, and the homework is set between your classes. If a class is called off, press No class this day and the rest moves on. Students also get a plan for every day and a start page for their course. It is optional.", href: "/teacher/timetable", link: "My timetable" },
      { title: "Teach each lesson from its page", text: "Every lesson on the timetable has a page with the course lesson it covers: aims, materials, the full lesson plan and the homework. For an online lesson, paste the Google Meet or Zoom link; students join from Aenglish and are marked present." },
      { title: "Write notes and add files", text: "On the lesson page, write notes with the note tool (headings, lists, links) and upload outside notes, slides or worksheets. Students in the class see what you publish, lesson after lesson." },
      { title: "Take attendance and fill in assessments", text: "Correct attendance on the lesson page. Then fill in the ready-made assessment form for the lesson or unit: tap Met for everyone, change the few who differ, add a line and save once for the whole class. Students and parents see it.", href: "#classes", link: "My classes" },
      { title: "Set tasks and mark", text: "Set a whole course's homework or a single task with a deadline. IELTS Writing and Speaking are marked at once by a panel of AI examiners (your check is asked for when they disagree); open a student's work to add your comments and honour great work in the Hall of Fame." },
      { title: "Prepare with teaching resources", text: "Your teacher's books, lesson plans, answer keys, homework books and course schedules, to read online or download, with your own courses first.", href: "/teacher/resources", link: "Teaching resources" },
      { title: "Follow each student", text: "A student's page shows their progress, an AI summary you can edit, your notes, points you can give, and a private link to share with parents." },
      { title: "Fees and your pay", text: "Your Fees page shows bills in your classes and your pay. When a class has more than one teacher, cô An sets each teacher's share.", href: "/teacher/fees", link: "Fees and pay" },
      { title: "Share the app", text: "The free Aenglish app opens straight on the dashboard, on Android, iPhone, iPad, Mac and Windows. Send your students the link to the download page.", href: "/get-app", link: "Download the app" },
    ],
  },
  admin: {
    title: "How to use Aenglish: a 2-minute guide for the admin",
    intro: "The menu on the left has everything. These are the jobs that matter most each week. Classes you teach yourself are under My classes, with the same tools as every teacher.",
    steps: [
      { title: "Approve new people", text: "New students and teachers wait in People until you approve them. Put students in a class or approve them as free learners; read a teacher's CV before you approve them.", href: "/admin/people", link: "People" },
      { title: "Run the classes and their teams", text: `Create classes for one of the ${COUNT} courses (or Other class). Add lead teachers and teaching assistants from the teacher pool, yourself included, and set each one's share of the class pay (together up to 100%).`, href: "/admin/classes", link: "Classes" },
      { title: "Teach your own classes", text: "Add yourself to a class as lead teacher. My classes then shows it with the lesson pages, attendance, notes, assessment forms and homework, exactly like the other teachers.", href: "/teacher", link: "My classes" },
      { title: "Keep the school directory", text: "Every teacher, student and parent in one list, always up to date: classes, attendance, homework, latest marks and assessments, fees. Filter it and download it for Excel.", href: "/admin/directory", link: "School directory" },
      { title: "Publish lessons and tips", text: "Check teachers' drafts and publish them, make a News Lesson with AI, or write a study tip with the AI writer. Nothing is published without you.", href: "/admin/posts", link: "Posts & lessons" },
      { title: "Follow fees, revenue and pay", text: "Money received by month and quarter, what is owed and overdue by class, teacher and student, discounts, and teacher pay. AI reminder drafts and a CSV download too.", href: "/admin/fees", link: "Fees" },
      { title: "Watch progress", text: "Student progress shows who is studying and who is falling behind; the directory adds each student's latest assessment.", href: "/admin/progress", link: "Student progress" },
      { title: "Answer messages and registrations", text: "Contact requests arrive in Messages and course registrations in Registrations.", href: "/admin/messages", link: "Messages" },
      { title: "Keep the site right", text: "Change site text, course prices and offers without code, send email notices, and check the daily backups.", href: "/admin/site", link: "Site text" },
    ],
  },
  parent: {
    title: "How to read this report",
    titleVi: "Cách đọc báo cáo này",
    intro: "This private page shows how your child is studying at Aenglish. It updates by itself.",
    introVi: "Trang riêng này cho biết con bạn đang học ở Aenglish như thế nào. Trang tự cập nhật.",
    steps: [
      {
        title: "Study this week",
        text: "How many days your child studied and how close they are to the weekly goal.",
        vi: { title: "Học tập tuần này", text: "Số ngày con đã học và con đã gần đạt mục tiêu của tuần đến đâu." },
      },
      {
        title: "Courses and lessons",
        text: "Each class, the course your child studies in it, and whether they came to each lesson.",
        vi: { title: "Khóa học và buổi học", text: "Từng lớp, khóa học con đang theo trong lớp đó, và con có đi học từng buổi hay không." },
      },
      {
        title: "Tasks and scores",
        text: "The teacher's tasks, whether they were handed in on time, and the scores.",
        vi: { title: "Bài được giao và điểm", text: "Các bài giáo viên giao, con có nộp đúng hạn không, và điểm của từng bài." },
      },
      {
        title: "The teacher's assessments and notes",
        text: "After lessons and units, the teacher rates what your child can do against the course aims and gives praise and advice. Talk about them with your child; small praise at home helps a lot.",
        vi: { title: "Đánh giá và nhận xét của giáo viên", text: "Sau các buổi học và mỗi bài lớn, giáo viên đánh giá những gì con làm được so với mục tiêu khóa học, kèm lời khen và lời khuyên. Hãy trò chuyện với con về những điều này; một lời khen nhỏ ở nhà cũng giúp con rất nhiều." },
      },
      {
        title: "Fees",
        text: "If a fee is due, this page shows how much, by when, and how to pay.",
        vi: { title: "Học phí", text: "Nếu có khoản học phí cần đóng, trang này cho biết số tiền, hạn đóng và cách đóng." },
      },
      {
        title: "Questions?",
        text: "Contact the school any time.",
        vi: { title: "Cần hỏi thêm?", text: "Bạn có thể liên hệ nhà trường bất cứ lúc nào." },
        href: "/contact",
        link: "Contact Aenglish",
      },
    ],
  },
};

/** The student guide depends on whether they have a class: a free learner gets the free path instead of class steps. */
function guideFor(role: GuideRole, free: boolean): Guide {
  if (role !== "student" || !free) return GUIDES[role];
  return {
    ...GUIDES.student,
    intro: "Everything free on Aenglish is open to you: News Lessons, IELTS practice and tests, study tips, the books and the games.",
    introVi: "Mọi phần miễn phí trên Aenglish đều mở cho bạn: News Lessons, luyện và thi thử IELTS, mẹo học tập, sách và trò chơi.",
    steps: [...STUDENT_FREE, ...STUDENT_PRACTICE],
  };
}

export default function HowToUse({ role, open = false, free = false }: { role: GuideRole; open?: boolean; free?: boolean }) {
  const g = guideFor(role, free);
  return (
    <details className="card group" open={open} data-guide={role}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold">
        <span className="flex items-center gap-2">
          <span aria-hidden="true">🧭</span>
          <span>
            {g.title}
            {g.titleVi && <span lang="vi" className="block text-sm font-semibold text-mute">{g.titleVi}</span>}
          </span>
        </span>
        <span className="text-sm font-semibold text-brand-600 group-open:hidden">Show</span>
        <span className="hidden text-sm font-semibold text-brand-600 group-open:inline">Hide</span>
      </summary>
      <p className="mt-3 text-ink-2">{g.intro}</p>
      {g.introVi && <p lang="vi" className="mt-1 text-sm text-mute">{g.introVi}</p>}
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {g.steps.map((s, i) => (
          <li key={i} className="flex gap-3 rounded-2xl bg-paper-2 p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tang-500 text-sm font-extrabold text-ink">{i + 1}</span>
            <div className="min-w-0 text-[15px] leading-6">
              <p className="font-bold">{s.title}</p>
              <p className="mt-1 text-ink-2">{s.text}</p>
              {s.vi && (
                <div lang="vi" className="mt-2 border-t border-line pt-2 text-sm leading-6 text-mute">
                  <p className="font-semibold text-ink-2">{s.vi.title}</p>
                  <p>{s.vi.text}</p>
                </div>
              )}
              {s.href && s.link && (
                <Link href={s.href} className="mt-1 inline-block font-semibold text-brand-600 hover:underline">
                  {s.link} →
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </details>
  );
}

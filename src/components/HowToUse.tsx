/**
 * A short "how to use Aenglish" guide for each role, shown at the top of that role's dashboard
 * (Vu, 15 Dec 2026). Closed by default so it never gets in the way; open on pages for newcomers.
 */
import Link from "next/link";

export type GuideRole = "student" | "teacher" | "admin" | "parent";

type Step = { title: string; text: string; href?: string; link?: string };

const GUIDES: Record<GuideRole, { title: string; intro: string; steps: Step[] }> = {
  student: {
    title: "How to use Aenglish: a 2-minute guide for students",
    intro: "Your dashboard has four parts: Today (tasks, homework and fees), Practice, Progress and My work.",
    steps: [
      { title: "Do your teacher's tasks first", text: "Tasks from your teacher are at the top of this page, with their deadlines. Open one, do it and hand it in before the deadline.", href: "#tasks", link: "See my tasks" },
      { title: "Open your course", text: "My courses shows each course you study through your classes, with units done and today's homework. In more than one course? Everything is shown together; tap a course name to see only that course.", href: "#my-courses", link: "My courses" },
      { title: "Read your feedback", text: "Every piece of work you hand in, with its score and your teacher's or the AI examiner's comments, is saved in My work. Open it any time to learn from your mistakes.", href: "/student/work", link: "My work" },
      { title: "Practise IELTS Writing and Speaking", text: "Learn each task in free IELTS practice, then write or speak your answer and get a band score with clear steps to Band 9 in about a minute.", href: "/ielts", link: "IELTS practice" },
      { title: "Take Reading and Listening tests", text: "Full Academic tests with instant scores and an explanation for every answer. When you are ready, try a full mock test of all four skills.", href: "/tests", link: "IELTS tests" },
      { title: "Learn with News Lessons and books", text: "Two new News Lessons every week, the Core English course from A1 to C2 and the Academic IELTS books.", href: "/books", link: "Books" },
      { title: "Keep your streak", text: "Study a little every day. Your weekly goal, streak and study plan are in Progress. Keep your email up to date in your account so you get your teacher's tasks.", href: "/student/plan", link: "My study plan" },
      { title: "Earn Aenglish points", text: "Every study day, lesson, essay, test and homework task earns points. 100 points = 1% off a course, up to 20%. Use them on an unpaid course bill under Fees in Today.", href: "/points", link: "How points work" },
    ],
  },
  teacher: {
    title: "How to use Aenglish: a 2-minute guide for teachers",
    intro: "You manage the classes you are given. Here is the usual week.",
    steps: [
      { title: "Open a class", text: "Each class card below opens the class page: students, the join code, tasks, timetable and results.", href: "#classes", link: "My classes" },
      { title: "Create a class for a course", text: "When you create a class, pick its course: one of the six Core English courses (A1 to C2), one of the three Academic IELTS courses, or Other class for extra practice. The school confirms the course, then every student you add opens exactly that course." },
      { title: "Add students", text: "Give students the class join code, or create accounts with a username for them on the class page." },
      { title: "Set tasks with a deadline", text: "On the class page, set a lesson, an upload task or an IELTS Writing or Speaking question. Students see it at the top of their dashboard and get an email." },
      { title: "Mark and give feedback", text: "IELTS tasks are marked by the AI examiner straight away. Open a student's work to add your own comments, highlight their essay and honour great work in the Hall of Fame." },
      { title: "Follow each student", text: "A student's page shows their progress, an AI summary you can edit, your notes, and a private link to share with parents." },
      { title: "Keep track of fees", text: "In a class's Fees part, set the class fee plan (with the course price and early-bird offer) and discounts, create bills, record payments (part payments too) and let AI draft a polite reminder that you send yourself. Students and parents see their bills by themselves. Your Fees page also shows your pay.", href: "/teacher/fees", link: "Fees in my classes" },
      { title: "Reward effort with points", text: "On a student's page, give up to 100 Aenglish points for great work, effort or helping others. Points turn into money off the student's next course.", href: "/points", link: "How points work" },
      { title: "Plan lessons and attendance", text: "Use the class timetable to plan sessions and take attendance. You can also write posts; the admin publishes them.", href: "/teacher/posts", link: "My posts" },
    ],
  },
  admin: {
    title: "How to use Aenglish: a 2-minute guide for the admin",
    intro: "The menu on the left has everything. These are the jobs that matter most each week.",
    steps: [
      { title: "Approve new people", text: "New students and teachers wait in People until you approve them, put students in a class and set teachers' classes.", href: "/admin/people", link: "People" },
      { title: "Run the classes", text: "Create classes for one of the nine courses (or Other class), give them teachers, and confirm the course a teacher chose for a new class. Students open exactly their class's course.", href: "/admin/classes", link: "Classes" },
      { title: "Publish lessons", text: "Check teachers' drafts and publish them, or make a new lesson with AI. Nothing is published without you.", href: "/admin/posts", link: "Posts & lessons" },
      { title: "Watch progress", text: "Student progress shows who is studying and who is falling behind.", href: "/admin/progress", link: "Student progress" },
      { title: "Follow fees, revenue and teacher pay", text: "Fees shows money received by month and quarter, what is still owed and overdue by class, teacher and student, early-bird and points discounts, and teacher pay (set each class's teacher share, then record what you paid). AI reminder drafts and a CSV download for Excel too.", href: "/admin/fees", link: "Fees" },
      { title: "Answer messages", text: "Contact and trial requests from the website arrive in Messages.", href: "/admin/messages", link: "Messages" },
      { title: "Keep the site right", text: "Change site text without code, and use the AI marking check to see how close the AI examiner is to real bands.", href: "/admin/site", link: "Site text" },
    ],
  },
  parent: {
    title: "How to read this report",
    intro: "This private page shows how your child is studying at Aenglish. It updates by itself.",
    steps: [
      { title: "Study this week", text: "How many days your child studied and how close they are to the weekly goal." },
      { title: "Courses", text: "The top of the page names each class and the course your child studies in it." },
      { title: "Tasks and scores", text: "The teacher's tasks, whether they were handed in on time, and the scores." },
      { title: "Teacher's notes", text: "Praise and advice from the teacher. Talk about them with your child; small praise at home helps a lot." },
      { title: "Fees", text: "If a fee is due, this page shows how much, by when, and how to pay." },
      { title: "Questions?", text: "Contact the school any time.", href: "/contact", link: "Contact Aenglish" },
    ],
  },
};

export default function HowToUse({ role, open = false }: { role: GuideRole; open?: boolean }) {
  const g = GUIDES[role];
  return (
    <details className="card group" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold">
        <span className="flex items-center gap-2">
          <span aria-hidden="true">🧭</span>
          {g.title}
        </span>
        <span className="text-sm font-semibold text-brand-600 group-open:hidden">Show</span>
        <span className="hidden text-sm font-semibold text-brand-600 group-open:inline">Hide</span>
      </summary>
      <p className="mt-3 text-ink-2">{g.intro}</p>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {g.steps.map((s, i) => (
          <li key={i} className="flex gap-3 rounded-2xl bg-paper-2 p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tang-500 text-sm font-extrabold text-ink">{i + 1}</span>
            <div className="text-[15px] leading-6">
              <p className="font-bold">{s.title}</p>
              <p className="mt-1 text-ink-2">{s.text}</p>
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

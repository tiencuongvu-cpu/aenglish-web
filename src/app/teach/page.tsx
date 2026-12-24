import Link from "next/link";
import { redirect } from "next/navigation";
import AuthPanel from "@/components/AuthPanel";
import Logo from "@/components/Logo";
import { getSessionProfile, homeFor } from "@/lib/auth";
import { COURSES } from "@/lib/course/catalogue";
import { testCounts } from "@/lib/ielts-tests/ready";

export const metadata = {
  title: "Teach with us",
  description: "Teach on Aenglish: ready-made courses and materials from A1 to IELTS Band 8+, creative lessons, simple class management and pay worked out for you.",
};

export default async function TeachPage() {
  const { profile } = await getSessionProfile();
  if (profile) redirect(homeFor(profile));
  const counts = testCounts();
  const ielts = COURSES.filter((c) => c.series === "ielts").length;

  const offers: { icon: string; title: string; text: string }[] = [
    {
      icon: "📚",
      title: "Materials ready to teach",
      text: `${COURSES.length} full courses (Core English A1 to C2, ${ielts} Academic IELTS courses and Grade 10 Entrance English) with units, books and homework books, two new News Lessons every week, ${counts.reading} Reading and ${counts.listening} Listening tests and a growing set of full mock tests, with every answer explained.`,
    },
    {
      icon: "✨",
      title: "Creative, modern lessons",
      text: "Lessons built on real news and IELTS themes, natural audio, a speaking game, a Hall of Fame and points that keep students coming back.",
    },
    {
      icon: "🗂️",
      title: "Easy class management",
      text: "Open a class, share a join code, set a whole course's homework in one go or pick tasks from the teaching bank. Work is handed in, dated and tracked for you.",
    },
    {
      icon: "✍️",
      title: "Marking that saves hours",
      text: "Reading, Listening and quizzes mark themselves. Writing and Speaking get an AI first mark that you check and change, plus a comment bank and monthly reports for parents.",
    },
    {
      icon: "🎓",
      title: "Students at every level",
      text: "Learners come to Aenglish for free practice, level checks and courses, from their first words to IELTS Band 8+. Cô An places them in classes that match their level.",
    },
    {
      icon: "💰",
      title: "Earn from every class",
      text: "Your share of each class's fees is agreed with cô An. Fees, what you have earned and what has been paid are worked out for you and shown on your dashboard.",
    },
  ];

  return (
    <main className="min-h-screen">
      <section className="border-b-2 border-line bg-lilac-300 text-ink">
        <div className="container-x py-10 sm:py-14">
          <Link href="/" className="inline-block rounded-2xl bg-paper px-3 py-2" aria-label="Aenglish home">
            <Logo />
          </Link>
          <p className="eyebrow mt-8">For teachers</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl">
            Teach with Aenglish. We prepare the materials, you do the teaching.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink/80">
            Aenglish gives teachers a complete platform: academic materials ready for class, creative courses and simple tools to run classes, mark work and follow every student. You spend your time teaching, and you earn from every class you run.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((o) => (
              <li key={o.title} className="card bg-paper p-5" data-teach-offer>
                <p className="text-2xl" aria-hidden="true">
                  {o.icon}
                </p>
                <p className="mt-2 font-display text-lg font-bold">{o.title}</p>
                <p className="mt-1 text-sm text-ink/80">{o.text}</p>
              </li>
            ))}
          </ul>
          <ol className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <li>1. Apply below</li>
            <li>2. Cô An reviews your application</li>
            <li>3. Open your classes and start teaching</li>
          </ol>
        </div>
      </section>

      <section className="container-x grid gap-10 py-12 lg:grid-cols-2">
        <div className="max-w-md">
          <h2 className="font-display text-4xl font-bold tracking-tight">Apply to teach</h2>
          <p className="mt-3 text-mute">
            Create your teacher account. Cô An reviews each application, and once you are approved your teacher dashboard opens with your classes, the teaching bank and the books for the courses you teach.
          </p>
          <p className="mt-4 text-sm text-mute">
            Questions first? <Link href="/contact" className="font-bold underline">Send us a message</Link>. Want to see the materials?{" "}
            <Link href="/courses" className="font-bold underline">Browse the courses</Link> or <Link href="/books" className="font-bold underline">the books</Link>.
          </p>
        </div>
        <div className="w-full max-w-md">
          <AuthPanel role="teacher" />
        </div>
      </section>
    </main>
  );
}

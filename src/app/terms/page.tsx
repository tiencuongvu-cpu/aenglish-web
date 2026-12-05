import PolicyPage from "@/components/PolicyPage";

export const metadata = { title: "Terms of use", description: "The simple rules for using the An English website and classes." };

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Terms of use"
      title="The simple rules for using An English"
      intro="By creating an account or joining a class, you agree to these rules. They are short, so please read them."
      updated="5 December 2026"
      sections={[
        {
          id: "accounts",
          title: "Your account",
          body: (
            <ul>
              <li>Use your real name, so your teacher knows who you are.</li>
              <li>Keep your password private. If you think someone knows it, ask your teacher to reset it.</li>
              <li>One account per person. Students under 18 need a parent&apos;s permission.</li>
            </ul>
          ),
        },
        {
          id: "behaviour",
          title: "Be kind and honest",
          body: (
            <ul>
              <li>Hand in your own work. You can use dictionaries and notes, but do not copy answers or hand in text written by someone else (or by AI) as your own.</li>
              <li>Be respectful to classmates and teachers in every message and recording.</li>
              <li>Do not upload anything illegal, harmful or that belongs to someone else.</li>
            </ul>
          ),
        },
        {
          id: "content",
          title: "Lessons and your work",
          body: (
            <>
              <p>Our lessons, quizzes and posts are written by An English teachers. You may use them for your own study, but please do not copy or sell them.</p>
              <p>The work you hand in stays yours. You allow your teacher to read, mark and comment on it. We only show it publicly (for example in the Hall of Fame) if you agree.</p>
            </>
          ),
        },
        {
          id: "teachers",
          title: "For teachers",
          body: <p>Teacher accounts are checked by the admin before they can create classes. Teachers keep student information private, use it only to teach, and follow these rules when writing posts. The admin can pause a teacher account that breaks them.</p>,
        },
        {
          id: "fees",
          title: "Courses and fees",
          body: <p>The price, timetable and refund rules for each course are agreed with you before the course starts. Free lessons and the level check on this website are always free.</p>,
        },
        {
          id: "exams",
          title: "About exams",
          body: <p>An English is an independent school, not an official Cambridge English or IELTS test centre. Our practice tasks follow the style of these exams, but we cannot promise a particular exam result.</p>,
        },
        {
          id: "changes",
          title: "Changes to these rules",
          body: <p>If we change these rules, we will update this page and the date at the top. For big changes, we will tell students and teachers on their dashboard.</p>,
        },
      ]}
    />
  );
}

import PolicyPage from "@/components/PolicyPage";

export const metadata = { title: "Privacy", description: "What information Aenglish keeps about you, why, and who can see it." };

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Privacy"
      title="Your information, in plain English"
      intro="We keep only what we need to run your classes. We never sell your information or show you adverts."
      updated="2 January 2027"
      sections={[
        {
          id: "what",
          title: "What we keep",
          body: (
            <ul>
              <li>Your name, and your email address or the username your teacher gave you.</li>
              <li>If you register for a course: your phone number and what you tell us in the form. For a paid class, also your date of birth and, if you are under 18, a parent&apos;s name, email address and mobile number.</li>
              <li>The classes you join, your attendance and fee records, the work you hand in (text, files and voice recordings), your marks and your teacher&apos;s comments and notes.</li>
              <li>Your practice on the site: lesson scores, test answers and results, Writing and Speaking answers with their marks, points, and the days you studied.</li>
              <li>Speaking practice: your recordings are kept privately for about six months so that you and your teacher can listen again, and are then deleted. The text and the marks stay.</li>
              <li>Messages you send us through the Contact page and the trial form.</li>
              <li>
                Pig Talk: your pig&apos;s name and weight, how many answers you gave and your streak. We receive only the text of what you say, never the sound, and we don&apos;t keep your answers.
                You choose whether your pig appears in the Hall of Fame, with your given name only.
              </li>
              <li>For teachers: the introduction and the CV or documents you send when you apply, and pay records.</li>
              <li>The same rules apply on ADSAT, our Digital SAT site, which has its own separate accounts. There we also keep the course steps you have done (shown to your teacher and on your family page), your error log, the questions and words you save, and the questions you send to your teacher about an exercise. Teachers also see totals for each test question, such as the share of students who got it right, without names.</li>
            </ul>
          ),
        },
        {
          id: "who",
          title: "Who can see it",
          body: (
            <>
              <ul>
                <li>You can see all of your own work and marks.</li>
                <li>Your teacher can see the work, marks, attendance and contact details for their own classes only.</li>
                <li>The Aenglish admin can see accounts, work, fees and messages to keep the school running.</li>
                <li>Parents with a private link from the school can see their child&apos;s progress, attendance, fees and reports.</li>
                <li>Classmates only see a short version of your name with your average mark and your points on the class boards. They never see your work or comments.</li>
              </ul>
              <p>Hall of Fame posts are public, so we only publish one when the student agrees, and a parent too if the student is under 18.</p>
              <p>We use student work for research only with written consent, from a parent too if the student is under 18. Names are replaced with codes, and you can withdraw at any time.</p>
            </>
          ),
        },
        {
          id: "ai",
          title: "Marking with AI",
          body: (
            <>
              <p>
                When you ask for a mark in Writing, Speaking or Pig Talk, the text of your answer is sent to an AI service, Google Gemini or Groq, which returns the marks and advice. We do not send your account name, email address or phone number with it.
                Teachers can also use AI to draft feedback, class notes and reports, and to translate messages to parents; these drafts can contain a student&apos;s name.
              </p>
              <p>
                These companies handle the text under their own terms. On the free service that we use, Google may use the text to improve its products and its reviewers may read it, so please do not write your full name, address, phone number or other private details in a practice answer.
              </p>
              <p>
                Your browser turns your voice into text (Chrome and Edge use Google&apos;s or Microsoft&apos;s speech service for this). AI marks are practice estimates: your teacher can check and change them.
              </p>
            </>
          ),
        },
        {
          id: "where",
          title: "Where it is stored",
          body: <p>Accounts, class work and files are stored with our database provider, Supabase, in Singapore, and the website runs on Hostinger. Files you upload are private: only you, your teacher and the admin can open them. We make a backup every day and delete each backup after 30 days. Emails from the school are sent through Gmail.</p>,
        },
        {
          id: "cookies",
          title: "Cookies",
          body: <p>We use cookies to keep you signed in and, in the installed app, to remember which dashboard to open. Your settings, unfinished answers, recent test results and a guest&apos;s pig are remembered in your browser&apos;s local storage. We do not use advertising or tracking cookies.</p>,
        },
        {
          id: "children",
          title: "Students under 18",
          body: <p>Students under 18 need permission from a parent or guardian to create an account. Parents can contact us at any time to see or delete their child&apos;s information.</p>,
        },
        {
          id: "rights",
          title: "Seeing, changing or deleting your information",
          body: <p>You can ask us for a copy of your information, ask us to correct it, or ask us to delete your account and all your work. Send us a message from the Contact page and we will do it within 30 days.</p>,
        },
      ]}
    />
  );
}

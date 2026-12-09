import PolicyPage from "@/components/PolicyPage";

export const metadata = { title: "Privacy", description: "What information Aenglish keeps about you, why, and who can see it." };

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Privacy"
      title="Your information, in plain English"
      intro="We keep only what we need to run your classes. We never sell your information or show you adverts."
      updated="5 December 2026"
      sections={[
        {
          id: "what",
          title: "What we keep",
          body: (
            <ul>
              <li>Your name, and your email address or the username your teacher gave you.</li>
              <li>The classes you join, the work you hand in (text, files and voice recordings), your marks and your teacher&apos;s comments.</li>
              <li>Messages you send us through the Contact page.</li>
              <li>
                Pig Talk: your pig&apos;s name and weight, how many answers you gave and your streak. Your browser turns your voice into text (Chrome and Edge use Google&apos;s or Microsoft&apos;s
                speech service for this); we receive only the text, never the sound, and we don&apos;t keep your answers. If the free AI coach is switched on, the text of your answer (never your name or your voice) is sent to that AI service to be marked; we use a service that does not train on it.
                You choose whether your pig appears in the Hall of Fame, with your given name only.
              </li>
              <li>For teachers: the short introduction you write when you apply.</li>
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
                <li>Your teacher can see the work and marks for their own classes only.</li>
                <li>The Aenglish admin can see accounts and messages to keep the school running.</li>
                <li>Classmates only see a short version of your name and your average mark on the class leaderboard. They never see your work or comments.</li>
              </ul>
              <p>Hall of Fame posts are public, so we only publish one when the student agrees, and a parent too if the student is under 18.</p>
            </>
          ),
        },
        {
          id: "where",
          title: "Where it is stored",
          body: <p>Accounts, class work and files are stored securely with our database provider, Supabase. Files you upload are private: only you, your teacher and the admin can open them.</p>,
        },
        {
          id: "cookies",
          title: "Cookies",
          body: <p>We use one cookie to keep you signed in. Pig Talk remembers your settings (and a guest&apos;s pig) in your browser&apos;s local storage. We do not use advertising or tracking cookies.</p>,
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

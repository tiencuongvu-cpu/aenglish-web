import Link from "next/link";
import { priceTokens } from "@/lib/course/pricing";
import SettingsForm from "@/components/admin/SettingsForm";
import ConfirmButton from "@/components/ConfirmButton";
import { requireRole } from "@/lib/auth";
import { getSettings, type Settings } from "@/lib/content/settings";
import { testCounts } from "@/lib/ielts-tests/ready";
import { resetSetting } from "../actions";
import ActionForm from "@/components/ActionForm";

export const metadata = { title: "Site text" };

const SECTIONS: [keyof Settings, string, string, string][] = [
  ["promo", "Top page advertisement", "The big banner at the very top of the home page. Write it with AI or by hand, check the preview, then Save. Untick “Show the banner” to hide it.", "/"],
  ["home", "Home page", "The announcement bar, headline and moving ticker at the top of the home page.", "/"],
  ["word", "Word of the week", "The green card next to this week's story on the home page.", "/#this-week"],
  ["faq", "Questions and answers", "The “Good to know” questions at the bottom of the home page.", "/#faq"],
  ["levels", "Courses", "The four levels on the home page and the Courses page.", "/courses"],
  ["loop", "How a week works", "The five steps on the dark band of the home page.", "/"],
  ["levelTest", "Level check questions", "The quick level guess (the English and IELTS level checks use the course reviews). The result depends on the share of right answers.", "/level-test/quick"],
  ["tv", "Aenglish TV", "The floating screen on the home page: the 60-second intro and your YouTube videos.", "/"],
  ["fees", "Fee notices", "How students and parents pay. It shows under every fee notice on the student dashboard.", "/student#fees"],
  ["contact", "Contact details", "Email and opening hours on the Contact page.", "/contact"],
  ["game", "Pig Talk settings", "Turn the game on or off and set the daily limit.", "/play"],
];

export default async function SiteText({ searchParams }: { searchParams: Promise<{ reset?: string }> }) {
  const { supabase } = await requireRole("admin");
  const { reset = "" } = await searchParams;
  const [settings, { data: saved }] = await Promise.all([getSettings(), supabase.from("site_settings").select("key, updated_at")]);
  const changed = new Set(((saved ?? []) as { key: string }[]).map((r) => r.key));

  return (
    <>
      <div>
        <p className="eyebrow">Site text</p>
        <h1 className="h1 mt-2">Change the words on the website</h1>
        <p className="mt-2 max-w-2xl text-mute">
          Open a section, change the text and press <b>Save this section</b>. It shows on the website straight away. Lessons, tips and Hall of Fame notes are under{" "}
          <Link href="/admin/posts" className="font-bold text-brand-700 underline">Posts &amp; lessons</Link>.
        </p>
        <nav className="mt-4 flex flex-wrap gap-2" aria-label="Sections">
          {SECTIONS.map(([k, t]) => (
            <a key={k} href={`#${k}`} className="chip bg-white hover:bg-lime-300">{t}</a>
          ))}
        </nav>
      </div>

      {SECTIONS.map(([key, title, desc, href]) => (
        <section key={key} id={key} className="card scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="h2 text-2xl">{title}</h2>
              <p className="text-sm text-mute">{desc}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link href={href} target="_blank" className="btn-soft">See it →</Link>
              {changed.has(key) && (
                <ActionForm action={resetSetting.bind(null, key)}>
                  <ConfirmButton message={`Put "${title}" back to the original text?`} className="btn-soft">Reset to original</ConfirmButton>
                </ActionForm>
              )}
            </div>
          </div>
          <SettingsForm key={`${key}-${reset}`} sectionKey={key} initial={settings[key]} isDefault={!changed.has(key)} promoStats={key === "promo" ? testCounts() : undefined} promoPrices={key === "promo" ? priceTokens(settings.pricing) : undefined} />
        </section>
      ))}
    </>
  );
}

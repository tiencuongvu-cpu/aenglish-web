import Link from "next/link";
import ActionForm from "@/components/ActionForm";
import MarketingHeader from "@/components/admin/marketing/MarketingHeader";
import { deleteNumbers, saveNumbers } from "@/app/admin/marketing/actions";
import { requireRole } from "@/lib/auth";
import { weeksEntered, type NumbersRow } from "@/lib/growth/marketing-data";
import { CHANNELS, CHANNEL_LABEL } from "@/lib/growth/marketing-plan";
import { addDays, weekStart } from "@/lib/growth/repeat-tasks";
import { vnToday } from "@/lib/schedule";

export const metadata = {
  title: "Marketing numbers",
  robots: { index: false },
};
export const dynamic = "force-dynamic";

const nice = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default async function MarketingNumbersPage({
  searchParams,
}: {
  searchParams: Promise<{ w?: string }>;
}) {
  const { supabase } = await requireRole("admin");
  const today = vnToday();
  const { w } = await searchParams;
  const thisWeek = weekStart(today);
  const week =
    w && /^\d{4}-\d{2}-\d{2}$/.test(w) && weekStart(w) <= thisWeek
      ? weekStart(w)
      : thisWeek;
  const res = await supabase
    .from("marketing_numbers")
    .select("id, week_start, channel, spend, posts, followers, leads, note")
    .order("week_start", { ascending: false })
    .limit(400);
  const rows = (res.data ?? []) as NumbersRow[];
  const current = new Map(
    rows.filter((r) => r.week_start === week).map((r) => [r.channel, r]),
  );
  const weeks = weeksEntered(rows).slice(0, 8);
  const missing = [1, 2, 3, 4]
    .map((i) => addDays(thisWeek, -7 * i))
    .filter((x) => !weeks.includes(x));
  const choices = [0, 1, 2, 3, 4, 5].map((i) => addDays(thisWeek, -7 * i));

  return (
    <>
      <MarketingHeader
        active="numbers"
        title="This week's numbers, in two minutes"
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <ActionForm action={saveNumbers} className="card p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Every Friday</p>
              <h2 className="h2 mt-1">Week of {nice(week)}</h2>
            </div>
            <nav className="flex flex-wrap gap-1.5" aria-label="Pick the week">
              {choices.map((c) => (
                <Link
                  key={c}
                  href={`/admin/marketing/numbers?w=${c}`}
                  className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold ${c === week ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}
                >
                  {c === thisWeek
                    ? "This week"
                    : nice(c).replace(/ \d{4}$/, "")}
                </Link>
              ))}
            </nav>
          </div>
          <p className="mt-2 text-sm text-mute">
            Type only what you know; leave the rest empty. Level checks, trials,
            registrations, students and fees come from the website by
            themselves.
          </p>
          <input type="hidden" name="week" value={week} />
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="text-left text-xs font-extrabold uppercase tracking-wide text-mute">
                  <th className="py-2 pr-2">Channel</th>
                  <th className="px-1 py-2">Money spent (đ)</th>
                  <th className="px-1 py-2">Posts</th>
                  <th className="px-1 py-2">Followers now</th>
                  <th className="px-1 py-2">Enquiries</th>
                </tr>
              </thead>
              <tbody>
                {CHANNELS.map((c) => {
                  const r = current.get(c.key);
                  return (
                    <tr key={c.key} className="border-t border-line">
                      <th
                        scope="row"
                        className="py-2 pr-2 text-left font-bold whitespace-nowrap"
                      >
                        <span aria-hidden="true">{c.icon}</span> {c.label}
                      </th>
                      {(["spend", "posts", "followers", "leads"] as const).map(
                        (f) => (
                          <td key={f} className="px-1 py-1.5">
                            <input
                              name={`${c.key}.${f}`}
                              inputMode="numeric"
                              aria-label={`${c.label}: ${f === "spend" ? "money spent" : f === "leads" ? "enquiries" : f}`}
                              defaultValue={
                                r &&
                                r[f] != null &&
                                !(
                                  f === "spend" &&
                                  r.spend === 0 &&
                                  !r.posts &&
                                  !r.leads &&
                                  r.followers == null
                                )
                                  ? String(r[f])
                                  : ""
                              }
                              className="input px-2 py-1.5 text-sm"
                              placeholder={f === "spend" ? "0" : ""}
                            />
                          </td>
                        ),
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <button type="submit" className="btn btn-accent mt-4">
            Save this week
          </button>
        </ActionForm>

        <aside className="space-y-6">
          <section
            className={`card p-5 ${missing.length ? "bg-tang-100" : "bg-lime-100"}`}
          >
            <p className="eyebrow">Last 4 weeks</p>
            <p className="mt-1 font-display text-2xl font-bold">
              {missing.length
                ? `${missing.length} week${missing.length > 1 ? "s" : ""} missing`
                : "All entered"}
            </p>
            <p className="mt-1 text-sm text-ink-2">
              Four weeks in a row is one of the five conditions for moving up to
              5 million đ.
            </p>
            {missing.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {missing.map((x) => (
                  <li key={x}>
                    <Link
                      href={`/admin/marketing/numbers?w=${x}`}
                      className="badge bg-white hover:underline"
                    >
                      {nice(x)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section className="card p-5" aria-label="Recent weeks">
            <h2 className="h2">Recent weeks</h2>
            {weeks.length === 0 ? (
              <p className="mt-2 text-sm text-mute">Nothing entered yet.</p>
            ) : (
              <div className="mt-3 space-y-4">
                {weeks.map((wk) => {
                  const list = rows.filter((r) => r.week_start === wk);
                  return (
                    <div key={wk}>
                      <p className="text-sm font-extrabold">
                        <Link
                          href={`/admin/marketing/numbers?w=${wk}`}
                          className="hover:underline"
                        >
                          Week of {nice(wk)}
                        </Link>
                        <span className="ml-2 font-bold text-mute">
                          {list
                            .reduce((s, r) => s + r.spend, 0)
                            .toLocaleString("en-US")}
                          đ spent
                        </span>
                      </p>
                      <ul className="mt-1 space-y-1">
                        {list.map((r) => (
                          <li
                            key={r.id}
                            className="flex items-center justify-between gap-2 rounded-xl bg-paper-2/60 px-3 py-1.5 text-xs"
                          >
                            <span className="font-bold">
                              {CHANNEL_LABEL[r.channel] ?? r.channel}
                            </span>
                            <span className="text-mute">
                              {r.posts} posts · {r.leads} enquiries
                              {r.followers != null
                                ? ` · ${r.followers.toLocaleString("en-US")} followers`
                                : ""}
                              {r.spend
                                ? ` · ${r.spend.toLocaleString("en-US")}đ`
                                : ""}
                            </span>
                            <ActionForm action={deleteNumbers}>
                              <input type="hidden" name="id" value={r.id} />
                              <button
                                type="submit"
                                className="font-bold text-mute underline hover:text-rose-500"
                                aria-label={`Remove ${CHANNEL_LABEL[r.channel] ?? r.channel} for the week of ${nice(wk)}`}
                              >
                                Remove
                              </button>
                            </ActionForm>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}

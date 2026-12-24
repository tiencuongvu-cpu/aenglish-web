"use client";

import { useState } from "react";
import { applyPromoDraft, savePricing } from "@/app/admin/price-actions";
import PromoAiBox from "@/components/admin/PromoAiBox";
import { offerOpen, offerPrice, seriesPrice, type Pricing } from "@/lib/course/pricing";
import { stateLabel, useFormAction } from "@/lib/use-action";

type CourseRow = { slug: string; name: string; series: "core" | "ielts" | "exam10" };

const vnd = (n: number) => `${n.toLocaleString("en-US")}đ`;

/** Money box: shows 3,000,000 while typing, stores a whole number. */
function MoneyInput({ id, value, onChange, placeholder }: { id: string; value: number | ""; onChange: (n: number | "") => void; placeholder?: string }) {
  return (
    <div className="relative">
      <input
        id={id}
        className="input pr-8"
        inputMode="numeric"
        placeholder={placeholder}
        value={value === "" ? "" : value.toLocaleString("en-US")}
        onChange={(e) => {
          const digits = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
          onChange(digits ? Number(digits) : "");
        }}
      />
      <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-mute">đ</span>
    </div>
  );
}

/**
 * Admin > Prices and offers. One form for the series prices (Core English, Academic IELTS, Grade 10 Entrance English), optional prices for single
 * courses, the early-registration offer and the points limit. The table on the right shows
 * what every course will cost before anything is saved.
 */
export default function PriceForm({ initial, courses, bannerText, tvNote = "", capReady }: { initial: Pricing; courses: CourseRow[]; bannerText: string; tvNote?: string; capReady: boolean }) {
  const [p, setP] = useState<Pricing>(initial);
  const [state, action, pending, done] = useFormAction(savePricing, undefined);
  const [bannerMsg, setBannerMsg] = useState<{ ok?: string; error?: string }>({});
  const open = offerOpen(p);
  const setOffer = (patch: Partial<Pricing["offer"]>) => setP({ ...p, offer: { ...p.offer, ...patch } });
  const list = (c: CourseRow) => p.overrides[c.slug] ?? seriesPrice(c.series, p);

  const brief = open
    ? `Announce the ${p.offer.name}: ${p.offer.pct}% off every Aenglish course for anyone who registers by the last day. Give the new prices. ${p.pointsMax > 0 ? `Mention up to ${p.pointsMax}% more off with Aenglish points.` : ""} Friendly and exciting, for students and parents.`
    : `Promote the Aenglish courses with a teacher: Core English A1 to C2, Academic IELTS and Grade 10 Entrance English. Give the prices. ${p.pointsMax > 0 ? `Mention up to ${p.pointsMax}% off with Aenglish points.` : ""} Friendly, for students and parents.`;

  return (
    <div className="space-y-6">
      <form onSubmit={action} className="card space-y-6">
        <input type="hidden" name="value" value={JSON.stringify(p)} />

        <fieldset className="grid gap-4 sm:grid-cols-3">
          <legend className="mb-2 font-display text-xl font-extrabold">Course prices</legend>
          <div>
            <label className="label" htmlFor="price-core">Core English (A1 to C2), per course</label>
            <MoneyInput id="price-core" value={p.core} onChange={(n) => setP({ ...p, core: n === "" ? 0 : n })} />
          </div>
          <div>
            <label className="label" htmlFor="price-ielts">Academic IELTS (Band 5–7, 7–8, 8+), per course</label>
            <MoneyInput id="price-ielts" value={p.ielts} onChange={(n) => setP({ ...p, ielts: n === "" ? 0 : n })} />
          </div>
          <div>
            <label className="label" htmlFor="price-exam10">Grade 10 Entrance English, per course</label>
            <MoneyInput id="price-exam10" value={p.exam10} onChange={(n) => setP({ ...p, exam10: n === "" ? 0 : n })} />
          </div>
        </fieldset>

        <details className="rounded-2xl border border-line bg-paper p-4" open={Object.keys(p.overrides).length > 0}>
          <summary className="cursor-pointer font-bold">A different price for one course (optional)</summary>
          <p className="mt-2 text-sm text-mute">Leave a box empty to use the price above.</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {courses.map((c) => (
              <div key={c.slug}>
                <label className="label" htmlFor={`own-${c.slug}`}>{c.name}</label>
                <MoneyInput
                  id={`own-${c.slug}`}
                  value={p.overrides[c.slug] ?? ""}
                  placeholder={vnd(seriesPrice(c.series, p))}
                  onChange={(n) => {
                    const next = { ...p.overrides };
                    if (n === "" || n <= 0) delete next[c.slug];
                    else next[c.slug] = n;
                    setP({ ...p, overrides: next });
                  }}
                />
              </div>
            ))}
          </div>
        </details>

        <fieldset className="space-y-4">
          <legend className="mb-2 font-display text-xl font-extrabold">Early registration offer</legend>
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" checked={p.offer.enabled} onChange={(e) => setOffer({ enabled: e.target.checked })} /> Run an offer
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="offer-name">Name shown on the site</label>
              <input id="offer-name" className="input" maxLength={40} value={p.offer.name} onChange={(e) => setOffer({ name: e.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="offer-pct">Discount (%)</label>
              <input id="offer-pct" className="input" type="number" min={0} max={90} value={p.offer.pct} onChange={(e) => setOffer({ pct: Math.max(0, Math.min(90, Math.round(Number(e.target.value) || 0))) })} />
            </div>
            <div>
              <label className="label" htmlFor="offer-starts">First day (empty = from today)</label>
              <input id="offer-starts" className="input" type="date" value={p.offer.starts} onChange={(e) => setOffer({ starts: e.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="offer-ends">Last day to register</label>
              <input id="offer-ends" className="input" type="date" value={p.offer.ends} onChange={(e) => e.target.value && setOffer({ ends: e.target.value })} />
            </div>
          </div>
          <p className="text-sm text-mute">
            {open ? `The offer is running now. Students who register by the last day keep this price.` : "The offer is not running today, so the site shows the full prices."} Students who registered earlier keep the price they were shown.
          </p>
        </fieldset>

        <fieldset className="space-y-2">
          <legend className="mb-2 font-display text-xl font-extrabold">Aenglish points</legend>
          <label className="label" htmlFor="points-max">Most a student can take off with points (%)</label>
          <input id="points-max" className="input max-w-40" type="number" min={0} max={50} disabled={!capReady} value={p.pointsMax} onChange={(e) => setP({ ...p, pointsMax: Math.max(0, Math.min(50, Math.round(Number(e.target.value) || 0))) })} />
          <p className="text-sm text-mute">
            100 points = 1% off, on top of the offer. 0 pauses points discounts.{!capReady && " This limit stays at 20% until a small database update has run."}
          </p>
        </fieldset>

        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
          <button className="btn btn-accent" disabled={pending}>{stateLabel(pending, done, "Save prices", "Saving…", "Saved")}</button>
          <button type="button" className="btn-soft" onClick={() => setP(initial)} disabled={pending}>Undo changes</button>
          {state?.ok && <span className="text-sm font-semibold text-lime-700">{state.ok}</span>}
          {state?.error && <span className="text-sm font-semibold text-rose-500">{state.error}</span>}
        </div>
      </form>

      <section className="card space-y-3" aria-labelledby="price-preview">
        <h2 id="price-preview" className="font-display text-xl font-extrabold">What each course will cost</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-mute">
                <th className="py-2 pr-3">Course</th>
                <th className="py-2 pr-3">Price</th>
                {open && <th className="py-2 pr-3">{p.offer.pct}% off</th>}
                {p.pointsMax > 0 && <th className="py-2">With {p.pointsMax}% points</th>}
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => {
                const l = list(c);
                const o = open ? offerPrice(l, p) : l;
                const best = Math.round((o - (l * p.pointsMax) / 100) / 1000) * 1000;
                return (
                  <tr key={c.slug} className="border-t border-line" data-preview={c.slug}>
                    <td className="py-2 pr-3 font-semibold">{c.name}</td>
                    <td className="py-2 pr-3">{vnd(l)}</td>
                    {open && <td className="py-2 pr-3 font-bold text-brand-700">{vnd(o)}</td>}
                    {p.pointsMax > 0 && <td className="py-2">{vnd(Math.max(0, best))}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-mute">Points come off the full price, after the offer. Prices are rounded to the nearest 1,000đ.</p>
      </section>

      <section className="card space-y-3" aria-labelledby="price-banner">
        <h2 id="price-banner" className="font-display text-xl font-extrabold">Tell everyone</h2>
        <p className="text-sm text-mute">
          Course pages, the register form, the points page, the questions on the home page and the big banner at the top of the home page all follow your prices by themselves: the banner uses price codes such as {"{coreNow}"} (see Admin › Site text › Top page advertisement). When the offer ends or you switch it off, an offer banner hides by itself. Use the AI below only when you want new wording, for example for a different kind of offer.
        </p>
        <p className="rounded-xl bg-paper p-3 text-sm"><b>The banner now says:</b> {bannerText || "(no banner showing now)"}</p>
        {tvNote && <p className="rounded-xl bg-butter-100 p-3 text-sm">{tvNote}</p>}
        <PromoAiBox
          current={bannerText}
          initialBrief={brief}
          useLabel="Put it on the banner"
          useNote="This replaces the banner words straight away. Change them any time in Site text."
          onUse={async (d) => {
            const r = await applyPromoDraft(d);
            setBannerMsg(r ?? {});
          }}
        />
        {bannerMsg.ok && <p className="text-sm font-semibold text-lime-700">{bannerMsg.ok}</p>}
        {bannerMsg.error && <p className="text-sm font-semibold text-rose-500">{bannerMsg.error}</p>}
      </section>
    </div>
  );
}

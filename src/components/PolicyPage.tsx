import Link from "next/link";
import { Fragment } from "react";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export type PolicySection = { id: string; title: string; body: React.ReactNode };

/** Shared layout for plain-language policy pages (privacy, terms). */
export default function PolicyPage({ eyebrow, title, intro, updated, sections }: { eyebrow: string; title: string; intro: string; updated: string; sections: PolicySection[] }) {
  return (
    <>
      <SiteHeader />
      <main>
        <header className="border-b-2 border-ink bg-white">
          <div className="container-x py-14 sm:py-20">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="section-title mt-3 max-w-3xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-lg text-ink-2">{intro}</p>
            <p className="mt-4 text-sm font-semibold text-mute">Last updated {updated}</p>
          </div>
        </header>
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[220px_1fr]">
          <nav className="hidden lg:block" aria-label="On this page">
            <ol className="sticky top-24 space-y-2 border-l-2 border-ink pl-4 text-sm font-semibold">
              {sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="text-mute hover:text-ink">{s.title}</a></li>
              ))}
            </ol>
          </nav>
          <div className="prose-article max-w-3xl">
            {sections.map((s) => (
              <Fragment key={s.id}>
                <h2 id={s.id} className="scroll-mt-24 first:mt-0">{s.title}</h2>
                {s.body}
              </Fragment>
            ))}
            <p className="mt-10 rounded-2xl bg-lime-100 p-5 text-[16px]">
              Questions about this page? <Link href="/contact" className="font-bold underline decoration-2 underline-offset-4">Contact us</Link> and we will answer in plain English.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

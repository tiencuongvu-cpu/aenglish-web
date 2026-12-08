import Link from "next/link";
import PigBoard from "@/components/pig/PigBoard";
import PostCard from "@/components/PostCard";
import { Star } from "@/components/ShoutoutBoard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { createClient } from "@/lib/supabase/server";
import type { Post } from "@/lib/posts";

export const metadata = { title: "Hall of Fame" };

export default async function HallOfFame() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("posts")
    .select("*")
    .eq("published", true)
    .eq("kind", "shoutout")
    .order("published_at", { ascending: false });
  const notes = (data as Post[]) ?? [];

  return (
    <>
      <SiteHeader />
      <main className="paper-grid min-h-[70vh] border-b-2 border-ink">
        <div className="container-x py-14 sm:py-20">
          <div className="relative mx-auto max-w-2xl text-center">
            <Star className="absolute -top-4 left-0 h-12 w-12 -rotate-12 sm:-left-10" />
            <Star className="absolute top-10 right-0 h-8 w-8 rotate-12 sm:-right-8" fill="#ff8a52" />
            <h1 className="font-hand text-6xl sm:text-7xl">Hall of Fame</h1>
            <svg viewBox="0 0 220 14" className="mx-auto mt-1 h-3 w-56" aria-hidden="true">
              <path d="M3 9c40-6 90-8 140-5 25 1.6 50 3.6 74 1" fill="none" stroke="#ff6b2c" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <p className="mt-5 text-lg text-ink-2">
              Big scores, brave first recordings, perfect attendance: every week our teachers celebrate students who made real progress.
            </p>
          </div>
          <div className="mt-14">
            <PigBoard limit={10} />
          </div>
          <h2 className="mt-20 text-center font-hand text-5xl">Notes from our teachers</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((p, i) => (
              <PostCard key={p.id} post={p} index={i} />
            ))}
          </div>
          {!notes.length && <p className="mt-10 text-center font-hand text-2xl">The first notes are coming soon!</p>}
          <p className="mt-16 text-center text-sm text-mute">
            We only celebrate students who (and whose parents, if under 18) have agreed. Want to be here? <Link href="/join" className="font-bold text-brand-600 underline">Join a class</Link>.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

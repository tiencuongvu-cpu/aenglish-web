import Link from "next/link";
import type { Post } from "@/lib/posts";

/* Hand-drawn "notice board" for shout-outs: grid paper, sticky notes, tape and doodles.
   The newest shout-out is the big yellow note; if its title mentions a score
   (e.g. "IELTS 8.0"), that score is circled by hand. */

const NOTE_STYLES = [
  { bg: "bg-[#d9f7ea]", rotate: "rotate-[2deg]", tape: "bg-[#ffd8e4]/80" },
  { bg: "bg-[#ffe1ec]", rotate: "-rotate-[1.5deg]", tape: "bg-[#cfe0ff]/80" },
];

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        d="M20 3c1.2 5.6 2.6 10.3 4.6 12.1 2.4 1.9 7.8 2.4 12.4 3.1-4.7 1.9-9 3.6-10.5 6.2-1.4 2.6-.8 7.7-.3 12.6-3.2-3.9-6.3-7.6-9.4-8.1-3-.4-7.3 2.4-11.6 5 2.3-4.4 4.6-8.4 4.1-11.4-.6-3-4.6-5.8-8.3-9 4.8.4 9.5 1 12-.6C15.6 11.2 17.8 7.6 20 3Z"
        fill="#ffd43b"
        stroke="#121a33"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function splitScore(title: string) {
  const m = title.match(/(IELTS|Band|band)\s*\d(?:[.,]\d)?/);
  if (!m || m.index === undefined) return { before: title, score: null as string | null, after: "" };
  return { before: title.slice(0, m.index).trim(), score: m[0], after: title.slice(m.index + m[0].length).trim() };
}

export default function ShoutoutBoard({ shoutouts }: { shoutouts: Post[] }) {
  const [main, ...rest] = shoutouts;
  const small = rest.slice(0, 2);
  const parts = main ? splitScore(main.title) : null;

  return (
    <div id="vinh-danh" className="relative scroll-mt-28">
      <Star className="absolute -top-6 -left-4 z-20 h-12 w-12 -rotate-12" />
      <Star className="absolute -right-3 bottom-16 z-20 h-8 w-8 rotate-12" />
      <div className="paper-grid relative rounded-[28px] border-2 border-ink/80 p-5 shadow-[6px_8px_0_0_rgba(18,26,51,0.9)] sm:p-7">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-hand text-[26px] leading-none whitespace-nowrap text-ink sm:text-[32px]">
            Bảng vinh danh
            <svg viewBox="0 0 220 14" className="mt-1 block h-3 w-44" aria-hidden="true">
              <path d="M3 9c40-6 90-8 140-5 25 1.6 50 3.6 74 1" fill="none" stroke="#ff7a59" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </h2>
          <Link href="/tin-tuc?loai=shoutout" className="font-hand text-base whitespace-nowrap text-brand-600 hover:underline sm:text-lg">
            xem tất cả →
          </Link>
        </div>

        {main && parts ? (
          <Link
            href={`/tin-tuc/${main.slug}`}
            className="relative mt-5 block -rotate-[1.2deg] rounded-md bg-[#fff1a6] p-5 shadow-[0_10px_20px_-10px_rgba(18,26,51,0.45)] transition hover:rotate-0 sm:p-6"
          >
            <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-4deg] bg-white/70 shadow-sm" aria-hidden="true" />
            <p className="font-hand text-lg text-coral-600">Chúc mừng!</p>
            <p className="mt-1 font-hand text-[26px] leading-tight text-ink sm:text-[30px]">
              {parts.before}{" "}
              <span className="whitespace-nowrap">
              {parts.score && (
                <span className="relative ml-1 inline-block py-1.5 pr-4 pl-6 whitespace-nowrap text-coral-600">
                  {parts.score}
                  <svg viewBox="0 0 120 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                    <path d="M60 4C30 4 5 13 5 30s25 26 55 26 55-9 55-26S92 3 58 5" fill="none" stroke="#ee5f3c" strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
              )}
              {parts.after}
              </span>
            </p>
            {main.excerpt && <p className="mt-3 font-hand text-lg leading-snug text-ink/75">{main.excerpt}</p>}
            <svg viewBox="0 0 60 40" className="absolute -right-3 -bottom-7 h-10 w-16 rotate-6" aria-hidden="true">
              <path d="M4 30c14 4 30-2 40-14M36 10l9 5-2 10" fill="none" stroke="#121a33" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        ) : (
          <div className="relative mt-5 -rotate-[1.2deg] rounded-md bg-[#fff1a6] p-6 shadow-[0_10px_20px_-10px_rgba(18,26,51,0.45)]">
            <span className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-[-4deg] bg-white/70 shadow-sm" aria-hidden="true" />
            <p className="font-hand text-[26px] leading-tight">Tên của bạn sẽ ở đây!</p>
            <p className="mt-2 font-hand text-lg text-ink/75">Mỗi tuần, học viên tiến bộ nhất được vinh danh trên bảng này.</p>
          </div>
        )}

        {small.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {small.map((s, i) => (
              <Link
                key={s.id}
                href={`/tin-tuc/${s.slug}`}
                className={`relative block rounded-md p-4 shadow-[0_8px_16px_-10px_rgba(18,26,51,0.45)] transition hover:rotate-0 ${NOTE_STYLES[i].bg} ${NOTE_STYLES[i].rotate}`}
              >
                <span className={`absolute -top-2.5 left-6 h-5 w-14 rotate-[6deg] ${NOTE_STYLES[i].tape}`} aria-hidden="true" />
                <p className="font-hand text-[19px] leading-snug text-ink">{s.title}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

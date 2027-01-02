import { LogoMark } from "@/components/Logo";

/** ADSAT: the Aenglish "A" tile followed by DSAT (Vu, 31 Dec 2026). A plain link: ADSAT's front page is a static site. */
export default function AdsatLogo({ href = "/andsat/index.html" }: { href?: string }) {
  return (
    <a href={href} className="group flex items-center gap-1.5" aria-label="ADSAT">
      <span className="transition group-hover:-rotate-3"><LogoMark /></span>
      <span className="font-display text-[22px] leading-none font-extrabold tracking-[-0.03em] text-ink">DSAT</span>
    </a>
  );
}

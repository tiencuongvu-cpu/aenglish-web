import { A } from "@/lib/andsat/links";
import AdsatLogo from "./AdsatLogo";

export default function AuthShell({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <div lang="vi" className="min-h-screen">
      <header className="container-x flex h-16 items-center justify-between"><AdsatLogo /><a href={A()} className="text-sm font-bold underline">Về trang ADSAT</a></header>
      <main className="container-x flex justify-center py-8 sm:py-14">
        <div className="w-full max-w-md">
          <h1 className="h1">{title}</h1>
          <p className="mt-3 mb-8 leading-7 text-ink-2">{lead}</p>
          {children}
        </div>
      </main>
    </div>
  );
}

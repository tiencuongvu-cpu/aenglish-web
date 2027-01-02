import AdsatLogo from "@/components/andsat/AdsatLogo";
import { getAdsat } from "@/lib/andsat/settings";
import { A } from "@/lib/andsat/site";

export const dynamic = "force-dynamic";
export const metadata = { title: { absolute: "Bảng vàng · ADSAT" }, description: "Những học sinh ADSAT tiến bộ và đạt mục tiêu." };

export default async function Stars() {
  const { list } = (await getAdsat()).stars;
  return (
    <div lang="vi" className="min-h-screen">
      <header className="container-x flex h-16 items-center justify-between"><AdsatLogo /><a href={A()} className="text-sm font-bold underline">Về trang ADSAT</a></header>
      <main className="container-x py-8 sm:py-14">
        <h1 className="h1">Bảng vàng</h1>
        <p className="mt-3 max-w-2xl">Những bạn tiến bộ rõ, học đều, hoặc chạm mục tiêu của mình.</p>
        {list.length ? <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <li key={s.id} className="card"><p className="font-display text-2xl font-bold">{s.name}</p><p className="mt-1 font-bold text-brand-700">{s.what}</p>{s.note && <p className="mt-3 whitespace-pre-line">{s.note}</p>}<p className="mt-3 text-sm text-mute">{s.on.split("-").reverse().map(Number).join("/")}</p></li>)}</ul>
          : <p className="card mt-8">Chưa có tên nào. Bạn đầu tiên có thể là bạn: <a href={A("chan-doan")} className="font-bold text-brand-700 underline">làm bài chẩn đoán</a> để bắt đầu.</p>}
      </main>
    </div>
  );
}

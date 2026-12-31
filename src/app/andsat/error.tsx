"use client";

import { A } from "@/lib/andsat/links";
import AuthShell from "@/components/andsat/AuthShell";

export default function AdsatError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <AuthShell title="Trang gặp lỗi" lead="Bài làm và sổ lỗi của bạn vẫn còn nguyên. Hãy thử mở lại. Nếu vẫn lỗi, nhắn cho thầy cô.">
      <div className="flex flex-wrap gap-3"><button className="btn" onClick={reset}>Thử lại</button><a href={A()} className="btn-ghost">Về trang ADSAT</a></div>
    </AuthShell>
  );
}

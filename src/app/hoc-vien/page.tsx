import { redirect } from "next/navigation";
import AuthPanel from "@/components/AuthPanel";
import PortalShell from "@/components/PortalShell";
import { getSessionProfile, homeFor } from "@/lib/auth";

export const metadata = { title: "Cổng học viên" };

export default async function StudentPortal({ searchParams }: { searchParams: Promise<{ loi?: string }> }) {
  const { profile } = await getSessionProfile();
  if (profile) redirect(homeFor(profile));
  const { loi } = await searchParams;
  return (
    <PortalShell
      title="Cổng học viên"
      lead="Học tiếng Anh từ tin tức mỗi tuần, nộp bài và theo dõi tiến bộ của bạn."
      points={[
        "Bài học 3 cấp độ, cập nhật từ tin tức mới nhất",
        "Nộp bài viết, bài nói (ghi âm) ngay trên web",
        "Xem điểm, nhận xét và tiến độ từng kỹ năng",
      ]}
    >
      <AuthPanel role="student" notice={loi ? "Link xác nhận đã hết hạn hoặc không đúng. Hãy đăng nhập lại." : undefined} />
    </PortalShell>
  );
}

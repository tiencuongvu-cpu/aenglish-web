import { redirect } from "next/navigation";
import AuthPanel from "@/components/AuthPanel";
import PortalShell from "@/components/PortalShell";
import { getSessionProfile, homeFor } from "@/lib/auth";

export const metadata = { title: "Cổng giáo viên" };

export default async function TeacherPortal() {
  const { profile } = await getSessionProfile();
  if (profile) redirect(homeFor(profile));
  return (
    <PortalShell
      tone="ink"
      title="Cổng giáo viên"
      lead="Dạy cùng An English: tạo lớp, giao bài, chấm bài và dùng kho bài học theo chuẩn CEFR."
      points={[
        "Tạo lớp, phát mã lớp cho học viên tự tham gia",
        "Kho bài học tin tức 3 cấp độ, tài liệu, video",
        "Chấm bài viết và bài nói, tổng kết, vinh danh học viên",
      ]}
    >
      <AuthPanel role="teacher" />
    </PortalShell>
  );
}

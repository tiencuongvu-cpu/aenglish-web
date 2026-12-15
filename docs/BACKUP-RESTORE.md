# Sao lưu và khôi phục (Backup & restore)

## Sao lưu chạy thế nào
- Mỗi ngày (giờ Việt Nam), máy chủ của website tự sao lưu toàn bộ cơ sở dữ liệu Supabase: mọi bảng, tài khoản đăng nhập (kèm mật khẩu đã mã hoá, nên khôi phục xong mọi người vẫn dùng mật khẩu cũ) và file đã tải lên.
- File nằm trong thư mục riêng trên Hostinger: `~/aenglish-backups/` (ngoài `public_html`, không ai mở được từ web). Giữ 30 ngày gần nhất.
- Hostinger tự sao lưu cả tài khoản hosting mỗi ngày, giữ 49 ngày, nên thư mục trên cũng có thêm một bản ở kho sao lưu của Hostinger.
- Chủ Nhật hằng tuần, website tự kiểm tra file mới nhất khôi phục được: nạp thử vào bản sao tạm (schema `backup_check`), không đụng bảng thật, rồi xoá bản tạm.
- Sao lưu lỗi thì có email báo về địa chỉ ERROR_ALERT_EMAIL (hoặc APPROVAL_EMAIL).
- Xem và tải file: **Admin > Backups**. Ở đó có nút "Make a backup now" và "Test that the newest backup restores".

## Việc nên làm mỗi tuần (2 phút)
1. Vào Admin > Backups, bấm **Download** ở file mới nhất.
2. Cất file vào một thư mục **riêng tư** trên Google Drive của bạn (không chia sẻ). File chứa dữ liệu của mọi học viên.

Như vậy luôn có một bản nằm ngoài Hostinger.

## Khi cần khôi phục
Cần người biết dùng dòng lệnh (hoặc nhờ Claude), máy có Node.js 20 trở lên và mã nguồn của dự án (chạy `npm install` một lần trong thư mục dự án).

1. Lấy file sao lưu: Admin > Backups > **Download**, hoặc bản bạn đã cất trên Google Drive. Nếu website không mở được: Hostinger > File Manager, thư mục `aenglish-backups` nằm ngay trong thư mục gốc của tài khoản (cùng cấp với `domains`, không nằm trong `public_html`).
2. Chọn nơi khôi phục:
   - **Dự án Supabase hiện tại** (khi dữ liệu bị xoá nhầm): dùng luôn dự án `aenglish`.
   - **Dự án Supabase mới** (khi dự án cũ hỏng hẳn): tạo dự án mới (cùng vùng Singapore), mở SQL Editor, dán và chạy toàn bộ `supabase/schema.sql`. File này tạo đủ bảng, quy tắc phân quyền, hàm và 2 thư mục Storage (đã thử ngày 15/12/2026: cấu trúc giống hệt dự án thật). Nó cũng thêm 2 bài đăng mẫu; script ở bước 5 tự xoá 2 bài mẫu này nếu trùng với bài trong file sao lưu.
3. Với dự án mới, làm lại phần cài đặt không nằm trong cơ sở dữ liệu: Authentication > URL Configuration (Site URL `https://aenglish.online` và Redirect URLs như dự án cũ), Authentication > Emails (SMTP và mẫu email như dự án cũ), Authentication > Providers > Email (mật khẩu tối thiểu 8 ký tự).
4. Lấy URL và khoá service role của dự án đích: Supabase > Project Settings > API. Khoá này là bí mật, không gửi cho ai, không lưu vào mã nguồn.
5. Xem trước (không thay đổi gì):
   ```
   npx jiti scripts/ops/restore-backup.ts aenglish-backup-2026-12-15-1232.json.gz
   ```
6. Khôi phục thật:
   ```
   TARGET_SUPABASE_URL=https://xxxx.supabase.co TARGET_SERVICE_ROLE_KEY=khoa-bi-mat npx jiti scripts/ops/restore-backup.ts aenglish-backup-2026-12-15-1232.json.gz --apply
   ```
   Chạy hai lần cũng không sao: dòng nào đã có thì được ghi đè bằng bản trong file. Nếu dòng cuối ghi "Finished WITH PROBLEMS", đọc lỗi ở các dòng phía trên, sửa nguyên nhân rồi chạy lại.
7. Nếu khôi phục vào dự án mới: đổi `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` trong Hostinger > Website > Node.js > Environment variables, rồi build lại.
8. Đăng nhập thử bằng tài khoản admin, một giáo viên, một học viên; mở vài trang (lớp học, bài nộp, học phí). Mật khẩu cũ vẫn dùng được.

## Lần thử khôi phục gần nhất
- 15/12/2026: khôi phục vào dự án thử `aenglish-restore-test`. Cấu trúc (39 bảng, 82 quy tắc phân quyền, 5 quy tắc Storage, 25 hàm, 3 trigger, 69 chỉ mục) giống hệt dự án thật. Tài khoản đăng nhập (7, kèm mật khẩu đã mã hoá), hồ sơ, thành viên lớp và học phí khớp từng byte. Tìm ra một lỗi: 2 bài đăng mẫu của `schema.sql` chặn 20 bài trong file sao lưu; script đã được sửa để xử lý.

## Cài đặt (dành cho người sửa code)
- Code: `src/lib/ops/backup.ts` (lịch chạy gọi từ `src/instrumentation.ts`), trang `src/app/admin/backups`, script `scripts/ops/restore-backup.ts`, migration `supabase/migrations/019-daily-backups.sql`.
- Biến môi trường tuỳ chọn: `BACKUP_DIR` (thư mục khác), `BACKUP_KEEP_DAYS` (mặc định 30, tối thiểu 7), `BACKUP_DISABLED=1` (tắt).
- File quá 100 MB tổng dung lượng Storage thì chỉ ghi tên, không chép nội dung (có cảnh báo trong lần chạy).

# An English – nền tảng lớp học (MVP 1)

Web học tiếng Anh cho **anenglish.vn**: giáo viên tạo lớp, cấp tài khoản học viên, đăng tài liệu, giao bài và chấm bài; học viên xem tài liệu, nộp bài (viết, file, ghi âm) và xem điểm, nhận xét.

Công nghệ: Next.js 15 + Tailwind, Supabase (đăng nhập, cơ sở dữ liệu, lưu file), chạy trên Hostinger (Web App, tự cập nhật từ GitHub).

## Có gì trong MVP 1

| Ai | Làm được gì |
| --- | --- |
| Giáo viên | Tạo/xóa lớp theo trình độ CEFR; thêm, sửa tên, đặt lại mật khẩu, xóa học viên; nhập nhiều học viên cùng lúc; tải PDF/file lên hoặc thêm link YouTube; giao bài có hạn nộp; xem ai chưa nộp; chấm điểm và nhận xét; nghe bài ghi âm |
| Học viên | Đăng nhập bằng tên đăng nhập; xem bài tập và trạng thái (chưa làm, đã nộp, đã chấm); nộp bài viết, file hoặc ghi âm; sửa bài cho đến khi được chấm; xem điểm, nhận xét, điểm trung bình; xem video và tải tài liệu của lớp mình |

Bảo mật: học viên chỉ thấy lớp, tài liệu và bài của chính mình (Supabase Row Level Security, đã kiểm tra bằng bộ test). Học viên không tự đăng ký được; chỉ giáo viên cấp tài khoản.

## Cài đặt lần đầu (khoảng 30 phút)

### Bước 1 – Supabase (cơ sở dữ liệu)

1. Vào https://supabase.com, đăng ký và bấm **New project**. Chọn vùng **Southeast Asia (Singapore)**. Lưu lại mật khẩu database.
2. Mở **SQL Editor → New query**, dán toàn bộ nội dung file `supabase/schema.sql`, bấm **Run**. Chạy lại nhiều lần cũng không sao.
3. Vào **Authentication → Sign In / Providers**, tắt **Allow new users to sign up** (để người lạ không tự tạo tài khoản).
4. Tạo tài khoản giáo viên: **Authentication → Users → Add user → Create new user**, nhập email và mật khẩu của Vu, tích **Auto Confirm User**. Sau đó chạy trong SQL Editor (thay email):

   ```sql
   update public.profiles
   set role = 'teacher', full_name = 'An Vũ'
   where id = (select id from auth.users where email = 'email-cua-vu@example.com');
   ```

5. Vào **Project Settings → API Keys** (hoặc **API**) và chép 3 giá trị: Project URL, khóa anon/publishable, khóa service_role/secret. **Khóa service_role là bí mật**, không gửi cho ai, không dán vào code.

### Bước 2 – Hostinger (đưa web lên mạng)

1. Đẩy code này lên một repo GitHub riêng tư (Claude làm giúp khi GitHub đã kết nối).
2. hPanel → **Websites → Add website / Create site → Web App (Node.js)**.
3. Chọn **Import from GitHub**, cấp quyền, chọn repo. Hostinger tự nhận Next.js; chọn Node.js 22.
4. Thêm **Environment variables** (xem `.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `STUDENT_EMAIL_DOMAIN` = `hocvien.anenglish.vn`
5. Bấm **Deploy**. Hostinger cho một tên miền tạm để chạy thử. Khi đã mua **anenglish.vn**, gắn tên miền vào website này (nên dùng `app.anenglish.vn` cho web học).

Mỗi lần có code mới trên GitHub, Hostinger tự build và cập nhật.

### Bước 3 – Thử nghiệm

1. Đăng nhập bằng email giáo viên → tạo lớp → thêm 1 học viên thử (vd `test.hv`, mật khẩu `test123`).
2. Thêm 1 tài liệu PDF, 1 link YouTube, giao 1 bài viết và 1 bài nói.
3. Mở cửa sổ ẩn danh, đăng nhập bằng `test.hv` → làm bài, ghi âm, nộp.
4. Quay lại tài khoản giáo viên → chấm → kiểm tra học viên thấy điểm.

## Chạy trên máy (dành cho Claude Code)

```bash
cp .env.example .env.local   # điền khóa Supabase
npm install
npm run dev                  # http://localhost:3000
npm run build                # kiểm tra trước khi đẩy lên GitHub
```

## Lưu ý vận hành

- Supabase gói miễn phí tạm dừng dự án sau 7 ngày không có ai dùng; vào dashboard bấm **Restore** nếu gặp. Khi lớp học chạy thật nên cân nhắc gói Pro.
- Học viên dưới 18 tuổi: cần phụ huynh đồng ý trước khi cấp tài khoản và trước khi dùng bài làm cho nghiên cứu.
- Video bài giảng nên để trên YouTube (không công khai) rồi dán link, để tiết kiệm dung lượng Supabase.

## Lộ trình tiếp theo

- **MVP 2:** rubric gắn Can-do CEFR, biểu đồ 4 kỹ năng, điểm mạnh/yếu, bảng xếp hạng nỗ lực, huy hiệu, shout-out, báo cáo PDF.
- **MVP 3:** AI gợi ý nhận xét (Claude API), AI Speaking Lab, phiếu đồng ý nghiên cứu, xuất dữ liệu ẩn danh.

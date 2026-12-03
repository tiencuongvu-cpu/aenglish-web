# An English – trang chủ và nền tảng lớp học

Web học tiếng Anh cho **anenglish.vn**, gồm hai phần:

- **Trang công khai** (ai cũng xem được): trang chủ giới thiệu, bài học English from the News, blog, mục Vinh danh (shout-out) học viên, lộ trình CEFR A2–C1, một nút **Đăng nhập** chung (`/dang-nhap`, tự đưa mỗi người đến đúng trang theo vai trò) và hai trang đăng ký **Học viên** (`/hoc-vien`) và **Giáo viên** (`/giao-vien`).
- **Khu vực đăng nhập**, chia theo 3 vai trò.

## Mô hình quản lý

| Vai trò | Ai | Vào bằng cách nào | Làm được gì |
|---|---|---|---|
| Quản trị | Vu | Đăng ký ở cổng Giáo viên, rồi bật quyền quản trị bằng 1 lệnh SQL (Bước 1.5) | Duyệt hoặc tạm khóa giáo viên, đăng hoặc gỡ mọi bài trên trang chủ, xem số liệu toàn trang. Vu cũng dạy lớp như một giáo viên. |
| Giáo viên | Người dạy cùng An English | Tự đăng ký ở cổng Giáo viên kèm giới thiệu ngắn, **chờ quản trị duyệt** | Tạo lớp (mỗi lớp có mã 6 ký tự), thêm học viên, đăng tài liệu, giao bài, chấm bài, viết bài và lời vinh danh (quản trị duyệt rồi mới hiện trên trang chủ). Chỉ thấy lớp và học viên của mình. |
| Học viên | Người học | Tự đăng ký ở cổng Học viên rồi nhập mã lớp, **hoặc** được giáo viên tạo tài khoản bằng tên đăng nhập | Xem tài liệu, nộp bài (viết, file, ghi âm), xem điểm, nhận xét, tiến độ và điểm mạnh/yếu theo kỹ năng. Chỉ thấy lớp của mình. |

Bảo mật dùng Supabase Row Level Security và đã kiểm tra bằng bộ test: giáo viên chưa duyệt không tạo được lớp, không ai tự nâng mình lên giáo viên hay quản trị, học viên không tự chấm điểm, giáo viên không thấy lớp của người khác, khách chỉ thấy bài đã đăng.

## Cài đặt lần đầu (khoảng 30 phút)

### Bước 1 – Supabase (cơ sở dữ liệu)

1. Vào https://supabase.com, đăng ký và bấm **New project**. Chọn vùng **Southeast Asia (Singapore)**. Lưu lại mật khẩu database.
2. Mở **SQL Editor → New query**, dán toàn bộ nội dung file `supabase/schema.sql`, bấm **Run**. Chạy lại nhiều lần cũng không sao.
3. Vào **Authentication → Sign In / Providers**: để **bật** "Allow new users to sign up" (học viên và giáo viên tự đăng ký). Bật **Confirm email** để chặn email giả.
4. Vào **Authentication → URL Configuration**: đặt **Site URL** là địa chỉ web (tạm thời là tên miền Hostinger cấp, sau này `https://anenglish.vn`), và thêm vào **Redirect URLs**: `https://<địa-chỉ-web>/auth/callback`.
5. Tạo tài khoản quản trị: mở web, vào **Cổng giáo viên → Đăng ký** bằng email của Vu, bấm link xác nhận trong email. Sau đó chạy trong SQL Editor (thay email):

   ```sql
   update public.profiles
   set role = 'admin', status = 'active', full_name = 'An Vũ'
   where id = (select id from auth.users where email = 'email-cua-vu@example.com');
   ```

   Đăng nhập lại là vào trang **Quản trị**. Không ai tự trở thành quản trị qua form đăng ký được.

6. Vào **Project Settings → API Keys** (hoặc **API**) và chép 3 giá trị: Project URL, khóa anon/publishable, khóa service_role/secret. **Khóa service_role là bí mật**, không gửi cho ai, không dán vào code.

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

### Bước 2.5 – Dữ liệu mẫu để xem thử (không bắt buộc)

Chạy file `supabase/demo-data.sql` trong SQL Editor. Web sẽ có 3 lớp, 12 học viên, 4 giáo viên (2 người đang chờ duyệt), bài giảng, bài tập, điểm và bài vinh danh. Mọi tài khoản mẫu dùng mật khẩu `Demo@2026`, đăng nhập ở nút **Đăng nhập** trên trang chủ:

| Tài khoản | Vai trò | Vào trang |
|---|---|---|
| `an@demo.anenglish.vn` | Quản trị (cô An) | Quản trị |
| `ha@demo.anenglish.vn` | Giáo viên đã duyệt | Lớp của tôi |
| `huy@demo.anenglish.vn` | Giáo viên chờ duyệt | Trang chờ duyệt |
| `minhanh`, `quocbao`, `phuongvy`... | Học viên | Trang của học viên |

**Trước khi mở lớp thật**, chạy `supabase/demo-data-remove.sql` để xóa toàn bộ dữ liệu mẫu (vì mật khẩu mẫu ai cũng biết).

### Bước 3 – Thử nghiệm

1. Đăng nhập tài khoản quản trị → **Viết bài mới** → chọn "Vinh danh", tích "Đăng ngay" → kiểm tra bài hiện ở trang chủ.
2. Mở cửa sổ ẩn danh → Cổng giáo viên → đăng ký một giáo viên thử → thấy trang "chờ duyệt". Quay lại Quản trị → **Duyệt**.
3. Bằng tài khoản giáo viên: tạo lớp, ghi lại **mã vào lớp**, thêm 1 tài liệu và giao 1 bài viết, 1 bài nói.
4. Cửa sổ ẩn danh khác → Cổng học viên → đăng ký → nhập mã lớp → làm bài, ghi âm, nộp.
5. Giáo viên chấm → học viên thấy điểm, nhận xét và biểu đồ kỹ năng.

## Chạy trên máy (dành cho Claude Code)

```bash
cp .env.example .env.local   # điền khóa Supabase
npm install
npm run dev                  # http://localhost:3000
npm run build                # kiểm tra trước khi đẩy lên GitHub
```

## Lưu ý vận hành

- Supabase gói miễn phí tạm dừng dự án sau 7 ngày không có ai dùng; vào dashboard bấm **Restore** nếu gặp. Khi lớp học chạy thật nên cân nhắc gói Pro.
- Học viên dưới 18 tuổi: cần phụ huynh đồng ý trước khi cấp tài khoản, trước khi vinh danh trên trang chủ và trước khi dùng bài làm cho nghiên cứu.
- Lời vinh danh: chỉ đăng khi học viên đồng ý; dùng tên gọi hoặc tên viết tắt, không đăng ảnh khi chưa được phép.
- Cập nhật database cho bản cũ (MVP 1): chạy lại toàn bộ `supabase/schema.sql`; file an toàn khi chạy nhiều lần.
- Video bài giảng nên để trên YouTube (không công khai) rồi dán link, để tiết kiệm dung lượng Supabase.

## Lộ trình tiếp theo

- **MVP 2:** rubric gắn Can-do CEFR, bảng xếp hạng nỗ lực trong lớp, huy hiệu, ảnh bìa bài viết, báo cáo PDF.
- **MVP 3:** AI gợi ý nhận xét (Claude API), AI Speaking Lab, phiếu đồng ý nghiên cứu, xuất dữ liệu ẩn danh.

# Aenglish – trang chủ và nền tảng lớp học

Web học tiếng Anh cho **aenglish.online**, gồm hai phần:

**Toàn bộ web và mọi nội dung (trang, bài học, bài viết, vinh danh, nhận xét, dữ liệu mẫu) đều bằng tiếng Anh.** Hướng dẫn này viết bằng tiếng Việt để Vu dễ đọc.

- **Trang công khai** (ai cũng xem được): trang chủ (`/`), thư viện bài học (`/library`, có lọc theo loại, trình độ và ô tìm kiếm), trang bài học có nút **Listen** đọc to, thẻ từ vựng lật được và câu hỏi tự chấm, **Hall of Fame** (`/hall-of-fame`), trang khóa học A2–C1 (`/courses`), bài **kiểm tra trình độ** 12 câu (`/level-test`), một nút **Sign in** chung (`/login`, tự đưa mỗi người đến đúng trang theo vai trò) và hai trang đăng ký **học viên** (`/join`) và **giáo viên** (`/teach`). Địa chỉ tiếng Việt cũ (`/dang-nhap`, `/tin-tuc`...) tự chuyển sang địa chỉ mới.
- **Khu vực đăng nhập**, chia theo 3 vai trò.
- **Pig Talk** (`/play`, và nút chú heo nổi ở góc dưới mỗi trang công khai): trò chơi luyện nói. Chú heo kể một tin trong bài học tuần này rồi hỏi; học viên bấm mic một lần, nói, ngừng nói là câu trả lời tự gửi. Trả lời hay thì heo lên ký, kém thì sụt ký. Có nút nghe lại giọng mình, nghe câu sửa đúng. Heo của học viên được lưu và lên bảng **The Pig Pen Champions** trong Hall of Fame (top tuần và nặng nhất mọi thời đại).
- **Trang quản trị** (`/admin`): sửa, thêm, xóa mọi nội dung web khi đăng nhập bằng tài khoản admin (xem mục "Trang quản trị" bên dưới).


> **Trạng thái 9/12/2026:** web chạy thật tại https://aenglish.online (Hostinger, tự build khi có code mới trên nhánh `main`). Database: Supabase project `aenglish` (Singapore), đã cài `schema.sql` + migration 004. Khoá AI cho Pig Talk đặt ở biến `GROK` (hoặc `AI_API_KEY`). Kho 48 bài 2026: đăng nhập admin → **Posts & lessons** → nút **Load the 2026 lessons**.

## Mô hình quản lý

| Vai trò | Ai | Vào bằng cách nào | Làm được gì |
|---|---|---|---|
| Quản trị | Vu | Đăng ký ở cổng Giáo viên, rồi bật quyền quản trị bằng 1 lệnh SQL (Bước 1.5) | Duyệt hoặc tạm khóa giáo viên, đăng hoặc gỡ mọi bài trên trang chủ, xem số liệu toàn trang. Vu cũng dạy lớp như một giáo viên. |
| Giáo viên | Người dạy cùng Aenglish | Tự đăng ký ở cổng Giáo viên kèm giới thiệu ngắn, **chờ quản trị duyệt** | Tạo lớp (mỗi lớp có mã 6 ký tự), thêm học viên, đăng tài liệu, giao bài, chấm bài, viết bài và lời vinh danh (quản trị duyệt rồi mới hiện trên trang chủ). Chỉ thấy lớp và học viên của mình. |
| Học viên | Người học | Tự đăng ký ở cổng Học viên rồi nhập mã lớp, **hoặc** được giáo viên tạo tài khoản bằng tên đăng nhập | Xem tài liệu, nộp bài (viết, file, ghi âm), xem điểm, nhận xét, tiến độ và điểm mạnh/yếu theo kỹ năng. Chỉ thấy lớp của mình. |

Bảo mật dùng Supabase Row Level Security và đã kiểm tra bằng bộ test: giáo viên chưa duyệt không tạo được lớp, không ai tự nâng mình lên giáo viên hay quản trị, học viên không tự chấm điểm, giáo viên không thấy lớp của người khác, khách chỉ thấy bài đã đăng.

## Cài đặt lần đầu (khoảng 30 phút)

### Bước 1 – Supabase (cơ sở dữ liệu)

1. Vào https://supabase.com, đăng ký và bấm **New project**. Chọn vùng **Southeast Asia (Singapore)**. Lưu lại mật khẩu database.
2. Mở **SQL Editor → New query**, dán toàn bộ nội dung file `supabase/schema.sql`, bấm **Run**. Chạy lại nhiều lần cũng không sao.
3. Vào **Authentication → Sign In / Providers**: để **bật** "Allow new users to sign up" (học viên và giáo viên tự đăng ký). Bật **Confirm email** để chặn email giả.
4. Vào **Authentication → URL Configuration**: đặt **Site URL** là địa chỉ web (tạm thời là tên miền Hostinger cấp, sau này `https://aenglish.online`), và thêm vào **Redirect URLs**: `https://<địa-chỉ-web>/auth/callback`.
5. Tạo tài khoản quản trị: mở web, vào **Teach with us → Apply** (`/teach`) bằng email của Vu, bấm link xác nhận trong email. Sau đó chạy trong SQL Editor (thay email):

   ```sql
   update public.profiles
   set role = 'admin', status = 'active', full_name = 'An Vũ'
   where id = (select id from auth.users where email = 'email-cua-vu@example.com');
   ```

   Đăng nhập lại là vào trang **Admin** (`/admin`). Không ai tự trở thành quản trị qua form đăng ký được.

   **Kho 48 bài đọc báo năm 2026:** sau khi đã có tài khoản admin, chạy file `supabase/news-2026.sql` một lần trong SQL Editor. Web sẽ có sẵn một bài mỗi tuần từ tháng 1 đến hết tháng 11/2026, ghi đúng ngày của tuần đó, tác giả là admin. Chạy lại cũng không sao (bài đã có thì bỏ qua). Bài gốc nằm trong `content/news-2026/`; sửa xong thì chạy `node --experimental-strip-types scripts/build-news-2026.ts` để tạo lại file SQL. Bài tháng 12 là bài Colombia (có sẵn trong `schema.sql`) và các bài tự động hằng tuần.

6. Vào **Project Settings → API Keys** (hoặc **API**) và chép 3 giá trị: Project URL, khóa anon/publishable, khóa service_role/secret. **Khóa service_role là bí mật**, không gửi cho ai, không dán vào code.

### Bước 2 – Hostinger (đưa web lên mạng)

1. Đẩy code này lên một repo GitHub riêng tư (Claude làm giúp khi GitHub đã kết nối).
2. hPanel → **Websites → Add website / Create site → Web App (Node.js)**.
3. Chọn **Import from GitHub**, cấp quyền, chọn repo. Hostinger tự nhận Next.js; chọn Node.js 22.
4. Thêm **Environment variables** (xem `.env.example`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `STUDENT_EMAIL_DOMAIN` = `students.aenglish.online`
   - (không bắt buộc) `AI_API_KEY`: khóa AI **miễn phí** để chú heo Pig Talk chấm bằng AI. Mặc định dùng gói miễn phí của Groq (vào console.groq.com, đăng nhập, tạo API key, không cần thẻ). Không có khóa thì game vẫn chạy bằng "built-in coach" miễn phí, không giới hạn. `AI_DAILY_LIMIT` (mặc định 90) là số câu mỗi ngày gửi cho AI để không vượt hạn mức miễn phí; vượt thì heo tự chuyển sang built-in coach. Chi phí: 0 đồng. Muốn dùng dịch vụ khác cùng chuẩn OpenAI thì đặt thêm `AI_BASE_URL` và `AI_MODEL`.
5. Bấm **Deploy**. Hostinger cho một tên miền tạm để chạy thử. Khi đã mua **aenglish.online**, gắn tên miền vào website này (nên dùng `app.aenglish.online` cho web học).

Mỗi lần có code mới trên GitHub, Hostinger tự build và cập nhật.

### Bước 2.5 – Dữ liệu mẫu để xem thử (không bắt buộc)

Chạy file `supabase/demo-data.sql` trong SQL Editor. Web sẽ có 3 lớp, 12 học viên, 4 giáo viên (2 người đang chờ duyệt), bài giảng, bài tập, điểm và bài vinh danh. Mọi tài khoản mẫu dùng mật khẩu `Demo@2026`, đăng nhập ở nút **Sign in** trên trang chủ:

| Tài khoản | Vai trò | Vào trang |
|---|---|---|
| `an@demo.aenglish.online` | Quản trị (cô An) | Quản trị |
| `ha@demo.aenglish.online` | Giáo viên đã duyệt | Lớp của tôi |
| `huy@demo.aenglish.online` | Giáo viên chờ duyệt | Trang chờ duyệt |
| `minhanh`, `quocbao`, `phuongvy`... | Học viên | Trang của học viên |

**Trước khi mở lớp thật**, chạy `supabase/demo-data-remove.sql` để xóa toàn bộ dữ liệu mẫu (vì mật khẩu mẫu ai cũng biết).

### Bước 3 – Thử nghiệm

1. Đăng nhập tài khoản quản trị → **Write a new post** → chọn "Hall of Fame shout-out", tích "Publish on the website now" → kiểm tra bài hiện ở trang chủ.
2. Mở cửa sổ ẩn danh → **Teach with us** → đăng ký một giáo viên thử → thấy trang "Application received". Quay lại Admin → **Approve**.
3. Bằng tài khoản giáo viên: tạo lớp, ghi lại **class code**, thêm 1 tài liệu và giao 1 bài viết, 1 bài nói.
4. Cửa sổ ẩn danh khác → **Start learning** → đăng ký → nhập class code → làm bài, ghi âm, **Hand in**.
5. Giáo viên chấm (có sẵn **comment bank** để bấm chèn nhận xét) → học viên thấy điểm, nhận xét, streak, điểm thưởng, biểu đồ kỹ năng và bảng xếp hạng lớp.

### Cập nhật database (khi đã cài bản cũ)

Chạy file `supabase/migrations/001-class-leaderboard.sql` trong SQL Editor (thêm bảng xếp hạng cho học viên; học viên chỉ thấy tên gọi, số bài đã nộp và điểm trung bình của bạn cùng lớp, không thấy bài làm). Nếu cài mới thì `schema.sql` đã có sẵn phần này.

Chạy thêm `supabase/migrations/002-contact-messages.sql` (lưu tin nhắn gửi từ trang Contact; chỉ admin đọc được, xem ở trang Admin > Messages).

Chạy thêm `supabase/migrations/003-pig-talk-and-site-settings.sql` (12/2026): bảng điểm Pig Talk, bảng xếp hạng heo cho Hall of Fame, và bảng lưu chữ trên web mà admin sửa ở **Admin > Site text**. Chưa chạy thì web vẫn mở bình thường với chữ mặc định, nhưng heo của học viên chưa được lưu.

Chạy thêm `supabase/migrations/005-writing-practice.sql` (11/12/2026): bảng `writing_attempts` lưu bài luyện viết IELTS và điểm của học viên. Học viên chỉ xem được bài của mình, giáo viên xem được bài của học viên trong lớp mình, admin xem tất cả. Chưa chạy thì trang `/writing` vẫn mở được (đề, dàn ý, bài mẫu), nhưng nộp bài sẽ báo lỗi.

Chạy thêm `supabase/migrations/006-speaking-and-progress.sql` (12/12/2026, cần chạy 005 trước): bảng `speaking_attempts` (bài luyện nói), `student_notes` (nhận xét, dặn dò, cổ vũ của giáo viên), `progress_summaries` (tổng kết tự động trên dashboard), và thêm cột để giáo viên giao bài IELTS cho lớp. File chỉ thêm bảng và cột mới, không xoá dữ liệu nào. Phần chấm nói dùng chung khoá Groq (`GROK`) hoặc Gemini như phần Writing; không có khoá thì dùng điểm ước lượng.

### Luyện viết IELTS (`/writing`)

100 đề (50 Task 1, 50 Task 2), mỗi đề có dàn ý, 2 bài mẫu Band 9 kèm giải thích theo 4 tiêu chí. Thành viên đã đăng nhập được nộp bài và nhận điểm + nhận xét; kết quả lưu ở **My writing** (`/writing/progress`), trên trang học viên và trong trang lớp của giáo viên (mục IELTS Writing).

Chấm bằng AI miễn phí, thử lần lượt:
1. **Google Gemini** (khuyên dùng, miễn phí): tạo khoá ở https://aistudio.google.com/apikey, đặt biến môi trường `GEMINI_API_KEY` trên Hostinger. Model mặc định `gemini-2.5-flash` (đổi bằng `WRITING_GEMINI_MODEL`).
2. **Groq** (đã có khoá `GROK` cho Pig Talk, dùng chung): model `openai/gpt-oss-120b`. Gói miễn phí của Groq chỉ chấm được khoảng 1 bài mỗi phút.
3. Không có AI hoặc AI bận: web tự chấm nhanh theo quy tắc (tối đa Band 7, ghi rõ là "Quick estimate"); khi có AI, học viên bấm "Mark again with AI".

Giới hạn: mỗi thành viên 8 bài/ngày (`WRITING_DAILY_LIMIT`), cả web 120 lần chấm AI/ngày (`WRITING_AI_DAILY_LIMIT`). Toàn bộ hướng dẫn chấm cho AI nằm ở `src/lib/writing/rubric.ts` và `src/lib/writing/marker.ts`. Thêm hoặc sửa đề trong `src/lib/writing/bank/`, rồi chạy `node --experimental-strip-types scripts/check-writing-bank.ts` để kiểm tra.

Khi đã có tên miền và hộp thư: sửa email liên hệ trong `src/lib/content/site.ts` (`CONTACT.email`), và đặt biến môi trường `NEXT_PUBLIC_SITE_URL=https://aenglish.online` trên Hostinger (dùng cho sitemap và ảnh chia sẻ Facebook/Zalo). Trang About có "lời nhắn của người sáng lập" viết sẵn bằng giọng của bạn ở `src/app/about/page.tsx`, bạn sửa lại cho đúng ý mình.

### Trang quản trị (Admin)

Đăng nhập bằng tài khoản admin (nút **Sign in**), web tự mở `/admin`. Menu bên trái:

| Mục | Làm gì |
|---|---|
| Overview | Việc cần làm hôm nay: duyệt giáo viên, duyệt bài nháp, tin nhắn mới; nút tắt "Viết bài", "Đổi chữ trang chủ"... |
| Posts & lessons | Mọi bài trên web (bài học tin tức, mẹo học, ghi chú Hall of Fame): lọc, tìm, **thêm, sửa, đăng/gỡ, xóa**. Trình soạn có nút chèn sẵn (tiêu đề, thẻ từ vựng, câu hỏi quiz, hộp mẹo) và nút **Preview** xem trước. Bài học tin tức mới cũng tự thành chủ đề trong Pig Talk. |
| Site text | Sửa chữ trên web không cần code: thanh thông báo trang chủ, tiêu đề lớn, dòng chữ chạy, từ của tuần, câu hỏi FAQ, 4 khóa học, 5 bước học, câu hỏi kiểm tra trình độ, thông tin liên hệ, cài đặt Pig Talk. Mỗi mục có nút **Reset to original** để trả lại chữ ban đầu. |
| People | Mọi tài khoản: đổi tên, đổi vai trò (học viên/giáo viên/admin), duyệt hoặc khóa, **đặt mật khẩu mới**, xóa tài khoản. |
| Classes | Mọi lớp của trường: sửa tên, trình độ, giáo viên phụ trách, mô tả; mở lớp; xóa lớp. |
| Pig Talk | Bật/tắt game, xem ai đang chơi, đổi tên heo, ẩn heo khỏi Hall of Fame, reset heo. |
| Messages | Tin nhắn từ trang Contact: trả lời qua email, đánh dấu đã xử lý, xóa. |

Pig Talk công bằng: điểm do máy chủ tính (học viên không tự sửa được ký của heo), mỗi ngày tối đa 40 câu được tính điểm (admin đổi được), câu trả lời lặp lại không được tính. Học viên tự chọn có hiện heo trên Hall of Fame hay không; bảng chỉ hiện tên gọi.

### Viết bài học trên web (định dạng bài học)

Trong ô Text của trang **Admin > Posts & lessons** (hoặc **Posts** của giáo viên), để một dòng trống giữa các đoạn và dùng:

- `## Tiêu đề mục`, `- gạch đầu dòng`, `> hộp mẹo`, `**đậm**`, `*nghiêng*`
- Thẻ từ vựng: `word :: meaning :: example` (mỗi từ một dòng)
- Câu hỏi tự chấm: dòng `? Câu hỏi`, sau đó các đáp án `( ) sai` và `(x) đúng`

## Chạy trên máy (dành cho Claude Code)

```bash
cp .env.example .env.local   # điền khóa Supabase
npm install
npm run dev                  # http://localhost:3000
npm run build                # kiểm tra trước khi đẩy lên GitHub
```

**Chế độ demo (không cần Supabase):** đặt `NEXT_PUBLIC_DEMO_MODE=1` rồi `npm run build && npm start`. Cả web chạy với dữ liệu mẫu trong `src/lib/demo/fixtures.ts`, đăng nhập bằng tài khoản mẫu với mật khẩu bất kỳ; thay đổi chỉ giữ trong bộ nhớ đến khi tắt server. Chỉ dùng để xem thử, **không bao giờ bật trên web thật**. Sửa dữ liệu mẫu xong thì chạy `node --experimental-strip-types scripts/build-demo-sql.ts` để cập nhật `supabase/demo-data.sql`.

## Lưu ý vận hành

- Supabase gói miễn phí tạm dừng dự án sau 7 ngày không có ai dùng; vào dashboard bấm **Restore** nếu gặp. Khi lớp học chạy thật nên cân nhắc gói Pro.
- Học viên dưới 18 tuổi: cần phụ huynh đồng ý trước khi cấp tài khoản, trước khi vinh danh trên trang chủ và trước khi dùng bài làm cho nghiên cứu.
- Lời vinh danh: chỉ đăng khi học viên đồng ý; dùng tên gọi hoặc tên viết tắt, không đăng ảnh khi chưa được phép.
- Cập nhật database cho bản cũ (MVP 1): chạy lại toàn bộ `supabase/schema.sql`; file an toàn khi chạy nhiều lần.
- Video bài giảng nên để trên YouTube (không công khai) rồi dán link, để tiết kiệm dung lượng Supabase.

## Lộ trình tiếp theo

- **Đã có (12/2026):** Pig Talk (game luyện nói, ghi âm một chạm, bảng xếp hạng trong Hall of Fame), trang quản trị đầy đủ (sửa mọi bài và chữ trên web, tài khoản, lớp), giao diện mới, toàn bộ tiếng Anh, streak + điểm thưởng, bảng xếp hạng lớp cho học viên, biểu đồ tiến bộ, comment bank, bài học có Listen/thẻ từ vựng/quiz tự chấm, kiểm tra trình độ, trang khóa học.
- **MVP 2:** rubric gắn Can-do CEFR, huy hiệu, ảnh bìa bài viết, bản A2/C1 của cùng một bài báo trên một trang, báo cáo PDF.
- **MVP 3:** AI gợi ý nhận xét (Claude API), AI Speaking Lab, phiếu đồng ý nghiên cứu, xuất dữ liệu ẩn danh.

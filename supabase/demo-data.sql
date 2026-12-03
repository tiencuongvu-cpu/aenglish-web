-- An English – DỮ LIỆU MẪU để xem thử web (không dùng cho lớp thật)
-- Chạy SAU schema.sql: Supabase > SQL Editor > New query > dán toàn bộ file > Run. Chạy lại không sao.
--
-- Tài khoản mẫu (mật khẩu chung: Demo@2026):
--   Quản trị : an@demo.anenglish.vn          (An Vũ)
--   Giáo viên: ha@demo.anenglish.vn          (Trần Thu Hà, đã duyệt)
--              huy@demo.anenglish.vn, mai@demo.anenglish.vn (đang chờ duyệt)
--   Học viên : tên đăng nhập minhanh, ducthang, thuytrang, quocbao, khanhlinh, hoanglong,
--              ngochan, tuanphong, phuongvy, giabao, bichngoc, thanhdat
--
-- Xóa toàn bộ dữ liệu mẫu trước khi mở lớp thật: chạy file supabase/demo-data-remove.sql

do $$
declare
  pw text := extensions.crypt('Demo@2026', extensions.gen_salt('bf'));
  student_domain text := 'hocvien.anenglish.vn';
  u record;
  a record;
  m record;
  sc numeric;
  n int;
  c1 uuid := 'dc000000-0000-4000-8000-000000000001';
  c2 uuid := 'dc000000-0000-4000-8000-000000000002';
  c3 uuid := 'dc000000-0000-4000-8000-000000000003';
begin
  -- 1. Accounts (the trigger creates each profile)
  for u in
    select * from (values
      ('d0000000-0000-4000-8000-000000000001'::uuid, 'an@demo.anenglish.vn', 'An Vũ', null, 'teacher', 'Giảng viên chính An English. IELTS 8.0, sinh viên Sư phạm tiếng Anh, ĐH Ngoại ngữ – ĐHQG Hà Nội.'),
      ('d0000000-0000-4000-8000-000000000002', 'ha@demo.anenglish.vn', 'Trần Thu Hà', null, 'teacher', 'Giáo viên THCS, 4 năm dạy tiếng Anh cho học sinh lớp 6–9, chứng chỉ TKT.'),
      ('d0000000-0000-4000-8000-000000000003', 'huy@demo.anenglish.vn', 'Lê Quang Huy', null, 'teacher', 'Sinh viên năm 4 Sư phạm tiếng Anh, IELTS 8.0 (Speaking 8.5). Muốn dạy lớp Speaking B2 buổi tối.'),
      ('d0000000-0000-4000-8000-000000000004', 'mai@demo.anenglish.vn', 'Phạm Ngọc Mai', null, 'teacher', 'Giáo viên tiếng Anh tiểu học 3 năm, muốn mở lớp A2 cho học sinh lớp 5–6.'),
      ('d1000000-0000-4000-8000-000000000001', null, 'Nguyễn Minh Anh', 'minhanh', 'student', ''),
      ('d1000000-0000-4000-8000-000000000002', null, 'Trần Đức Thắng', 'ducthang', 'student', ''),
      ('d1000000-0000-4000-8000-000000000003', null, 'Lê Thùy Trang', 'thuytrang', 'student', ''),
      ('d1000000-0000-4000-8000-000000000004', null, 'Phạm Quốc Bảo', 'quocbao', 'student', ''),
      ('d1000000-0000-4000-8000-000000000005', null, 'Đỗ Khánh Linh', 'khanhlinh', 'student', ''),
      ('d1000000-0000-4000-8000-000000000006', null, 'Vũ Hoàng Long', 'hoanglong', 'student', ''),
      ('d1000000-0000-4000-8000-000000000007', null, 'Bùi Ngọc Hân', 'ngochan', 'student', ''),
      ('d1000000-0000-4000-8000-000000000008', null, 'Ngô Tuấn Phong', 'tuanphong', 'student', ''),
      ('d1000000-0000-4000-8000-000000000009', null, 'Hồ Phương Vy', 'phuongvy', 'student', ''),
      ('d1000000-0000-4000-8000-000000000010', null, 'Đặng Gia Bảo', 'giabao', 'student', ''),
      ('d1000000-0000-4000-8000-000000000011', null, 'Mai Bích Ngọc', 'bichngoc', 'student', ''),
      ('d1000000-0000-4000-8000-000000000012', null, 'Lý Thành Đạt', 'thanhdat', 'student', '')
    ) as t(id, email, full_name, username, role, bio)
  loop
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, recovery_token, email_change_token_new, email_change
    ) values (
      '00000000-0000-0000-0000-000000000000', u.id, 'authenticated', 'authenticated',
      coalesce(u.email, u.username || '@' || student_domain), pw, now(),
      '{"provider":"email","providers":["email"]}',
      jsonb_build_object('full_name', u.full_name, 'username', u.username, 'role', u.role, 'bio', u.bio, 'demo', true),
      now() - interval '20 days', now(), '', '', '', ''
    ) on conflict (id) do nothing;

    insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
    values (
      u.id, u.id, u.id::text,
      jsonb_build_object('sub', u.id::text, 'email', coalesce(u.email, u.username || '@' || student_domain), 'email_verified', true),
      'email', now(), now(), now()
    ) on conflict do nothing;
  end loop;

  update public.profiles set role = 'admin', status = 'active' where id = 'd0000000-0000-4000-8000-000000000001';
  update public.profiles set status = 'active' where id = 'd0000000-0000-4000-8000-000000000002';

  -- 2. Classes
  insert into public.classes (id, teacher_id, name, level, description, join_code) values
    (c1, 'd0000000-0000-4000-8000-000000000001', 'IELTS B1–B2 · Khóa 1', 'B2', 'Tối thứ 3 và thứ 6, 19:30–21:00. Mục tiêu IELTS 6.0–6.5.', 'ANB201'),
    (c2, 'd0000000-0000-4000-8000-000000000001', 'Speaking Club B1', 'B1', 'Chủ nhật 9:00–10:30. Nói theo chủ đề tin tức trong tuần.', 'SPK101'),
    (c3, 'd0000000-0000-4000-8000-000000000002', 'A2 Key cho học sinh THCS', 'A2', 'Thứ 7, 14:00–15:30. Học sinh lớp 6–7.', 'KEY201')
  on conflict (id) do nothing;

  insert into public.class_members (class_id, student_id)
  select c1, ('d1000000-0000-4000-8000-0000000000' || lpad(i::text, 2, '0'))::uuid from generate_series(1, 6) i
  union all
  select c2, ('d1000000-0000-4000-8000-0000000000' || lpad(i::text, 2, '0'))::uuid from generate_series(4, 8) i
  union all
  select c3, ('d1000000-0000-4000-8000-0000000000' || lpad(i::text, 2, '0'))::uuid from generate_series(9, 12) i
  on conflict do nothing;

  -- 3. Materials (lessons)
  insert into public.materials (id, class_id, title, kind, url) values
    ('de000000-0000-4000-8000-000000000001', c1, 'Bài 1 – Teaching the Teachers: AI Lessons (B1–B2)', 'link', '/tin-tuc/teaching-the-teachers-ai-colombia'),
    ('de000000-0000-4000-8000-000000000002', c1, 'Từ vựng chủ đề Giáo dục và Công nghệ (20 từ)', 'link', '/tin-tuc/teaching-the-teachers-ai-colombia'),
    ('de000000-0000-4000-8000-000000000003', c1, 'Cấu trúc bài Writing Task 2: mở bài, 2 thân bài, kết bài', 'link', '/tin-tuc/5-loi-writing-task-2'),
    ('de000000-0000-4000-8000-000000000004', c2, 'Chủ đề tuần: Should schools teach AI?', 'link', '/tin-tuc/teaching-the-teachers-ai-colombia'),
    ('de000000-0000-4000-8000-000000000005', c2, 'Mẫu câu nêu ý kiến và phản biện lịch sự', 'link', '/tin-tuc/5-loi-writing-task-2'),
    ('de000000-0000-4000-8000-000000000006', c3, 'Bài 1 – My school day (A2)', 'link', '/tin-tuc'),
    ('de000000-0000-4000-8000-000000000007', c3, 'Từ vựng A2: đồ vật trong lớp học', 'link', '/tin-tuc')
  on conflict (id) do nothing;

  -- 4. Assignments (some already due, some upcoming)
  insert into public.assignments (id, class_id, title, instructions, skill, max_score, due_at, created_at) values
    ('da000000-0000-4000-8000-000000000001', c1, 'Reading – Teaching the Teachers', 'Đọc bài và trả lời 10 câu hỏi True / False / Not Given.', 'reading', 10, now() - interval '9 days', now() - interval '16 days'),
    ('da000000-0000-4000-8000-000000000002', c1, 'Listening – Section 2: A school tour', 'Nghe và điền 10 chỗ trống, mỗi chỗ không quá hai từ.', 'listening', 10, now() - interval '6 days', now() - interval '12 days'),
    ('da000000-0000-4000-8000-000000000003', c1, 'Writing Task 2 – Remote learning', 'Some people think online learning is as effective as classroom learning. To what extent do you agree or disagree? Viết ít nhất 250 từ.', 'writing', 9, now() - interval '2 days', now() - interval '8 days'),
    ('da000000-0000-4000-8000-000000000004', c1, 'Speaking Part 3 – Who should teach AI?', 'Ghi âm 2 phút trả lời: Who should teach young people about AI: schools, parents or tech companies?', 'speaking', 9, now() + interval '4 days', now() - interval '1 day'),
    ('da000000-0000-4000-8000-000000000005', c2, 'Speaking – Describe a useful app', 'Ghi âm 1–2 phút theo dạng IELTS Speaking Part 2.', 'speaking', 9, now() - interval '3 days', now() - interval '10 days'),
    ('da000000-0000-4000-8000-000000000006', c2, 'Listening – News headlines', 'Nghe 5 tin ngắn và chọn tiêu đề đúng.', 'listening', 10, now() + interval '3 days', now() - interval '2 days'),
    ('da000000-0000-4000-8000-000000000007', c3, 'Reading – A2 Key Part 1: Notices', 'Đọc 6 thông báo ngắn và chọn nghĩa đúng.', 'reading', 6, now() - interval '5 days', now() - interval '12 days'),
    ('da000000-0000-4000-8000-000000000008', c3, 'Writing – Email to a friend (25 words)', 'Viết email ngắn kể về ngày học đầu tiên của bạn.', 'writing', 5, now() + interval '5 days', now() - interval '1 day')
  on conflict (id) do nothing;

  -- 5. Submissions: past assignments mostly done and graded; one waits for grading
  for a in select * from public.assignments where id::text like 'da000000%' loop
    n := 0;
    for m in select student_id from public.class_members where class_id = a.class_id order by student_id loop
      n := n + 1;
      -- leave a few gaps so progress differs between students
      continue when (a.due_at > now() and n % 2 = 0) or (n = 5 and a.skill = 'writing');
      sc := (round((a.max_score * (0.55 + (abs(hashtext(m.student_id::text || a.id::text)) % 40) / 100.0)) * 2) / 2)::numeric(4,1);
      insert into public.submissions (assignment_id, student_id, text_answer, submitted_at, score, feedback, graded_at)
      values (
        a.id, m.student_id,
        case a.skill
          when 'writing' then 'In recent years, online learning has become increasingly popular. While it offers flexibility, I believe classroom learning remains more effective for most students because ...'
          when 'speaking' then 'Bài ghi âm (dữ liệu mẫu).'
          else 'Đã làm bài trên web.'
        end,
        least(coalesce(a.due_at, now()), now()) - interval '1 day',
        case when a.due_at < now() and not (a.skill = 'writing' and n = 2) then sc end,
        case when a.due_at < now() and not (a.skill = 'writing' and n = 2) then
          case when sc / a.max_score >= 0.8 then 'Rất tốt! Ý rõ ràng, từ vựng đa dạng. Tiếp tục luyện câu phức.'
               when sc / a.max_score >= 0.65 then 'Khá. Cần thêm ví dụ cụ thể và chú ý thì của động từ.'
               else 'Cần cố gắng thêm. Xem lại cấu trúc bài và từ vựng trong tài liệu tuần này.' end
        end,
        case when a.due_at < now() and not (a.skill = 'writing' and n = 2) then now() - interval '12 hours' end
      ) on conflict (assignment_id, student_id) do nothing;
    end loop;
  end loop;

  -- 6. Posts on the homepage
  insert into public.posts (kind, title, slug, excerpt, body, level, author_id, published, published_at) values
    ('shoutout', 'Bình vừa đạt IELTS 8.0!', 'vinh-danh-binh-ielts-8',
     'Từ 7.0 lên 8.0 sau 10 tuần luyện Writing và Speaking cùng lớp C1. Giỏi quá Bình ơi!',
     'Bình (lớp IELTS C1) vừa nhận kết quả IELTS 8.0, tăng một band so với lần thi trước.' || chr(10) || chr(10) || 'Bí quyết của Bình: mỗi tuần viết lại bài Writing theo nhận xét và ghi âm Speaking ít nhất 3 lần.',
     null, 'd0000000-0000-4000-8000-000000000001', true, now() - interval '2 hours'),
    ('shoutout', 'Chúc mừng Minh Anh: Writing từ 5.5 lên 6.5 sau 4 tuần', 'vinh-danh-minh-anh-writing',
     'Minh Anh nộp đủ 4 bài Writing, sửa từng lỗi theo nhận xét và tăng một band.',
     'Minh Anh (lớp IELTS B1–B2 · Khóa 1) nộp đủ 4 bài Writing Task 2, mỗi bài đều viết lại theo nhận xét.' || chr(10) || chr(10) || 'Điểm Writing tăng từ 5.5 lên 6.5. Cả lớp cùng chúc mừng Minh Anh nhé!',
     null, 'd0000000-0000-4000-8000-000000000001', true, now() - interval '2 days'),
    ('shoutout', 'Lớp A2 Key: 4/4 bạn nộp bài đúng hạn cả tuần', 'vinh-danh-lop-a2-key',
     'Cô Hà khen cả lớp A2 Key vì chăm chỉ và đúng giờ.',
     'Tuần này cả 4 bạn lớp A2 Key đều nộp bài Reading đúng hạn. Cô Hà dành lời khen cho Phương Vy vì bài làm cẩn thận nhất.',
     null, 'd0000000-0000-4000-8000-000000000002', true, now() - interval '1 day'),
    ('shoutout', 'Speaking Club: Quốc Bảo nói trôi chảy 2 phút không cần ghi chú', 'vinh-danh-quoc-bao-speaking',
     'Một bước tiến lớn ở Speaking Part 2.',
     'Quốc Bảo trả lời trọn 2 phút chủ đề "Describe a useful app" mà không cần nhìn ghi chú.',
     null, 'd0000000-0000-4000-8000-000000000001', true, now() - interval '3 days'),
    ('blog', '5 lỗi Writing Task 2 thường gặp và cách sửa', '5-loi-writing-task-2',
     'Lạc đề, mở bài quá dài, thiếu ví dụ, lặp từ và kết bài thêm ý mới.',
     '1. Lạc đề: trả lời một câu hỏi khác với đề bài. Gạch chân từ khóa của đề trước khi viết.' || chr(10) || chr(10) ||
     '2. Mở bài quá dài: chỉ cần 2 câu, nhắc lại đề và nêu quan điểm.' || chr(10) || chr(10) ||
     '3. Thiếu ví dụ: mỗi thân bài cần một ví dụ cụ thể.' || chr(10) || chr(10) ||
     '4. Lặp từ: dùng từ đồng nghĩa và đại từ.' || chr(10) || chr(10) ||
     '5. Kết bài thêm ý mới: kết bài chỉ tóm tắt và nhắc lại quan điểm.',
     'B1–B2', 'd0000000-0000-4000-8000-000000000001', true, now() - interval '5 days'),
    ('blog', 'Học từ vựng từ tin tức: gặp mỗi từ 3 lần', 'hoc-tu-vung-tu-tin-tuc',
     'Đọc, nghe, rồi tự dùng: cách nhớ từ mới lâu hơn mà không cần học thuộc danh sách.',
     'Lần 1: đọc bài tin tức và gạch chân 5 từ mới, đoán nghĩa từ ngữ cảnh.' || chr(10) || chr(10) ||
     'Lần 2: nghe lại bài hoặc tìm một bản tin khác có cùng từ.' || chr(10) || chr(10) ||
     'Lần 3: tự viết 2 câu về cuộc sống của bạn với mỗi từ, rồi nói to lên.',
     'A2–C1', 'd0000000-0000-4000-8000-000000000001', true, now() - interval '7 days'),
    ('blog', 'IELTS Speaking Part 3: trả lời dài và có ý hơn với PEEL', 'speaking-part-3-peel',
     'Point, Explain, Example, Link: khung 4 bước giúp câu trả lời rõ ràng và tự nhiên.',
     'Point: nêu ý chính trong một câu.' || chr(10) || chr(10) ||
     'Explain: giải thích vì sao.' || chr(10) || chr(10) ||
     'Example: đưa ví dụ từ đời sống hoặc tin tức.' || chr(10) || chr(10) ||
     'Link: nối lại với câu hỏi.',
     'B1–C1', 'd0000000-0000-4000-8000-000000000001', true, now() - interval '9 days'),
    ('shoutout', 'Chúc mừng lớp B2: 6/6 bạn nộp đủ bài Reading', 'vinh-danh-lop-b2-nhap',
     'Bản nháp của cô Hà, đang chờ quản trị duyệt.', 'Cả lớp B2 nộp đủ bài Reading tuần này.',
     null, 'd0000000-0000-4000-8000-000000000002', false, null)
  on conflict (slug) do nothing;
end $$;

select 'Đã tạo dữ liệu mẫu' as ket_qua,
  (select count(*) from public.profiles p join auth.users u on u.id = p.id where u.raw_user_meta_data ->> 'demo' = 'true') as tai_khoan,
  (select count(*) from public.classes where id::text like 'dc000000%') as lop,
  (select count(*) from public.submissions s join public.assignments a on a.id = s.assignment_id where a.id::text like 'da000000%') as bai_nop;

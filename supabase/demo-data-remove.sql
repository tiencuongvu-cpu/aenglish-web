-- Xóa toàn bộ dữ liệu mẫu (tài khoản demo, lớp, bài tập, bài nộp, bài viết của tài khoản demo).
-- Dữ liệu thật không bị ảnh hưởng. KHÔNG hoàn tác được.
delete from public.posts
where author_id in (select id from auth.users where raw_user_meta_data ->> 'demo' = 'true');
delete from auth.users where raw_user_meta_data ->> 'demo' = 'true';
select 'Đã xóa dữ liệu mẫu' as ket_qua;

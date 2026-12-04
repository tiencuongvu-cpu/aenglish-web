-- An English – remove ALL demo data (demo accounts and their classes, tasks, submissions and posts).
-- Real data is not touched. This CANNOT be undone.
delete from public.posts
where author_id in (select id from auth.users where raw_user_meta_data ->> 'demo' = 'true');
delete from auth.users where raw_user_meta_data ->> 'demo' = 'true';
select 'Demo data removed' as result;

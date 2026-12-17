-- 28. Study tips: tags so tips can be filtered by skill, course and question type (Vu, 17 Dec 2026).
-- Additive only: one new column on posts with an empty default, and an index. No rows are changed.
-- Tags look like 'skill:listening', 'course:ielts', 'type:map-labelling'. Posts RLS already covers the column.
alter table public.posts add column if not exists tags text[] not null default '{}';
create index if not exists posts_tags_idx on public.posts using gin (tags);

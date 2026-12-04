-- An English – migration 001: class leaderboard for students
-- Run once in Supabase: SQL Editor > New query > paste > Run. Safe to run again.
--
-- Students cannot read each other's scores (Row Level Security). This function returns
-- only a short name, the number of tasks handed in and the average mark for one class,
-- and only to members of that class, its teacher or the admin.

create or replace function public.class_leaderboard(cid uuid)
returns table (student_id uuid, display_name text, submitted int, avg_pct int)
language sql
stable
security definer
set search_path = public
as $$
  select
    m.student_id,
    -- Vietnamese names: the last two words are the given name (e.g. "Nguyễn Minh Anh" -> "Minh Anh")
    array_to_string((regexp_split_to_array(trim(p.full_name), '\s+'))[greatest(array_length(regexp_split_to_array(trim(p.full_name), '\s+'), 1) - 1, 1):], ' '),
    count(s.id)::int,
    round(avg(case when s.score is not null then s.score / a.max_score * 100 end))::int
  from public.class_members m
  join public.profiles p on p.id = m.student_id
  left join public.assignments a on a.class_id = m.class_id
  left join public.submissions s on s.assignment_id = a.id and s.student_id = m.student_id
  where m.class_id = cid
    and (public.is_member(cid) or public.owns_class(cid))
  group by m.student_id, p.full_name;
$$;

revoke all on function public.class_leaderboard(uuid) from public, anon;
grant execute on function public.class_leaderboard(uuid) to authenticated;

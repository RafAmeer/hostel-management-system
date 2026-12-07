-- Run this in the Supabase SQL Editor on the MORNING of the showcase
-- (a few minutes before you present). It moves the 6 demo students who are
-- "currently out" to fresh times, so the Warden > Curfew tab shows:
--   4 students OUT (25 min, 50 min, 1h20, 2h20 ago)
--   2 students OVERDUE (out for 5h30 and 6h40 — over the 4-hour limit)
-- Safe to run more than once. Only touches demo students.
with outs(email, mins) as (values
  ('demo.student29@dormsphere.demo', 25),
  ('demo.student37@dormsphere.demo', 50),
  ('demo.student40@dormsphere.demo', 80),
  ('demo.student10@dormsphere.demo', 140),
  ('demo.student13@dormsphere.demo', 330),
  ('demo.student15@dormsphere.demo', 400)
),
latest as (
  select distinct on (l.student_id) l.id, o.mins
  from public.curfew_logs l
  join auth.users u on u.id = l.student_id
  join outs o on o.email = u.email
  where l.scan_type = 'check_out'
  order by l.student_id, l.timestamp desc
)
update public.curfew_logs c
   set timestamp = now() - make_interval(mins => latest.mins)
  from latest
 where c.id = latest.id;

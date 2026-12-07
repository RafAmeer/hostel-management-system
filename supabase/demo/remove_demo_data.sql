-- Removes the DormSphere showcase demo data (added 7 Dec 2026).
-- Run in the Supabase SQL Editor after the showcase.
-- Deletes the 50 demo students (demo.student01..50@dormsphere.demo) and
-- everything they own. The 4 showcase.* accounts, real tester accounts and
-- the hostel rooms are kept. Demo announcements by Showcase Warden go too.
begin;
create temp table old_demo on commit drop as
  select id from auth.users where email similar to 'demo.student[0-9]{2}@dormsphere.demo';
delete from public.help_messages where ticket_id in (select id from public.help_tickets where student_id in (select id from old_demo));
delete from public.help_tickets where student_id in (select id from old_demo);
delete from public.bookings    where student_id in (select id from old_demo);
delete from public.complaints  where student_id in (select id from old_demo);
delete from public.payments    where student_id in (select id from old_demo);
delete from public.curfew_logs where student_id in (select id from old_demo);
delete from public.device_bindings where student_id in (select id from old_demo);
delete from public.announcements where created_by = 'e8563999-77f4-4a78-8e76-3b86052a0368';
delete from auth.users where id in (select id from old_demo);
-- keep room occupancy honest
update public.rooms r set occupied_count = (select count(*) from public.bookings b where b.room_id = r.id and b.status = 'approved');
-- tidy the activity feed
delete from public.audit_logs where actor_name in ('Showcase Warden','Showcase Finance','Showcase Technician') or created_at = now();
commit;

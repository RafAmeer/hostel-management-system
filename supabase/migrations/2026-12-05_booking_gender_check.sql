-- DormSphere: block room bookings that don't match the room's gender.
-- The app already disables wrong-gender rooms, but this makes the database
-- enforce it too, so a request sent straight to the API is also refused.
-- Safe to run more than once.

create or replace function public.check_booking_gender()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_room_gender    text;
  v_student_gender text;
begin
  -- Placeholder-room bookings (room_id is null) have no room row to check.
  if new.room_id is null then
    return new;
  end if;

  select gender into v_room_gender from public.rooms where id = new.room_id;
  select gender into v_student_gender from public.profiles where id = new.student_id;

  if v_room_gender is not null
     and v_student_gender is not null
     and lower(v_room_gender) <> lower(v_student_gender) then
    raise exception 'This room is for % students only.', lower(v_room_gender)
      using errcode = 'P0001';
  end if;

  return new;
end;
$$;

-- Trigger function only: nobody needs to call it through the API.
revoke execute on function public.check_booking_gender() from public, anon, authenticated;

drop trigger if exists trg_booking_gender_check on public.bookings;
create trigger trg_booking_gender_check
  before insert on public.bookings
  for each row execute function public.check_booking_gender();

begin;

create table if not exists public.timeline (
  id uuid primary key default gen_random_uuid(),
  year text not null check (char_length(btrim(year)) between 1 and 50),
  title text not null check (char_length(btrim(title)) between 1 and 300),
  description text not null check (char_length(btrim(description)) between 1 and 5000),
  display_order integer not null default 0 check (display_order between 0 and 10000),
  created_at timestamptz not null default now()
);

create index if not exists timeline_display_order_created_at_idx
  on public.timeline (display_order asc, created_at asc);

alter table public.timeline enable row level security;

revoke all on table public.timeline from public, anon, authenticated;
grant select on table public.timeline to anon, authenticated;
grant insert, delete on table public.timeline to authenticated;

drop policy if exists timeline_public_read on public.timeline;
create policy timeline_public_read
on public.timeline
for select to anon, authenticated
using (true);

drop policy if exists timeline_admin_insert on public.timeline;
create policy timeline_admin_insert
on public.timeline
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists timeline_admin_delete on public.timeline;
create policy timeline_admin_delete
on public.timeline
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

commit;

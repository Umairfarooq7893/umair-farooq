begin;

create table if not exists public.instagram_reels (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(btrim(title)) between 1 and 200),
  reel_url text not null check (length(btrim(reel_url)) > 0),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists instagram_reels_published_created_at_idx
  on public.instagram_reels (created_at desc)
  where published is true;

alter table public.instagram_reels enable row level security;

revoke all on table public.instagram_reels from public, anon, authenticated;
grant select on table public.instagram_reels to anon, authenticated;
grant insert, update, delete on table public.instagram_reels to authenticated;

drop policy if exists instagram_reels_public_read_published on public.instagram_reels;
drop policy if exists instagram_reels_select_guard on public.instagram_reels;
drop policy if exists instagram_reels_admin_insert on public.instagram_reels;
drop policy if exists instagram_reels_insert_guard on public.instagram_reels;
drop policy if exists instagram_reels_admin_update on public.instagram_reels;
drop policy if exists instagram_reels_update_guard on public.instagram_reels;
drop policy if exists instagram_reels_admin_delete on public.instagram_reels;
drop policy if exists instagram_reels_delete_guard on public.instagram_reels;

create policy instagram_reels_public_read_published
on public.instagram_reels as permissive
for select to anon, authenticated
using (
  published is true
  or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

create policy instagram_reels_select_guard
on public.instagram_reels as restrictive
for select to anon, authenticated
using (
  published is true
  or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

create policy instagram_reels_admin_insert
on public.instagram_reels as permissive
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy instagram_reels_insert_guard
on public.instagram_reels as restrictive
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy instagram_reels_admin_update
on public.instagram_reels as permissive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy instagram_reels_update_guard
on public.instagram_reels as restrictive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy instagram_reels_admin_delete
on public.instagram_reels as permissive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy instagram_reels_delete_guard
on public.instagram_reels as restrictive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

commit;

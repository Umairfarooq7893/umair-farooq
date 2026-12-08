begin;

create table if not exists public.biography (
  id smallint primary key default 1 check (id = 1),
  content text not null default '',
  images text[] not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.biography enable row level security;

revoke all on table public.biography from public, anon, authenticated;
grant select on table public.biography to anon, authenticated;
grant insert, update, delete on table public.biography to authenticated;

drop policy if exists biography_public_read on public.biography;
create policy biography_public_read
on public.biography
for select to anon, authenticated
using (true);

drop policy if exists biography_admin_insert on public.biography;
create policy biography_admin_insert
on public.biography
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists biography_admin_update on public.biography;
create policy biography_admin_update
on public.biography
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists biography_admin_delete on public.biography;
create policy biography_admin_delete
on public.biography
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create or replace function public.set_biography_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists biography_updated_at on public.biography;
create trigger biography_updated_at
before update on public.biography
for each row
execute function public.set_biography_updated_at();

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'biography',
  'biography',
  true,
  10485760,
  array['image/avif', 'image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists biography_images_public_read on storage.objects;
create policy biography_images_public_read
on storage.objects
for select to public
using (bucket_id = 'biography');

drop policy if exists biography_images_admin_insert on storage.objects;
create policy biography_images_admin_insert
on storage.objects
for insert to authenticated
with check (
  bucket_id = 'biography'
  and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

drop policy if exists biography_images_admin_update on storage.objects;
create policy biography_images_admin_update
on storage.objects
for update to authenticated
using (
  bucket_id = 'biography'
  and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
)
with check (
  bucket_id = 'biography'
  and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

drop policy if exists biography_images_admin_delete on storage.objects;
create policy biography_images_admin_delete
on storage.objects
for delete to authenticated
using (
  bucket_id = 'biography'
  and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

commit;

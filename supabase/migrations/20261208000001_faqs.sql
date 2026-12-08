begin;

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null check (char_length(btrim(question)) between 1 and 500),
  answer text not null check (char_length(btrim(answer)) between 1 and 10000),
  display_order integer not null default 0 check (display_order between 0 and 10000),
  created_at timestamptz not null default now()
);

alter table public.faqs enable row level security;

revoke all on table public.faqs from public, anon, authenticated;
grant select on table public.faqs to anon, authenticated;
grant insert, delete on table public.faqs to authenticated;

drop policy if exists faqs_public_read on public.faqs;
create policy faqs_public_read
on public.faqs
for select to anon, authenticated
using (true);

drop policy if exists faqs_admin_insert on public.faqs;
create policy faqs_admin_insert
on public.faqs
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists faqs_admin_delete on public.faqs;
create policy faqs_admin_delete
on public.faqs
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

commit;

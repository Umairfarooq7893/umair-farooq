begin;

create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  text text not null check (char_length(btrim(text)) between 1 and 5000),
  author text not null default 'Umair Farooq' check (char_length(btrim(author)) between 1 and 200),
  created_at timestamptz not null default now()
);

create index if not exists quotes_created_at_idx
  on public.quotes (created_at desc);

alter table public.quotes enable row level security;

revoke all on table public.quotes from public, anon, authenticated;
grant select on table public.quotes to anon, authenticated;
grant insert, delete on table public.quotes to authenticated;

drop policy if exists quotes_public_read on public.quotes;
create policy quotes_public_read
on public.quotes
for select to anon, authenticated
using (true);

drop policy if exists quotes_admin_insert on public.quotes;
create policy quotes_admin_insert
on public.quotes
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists quotes_admin_delete on public.quotes;
create policy quotes_admin_delete
on public.quotes
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

commit;

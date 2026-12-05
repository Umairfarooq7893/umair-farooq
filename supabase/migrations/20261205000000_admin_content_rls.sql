begin;

alter table public.writings enable row level security;
alter table public.podcasts enable row level security;
alter table public.bookings enable row level security;
alter table public.contact_enquiries enable row level security;

revoke all on table
  public.writings,
  public.podcasts,
  public.bookings,
  public.contact_enquiries
from public, anon, authenticated;

do $$
declare
  column_privilege record;
  grantee_sql text;
begin
  for column_privilege in
    select distinct table_schema, table_name, column_name, grantee
    from information_schema.column_privileges
    where table_schema = 'public'
      and table_name in ('bookings', 'contact_enquiries')
      and privilege_type = 'INSERT'
      and grantee in ('PUBLIC', 'anon', 'authenticated')
  loop
    grantee_sql := case
      when column_privilege.grantee = 'PUBLIC' then 'PUBLIC'
      else quote_ident(column_privilege.grantee)
    end;

    execute format(
      'revoke insert (%I) on table %I.%I from %s',
      column_privilege.column_name,
      column_privilege.table_schema,
      column_privilege.table_name,
      grantee_sql
    );
  end loop;
end;
$$;

grant select on table public.writings, public.podcasts to anon, authenticated;
grant insert, update, delete on table public.writings, public.podcasts to authenticated;

grant insert (
  full_name,
  organisation,
  email,
  phone,
  request_type,
  preferred_location,
  preferred_date,
  topic
) on table public.bookings to anon, authenticated;

grant insert (
  full_name,
  email,
  subject,
  enquiry_type,
  message
) on table public.contact_enquiries to anon, authenticated;

grant select, update, delete on table public.bookings, public.contact_enquiries to authenticated;

drop policy if exists writings_public_read_published on public.writings;
drop policy if exists writings_select_guard on public.writings;
drop policy if exists writings_admin_insert on public.writings;
drop policy if exists writings_insert_guard on public.writings;
drop policy if exists writings_admin_update on public.writings;
drop policy if exists writings_update_guard on public.writings;
drop policy if exists writings_admin_delete on public.writings;
drop policy if exists writings_delete_guard on public.writings;

create policy writings_public_read_published
on public.writings as permissive
for select to anon, authenticated
using (
  published is true
  or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

create policy writings_select_guard
on public.writings as restrictive
for select to anon, authenticated
using (
  published is true
  or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

create policy writings_admin_insert
on public.writings as permissive
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy writings_insert_guard
on public.writings as restrictive
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy writings_admin_update
on public.writings as permissive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy writings_update_guard
on public.writings as restrictive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy writings_admin_delete
on public.writings as permissive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy writings_delete_guard
on public.writings as restrictive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists podcasts_public_read_published on public.podcasts;
drop policy if exists podcasts_select_guard on public.podcasts;
drop policy if exists podcasts_admin_insert on public.podcasts;
drop policy if exists podcasts_insert_guard on public.podcasts;
drop policy if exists podcasts_admin_update on public.podcasts;
drop policy if exists podcasts_update_guard on public.podcasts;
drop policy if exists podcasts_admin_delete on public.podcasts;
drop policy if exists podcasts_delete_guard on public.podcasts;

create policy podcasts_public_read_published
on public.podcasts as permissive
for select to anon, authenticated
using (
  published is true
  or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

create policy podcasts_select_guard
on public.podcasts as restrictive
for select to anon, authenticated
using (
  published is true
  or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

create policy podcasts_admin_insert
on public.podcasts as permissive
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy podcasts_insert_guard
on public.podcasts as restrictive
for insert to authenticated
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy podcasts_admin_update
on public.podcasts as permissive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy podcasts_update_guard
on public.podcasts as restrictive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy podcasts_admin_delete
on public.podcasts as permissive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy podcasts_delete_guard
on public.podcasts as restrictive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists bookings_admin_read on public.bookings;
drop policy if exists bookings_select_guard on public.bookings;
drop policy if exists bookings_public_insert on public.bookings;
drop policy if exists bookings_insert_guard on public.bookings;
drop policy if exists bookings_admin_update on public.bookings;
drop policy if exists bookings_update_guard on public.bookings;
drop policy if exists bookings_admin_delete on public.bookings;
drop policy if exists bookings_delete_guard on public.bookings;

create policy bookings_admin_read
on public.bookings as permissive
for select to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy bookings_select_guard
on public.bookings as restrictive
for select to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy bookings_public_insert
on public.bookings as permissive
for insert to anon, authenticated
with check (
  full_name is not null
  and btrim(full_name) <> ''
  and email is not null
  and btrim(email) <> ''
  and request_type in (
    'podcast-guest',
    'collaboration',
    'institutional-conversation'
  )
  and preferred_location in (
    'your-location',
    'umair-location',
    'podcast-studio'
  )
  and topic is not null
  and btrim(topic) <> ''
);

create policy bookings_insert_guard
on public.bookings as restrictive
for insert to anon, authenticated
with check (
  full_name is not null
  and btrim(full_name) <> ''
  and email is not null
  and btrim(email) <> ''
  and request_type in (
    'podcast-guest',
    'collaboration',
    'institutional-conversation'
  )
  and preferred_location in (
    'your-location',
    'umair-location',
    'podcast-studio'
  )
  and topic is not null
  and btrim(topic) <> ''
);

create policy bookings_admin_update
on public.bookings as permissive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy bookings_update_guard
on public.bookings as restrictive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy bookings_admin_delete
on public.bookings as permissive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy bookings_delete_guard
on public.bookings as restrictive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists contact_enquiries_admin_read on public.contact_enquiries;
drop policy if exists contact_enquiries_select_guard on public.contact_enquiries;
drop policy if exists contact_enquiries_public_insert on public.contact_enquiries;
drop policy if exists contact_enquiries_insert_guard on public.contact_enquiries;
drop policy if exists contact_enquiries_admin_update on public.contact_enquiries;
drop policy if exists contact_enquiries_update_guard on public.contact_enquiries;
drop policy if exists contact_enquiries_admin_delete on public.contact_enquiries;
drop policy if exists contact_enquiries_delete_guard on public.contact_enquiries;

create policy contact_enquiries_admin_read
on public.contact_enquiries as permissive
for select to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy contact_enquiries_select_guard
on public.contact_enquiries as restrictive
for select to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy contact_enquiries_public_insert
on public.contact_enquiries as permissive
for insert to anon, authenticated
with check (
  full_name is not null
  and btrim(full_name) <> ''
  and email is not null
  and btrim(email) <> ''
  and subject is not null
  and btrim(subject) <> ''
  and enquiry_type in (
    'general',
    'podcast',
    'collaboration',
    'organisation'
  )
  and message is not null
  and btrim(message) <> ''
);

create policy contact_enquiries_insert_guard
on public.contact_enquiries as restrictive
for insert to anon, authenticated
with check (
  full_name is not null
  and btrim(full_name) <> ''
  and email is not null
  and btrim(email) <> ''
  and subject is not null
  and btrim(subject) <> ''
  and enquiry_type in (
    'general',
    'podcast',
    'collaboration',
    'organisation'
  )
  and message is not null
  and btrim(message) <> ''
);

create policy contact_enquiries_admin_update
on public.contact_enquiries as permissive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy contact_enquiries_update_guard
on public.contact_enquiries as restrictive
for update to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy contact_enquiries_admin_delete
on public.contact_enquiries as permissive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy contact_enquiries_delete_guard
on public.contact_enquiries as restrictive
for delete to authenticated
using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

commit;

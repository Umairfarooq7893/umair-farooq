begin;

alter table public.writings
  add column if not exists category text;

alter table public.writings
  drop constraint if exists writings_category_check;

alter table public.writings
  add constraint writings_category_check
  check (
    category is null
    or category in (
      'Social Criticism',
      'Technology Criticism',
      'Unnecessary Systems',
      'Education System',
      'Created Systems'
    )
  );

commit;

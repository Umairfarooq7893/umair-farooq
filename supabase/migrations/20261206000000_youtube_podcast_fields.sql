begin;

alter table public.podcasts
  add column if not exists youtube_url text,
  add column if not exists category text;

alter table public.podcasts
  drop column if exists audio_url;

alter table public.podcasts
  drop constraint if exists podcasts_category_check;

alter table public.podcasts
  add constraint podcasts_category_check
  check (
    category is null
    or category in (
      'Education & Career',
      'CEOs & Entrepreneurs',
      'Technology & Innovation',
      'Social Impact',
      'Personal Journeys'
    )
  );

commit;

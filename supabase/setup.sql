-- Il sentiero dell'anima: schema iniziale e aggiornamenti idempotenti
-- Eseguire nel SQL Editor del progetto Supabase.
-- L'autorizzazione si basa su app_metadata.role = 'admin', mai su user_metadata.

create extension if not exists pgcrypto;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  body_markdown text not null default '',
  body_json jsonb,
  category_id uuid references public.categories(id) on delete set null,
  cover_image_path text,
  video_url text,
  status text not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.articles add column if not exists body_json jsonb;
alter table public.articles drop constraint if exists articles_status_check;
alter table public.articles add constraint articles_status_check
  check (status in ('draft', 'published', 'trash'));

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  file_path text not null unique,
  file_name text not null,
  mime_type text not null,
  media_type text not null check (media_type in ('image', 'video')),
  file_size bigint not null default 0,
  alt_text text,
  caption text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.media_assets add column if not exists file_size bigint not null default 0;

create table if not exists public.article_media (
  article_id uuid not null references public.articles(id) on delete cascade,
  media_id uuid not null references public.media_assets(id) on delete cascade,
  position integer not null default 0,
  caption text,
  primary key (article_id, media_id)
);

create index if not exists articles_publication_idx on public.articles(status, published_at desc);
create index if not exists articles_category_idx on public.articles(category_id);
create index if not exists article_media_position_idx on public.article_media(article_id, position);
create index if not exists media_assets_created_at_idx on public.media_assets(created_at desc);

alter table public.categories enable row level security;
alter table public.articles enable row level security;
alter table public.media_assets enable row level security;
alter table public.article_media enable row level security;

drop policy if exists "Categories are publicly readable" on public.categories;
create policy "Categories are publicly readable" on public.categories
for select to anon, authenticated using (true);

drop policy if exists "Admins manage categories" on public.categories;
create policy "Admins manage categories" on public.categories
for all to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Published articles are public" on public.articles;
create policy "Published articles are public" on public.articles
for select to anon, authenticated
using (status = 'published' or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins insert articles" on public.articles;
create policy "Admins insert articles" on public.articles
for insert to authenticated
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins update articles" on public.articles;
create policy "Admins update articles" on public.articles
for update to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins delete articles" on public.articles;
create policy "Admins delete articles" on public.articles
for delete to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins manage media metadata" on public.media_assets;
create policy "Admins manage media metadata" on public.media_assets
for all to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Article media visible with published article" on public.article_media;
create policy "Article media visible with published article" on public.article_media
for select to anon, authenticated
using (
  exists (select 1 from public.articles a
    where a.id = article_media.article_id and a.status = 'published')
  or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

drop policy if exists "Admins manage article media" on public.article_media;
create policy "Admins manage article media" on public.article_media
for all to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

grant select on public.categories to anon, authenticated;
grant select on public.articles to anon, authenticated;
grant insert, update, delete on public.articles to authenticated;
grant insert, update, delete on public.categories to authenticated;
grant select, insert, update, delete on public.media_assets to authenticated;
grant select on public.article_media to anon, authenticated;
grant insert, update, delete on public.article_media to authenticated;

-- Un bucket privato: nessun file è direttamente scaricabile tramite un URL pubblico.
-- L'applicazione genera URL firmati dopo aver verificato il ruolo admin o il collegamento
-- a un articolo pubblicato.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'blog-media', 'blog-media', false, 6291456,
  array['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm']
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read blog media" on storage.objects;
drop policy if exists "Admins read blog media" on storage.objects;
create policy "Admins read blog media" on storage.objects
for select to authenticated using (
  bucket_id = 'blog-media'
  and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

drop policy if exists "Admins upload blog media" on storage.objects;
create policy "Admins upload blog media" on storage.objects
for insert to authenticated with check (
  bucket_id = 'blog-media' and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

drop policy if exists "Admins update blog media" on storage.objects;
create policy "Admins update blog media" on storage.objects
for update to authenticated using (
  bucket_id = 'blog-media' and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
) with check (
  bucket_id = 'blog-media' and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

drop policy if exists "Admins delete blog media" on storage.objects;
create policy "Admins delete blog media" on storage.objects
for delete to authenticated using (
  bucket_id = 'blog-media' and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);

insert into public.categories (name, slug, sort_order) values
  ('Spiritualità e consapevolezza', 'spiritualita', 1),
  ('Astrologia', 'astrologia', 2),
  ('Cosmologia e universo', 'cosmologia', 3),
  ('Natura e connessione con la Terra', 'natura', 4),
  ('Riflessioni e percorsi interiori', 'riflessioni', 5)
on conflict (slug) do nothing;

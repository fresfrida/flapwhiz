-- PlayWhiz: scores + profiles. Additive only. Run once in Supabase SQL editor.
create table if not exists public.scores (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id),
  nickname text not null check (char_length(nickname) between 1 and 20),
  avatar text not null check (avatar in ('bird-pink','bird-blue','car-pink','car-blue')),
  topic text not null check (topic in ('multiplication','division')),
  times_table int not null check (times_table between 2 and 12),
  score int not null check (score between 0 and 1000),
  created_at timestamptz not null default now()
);
create index if not exists scores_score_idx on public.scores (score desc, created_at asc);
alter table public.scores enable row level security;
create policy "scores are public to read" on public.scores for select using (true);
create policy "players insert own scores" on public.scores for insert to authenticated
  with check (user_id = auth.uid());

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id),
  extra_skins_unlocked boolean not null default false,
  stripe_session_id text,
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "players read own profile" on public.profiles for select to authenticated
  using (user_id = auth.uid());
-- No insert/update policy: only the server (service role) writes profiles.

-- Check query (should return 2 rows, both rowsecurity = true):
select tablename, rowsecurity from pg_tables where schemaname = 'public' and tablename in ('scores','profiles');

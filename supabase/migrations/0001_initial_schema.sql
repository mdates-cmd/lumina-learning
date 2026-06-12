-- Lumina initial schema (Phase A).
-- Data model per Platform North Star §7; RLS on every table, owner-scoped
-- with `auth.uid()`. Service role (Stripe webhook, future agents) bypasses RLS.

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- users — profile row extending auth.users
-- ---------------------------------------------------------------------------

create table public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  lumina_profile jsonb not null default '{}'::jsonb,
  subscription_status text not null default 'none'
    check (subscription_status in ('none', 'trialing', 'active', 'past_due', 'canceled')),
  stripe_customer_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger users_set_updated_at
  before update on public.users
  for each row execute function public.set_updated_at();

-- Mirror new auth users into public.users.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', null)
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.users enable row level security;

create policy "users_select_own" on public.users
  for select using (id = auth.uid());
create policy "users_update_own" on public.users
  for update using (id = auth.uid()) with check (id = auth.uid());

-- ---------------------------------------------------------------------------
-- family_members
-- ---------------------------------------------------------------------------

create table public.family_members (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references public.users (id) on delete cascade,
  name text not null,
  relationship text not null default 'child'
    check (relationship in ('child', 'partner', 'other')),
  birth_date date,
  profile jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index family_members_owner_idx on public.family_members (owner_user_id);

create trigger family_members_set_updated_at
  before update on public.family_members
  for each row execute function public.set_updated_at();

alter table public.family_members enable row level security;

create policy "family_members_all_own" on public.family_members
  for all using (owner_user_id = auth.uid()) with check (owner_user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- charts — birth chart records (computation is Phase B; schema only)
-- ---------------------------------------------------------------------------

create table public.charts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  family_member_id uuid references public.family_members (id) on delete cascade,
  chart_type text not null default 'natal',
  birth_data jsonb not null default '{}'::jsonb,
  computed jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index charts_user_idx on public.charts (user_id);

create trigger charts_set_updated_at
  before update on public.charts
  for each row execute function public.set_updated_at();

alter table public.charts enable row level security;

create policy "charts_all_own" on public.charts
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- conversations + messages
-- ---------------------------------------------------------------------------

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  family_member_id uuid references public.family_members (id) on delete set null,
  agent text not null default 'life'
    check (agent in ('life', 'couples', 'finance', 'quest', 'builder', 'onboarding')),
  title text,
  status text not null default 'active'
    check (status in ('active', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index conversations_user_idx on public.conversations (user_id);

create trigger conversations_set_updated_at
  before update on public.conversations
  for each row execute function public.set_updated_at();

alter table public.conversations enable row level security;

create policy "conversations_all_own" on public.conversations
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id uuid not null references public.users (id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index messages_conversation_idx on public.messages (conversation_id);
create index messages_user_idx on public.messages (user_id);

alter table public.messages enable row level security;

create policy "messages_select_own" on public.messages
  for select using (user_id = auth.uid());
create policy "messages_insert_own" on public.messages
  for insert with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id and c.user_id = auth.uid()
    )
  );

-- ---------------------------------------------------------------------------
-- quests
-- ---------------------------------------------------------------------------

create table public.quests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  family_member_id uuid references public.family_members (id) on delete cascade,
  subject text not null
    check (subject in ('math', 'science', 'history', 'language', 'art')),
  title text not null,
  description text,
  status text not null default 'draft'
    check (status in ('draft', 'active', 'completed', 'abandoned')),
  progress jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index quests_user_idx on public.quests (user_id);

create trigger quests_set_updated_at
  before update on public.quests
  for each row execute function public.set_updated_at();

alter table public.quests enable row level security;

create policy "quests_all_own" on public.quests
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- problem_atlas — public content; published entries readable by anyone,
-- writes only via service role (no insert/update/delete policies)
-- ---------------------------------------------------------------------------

create table public.problem_atlas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text,
  body text,
  category text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger problem_atlas_set_updated_at
  before update on public.problem_atlas
  for each row execute function public.set_updated_at();

alter table public.problem_atlas enable row level security;

create policy "problem_atlas_select_published" on public.problem_atlas
  for select using (published = true);

-- ---------------------------------------------------------------------------
-- builder_path_runs
-- ---------------------------------------------------------------------------

create table public.builder_path_runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  title text not null,
  goal text,
  status text not null default 'active'
    check (status in ('active', 'shipped', 'paused', 'abandoned')),
  artifacts jsonb not null default '{}'::jsonb,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index builder_path_runs_user_idx on public.builder_path_runs (user_id);

create trigger builder_path_runs_set_updated_at
  before update on public.builder_path_runs
  for each row execute function public.set_updated_at();

alter table public.builder_path_runs enable row level security;

create policy "builder_path_runs_all_own" on public.builder_path_runs
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------------------------------------------------------------------------
-- usage_log — append-only per user (no update/delete policies)
-- ---------------------------------------------------------------------------

create table public.usage_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  event text not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index usage_log_user_idx on public.usage_log (user_id);

alter table public.usage_log enable row level security;

create policy "usage_log_select_own" on public.usage_log
  for select using (user_id = auth.uid());
create policy "usage_log_insert_own" on public.usage_log
  for insert with check (user_id = auth.uid());

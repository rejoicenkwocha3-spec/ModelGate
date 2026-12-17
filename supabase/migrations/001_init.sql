-- ModelGate schema. Run once in Supabase → SQL Editor (or `supabase db push`).
create extension if not exists pgcrypto;

-- ───────── profiles ─────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  company text,
  plan text not null default 'free' check (plan in ('free','starter','pro','scale')),
  plan_updated_at timestamptz,
  stripe_customer_id text,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  insert into public.notifications (user_id, title, body)
  values (new.id, 'Welcome to ModelGate', 'Create an API key, add a provider and send your first request from the Playground.');
  return new;
end $$;

-- ───────── api keys (only a SHA-256 hash is stored) ─────────
create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  prefix text not null,
  key_hash text not null unique,
  config_id uuid,
  guardrail_id uuid,
  monthly_budget_usd numeric(12,4),
  rate_limit_per_min int not null default 60,
  revoked boolean not null default false,
  last_used_at timestamptz,
  created_at timestamptz not null default now()
);

-- ───────── provider credentials (encrypted by the app, AES-256-GCM) ─────────
create table if not exists public.provider_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null,
  label text not null,
  base_url text,
  encrypted_key text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.guardrails (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  rules jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.routing_configs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  strategy text not null default 'single' check (strategy in ('single','fallback','loadbalance')),
  targets jsonb not null default '[]'::jsonb,
  cache_enabled boolean not null default false,
  cache_ttl_seconds int not null default 3600,
  retries int not null default 1,
  created_at timestamptz not null default now()
);

alter table public.api_keys
  add constraint api_keys_config_fk foreign key (config_id) references public.routing_configs(id) on delete set null,
  add constraint api_keys_guardrail_fk foreign key (guardrail_id) references public.guardrails(id) on delete set null;

create table if not exists public.prompts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);
create table if not exists public.prompt_versions (
  id uuid primary key default gen_random_uuid(),
  prompt_id uuid not null references public.prompts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  version int not null,
  template text not null,
  model text not null default 'gemini-2.5-flash',
  params jsonb not null default '{}'::jsonb,
  note text,
  created_at timestamptz not null default now(),
  unique (prompt_id, version)
);

create table if not exists public.request_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  api_key_id uuid references public.api_keys(id) on delete set null,
  source text not null default 'api',
  provider text,
  model text,
  status text not null default 'success',
  http_status int,
  latency_ms int,
  prompt_tokens int not null default 0,
  completion_tokens int not null default 0,
  cost_usd numeric(14,6) not null default 0,
  cached boolean not null default false,
  guardrail_flags jsonb not null default '[]'::jsonb,
  request jsonb,
  response jsonb,
  error text,
  created_at timestamptz not null default now()
);
create index if not exists request_logs_user_created on public.request_logs (user_id, created_at desc);

create table if not exists public.cache_entries (
  user_id uuid not null references auth.users(id) on delete cascade,
  hash text not null,
  response jsonb not null,
  expires_at timestamptz not null,
  primary key (user_id, hash)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- verified payment events (written only by the Stripe webhook using the service role)
create table if not exists public.payment_events (
  id uuid primary key default gen_random_uuid(),
  stripe_event_id text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  email text,
  amount_cents int,
  plan text,
  created_at timestamptz not null default now()
);

-- trigger created after notifications exists
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ───────── Row Level Security ─────────
alter table public.profiles enable row level security;
alter table public.api_keys enable row level security;
alter table public.provider_keys enable row level security;
alter table public.guardrails enable row level security;
alter table public.routing_configs enable row level security;
alter table public.prompts enable row level security;
alter table public.prompt_versions enable row level security;
alter table public.request_logs enable row level security;
alter table public.cache_entries enable row level security;
alter table public.notifications enable row level security;
alter table public.payment_events enable row level security; -- no policies: service role only

create policy "profiles read own" on public.profiles for select using (auth.uid() = id);
-- users may edit name/company but NOT plan: plan changes only come from the verified webhook
create policy "profiles update own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
revoke update on public.profiles from authenticated, anon;
grant update (full_name, company) on public.profiles to authenticated;

do $$
declare t text;
begin
  foreach t in array array['api_keys','provider_keys','guardrails','routing_configs','prompts','prompt_versions','request_logs','cache_entries','notifications']
  loop
    execute format('create policy "%1$s own select" on public.%1$s for select using (auth.uid() = user_id)', t);
    execute format('create policy "%1$s own insert" on public.%1$s for insert with check (auth.uid() = user_id)', t);
    execute format('create policy "%1$s own update" on public.%1$s for update using (auth.uid() = user_id)', t);
    execute format('create policy "%1$s own delete" on public.%1$s for delete using (auth.uid() = user_id)', t);
  end loop;
end $$;

-- Monthly usage helper used for plan limits
create or replace function public.monthly_request_count(uid uuid) returns bigint
language sql stable security invoker as $$
  select count(*) from public.request_logs
  where user_id = uid and created_at >= date_trunc('month', now()) and status <> 'blocked';
$$;

-- ───────── contact form (insert-only for the public) ─────────
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
create policy "anyone can submit contact" on public.contact_messages for insert to anon, authenticated
  with check (char_length(message) between 5 and 5000 and char_length(email) between 5 and 320);

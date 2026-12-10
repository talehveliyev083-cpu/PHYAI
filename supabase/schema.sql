-- PHYAI Phase 1 schema (single-owner foundation)
-- Run in Supabase SQL Editor after creating a project.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.youtube_channels (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  youtube_channel_id text,
  channel_title text,
  connected_at timestamptz,
  created_at timestamptz not null default now(),
  unique(user_id, youtube_channel_id)
);

create table if not exists public.content_ideas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'idea' check (status in ('idea','draft','approved','published','archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.content_calendar (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  planned_at timestamptz,
  status text not null default 'planned' check (status in ('planned','drafting','ready','published','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.action_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  action_type text not null,
  status text not null default 'pending',
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.youtube_channels enable row level security;
alter table public.content_ideas enable row level security;
alter table public.content_calendar enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.action_logs enable row level security;

create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);
create policy "channels_manage_own" on public.youtube_channels for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "ideas_manage_own" on public.content_ideas for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "calendar_manage_own" on public.content_calendar for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "conversations_manage_own" on public.ai_conversations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "logs_manage_own" on public.action_logs for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

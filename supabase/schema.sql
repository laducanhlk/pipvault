-- ==============================================================================
-- PipVault Supabase Schema (Run once in Supabase SQL Editor)
-- Hardened with Row Level Security (RLS): blocks all direct public/anon dumps.
-- Only server-side API routes using SUPABASE_SERVICE_ROLE_KEY can read/write.
-- ==============================================================================

create table if not exists public.pipvault_users (
  email text primary key,
  plan text not null default 'standard' check (plan in ('standard', 'pro', 'premium')),
  billing_cycle text default 'monthly',
  updated_at timestamptz not null default now()
);

create table if not exists public.pipvault_trades (
  id text primary key,
  user_email text not null,
  data jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_pipvault_trades_email on public.pipvault_trades (user_email, created_at desc);

create table if not exists public.pipvault_prop_accounts (
  id text primary key,
  user_email text not null,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create index if not exists idx_pipvault_prop_email on public.pipvault_prop_accounts (user_email);

-- Enable Row Level Security on all tables with ZERO public policies (deny-by-default)
alter table public.pipvault_users enable row level security;
alter table public.pipvault_trades enable row level security;
alter table public.pipvault_prop_accounts enable row level security;

revoke all on public.pipvault_users from anon, authenticated;
revoke all on public.pipvault_trades from anon, authenticated;
revoke all on public.pipvault_prop_accounts from anon, authenticated;

-- ==============================================================================
-- PipVault Supabase Schema (Run once in Supabase SQL Editor)
-- Enables Cloud Trade Journal Sync, Multi-Prop-Firm Sync, and Auto-Upgrade via SePay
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

-- HTradeX schema: trades, goals, and screenshot storage.
-- Run in Supabase SQL editor. Every table is protected by row level security.

create extension if not exists "pgcrypto";

-- ---------- trades ----------
create table if not exists public.trades (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references auth.users(id) on delete cascade,
  pair            text not null check (char_length(pair) between 1 and 24),
  side            text not null check (side in ('buy', 'sell')),
  status          text not null check (status in ('open', 'win', 'loss', 'breakeven')),
  entry_price     numeric(18, 6),
  exit_price      numeric(18, 6),
  stop_loss       numeric(18, 6),
  take_profit     numeric(18, 6),
  risk_pct        numeric(6, 2) check (risk_pct is null or risk_pct between 0 and 100),
  reward_pct      numeric(8, 2),
  lot_size        numeric(12, 4),
  pnl             numeric(18, 2) not null default 0,
  session         text,
  broker          text,
  account_type    text,
  timeframe       text,
  trade_date      date not null default current_date,
  trade_time      time,
  notes           text not null default '',
  emotion_before  text,
  emotion_after   text,
  mistakes        text not null default '',
  lessons         text not null default '',
  confidence      smallint check (confidence is null or confidence between 1 and 10),
  rating          smallint check (rating is null or rating between 1 and 5),
  tags            text[] not null default '{}',
  is_favorite     boolean not null default false,
  screenshot_path text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists trades_user_date_idx on public.trades (user_id, trade_date desc);
create index if not exists trades_user_status_idx on public.trades (user_id, status);
create index if not exists trades_user_favorite_idx on public.trades (user_id) where is_favorite;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trades_set_updated_at on public.trades;
create trigger trades_set_updated_at
  before update on public.trades
  for each row execute function public.set_updated_at();

alter table public.trades enable row level security;

drop policy if exists "trades_select_own" on public.trades;
create policy "trades_select_own" on public.trades
  for select using (auth.uid() = user_id);

drop policy if exists "trades_insert_own" on public.trades;
create policy "trades_insert_own" on public.trades
  for insert with check (auth.uid() = user_id);

drop policy if exists "trades_update_own" on public.trades;
create policy "trades_update_own" on public.trades
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "trades_delete_own" on public.trades;
create policy "trades_delete_own" on public.trades
  for delete using (auth.uid() = user_id);

-- ---------- goals ----------
create table if not exists public.goals (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  period      text not null check (period in ('daily', 'weekly', 'monthly', 'yearly')),
  target_pnl  numeric(18, 2) not null check (target_pnl >= 0),
  created_at  timestamptz not null default now(),
  unique (user_id, period)
);

alter table public.goals enable row level security;

drop policy if exists "goals_all_own" on public.goals;
create policy "goals_all_own" on public.goals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ---------- screenshots (private bucket, one folder per user) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('screenshots', 'screenshots', false, 5242880, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "screenshots_read_own" on storage.objects;
create policy "screenshots_read_own" on storage.objects
  for select using (bucket_id = 'screenshots' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "screenshots_insert_own" on storage.objects;
create policy "screenshots_insert_own" on storage.objects
  for insert with check (bucket_id = 'screenshots' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "screenshots_delete_own" on storage.objects;
create policy "screenshots_delete_own" on storage.objects
  for delete using (bucket_id = 'screenshots' and (storage.foldername(name))[1] = auth.uid()::text);

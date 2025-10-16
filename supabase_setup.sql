-- 创建 public.users 表
create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique,
  email text,
  wallet_address text not null,
  display_name text,
  bio text,
  avatar_url text,
  social_links jsonb,
  tip_settings jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 启用行级安全 (RLS)
alter table public.users enable row level security;

-- 创建索引以提高查询性能
create index if not exists users_username_idx on public.users (username);
create index if not exists users_wallet_address_idx on public.users (wallet_address);

-- 创建 RLS 策略
-- 允许所有人读取公开资料
create policy "read_public_profiles"
  on public.users for select
  using (true);

-- 仅允许本人插入自己的资料
create policy "insert_own_profile"
  on public.users for insert
  with check (id = auth.uid());

-- 仅允许本人更新自己的资料
create policy "update_own_profile"
  on public.users for update
  using (id = auth.uid());

-- 创建更新时间触发器函数
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- 为 users 表添加更新时间触发器
create trigger handle_users_updated_at
  before update on public.users
  for each row
  execute function public.handle_updated_at();

-- 刷新 PostgREST schema 缓存
select pg_notify('pgrst', 'reload schema');
-- Supabase Dashboard -> SQL Editor -> New query -> paste all of this -> Run

create table if not exists public.users (
  id text primary key,
  name text not null,
  email text not null unique,
  password_hash text not null,
  target_goal text not null default 'SDE-1 / Product Companies',
  status text not null default 'active',
  solved_ids jsonb not null default '[]'::jsonb,
  total_attempts integer not null default 0,
  successful_attempts integer not null default 0,
  daily_activity jsonb not null default '{}'::jsonb,
  created_at text not null,
  last_login_at text not null
);

create table if not exists public.admin_config (
  id integer primary key check (id = 1),
  owner_email text not null,
  passcode_hash text not null,
  claimed_at text not null
);

create table if not exists public.sessions (
  token_hash text primary key,
  payload jsonb not null,
  exp bigint not null
);

-- Lock the tables: only the server (service_role key) can read/write. The public anon key gets nothing.
alter table public.users enable row level security;
alter table public.admin_config enable row level security;
alter table public.sessions enable row level security;

-- Viewing requests captured from the public site.
create table if not exists public.viewing_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  phone text not null check (char_length(phone) between 7 and 24),
  role text not null check (role in ('broker', 'client')),
  status text not null default 'new',
  user_agent text
);

alter table public.viewing_requests enable row level security;

-- Anonymous visitors may submit a request, but can never read, update or delete rows.
drop policy if exists "anon insert viewing requests" on public.viewing_requests;
create policy "anon insert viewing requests"
  on public.viewing_requests
  for insert
  to anon
  with check (true);

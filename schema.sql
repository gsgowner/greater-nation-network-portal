-- GNRN Portal starter schema for Supabase.
-- Run this in Supabase SQL Editor only after creating your project.
-- This creates a minimal staff profile table. It does NOT create public staff access.
-- Admins should create/authenticate users through Supabase Auth, then assign roles safely.

create table if not exists public.staff_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role text not null check (role in ('staff', 'hr', 'executive', 'owner')),
  community text check (community in ('rivercity', 'georgia', 'california') or community is null),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.staff_profiles enable row level security;

-- A signed-in user can read only their own profile.
create policy "Users can read own staff profile"
on public.staff_profiles for select
to authenticated
using (auth.uid() = user_id);

-- No client-side insert/update/delete policies are provided intentionally.
-- Assign and change roles only from a trusted administrator environment,
-- such as the Supabase dashboard or a secured server using the service-role key.

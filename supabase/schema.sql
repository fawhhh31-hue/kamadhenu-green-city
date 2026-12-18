-- VERDAN Architectural Real Estate Marketplace
-- Supabase Postgres Schema & Row-Level Security

create extension if not exists "pgcrypto";

create type user_role as enum ('customer', 'owner', 'agent', 'builder', 'admin');
create type listing_mode as enum ('buy', 'rent', 'commercial');

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text unique not null,
  role user_role not null default 'customer',
  phone text,
  created_at timestamptz not null default now()
);

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  owner_id uuid references public.profiles(id) on delete set null,
  title text not null,
  subtitle text,
  location text not null,
  region text,
  country text,
  mode listing_mode not null default 'buy',
  category text not null,
  collection text not null,
  price numeric not null,
  bedrooms int not null default 0,
  bathrooms int not null default 0,
  area_sqft int not null default 0,
  lot_size text,
  year_built int,
  architect text,
  featured boolean not null default false,
  verified boolean not null default false,
  description text,
  editorial_quote text,
  image_url text,
  gallery jsonb default '[]'::jsonb,
  amenities jsonb default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.saved_properties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  property_id uuid not null references public.properties(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, property_id)
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  property_id uuid references public.properties(id) on delete set null,
  user_id uuid references public.profiles(id) on delete set null,
  full_name text not null,
  email text not null,
  preferred_date date,
  message text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.properties enable row level security;
alter table public.saved_properties enable row level security;
alter table public.inquiries enable row level security;

-- Policies (idempotent)
drop policy if exists "Public properties are viewable by everyone" on public.properties;
create policy "Public properties are viewable by everyone"
  on public.properties for select using (true);

drop policy if exists "Owners and agents can insert properties" on public.properties;
create policy "Owners and agents can insert properties"
  on public.properties for insert
  with check (auth.uid() = owner_id);

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);

drop policy if exists "Users manage own saved properties" on public.saved_properties;
create policy "Users manage own saved properties"
  on public.saved_properties for all using (auth.uid() = user_id);

drop policy if exists "Anyone can submit inquiries" on public.inquiries;
create policy "Anyone can submit inquiries"
  on public.inquiries for insert with check (true);

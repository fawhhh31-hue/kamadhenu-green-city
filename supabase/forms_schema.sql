-- Kamadhenu Green City — Website Application Forms SQL (Supabase / PostgreSQL)
-- Covers: Contact Form, Property Viewing Form, List Residence Form, and Newsletter Dispatch

create extension if not exists "pgcrypto";

-- 1. Contact / Private Consultation Form (/contact)
create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  inquiry_focus text not null default 'Acquiring a Residence',
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- 2. Property Viewing & Inquiry Form (/properties/[slug])
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  property_slug text,
  property_title text,
  full_name text not null,
  email text not null,
  preferred_date date,
  message text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- 3. List Residence / Property Submission Form (/dashboard & /admin)
create table if not exists public.property_submissions (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid references auth.users(id) on delete set null,
  title text not null,
  location text not null,
  price_usd numeric not null,
  mode text not null default 'buy',
  category text not null,
  bedrooms int not null default 4,
  bathrooms int not null default 4,
  area_sqft int not null default 4200,
  architect text,
  notes text,
  status text not null default 'pending_review',
  created_at timestamptz not null default now()
);

-- 4. Private Dispatch / Newsletter Form (Footer)
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security (RLS)
alter table public.contact_requests enable row level security;
alter table public.inquiries enable row level security;
alter table public.property_submissions enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public Insert Policies (anyone on the website can submit forms)
drop policy if exists "Anyone can submit contact requests" on public.contact_requests;
create policy "Anyone can submit contact requests"
  on public.contact_requests for insert with check (true);

drop policy if exists "Anyone can submit property inquiries" on public.inquiries;
create policy "Anyone can submit property inquiries"
  on public.inquiries for insert with check (true);

drop policy if exists "Anyone can submit property listings" on public.property_submissions;
create policy "Anyone can submit property listings"
  on public.property_submissions for insert with check (true);

drop policy if exists "Anyone can subscribe to newsletter" on public.newsletter_subscribers;
create policy "Anyone can subscribe to newsletter"
  on public.newsletter_subscribers for insert with check (true);

-- Admin Read/Manage Policies (fawhhh31@gmail.com)
drop policy if exists "Admin manages contact requests" on public.contact_requests;
create policy "Admin manages contact requests"
  on public.contact_requests for all
  using ((auth.jwt() ->> 'email') = 'fawhhh31@gmail.com');

drop policy if exists "Admin manages inquiries" on public.inquiries;
create policy "Admin manages inquiries"
  on public.inquiries for all
  using ((auth.jwt() ->> 'email') = 'fawhhh31@gmail.com');

drop policy if exists "Admin manages property submissions" on public.property_submissions;
create policy "Admin manages property submissions"
  on public.property_submissions for all
  using ((auth.jwt() ->> 'email') = 'fawhhh31@gmail.com');

drop policy if exists "Admin manages newsletter subscribers" on public.newsletter_subscribers;
create policy "Admin manages newsletter subscribers"
  on public.newsletter_subscribers for all
  using ((auth.jwt() ->> 'email') = 'fawhhh31@gmail.com');

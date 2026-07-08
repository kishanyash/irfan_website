-- Real Guard Safe — schema + RLS + storage.
-- Paste this whole file into Supabase Dashboard → SQL Editor → Run.
-- Safe to re-run (idempotent).

create extension if not exists pgcrypto;

-- ============================================================ TABLES

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  type text,
  capacity text,
  price numeric(10,2) not null default 0,
  feature text,
  image_url text,
  image_urls jsonb not null default '[]'::jsonb,
  image_note text,
  specs jsonb not null default '{}'::jsonb,
  is_custom boolean not null default false,
  blurb text,
  wa_text text,
  display_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  city text,
  requirement text,
  preferred_contact text not null default 'WhatsApp'
    check (preferred_contact in ('WhatsApp','Call')),
  product_code text,
  status text not null default 'new'
    check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.employees (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  phone text,
  email text,
  monthly_salary numeric(10,2) not null default 0,
  date_joined date,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  date date not null,
  status text not null check (status in ('present','absent','half_day','leave')),
  check_in time,
  check_out time,
  notes text,
  created_at timestamptz not null default now(),
  unique (employee_id, date)
);

create table if not exists public.salary_payments (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references public.employees(id) on delete cascade,
  month int not null check (month between 1 and 12),
  year int not null check (year >= 2000),
  base_salary numeric(10,2) not null default 0,
  bonus numeric(10,2) not null default 0,
  deductions numeric(10,2) not null default 0,
  net_pay numeric(10,2) generated always as (base_salary + bonus - deductions) stored,
  status text not null default 'pending' check (status in ('pending','paid')),
  paid_on date,
  notes text,
  created_at timestamptz not null default now(),
  unique (employee_id, month, year)
);

create index if not exists idx_products_published on public.products (is_published, is_custom, display_order);
create index if not exists idx_quotes_status on public.quotes (status, created_at desc);
create index if not exists idx_attendance_employee_date on public.attendance (employee_id, date);
create index if not exists idx_salary_employee_period on public.salary_payments (employee_id, year, month);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
before update on public.products
for each row execute function public.set_updated_at();

-- ============================================================ RLS

alter table public.products enable row level security;
alter table public.quotes enable row level security;
alter table public.employees enable row level security;
alter table public.attendance enable row level security;
alter table public.salary_payments enable row level security;

-- products: public can read published rows; admin (authenticated) can do everything
drop policy if exists products_public_select on public.products;
create policy products_public_select on public.products
  for select to anon using (is_published = true);

drop policy if exists products_admin_select on public.products;
create policy products_admin_select on public.products
  for select to authenticated using (true);

drop policy if exists products_admin_insert on public.products;
create policy products_admin_insert on public.products
  for insert to authenticated with check (true);

drop policy if exists products_admin_update on public.products;
create policy products_admin_update on public.products
  for update to authenticated using (true) with check (true);

drop policy if exists products_admin_delete on public.products;
create policy products_admin_delete on public.products
  for delete to authenticated using (true);

-- quotes: public can submit; only admin can read/manage
drop policy if exists quotes_public_insert on public.quotes;
create policy quotes_public_insert on public.quotes
  for insert to anon with check (true);

drop policy if exists quotes_admin_select on public.quotes;
create policy quotes_admin_select on public.quotes
  for select to authenticated using (true);

drop policy if exists quotes_admin_update on public.quotes;
create policy quotes_admin_update on public.quotes
  for update to authenticated using (true) with check (true);

drop policy if exists quotes_admin_delete on public.quotes;
create policy quotes_admin_delete on public.quotes
  for delete to authenticated using (true);

-- employees / attendance / salary_payments: admin only, no public access at all
drop policy if exists employees_admin_all on public.employees;
create policy employees_admin_all on public.employees
  for all to authenticated using (true) with check (true);

drop policy if exists attendance_admin_all on public.attendance;
create policy attendance_admin_all on public.attendance
  for all to authenticated using (true) with check (true);

drop policy if exists salary_admin_all on public.salary_payments;
create policy salary_admin_all on public.salary_payments
  for all to authenticated using (true) with check (true);

-- ============================================================ STORAGE

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists product_images_public_read on storage.objects;
create policy product_images_public_read on storage.objects
  for select to anon, authenticated using (bucket_id = 'product-images');

drop policy if exists product_images_admin_insert on storage.objects;
create policy product_images_admin_insert on storage.objects
  for insert to authenticated with check (bucket_id = 'product-images');

drop policy if exists product_images_admin_update on storage.objects;
create policy product_images_admin_update on storage.objects
  for update to authenticated using (bucket_id = 'product-images');

drop policy if exists product_images_admin_delete on storage.objects;
create policy product_images_admin_delete on storage.objects
  for delete to authenticated using (bucket_id = 'product-images');

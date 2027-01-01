-- VAAAV NATURAL supplier inventory and enquiry routing.
-- Apply this migration in the Supabase SQL editor before enabling the feature.

create extension if not exists pgcrypto;

create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  supplier_type text not null default 'Farmer / Supplier',
  status text not null default 'pending' check (status in ('pending','approved','rejected','suspended')),
  whatsapp_opt_in boolean not null default false,
  created_at timestamptz not null default now()
);

create unique index if not exists suppliers_email_lower_idx on public.suppliers (lower(email));

create table if not exists public.supplier_listings (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references public.suppliers(id) on delete cascade,
  product_name text not null,
  variety text,
  source_location text not null,
  quantity text not null,
  unit text not null,
  available_from date,
  available_until date,
  details text,
  status text not null default 'pending' check (status in ('pending','approved','rejected','sold_out','paused')),
  created_at timestamptz not null default now()
);

create index if not exists supplier_listings_status_created_idx on public.supplier_listings(status, created_at desc);
create index if not exists supplier_listings_product_idx on public.supplier_listings using gin (to_tsvector('simple', product_name));

create table if not exists public.product_enquiries (
  id uuid primary key,
  listing_id uuid not null references public.supplier_listings(id),
  supplier_id uuid not null references public.suppliers(id),
  consumer_name text not null,
  consumer_email text not null,
  requested_quantity text,
  message text,
  status text not null default 'received',
  notification_status text not null default 'pending' check (notification_status in ('pending','sent','failed')),
  created_at timestamptz not null default now()
);

alter table public.suppliers enable row level security;
alter table public.supplier_listings enable row level security;
alter table public.product_enquiries enable row level security;

-- No anonymous policies are created. Only the server-side service role can access
-- supplier contact details and write enquiries. Never expose the service-role key
-- in browser code or NEXT_PUBLIC_* variables.

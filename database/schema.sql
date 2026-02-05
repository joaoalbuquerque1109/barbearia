-- Schema base para Barbearia Individual (Supabase/Postgres)

create table if not exists shops (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists profiles (
  id uuid primary key,
  email text not null unique,
  phone text,
  role text not null check (role in ('CLIENTE', 'BARBEIRO', 'SHOP_ADMIN')),
  shop_id uuid references shops(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references shops(id) on delete cascade,
  name text not null,
  price numeric(10,2) not null,
  duration_minutes integer not null check (duration_minutes > 0),
  created_at timestamptz not null default now()
);

create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references shops(id) on delete cascade,
  client_id uuid not null references profiles(id) on delete cascade,
  barber_id uuid not null references profiles(id) on delete cascade,
  service_id uuid not null references services(id) on delete restrict,
  starts_at timestamptz not null,
  status text not null check (status in ('PENDING_CONFIRMATION','CONFIRMED','REJECTED')) default 'PENDING_CONFIRMATION',
  created_at timestamptz not null default now()
);

create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  type text not null,
  title text not null,
  message text not null,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  read_at timestamptz
);

create index if not exists idx_profiles_shop_id on profiles(shop_id);
create index if not exists idx_services_shop_id on services(shop_id);
create index if not exists idx_appointments_shop_id on appointments(shop_id);
create index if not exists idx_appointments_barber_id_status on appointments(barber_id, status);
create index if not exists idx_notifications_user_id_created_at on notifications(user_id, created_at desc);

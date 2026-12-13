-- Consent on public enquiries, and a record of data-principal requests.
alter table connect_requests add column if not exists consent_at timestamptz;
alter table connect_requests add column if not exists consent_version text;

create table if not exists privacy_requests (
  id text primary key default gen_random_uuid()::text,
  email text not null,
  name text not null default '',
  kind text not null,
  detail text not null default '',
  status text not null default 'open',
  created_at timestamptz not null default now(),
  closed_at timestamptz
);

create index if not exists privacy_requests_open on privacy_requests (status, created_at desc);

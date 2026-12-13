alter table privacy_requests add column if not exists reply text not null default '';
alter table privacy_requests add column if not exists replied_at timestamptz;

-- Chat v2: customer identity (device key + optional account), 48h customer-side expiry,
-- permanent admin archive grouped by customer.
alter table chat_sessions add column if not exists customer_key text;
alter table chat_sessions add column if not exists user_id uuid;
create index if not exists chat_sessions_ck on chat_sessions(customer_key, created_at desc);
create index if not exists chat_sessions_uid on chat_sessions(user_id, created_at desc);

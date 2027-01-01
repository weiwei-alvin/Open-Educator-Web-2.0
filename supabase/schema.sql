-- D-19 Supabase sync schema. Run once in the Supabase SQL editor.
-- Free tier is enough: one small row per local record per teacher.
--
-- The local store is key -> text (lib/browser-store.ts), so the cloud
-- mirror is the same shape. SPEC §11's per-domain tables remain the
-- long-term model; this table is the sync transport, not a second
-- source of truth, and records stay readable only by their owner.

create table if not exists public.sync_records (
  user_id uuid not null references auth.users (id) on delete cascade,
  record_key text not null check (record_key like 'oew:%'),
  value text not null check (octet_length(value) <= 1048576),
  updated_at timestamptz not null default now(),
  primary key (user_id, record_key)
);

alter table public.sync_records enable row level security;

-- Default deny: only these four policies exist, each scoped to the
-- signed-in teacher's own rows. No policy for anon, so the public
-- anon key alone reads nothing.
drop policy if exists "sync_records_select_own" on public.sync_records;
create policy "sync_records_select_own" on public.sync_records
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "sync_records_insert_own" on public.sync_records;
create policy "sync_records_insert_own" on public.sync_records
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "sync_records_update_own" on public.sync_records;
create policy "sync_records_update_own" on public.sync_records
  for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "sync_records_delete_own" on public.sync_records;
create policy "sync_records_delete_own" on public.sync_records
  for delete to authenticated using (auth.uid() = user_id);

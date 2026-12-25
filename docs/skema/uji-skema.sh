#!/usr/bin/env bash
# Menguji skema-draf.sql di PostgreSQL lokal kosong. Peran dan auth.uid() Supabase ditiru.
# Pemakaian: PGHOST=... PGUSER=postgres ./uji-skema.sh   (membuat lalu menghapus database smt_uji)
set -euo pipefail
cd "$(dirname "$0")"
dropdb --if-exists smt_uji; createdb smt_uji
trap 'dropdb --if-exists smt_uji' EXIT
P="psql -X -q -v ON_ERROR_STOP=1 -d smt_uji"
$P <<'S'
do $$ declare r text; begin foreach r in array array['anon','authenticated','service_role'] loop
  if not exists (select 1 from pg_roles where rolname=r) then execute format('create role %I', r); end if; end loop; end $$;
alter role service_role bypassrls;
create schema auth; create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid', true),'')::uuid $$;
grant usage on schema auth, public to anon, authenticated, service_role;
grant execute on function auth.uid() to public;
-- Meniru hak bawaan Supabase yang longgar, supaya pencabutan benar-benar teruji
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
S
$P -f skema-draf.sql
$P -f uji-skema.sql
# Balapan: 12 permintaan serentak, sisa kuota 5
$P -c "update subscription_plans set requests_per_minute=1000; delete from ai_usage_logs"
for i in $(seq 12); do $P -c "select reserve_ai_usage('00000000-0000-0000-0000-00000000000b','ai_question','m',1)" >/dev/null 2>&1 & done; wait || true
n=$($P -At -c "select count(*) from ai_usage_logs where user_id='00000000-0000-0000-0000-00000000000b'")
[ "$n" = 5 ] && echo "LULUS 12 permintaan serentak: tepat 5 lolos" || { echo "GAGAL balapan: $n"; exit 1; }
echo "SEMUA UJI LULUS"

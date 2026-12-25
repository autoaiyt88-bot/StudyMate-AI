-- StudyMate AI: DRAF skema Fase 1. Belum diterapkan ke Supabase mana pun.
-- Dipecah menjadi migrasi berurutan pada Fase 4.
-- Prinsip: hak akses dicabut dulu, lalu diberikan satu per satu; RLS aktif di semua tabel.

-- ---------------------------------------------------------------- Pengguna
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 1 and 80),
  birth_date date not null,                       -- hanya untuk aturan usia
  education_level text not null check (education_level in ('smp','sma_smk','kuliah','umum')),
  account_state text not null default 'pending_guardian'
    check (account_state in ('pending_guardian','active','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.profiles (created_at);

create table public.guardian_consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  guardian_email text not null,
  token_hash text not null unique,                -- token asli tidak disimpan
  status text not null default 'pending' check (status in ('pending','granted','declined','revoked','expired')),
  allow_purchases boolean not null default false,
  expires_at timestamptz not null,
  decided_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.guardian_consents (user_id, created_at desc);

create table public.user_roles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  role text not null check (role in ('admin')),
  granted_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.user_settings (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  theme text not null default 'dark' check (theme in ('dark','light','system')),
  daily_goal_minutes int not null default 30 check (daily_goal_minutes between 5 and 600),
  email_reminders boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.subjects (
  id text primary key, name text not null, sort_order int not null default 0, is_active boolean not null default true
);

-- ------------------------------------------------------- Paket & pembayaran
create table public.subscription_plans (
  id text primary key,                            -- free | pro | ultimate
  name text not null,
  price_idr int not null check (price_idr >= 0),
  duration_days int not null default 30 check (duration_days > 0),
  rank int not null unique,                       -- paket aktif dengan rank tertinggi yang berlaku
  requests_per_minute int not null check (requests_per_minute > 0),
  max_input_tokens int not null check (max_input_tokens > 0),
  max_output_tokens int not null check (max_output_tokens > 0),
  monthly_cost_cap_micro_usd bigint not null check (monthly_cost_cap_micro_usd >= 0),
  history_days int,                               -- null = tanpa batas
  features jsonb not null default '{}',
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table public.plan_limits (
  plan_id text not null references public.subscription_plans(id) on delete cascade,
  metric text not null check (metric in ('ai_question','pdf_summary','quiz','flashcard_generation')),
  period text not null check (period in ('day','month')),
  max_count int not null check (max_count >= 0),
  primary key (plan_id, metric, period)
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null, -- catatan transaksi tetap ada
  plan_id text not null references public.subscription_plans(id),
  order_id text not null unique,
  amount_idr int not null check (amount_idr > 0), -- harga dikunci saat transaksi dibuat
  duration_days int not null check (duration_days > 0),
  provider text not null default 'midtrans',
  environment text not null check (environment in ('sandbox','production')),
  status text not null default 'pending' check (status in ('pending','paid','failed','expired','refunded')),
  payment_method text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.payments (user_id, created_at desc);
create index on public.payments (status, paid_at);

create table public.payment_events (                -- setiap webhook sah dicatat sekali
  id uuid primary key default gen_random_uuid(),
  payment_id uuid not null references public.payments(id) on delete cascade,
  event_key text not null unique,
  status text not null,
  payload jsonb not null,
  received_at timestamptz not null default now()
);
create index on public.payment_events (payment_id);

create table public.subscriptions (                 -- satu baris = satu masa aktif
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan_id text not null references public.subscription_plans(id),
  payment_id uuid unique references public.payments(id) on delete set null,
  status text not null default 'active' check (status in ('active','cancelled')),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);
create index on public.subscriptions (user_id, ends_at desc);

-- ---------------------------------------------------------------------- AI
create table public.ai_models (                     -- model dan harga diatur admin
  id text primary key,
  provider text not null,
  input_micro_usd_per_mtok bigint not null check (input_micro_usd_per_mtok >= 0),
  output_micro_usd_per_mtok bigint not null check (output_micro_usd_per_mtok >= 0),
  supports_images boolean not null default false,
  is_active boolean not null default true
);

create table public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null default 'tutor' check (kind in ('tutor','homework')),
  subject_id text references public.subjects(id),
  title text not null default 'Percakapan baru' check (char_length(title) between 1 and 160),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);
create index on public.ai_conversations (user_id, updated_at desc);

create table public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null,
  user_id uuid not null,
  role text not null check (role in ('user','assistant')),
  content text not null,
  attachment_path text,
  status text not null default 'complete' check (status in ('streaming','complete','failed')),
  feedback smallint check (feedback in (-1, 1)),
  created_at timestamptz not null default now(),
  foreign key (conversation_id, user_id) references public.ai_conversations(id, user_id) on delete cascade
);
create index on public.ai_messages (conversation_id, created_at);

create table public.ai_usage_logs (                 -- sumber tunggal untuk kuota dan biaya
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  metric text not null,
  model_id text not null references public.ai_models(id),
  status text not null default 'reserved' check (status in ('reserved','succeeded','failed')),
  input_tokens int not null default 0 check (input_tokens >= 0),
  output_tokens int not null default 0 check (output_tokens >= 0),
  cost_micro_usd bigint not null default 0 check (cost_micro_usd >= 0), -- estimasi, lalu biaya nyata
  latency_ms int,
  error_code text,
  created_at timestamptz not null default now()
);
create index on public.ai_usage_logs (user_id, created_at desc);
create index on public.ai_usage_logs (created_at);

-- ----------------------------------------------------------------- Dokumen
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  storage_path text not null unique,
  size_bytes bigint not null check (size_bytes > 0),
  page_count int,
  status text not null default 'uploaded' check (status in ('uploaded','extracting','summarizing','ready','failed')),
  error_code text,
  created_at timestamptz not null default now(),
  unique (id, user_id)
);
create index on public.documents (user_id, created_at desc);

create table public.document_chunks (               -- agar proses panjang bisa dilanjutkan
  document_id uuid not null,
  user_id uuid not null,
  chunk_index int not null check (chunk_index >= 0),
  page_from int not null, page_to int not null,
  content text not null,
  partial_summary text,
  primary key (document_id, chunk_index),
  foreign key (document_id, user_id) references public.documents(id, user_id) on delete cascade
);

create table public.document_summaries (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null unique,
  user_id uuid not null,
  overview text not null,
  main_ideas jsonb not null, definitions jsonb not null, key_points jsonb not null, exam_questions jsonb not null,
  created_at timestamptz not null default now(),
  foreign key (document_id, user_id) references public.documents(id, user_id) on delete cascade
);

create table public.saved_materials (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  content text not null,
  subject_id text references public.subjects(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.saved_materials (user_id, updated_at desc);

-- -------------------------------------------------------------------- Kuis
create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  document_id uuid references public.documents(id) on delete set null,
  title text not null check (char_length(title) between 1 and 200),
  subject_id text not null references public.subjects(id),
  topic text not null,
  difficulty text not null check (difficulty in ('mudah','sedang','sulit')),
  created_at timestamptz not null default now(),
  unique (id, user_id)
);
create index on public.quizzes (user_id, created_at desc);

create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null, user_id uuid not null,
  position int not null check (position > 0),
  type text not null check (type in ('multiple_choice','true_false','short_answer')),
  prompt text not null,
  options jsonb,
  topic text,
  unique (quiz_id, position),
  foreign key (quiz_id, user_id) references public.quizzes(id, user_id) on delete cascade
);

create table public.quiz_answer_keys (               -- hanya server; dikirim setelah kuis dikumpulkan
  question_id uuid primary key references public.quiz_questions(id) on delete cascade,
  correct_answer text not null,
  accepted_answers jsonb not null default '[]',
  explanation text not null
);

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null, user_id uuid not null,
  answers jsonb not null default '{}',
  results jsonb,
  correct_count int, total_count int not null check (total_count > 0),
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  check (correct_count between 0 and total_count),
  foreign key (quiz_id, user_id) references public.quizzes(id, user_id) on delete cascade
);
create index on public.quiz_attempts (user_id, submitted_at desc);

-- --------------------------------------------------------------- Flashcard
create table public.flashcard_decks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  subject_id text references public.subjects(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);
create index on public.flashcard_decks (user_id, updated_at desc);

create table public.flashcards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null, user_id uuid not null,
  front text not null check (char_length(front) between 1 and 1000),
  back text not null check (char_length(back) between 1 and 4000),
  ease real not null default 2.5 check (ease >= 1.3),
  interval_days int not null default 0 check (interval_days >= 0),
  mastery int not null default 0 check (mastery between 0 and 5),
  last_reviewed_at timestamptz,
  next_review_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  foreign key (deck_id, user_id) references public.flashcard_decks(id, user_id) on delete cascade
);
create index on public.flashcards (deck_id);
create index on public.flashcards (user_id, next_review_at);

-- ------------------------------------------------------ Jadwal & kemajuan
create table public.study_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  subject_id text references public.subjects(id),
  due_at timestamptz,
  priority text not null default 'sedang' check (priority in ('rendah','sedang','tinggi')),
  completed_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.study_tasks (user_id, due_at);

create table public.study_sessions (                 -- ditulis server dari aktivitas nyata
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  activity text not null check (activity in ('tutor','homework','document','quiz','flashcard','focus')),
  subject_id text references public.subjects(id),
  started_at timestamptz not null default now(),
  last_active_at timestamptz not null default now(),
  duration_seconds int not null default 0 check (duration_seconds between 0 and 43200)
);
create index on public.study_sessions (user_id, started_at desc);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null, body text not null, link text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.notifications (user_id, created_at desc);

-- ------------------------------------------------------------------- Admin
create table public.system_settings (
  key text primary key, value jsonb not null, updated_at timestamptz not null default now()
);
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, message text not null check (char_length(message) <= 4000),
  handled_at timestamptz, created_at timestamptz not null default now()
);
create table public.admin_audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid,                                     -- tanpa FK agar jejak tidak hilang
  action text not null, target_type text not null, target_id text,
  before_data jsonb, after_data jsonb,
  created_at timestamptz not null default now()
);
create index on public.admin_audit_logs (created_at desc);

-- ------------------------------------------------------------------ Fungsi
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.user_roles r where r.user_id = (select auth.uid()) and r.role = 'admin');
$$;

create function public.effective_plan(p_user uuid) returns text
language sql stable security definer set search_path = '' as $$
  select coalesce((
    select s.plan_id from public.subscriptions s join public.subscription_plans p on p.id = s.plan_id
    where s.user_id = p_user and s.status = 'active' and s.starts_at <= now() and s.ends_at > now()
    order by p.rank desc limit 1), 'free');
$$;

-- Memesan kuota SEBELUM memanggil AI. Penguncian per pengguna mencegah dua
-- permintaan bersamaan sama-sama lolos di sisa kuota terakhir.
create function public.reserve_ai_usage(p_user uuid, p_metric text, p_model text, p_est_cost bigint)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_plan public.subscription_plans; v_limit record; v_used bigint; v_id uuid;
  v_day timestamptz := date_trunc('day', now() at time zone 'Asia/Jakarta') at time zone 'Asia/Jakarta';
  v_month timestamptz := date_trunc('month', now() at time zone 'Asia/Jakarta') at time zone 'Asia/Jakarta';
begin
  if p_est_cost is null or p_est_cost < 0 then raise exception 'INVALID_COST'; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_user::text, 0));
  if not exists (select 1 from public.profiles where id = p_user and account_state = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;
  select * into strict v_plan from public.subscription_plans where id = public.effective_plan(p_user);

  select count(*) into v_used from public.ai_usage_logs
    where user_id = p_user and created_at > now() - interval '1 minute';
  if v_used >= v_plan.requests_per_minute then raise exception 'RATE_LIMITED'; end if;

  -- Tanpa baris batas berarti ditolak, bukan tak terbatas.
  if not exists (select 1 from public.plan_limits where plan_id = v_plan.id and metric = p_metric) then
    raise exception 'METRIC_NOT_ALLOWED';
  end if;
  for v_limit in select period, max_count from public.plan_limits where plan_id = v_plan.id and metric = p_metric loop
    select count(*) into v_used from public.ai_usage_logs
      where user_id = p_user and metric = p_metric and status <> 'failed'
        and created_at >= case v_limit.period when 'day' then v_day else v_month end;
    if v_used >= v_limit.max_count then raise exception 'QUOTA_EXCEEDED:%', v_limit.period; end if;
  end loop;

  select coalesce(sum(cost_micro_usd), 0) into v_used from public.ai_usage_logs
    where user_id = p_user and created_at >= v_month;
  if v_used + p_est_cost > v_plan.monthly_cost_cap_micro_usd then raise exception 'COST_CAP_REACHED'; end if;

  insert into public.ai_usage_logs (user_id, metric, model_id, cost_micro_usd)
    values (p_user, p_metric, p_model, p_est_cost) returning id into v_id;
  return v_id;
end $$;

-- Mengganti estimasi dengan biaya nyata. Permintaan gagal tidak memotong kuota,
-- tetapi token yang sudah ditagih penyedia tetap tercatat sebagai biaya.
create function public.settle_ai_usage(p_id uuid, p_ok boolean, p_in int, p_out int, p_latency int, p_error text default null)
returns void language sql security definer set search_path = '' as $$
  update public.ai_usage_logs u set
    status = case when p_ok then 'succeeded' else 'failed' end,
    input_tokens = p_in, output_tokens = p_out, latency_ms = p_latency, error_code = p_error,
    cost_micro_usd = ceil((p_in::numeric * m.input_micro_usd_per_mtok + p_out::numeric * m.output_micro_usd_per_mtok) / 1000000)
  from public.ai_models m where u.id = p_id and m.id = u.model_id and u.status = 'reserved';
$$;

-- Dipanggil HANYA setelah server memverifikasi tanda tangan webhook.
create function public.apply_payment_event(p_order text, p_event_key text, p_status text, p_amount int, p_method text, p_payload jsonb)
returns text language plpgsql security definer set search_path = '' as $$
declare v_pay public.payments; v_start timestamptz;
begin
  if p_status is null or p_status not in ('pending','paid','failed','expired','refunded') then raise exception 'INVALID_STATUS'; end if;
  select * into v_pay from public.payments where order_id = p_order for update;
  if not found then raise exception 'ORDER_NOT_FOUND'; end if;
  if p_amount is distinct from v_pay.amount_idr then raise exception 'AMOUNT_MISMATCH'; end if;

  insert into public.payment_events (payment_id, event_key, status, payload)
    values (v_pay.id, p_event_key, p_status, p_payload) on conflict (event_key) do nothing;
  if not found then return 'duplicate'; end if;

  -- Webhook bisa datang tidak berurutan: status lunas hanya boleh berubah ke refund.
  if v_pay.status = 'refunded' or (v_pay.status = 'paid' and p_status <> 'refunded')
     or v_pay.status = p_status or (p_status = 'pending' and v_pay.status <> 'pending') then
    return 'ignored';
  end if;

  update public.payments set status = p_status, payment_method = coalesce(p_method, payment_method),
    paid_at = case when p_status = 'paid' then now() else paid_at end, updated_at = now() where id = v_pay.id;

  if p_status = 'paid' and v_pay.user_id is not null then
    perform pg_advisory_xact_lock(hashtextextended(v_pay.user_id::text, 0));
    -- Perpanjangan paket yang sama disambung setelah masa aktif sekarang.
    select greatest(now(), coalesce(max(ends_at), now())) into v_start from public.subscriptions
      where user_id = v_pay.user_id and plan_id = v_pay.plan_id and status = 'active';
    insert into public.subscriptions (user_id, plan_id, payment_id, starts_at, ends_at)
      values (v_pay.user_id, v_pay.plan_id, v_pay.id, v_start, v_start + make_interval(days => v_pay.duration_days));
  elsif p_status = 'refunded' then
    update public.subscriptions set status = 'cancelled' where payment_id = v_pay.id;
  end if;
  return 'applied';
end $$;

-- Contoh pola aksi admin: cek hak, ubah, dan catat dalam satu transaksi.
create function public.admin_set_plan_limit(p_plan text, p_metric text, p_period text, p_max int)
returns void language plpgsql security definer set search_path = '' as $$
declare v_before jsonb;
begin
  if not public.is_admin() then raise exception 'FORBIDDEN'; end if;
  select to_jsonb(l) into v_before from public.plan_limits l where plan_id = p_plan and metric = p_metric and period = p_period;
  insert into public.plan_limits values (p_plan, p_metric, p_period, p_max)
    on conflict (plan_id, metric, period) do update set max_count = excluded.max_count;
  insert into public.admin_audit_logs (actor_id, action, target_type, target_id, before_data, after_data)
    values (auth.uid(), 'plan_limit.set', 'plan_limits', concat_ws(':', p_plan, p_metric, p_period), v_before,
            jsonb_build_object('max_count', p_max));
end $$;

-- --------------------------------------------------------------- Hak akses
revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;
grant all on all tables in schema public to service_role;
revoke update, delete, truncate on public.admin_audit_logs from service_role;
grant execute on all functions in schema public to service_role;
grant execute on function public.is_admin(), public.admin_set_plan_limit(text,text,text,int) to authenticated;

do $$ declare t record; begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t.tablename);
  end loop;
end $$;

-- Referensi yang boleh dibaca umum
grant select on public.subjects, public.subscription_plans, public.plan_limits to anon, authenticated;
create policy baca_umum on public.subjects for select using (is_active);
create policy baca_umum on public.subscription_plans for select using (is_active);
create policy baca_umum on public.plan_limits for select using (true);

-- Hanya baca milik sendiri; penulisan lewat server
do $$ declare t text; begin
  foreach t in array array['user_roles','payments','subscriptions','ai_usage_logs','ai_messages','ai_conversations','documents',
    'document_summaries','quizzes','quiz_questions','quiz_attempts','study_sessions','notifications'] loop
    execute format('grant select on public.%I to authenticated', t);
    execute format('create policy baca_sendiri on public.%I for select to authenticated using (user_id = (select auth.uid()))', t);
  end loop;
  -- Kelola penuh milik sendiri
  foreach t in array array['saved_materials','flashcard_decks','flashcards','study_tasks','user_settings'] loop
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('create policy kelola_sendiri on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
  end loop;
  -- Boleh dihapus sendiri. Dokumen dihapus lewat server agar berkas Storage ikut terhapus.
  foreach t in array array['ai_conversations','quizzes'] loop
    execute format('grant delete on public.%I to authenticated', t);
    execute format('create policy hapus_sendiri on public.%I for delete to authenticated using (user_id = (select auth.uid()))', t);
  end loop;
  -- Boleh mengubah kolom tertentu saja (dibatasi oleh grant kolom di bawah)
  foreach t in array array['ai_conversations','quizzes','documents','notifications','ai_messages'] loop
    execute format('create policy ubah_sendiri on public.%I for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
  end loop;
end $$;
grant update (title) on public.ai_conversations, public.quizzes, public.documents to authenticated;
grant update (read_at) on public.notifications to authenticated;
grant update (feedback) on public.ai_messages to authenticated;

grant select on public.profiles to authenticated;
grant update (full_name, education_level) on public.profiles to authenticated;
create policy baca_sendiri on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy ubah_sendiri on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
-- guardian_consents, quiz_answer_keys, document_chunks, payment_events, ai_models,
-- system_settings, contact_messages, admin_audit_logs: tanpa akses klien sama sekali.

\set ON_ERROR_STOP 1
create schema uji; grant usage on schema uji to public;
create function uji.cek(p text, ok boolean) returns void language plpgsql as $$ begin
  if ok is not true then raise exception 'GAGAL: %', p; end if; raise notice 'LULUS %', p; end $$;
create function uji.tolak(p text, q text, pesan text) returns void language plpgsql as $$ begin
  begin execute q; exception when others then
    if sqlerrm like pesan then raise notice 'LULUS %', p; return; end if;
    raise exception 'GAGAL: % (error lain: %)', p, sqlerrm; end;
  raise exception 'GAGAL: % (tidak ditolak)', p; end $$;
grant execute on all functions in schema uji to public;

\set a '''00000000-0000-0000-0000-00000000000a'''
\set b '''00000000-0000-0000-0000-00000000000b'''
\set c '''00000000-0000-0000-0000-00000000000c'''
insert into auth.users values (:a),(:b),(:c);
insert into profiles(id,full_name,birth_date,education_level,account_state) values
 (:a,'A','2000-01-01','kuliah','active'),(:b,'B','2000-01-01','kuliah','active'),(:c,'C','2012-01-01','smp','pending_guardian');
insert into user_roles(user_id,role) values (:b,'admin');
insert into subscription_plans(id,name,price_idr,rank,requests_per_minute,max_input_tokens,max_output_tokens,monthly_cost_cap_micro_usd)
 values ('free','Free',0,0,1000,8000,1500,1000),('pro','Pro',29000,1,1000,16000,3000,100000);
insert into plan_limits values ('free','ai_question','day',5),('pro','ai_question','day',100);
insert into ai_models values ('m','uji',100000,500000,true,true);
insert into flashcard_decks(id,user_id,title) values ('10000000-0000-0000-0000-00000000000b',:b,'Deck B');
insert into documents(user_id,title,storage_path,size_bytes) values (:b,'Dok B','b/1.pdf',10);
insert into payments(user_id,plan_id,order_id,amount_idr,duration_days,environment) values
 (:a,'pro','O1',29000,30,'sandbox'),(:a,'pro','O2',29000,30,'sandbox');

-- Pengguna A
set request.uid = '00000000-0000-0000-0000-00000000000a'; set role authenticated;
select uji.cek('A tidak melihat dokumen B', (select count(*)=0 from documents));
select uji.cek('A hanya melihat profil sendiri', (select count(*)=1 from profiles));
select uji.tolak('A tidak bisa menjadikan diri admin', $$insert into user_roles(user_id,role) values (auth.uid(),'admin')$$, 'permission denied%');
select uji.tolak('A tidak bisa mengubah status akun', $$update profiles set account_state='active'$$, 'permission denied%');
select uji.tolak('A tidak bisa membuat langganan', $$insert into subscriptions(user_id,plan_id,starts_at,ends_at) values (auth.uid(),'pro',now(),now()+interval '1 day')$$, 'permission denied%');
select uji.tolak('A tidak bisa melunasi pembayaran sendiri', $$update payments set status='paid'$$, 'permission denied%');
select uji.tolak('A tidak bisa memanggil apply_payment_event', $$select apply_payment_event('O1','x','paid',29000,'qris','{}')$$, 'permission denied%');
select uji.tolak('A tidak bisa memanggil reserve_ai_usage', $$select reserve_ai_usage(auth.uid(),'ai_question','m',1)$$, 'permission denied%');
select uji.tolak('A tidak bisa membaca kunci jawaban', $$select * from quiz_answer_keys$$, 'permission denied%');
select uji.tolak('A tidak bisa mengubah limit paket', $$select admin_set_plan_limit('free','ai_question','day',999)$$, 'FORBIDDEN');
select uji.tolak('A tidak bisa menaruh kartu di deck B', $$insert into flashcards(deck_id,user_id,front,back) values ('10000000-0000-0000-0000-00000000000b',auth.uid(),'x','y')$$, '%foreign key%');
select uji.tolak('A tidak bisa membuat data atas nama B', $$insert into study_tasks(user_id,title) values ('00000000-0000-0000-0000-00000000000b','x')$$, '%row-level security%');
insert into study_tasks(user_id,title) values (auth.uid(),'Tugas A');
select uji.cek('A bisa mengelola tugas sendiri', (select count(*)=1 from study_tasks));
reset role; set role anon;
select uji.cek('Pengunjung bisa melihat harga', (select count(*)=2 from subscription_plans));
select uji.tolak('Pengunjung tidak bisa membaca profil', $$select * from profiles$$, 'permission denied%');
reset role;

-- Admin B
set request.uid = '00000000-0000-0000-0000-00000000000b'; set role authenticated;
select admin_set_plan_limit('pro','ai_question','day',90);
reset role;
select uji.cek('Perubahan admin tercatat dengan nilai lama', (select count(*)=1 from admin_audit_logs where before_data->>'max_count'='100' and after_data->>'max_count'='90'));

-- Server
set role service_role;
select uji.tolak('Log audit tidak bisa dihapus server', $$delete from admin_audit_logs$$, 'permission denied%');
select uji.tolak('Akun menunggu izin wali tidak bisa memakai AI', $$select reserve_ai_usage('00000000-0000-0000-0000-00000000000c','ai_question','m',1)$$, 'ACCOUNT_NOT_ACTIVE');
select uji.tolak('Fitur tanpa batas terdaftar ditolak', $$select reserve_ai_usage('00000000-0000-0000-0000-00000000000a','quiz','m',1)$$, 'METRIC_NOT_ALLOWED');
select uji.tolak('Batas biaya bulanan ditegakkan', $$select reserve_ai_usage('00000000-0000-0000-0000-00000000000a','ai_question','m',1001)$$, 'COST_CAP_REACHED');
select settle_ai_usage(reserve_ai_usage(:a,'ai_question','m',5), true, 3000, 900, 100) from generate_series(1,1);
select uji.cek('Biaya nyata dihitung dari token', (select cost_micro_usd=750 from ai_usage_logs where user_id=:a));
update ai_usage_logs set cost_micro_usd=1;
select reserve_ai_usage(:a,'ai_question','m',1) from generate_series(1,4);
select uji.tolak('Pertanyaan ke-6 paket Free ditolak', $$select reserve_ai_usage('00000000-0000-0000-0000-00000000000a','ai_question','m',1)$$, 'QUOTA_EXCEEDED:day');
select settle_ai_usage((select id from ai_usage_logs where status='reserved' limit 1), false, 0, 0, 5, 'timeout');
select uji.cek('Permintaan gagal mengembalikan kuota', reserve_ai_usage(:a,'ai_question','m',1) is not null);

select uji.tolak('Nominal berbeda ditolak', $$select apply_payment_event('O1','e0','paid',1000,'qris','{}')$$, 'AMOUNT_MISMATCH');
select uji.cek('Pembayaran sah diterapkan', apply_payment_event('O1','e1','paid',29000,'qris','{}')='applied');
select uji.cek('Paket menjadi Pro', effective_plan(:a)='pro');
select uji.cek('Webhook ganda diabaikan', apply_payment_event('O1','e1','paid',29000,'qris','{}')='duplicate');
select uji.cek('Webhook terlambat tidak membatalkan lunas', apply_payment_event('O1','e2','expired',29000,'qris','{}')='ignored');
select uji.cek('Hanya satu masa aktif dibuat', (select count(*)=1 from subscriptions));
select apply_payment_event('O2','e3','paid',29000,'qris','{}');
select uji.cek('Perpanjangan menyambung jadi 60 hari', (select max(ends_at)-min(starts_at)=interval '60 days' from subscriptions));
select apply_payment_event('O2','e4','refunded',29000,'qris','{}');
select uji.cek('Refund mencabut masa aktif terkait saja', (select count(*)=1 from subscriptions where status='active'));
update subscriptions set starts_at=now()-interval '31 days', ends_at=now()-interval '1 day';
select uji.cek('Langganan kedaluwarsa kembali ke Free', effective_plan(:a)='free');
reset role;
select uji.cek('RLS aktif di semua tabel', (select bool_and(rowsecurity) from pg_tables where schemaname='public'));

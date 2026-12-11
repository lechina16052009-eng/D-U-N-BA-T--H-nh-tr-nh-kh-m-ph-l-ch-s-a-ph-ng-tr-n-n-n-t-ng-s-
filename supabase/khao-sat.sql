-- ============================================================
-- khao-sat.sql – PHIẾU KHẢO SÁT ONLINE SAU KHI DÙNG WEB
-- Dán toàn bộ tệp này vào Supabase → SQL Editor → bấm Run (chạy 1 lần).
--
-- TRƯỚC KHI CHẠY: đổi mã xem kết quả ở BƯỚC 2 (dòng có 'doi-ma-nay').
-- Mã này chỉ nhóm/giáo viên biết, dùng để mở trang ket-qua-khao-sat.html.
--
-- Sau khi chạy:
--  • Học sinh gửi phiếu qua hàm gui_khao_sat (mỗi máy + biệt danh 1 phiếu,
--    gửi lại thì phiếu cũ được cập nhật, không bị đếm trùng).
--  • KHÔNG ai đọc được phiếu bằng khóa công khai, trừ khi nhập đúng mã xem.
--
-- Muốn đổi mã xem sau này: chỉ chạy lại BƯỚC 2 với mã mới.
-- ============================================================

create extension if not exists pgcrypto with schema extensions;

-- 1. Bảng lưu phiếu và bảng lưu mã xem (khóa kín, không ai đọc thẳng được)
create table if not exists public.khao_sat (
  id          bigint generated always as identity primary key,
  biet_danh   text not null,
  lop         text,
  tra_loi     jsonb not null,
  may_hash    text not null,
  gui_luc     timestamptz not null default now(),
  unique (may_hash, biet_danh)
);
create table if not exists public.khao_sat_cai_dat (
  id        int primary key default 1 check (id = 1),
  ma_hash   text not null
);

alter table public.khao_sat enable row level security;
alter table public.khao_sat_cai_dat enable row level security;
revoke all on public.khao_sat, public.khao_sat_cai_dat from anon, authenticated;

-- 2. MÃ XEM KẾT QUẢ – ĐỔI 'doi-ma-nay' THÀNH MÃ CỦA NHÓM (ít nhất 6 ký tự)
insert into public.khao_sat_cai_dat (id, ma_hash)
values (1, encode(extensions.digest('doi-ma-nay', 'sha256'), 'hex'))
on conflict (id) do update set ma_hash = excluded.ma_hash;

-- 3. Hàm gửi phiếu (tự kiểm tra trước khi ghi)
create or replace function public.gui_khao_sat(p_biet_danh text, p_lop text, p_tra_loi jsonb, p_token text)
returns text
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_ten  text := btrim(regexp_replace(coalesce(p_biet_danh, ''), '\s+', ' ', 'g'));
  v_lop  text := left(btrim(coalesce(p_lop, '')), 20);
  v_hash text;
  v_dem  int;
begin
  if char_length(v_ten) < 2 or char_length(v_ten) > 20 then return 'bad-name'; end if;
  if p_token is null or char_length(p_token) < 16 then return 'bad-token'; end if;
  if p_tra_loi is null or jsonb_typeof(p_tra_loi) <> 'object' then return 'bad-answer'; end if;
  if octet_length(p_tra_loi::text) > 6000 then return 'too-long'; end if;
  if not (p_tra_loi ? 'hung_thu') then return 'bad-answer'; end if;
  v_hash := encode(digest(p_token, 'sha256'), 'hex');

  -- Chống gửi hàng loạt: một máy tối đa 10 phiếu (10 biệt danh khác nhau)
  select count(*) into v_dem from public.khao_sat where may_hash = v_hash and biet_danh <> v_ten;
  if v_dem >= 10 then return 'too-many'; end if;

  insert into public.khao_sat (biet_danh, lop, tra_loi, may_hash)
  values (v_ten, nullif(v_lop, ''), p_tra_loi, v_hash)
  on conflict (may_hash, biet_danh)
  do update set lop = excluded.lop, tra_loi = excluded.tra_loi, gui_luc = now();
  return 'ok';
end $$;

-- 4. Hàm xem kết quả (chỉ trả về khi đúng mã xem)
create or replace function public.xem_khao_sat(p_ma text)
returns table (biet_danh text, lop text, tra_loi jsonb, gui_luc timestamptz)
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  perform pg_sleep(0.5);   -- làm chậm việc đoán mã
  if not exists (select 1 from public.khao_sat_cai_dat
                 where ma_hash = encode(digest(coalesce(p_ma, ''), 'sha256'), 'hex')) then
    raise exception 'sai-ma' using errcode = '28000';
  end if;
  return query select k.biet_danh, k.lop, k.tra_loi, k.gui_luc from public.khao_sat k order by k.gui_luc desc;
end $$;

revoke all on function public.gui_khao_sat(text, text, jsonb, text) from public;
revoke all on function public.xem_khao_sat(text) from public;
grant execute on function public.gui_khao_sat(text, text, jsonb, text) to anon, authenticated;
grant execute on function public.xem_khao_sat(text) to anon, authenticated;

-- ============================================================
-- bang-xep-hang.sql – BẢO VỆ BẢNG XẾP HẠNG ONLINE
-- Dán toàn bộ tệp này vào Supabase → SQL Editor → bấm Run (chạy 1 lần).
--
-- Sau khi chạy:
--  • Ai cũng XEM được bảng xếp hạng (như cũ).
--  • KHÔNG ai sửa/xóa/ghi thẳng vào bảng "scores" bằng khóa công khai nữa.
--  • Điểm chỉ gửi được qua hàm submit_score:
--      - Biệt danh thuộc về máy gửi điểm đầu tiên (máy giữ một "mã bí mật"
--        ngẫu nhiên). Máy khác dùng trùng biệt danh không ghi đè được.
--      - Điểm không được giảm, và không tăng nhanh bất thường
--        (tối đa 300 điểm mỗi phút, lần đầu tối đa 2000 điểm).
-- ============================================================

-- 1. Thêm cột lưu mã bí mật (đã mã hóa) của chủ biệt danh
alter table public.scores add column if not exists owner_hash text;

-- 2. Bật bảo vệ theo hàng (RLS) và xóa mọi quyền cũ
alter table public.scores enable row level security;
do $$
declare p record;
begin
  for p in select policyname from pg_policies where schemaname = 'public' and tablename = 'scores' loop
    execute format('drop policy %I on public.scores', p.policyname);
  end loop;
end $$;

-- 3. Chỉ cho phép ĐỌC
create policy "Ai cũng xem được bảng xếp hạng"
  on public.scores for select
  to anon, authenticated
  using (true);

revoke insert, update, delete on public.scores from anon, authenticated;
-- Không cho đọc cột owner_hash
revoke select on public.scores from anon, authenticated;
grant select (nickname, points, updated_at) on public.scores to anon, authenticated;

-- 4. Hàm gửi điểm (chạy với quyền chủ bảng, tự kiểm tra trước khi ghi)
create extension if not exists pgcrypto with schema extensions;

create or replace function public.submit_score(p_nickname text, p_points int, p_token text)
returns text
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_name text := btrim(regexp_replace(coalesce(p_nickname, ''), '\s+', ' ', 'g'));
  v_hash text;
  v_row  public.scores%rowtype;
  v_phut numeric;
begin
  if char_length(v_name) < 2 or char_length(v_name) > 20 then return 'bad-name'; end if;
  if p_points is null or p_points < 0 or p_points > 1000000 then return 'bad-points'; end if;
  if p_token is null or char_length(p_token) < 16 then return 'bad-token'; end if;
  v_hash := encode(digest(p_token, 'sha256'), 'hex');

  select * into v_row from public.scores where nickname = v_name for update;

  if not found then
    if p_points > 2000 then return 'too-fast'; end if;
    insert into public.scores (nickname, points, updated_at, owner_hash)
    values (v_name, p_points, now(), v_hash);
    return 'ok';
  end if;

  -- Biệt danh cũ (có từ trước khi bật bảo vệ): máy gửi đầu tiên sẽ nhận làm chủ
  if v_row.owner_hash is null then
    update public.scores set owner_hash = v_hash where nickname = v_name;
  elsif v_row.owner_hash <> v_hash then
    return 'taken';
  end if;

  if p_points <= v_row.points then return 'ok'; end if;   -- không giảm điểm
  v_phut := greatest(1, extract(epoch from (now() - coalesce(v_row.updated_at::timestamptz, now() - interval '1 day'))) / 60);
  if p_points - v_row.points > 300 * v_phut then return 'too-fast'; end if;

  update public.scores set points = p_points, updated_at = now() where nickname = v_name;
  return 'ok';
end $$;

revoke all on function public.submit_score(text, int, text) from public;
grant execute on function public.submit_score(text, int, text) to anon, authenticated;

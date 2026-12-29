-- LittleCode v3.2 — Veri Korumalı (Non-Destructive) Sınav Merkezi Geri Alma (Rollback) Betiği
-- Mevcut profiles, lesson_progress, quiz_results, announcements ve custom_lessons tablolarına DOKUNMAZ.
-- Yeni sınav veya onay verisi oluşmuşsa DROP etmeden önce kapalı `lc_backup_archive` şemasına otomatik arşivler!

do $$
declare
  v_tag text := to_char(now() at time zone 'UTC', 'YYYYMMDD_HH24MISS');
  v_cnt int;
begin
  create schema if not exists lc_backup_archive;
  revoke all on schema lc_backup_archive from public, anon, authenticated;

  -- Her yeni tabloda veri varsa önce arşivle (0 veri kaybı!)
  if to_regclass('public.lc_classes') is not null then
    execute 'select count(*) from public.lc_classes' into v_cnt;
    if v_cnt > 0 then
      execute format('create table lc_backup_archive.lc_classes_%s as table public.lc_classes', v_tag);
      raise notice 'Archived % rows from lc_classes to lc_backup_archive.lc_classes_%', v_cnt, v_tag;
    end if;
  end if;

  if to_regclass('public.lc_class_members') is not null then
    execute 'select count(*) from public.lc_class_members' into v_cnt;
    if v_cnt > 0 then
      execute format('create table lc_backup_archive.lc_class_members_%s as table public.lc_class_members', v_tag);
      raise notice 'Archived % rows from lc_class_members', v_cnt;
    end if;
  end if;

  if to_regclass('public.lc_exams') is not null then
    execute 'select count(*) from public.lc_exams' into v_cnt;
    if v_cnt > 0 then
      execute format('create table lc_backup_archive.lc_exams_%s as table public.lc_exams', v_tag);
      raise notice 'Archived % rows from lc_exams', v_cnt;
    end if;
  end if;

  if to_regclass('public.lc_exam_questions') is not null then
    execute 'select count(*) from public.lc_exam_questions' into v_cnt;
    if v_cnt > 0 then
      execute format('create table lc_backup_archive.lc_exam_questions_%s as table public.lc_exam_questions', v_tag);
      raise notice 'Archived % rows from lc_exam_questions', v_cnt;
    end if;
  end if;

  if to_regclass('public.lc_exam_answer_keys') is not null then
    execute 'select count(*) from public.lc_exam_answer_keys' into v_cnt;
    if v_cnt > 0 then
      execute format('create table lc_backup_archive.lc_exam_answer_keys_%s as table public.lc_exam_answer_keys', v_tag);
      raise notice 'Archived % rows from lc_exam_answer_keys', v_cnt;
    end if;
  end if;

  if to_regclass('public.lc_exam_sessions') is not null then
    execute 'select count(*) from public.lc_exam_sessions' into v_cnt;
    if v_cnt > 0 then
      execute format('create table lc_backup_archive.lc_exam_sessions_%s as table public.lc_exam_sessions', v_tag);
      raise notice 'Archived % rows from lc_exam_sessions', v_cnt;
    end if;
  end if;

  if to_regclass('public.lc_project_batch_approvals') is not null then
    execute 'select count(*) from public.lc_project_batch_approvals' into v_cnt;
    if v_cnt > 0 then
      execute format('create table lc_backup_archive.lc_project_batch_approvals_%s as table public.lc_project_batch_approvals', v_tag);
      raise notice 'Archived % rows from lc_project_batch_approvals', v_cnt;
    end if;
  end if;
end $$;

drop trigger if exists trg_lc_exam_sessions_integrity on public.lc_exam_sessions;
drop table if exists public.lc_project_batch_approvals cascade;
drop table if exists public.lc_exam_sessions cascade;
drop table if exists public.lc_exam_answer_keys cascade;
drop table if exists public.lc_exam_questions cascade;
drop table if exists public.lc_exams cascade;
drop table if exists public.lc_class_members cascade;
drop table if exists public.lc_classes cascade;
drop function if exists private.lc_enforce_session_integrity();
drop function if exists private.lc_is_student_in_class(uuid);
drop function if exists private.lc_is_class_teacher(uuid);
drop function if exists private.lc_is_teacher_or_admin();
drop function if exists private.lc_is_admin();

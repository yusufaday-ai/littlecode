-- LittleCode v3.2 — Sınav Merkezi, Sınıf Yönetimi ve Proje Onay Güvenli Supabase RLS Şeması
-- Hedef: PostgreSQL 17 (Supabase) — Canlı geçiş öncesi kullanıcı onayı gerektirir.
-- Veri korumalı geri alma dosyası: supabase-v3-sinav-rollback.sql

-- 1) Mevcut profiles.role kısıtına 'teacher' rolünü mevcut kayıtları bozmadan ekle
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles
  add constraint profiles_role_check
  check (role = any (array['student'::text, 'teacher'::text, 'admin'::text]));

-- Non-exposed private şema (RLS döngüsünü önleyen güvenli dahili yardımcılar)
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

-- Yardımcı rol kontrol fonksiyonları (user_metadata KESİNLİKLE kullanılmaz!)
create or replace function private.lc_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin' and is_active = true
  );
$$;

create or replace function private.lc_is_teacher_or_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role in ('teacher', 'admin') and is_active = true
  );
$$;

-- 2) Sınıflar ve Sınıf Üyelikleri (asgari öğrenci verisi: yalnızca rumuz/kod)
create table if not exists public.lc_classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  grade text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.lc_class_members (
  class_id uuid not null references public.lc_classes(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  student_alias text not null,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);

-- Döngüsüz sınıf sahipliği / üyelik yardımcıları (private şemada, auth.uid() doğrulamalı)
create or replace function private.lc_is_class_teacher(p_class_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.lc_classes
    where id = p_class_id and teacher_id = (select auth.uid())
  );
$$;

create or replace function private.lc_is_student_in_class(p_class_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.lc_class_members
    where class_id = p_class_id and student_id = (select auth.uid())
  );
$$;

revoke all on function private.lc_is_admin(), private.lc_is_teacher_or_admin(), private.lc_is_class_teacher(uuid), private.lc_is_student_in_class(uuid) from public, anon;
grant execute on function private.lc_is_admin(), private.lc_is_teacher_or_admin(), private.lc_is_class_teacher(uuid), private.lc_is_student_in_class(uuid) to authenticated;

-- 3) Sınavlar ve Öğrenciye Açık Sorular (CEVAP ANAHTARI İÇERMEZ)
create table if not exists public.lc_exams (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  class_id uuid not null references public.lc_classes(id) on delete cascade,
  exam_code text not null unique,
  title text not null,
  course text not null,
  grade text not null,
  duration_min int not null check (duration_min between 5 and 240),
  pass_score int not null default 60 check (pass_score between 0 and 100),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  allow_hints boolean not null default false,
  allow_intellisense boolean not null default false,
  allow_solution boolean not null default false,
  shuffle_questions boolean not null default true,
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);

create table if not exists public.lc_exam_questions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.lc_exams(id) on delete cascade,
  position int not null check (position >= 1),
  q_type text not null,
  kazanim text not null,
  difficulty text not null default 'Orta',
  points int not null default 10 check (points > 0),
  prompt text not null,
  code_snippet text,
  options jsonb
);

-- 4) YALNIZCA ÖĞRETMEN VE YÖNETİCİ ERİŞİMİNE AÇIK CEVAP ANAHTARLARI VE GİZLİ TESTLER
create table if not exists public.lc_exam_answer_keys (
  question_id uuid primary key references public.lc_exam_questions(id) on delete cascade,
  correct_answer jsonb not null,
  hidden_tests jsonb
);

-- 5) Sunucu Zamanıyla Doğrulanan Sınav Oturumları (Çift teslim & puan korumalı)
create table if not exists public.lc_exam_sessions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.lc_exams(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  booklet text not null default 'A' check (booklet in ('A', 'B')),
  started_at timestamptz not null default now(),
  expires_at timestamptz not null,
  submitted_at timestamptz,
  draft_answers jsonb not null default '{}'::jsonb,
  auto_score int not null default 0 check (auto_score >= 0),
  teacher_score int not null default 0 check (teacher_score >= 0),
  status text not null default 'in_progress' check (status in ('in_progress', 'submitted', 'graded')),
  unique (exam_id, student_id)
);

-- 6) Proje Grupları Öğretmen Onay Tablosu (Misafir ve öğrenciler onay veremez!)
create table if not exists public.lc_project_batch_approvals (
  batch_id text primary key,
  status text not null default 'pending_teacher' check (status in ('pending_teacher', 'approved', 'rejected')),
  approved_by uuid references public.profiles(id) on delete set null,
  approved_at timestamptz,
  audit_summary jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Çift teslim ve öğrenci alan kilidi tetikleyicisi
create or replace function private.lc_enforce_session_integrity()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not private.lc_is_teacher_or_admin() then
    if old.status in ('submitted', 'graded') then
      raise exception 'Double submission or post-submit modification is blocked.';
    end if;
    if new.exam_id <> old.exam_id
       or new.student_id <> old.student_id
       or new.started_at <> old.started_at
       or new.expires_at <> old.expires_at
       or new.auto_score <> old.auto_score
       or new.teacher_score <> old.teacher_score then
      raise exception 'Students cannot modify immutable exam session fields or scores.';
    end if;
    if new.status = 'submitted' and old.status = 'in_progress' then
      new.submitted_at := now();
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_lc_exam_sessions_integrity on public.lc_exam_sessions;
create trigger trg_lc_exam_sessions_integrity
  before update on public.lc_exam_sessions
  for each row execute function private.lc_enforce_session_integrity();

-- İndeksler
create index if not exists idx_lc_classes_teacher on public.lc_classes(teacher_id);
create index if not exists idx_lc_class_members_student on public.lc_class_members(student_id);
create index if not exists idx_lc_exams_teacher on public.lc_exams(teacher_id);
create index if not exists idx_lc_exams_class on public.lc_exams(class_id);
create index if not exists idx_lc_exam_questions_exam on public.lc_exam_questions(exam_id);
create index if not exists idx_lc_exam_sessions_student on public.lc_exam_sessions(student_id);
create index if not exists idx_lc_exam_sessions_exam on public.lc_exam_sessions(exam_id);

-- RLS Etkinleştirme (anonim erişim tamamen kapalı)
alter table public.lc_classes enable row level security;
alter table public.lc_class_members enable row level security;
alter table public.lc_exams enable row level security;
alter table public.lc_exam_questions enable row level security;
alter table public.lc_exam_answer_keys enable row level security;
alter table public.lc_exam_sessions enable row level security;
alter table public.lc_project_batch_approvals enable row level security;

revoke all on public.lc_classes, public.lc_class_members, public.lc_exams, public.lc_exam_questions, public.lc_exam_answer_keys, public.lc_exam_sessions, public.lc_project_batch_approvals from anon;
grant select, insert, update, delete on public.lc_classes, public.lc_class_members, public.lc_exams, public.lc_exam_questions, public.lc_exam_answer_keys, public.lc_exam_sessions, public.lc_project_batch_approvals to authenticated;

-- POLİTİKALAR: lc_classes
drop policy if exists "classes_teacher_admin_all" on public.lc_classes;
create policy "classes_teacher_admin_all" on public.lc_classes
  for all to authenticated
  using (teacher_id = (select auth.uid()) or private.lc_is_admin())
  with check ((teacher_id = (select auth.uid()) and private.lc_is_teacher_or_admin()) or private.lc_is_admin());

drop policy if exists "classes_student_select_own" on public.lc_classes;
create policy "classes_student_select_own" on public.lc_classes
  for select to authenticated
  using (private.lc_is_student_in_class(id));

-- POLİTİKALAR: lc_class_members
drop policy if exists "members_teacher_admin_all" on public.lc_class_members;
create policy "members_teacher_admin_all" on public.lc_class_members
  for all to authenticated
  using (private.lc_is_class_teacher(class_id) or private.lc_is_admin())
  with check (private.lc_is_class_teacher(class_id) or private.lc_is_admin());

drop policy if exists "members_student_select_self" on public.lc_class_members;
create policy "members_student_select_self" on public.lc_class_members
  for select to authenticated
  using (student_id = (select auth.uid()));

-- POLİTİKALAR: lc_exams
drop policy if exists "exams_teacher_admin_all" on public.lc_exams;
create policy "exams_teacher_admin_all" on public.lc_exams
  for all to authenticated
  using (teacher_id = (select auth.uid()) or private.lc_is_admin())
  with check ((teacher_id = (select auth.uid()) and private.lc_is_class_teacher(class_id) and private.lc_is_teacher_or_admin()) or private.lc_is_admin());

drop policy if exists "exams_student_select_assigned" on public.lc_exams;
create policy "exams_student_select_assigned" on public.lc_exams
  for select to authenticated
  using (private.lc_is_student_in_class(class_id) and now() between starts_at and ends_at);

-- POLİTİKALAR: lc_exam_questions (Sınıflar arası erişim engeli!)
drop policy if exists "questions_teacher_admin_all" on public.lc_exam_questions;
create policy "questions_teacher_admin_all" on public.lc_exam_questions
  for all to authenticated
  using (
    exists (select 1 from public.lc_exams e where e.id = exam_id and e.teacher_id = (select auth.uid()))
    or private.lc_is_admin()
  )
  with check (
    exists (select 1 from public.lc_exams e where e.id = exam_id and e.teacher_id = (select auth.uid()))
    or private.lc_is_admin()
  );

drop policy if exists "questions_student_select_own_class_active" on public.lc_exam_questions;
create policy "questions_student_select_own_class_active" on public.lc_exam_questions
  for select to authenticated
  using (
    exists (
      select 1 from public.lc_exams e
      where e.id = exam_id
        and private.lc_is_student_in_class(e.class_id)
        and now() between e.starts_at and e.ends_at
    )
  );

-- POLİTİKALAR: lc_exam_answer_keys (ÖĞRENCİLERE 0 ERİŞİM!)
drop policy if exists "answer_keys_teacher_admin_only" on public.lc_exam_answer_keys;
create policy "answer_keys_teacher_admin_only" on public.lc_exam_answer_keys
  for all to authenticated
  using (
    exists (
      select 1 from public.lc_exam_questions q
      join public.lc_exams e on e.id = q.exam_id
      where q.id = question_id and e.teacher_id = (select auth.uid())
    )
    or private.lc_is_admin()
  )
  with check (
    exists (
      select 1 from public.lc_exam_questions q
      join public.lc_exams e on e.id = q.exam_id
      where q.id = question_id and e.teacher_id = (select auth.uid())
    )
    or private.lc_is_admin()
  );

-- POLİTİKALAR: lc_exam_sessions
drop policy if exists "sessions_student_select_own" on public.lc_exam_sessions;
create policy "sessions_student_select_own" on public.lc_exam_sessions
  for select to authenticated
  using (student_id = (select auth.uid()));

drop policy if exists "sessions_student_insert_own_active" on public.lc_exam_sessions;
create policy "sessions_student_insert_own_active" on public.lc_exam_sessions
  for insert to authenticated
  with check (
    student_id = (select auth.uid())
    and status = 'in_progress'
    and auto_score = 0
    and teacher_score = 0
    and exists (
      select 1 from public.lc_exams e
      where e.id = exam_id
        and private.lc_is_student_in_class(e.class_id)
        and now() between e.starts_at and e.ends_at
    )
  );

drop policy if exists "sessions_student_update_before_expiry" on public.lc_exam_sessions;
create policy "sessions_student_update_before_expiry" on public.lc_exam_sessions
  for update to authenticated
  using (
    student_id = (select auth.uid())
    and status = 'in_progress'
    and now() <= expires_at
  )
  with check (
    student_id = (select auth.uid())
    and status in ('in_progress', 'submitted')
    and auto_score = 0
    and teacher_score = 0
    and now() <= expires_at
  );

drop policy if exists "sessions_teacher_admin_all" on public.lc_exam_sessions;
create policy "sessions_teacher_admin_all" on public.lc_exam_sessions
  for all to authenticated
  using (
    exists (select 1 from public.lc_exams e where e.id = exam_id and e.teacher_id = (select auth.uid()))
    or private.lc_is_admin()
  )
  with check (
    exists (select 1 from public.lc_exams e where e.id = exam_id and e.teacher_id = (select auth.uid()))
    or private.lc_is_admin()
  );

-- POLİTİKALAR: lc_project_batch_approvals (YALNIZCA ÖĞRETMEN/YÖNETİCİ YAZABİLİR!)
drop policy if exists "batch_approvals_auth_read" on public.lc_project_batch_approvals;
create policy "batch_approvals_auth_read" on public.lc_project_batch_approvals
  for select to authenticated
  using (true);

drop policy if exists "batch_approvals_teacher_admin_write" on public.lc_project_batch_approvals;
create policy "batch_approvals_teacher_admin_write" on public.lc_project_batch_approvals
  for all to authenticated
  using (private.lc_is_teacher_or_admin())
  with check (private.lc_is_teacher_or_admin() and (approved_by is null or approved_by = (select auth.uid()) or private.lc_is_admin()));

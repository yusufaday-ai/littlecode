-- LittleCode v3.0 — Sınav Merkezi ve Sınıf Yönetimi Güvenli Supabase RLS Şeması
-- NOT: Canlı Supabase veritabanına uygulanmadan önce yönetici onayı ile çalıştırılmalıdır.
-- Güvenlik İlkeleri:
-- 1) Öğrenciler yalnızca kendi sınav oturumlarını ve gönderimlerini görebilir.
-- 2) Cevap anahtarları ve gizli testler (exam_answer_keys) YALNIZCA öğretmen/yönetici erişimine açıktır;
--    istemci tarafına sınav sırasında kesinlikle gönderilmez.
-- 3) Sınav süre kontrolü sunucu zamanı (now()) üzerinden doğrulanır.

create table if not exists public.lc_classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  grade text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.lc_class_members (
  class_id uuid not null references public.lc_classes(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  student_alias text not null,
  joined_at timestamptz not null default now(),
  primary key (class_id, student_id)
);

create table if not exists public.lc_exams (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references auth.users(id) on delete cascade,
  class_id uuid references public.lc_classes(id) on delete set null,
  exam_code text not null unique,
  title text not null,
  course text not null,
  grade text not null,
  duration_min int not null check (duration_min between 5 and 240),
  pass_score int not null default 60,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  allow_hints boolean not null default false,
  allow_intellisense boolean not null default false,
  allow_solution boolean not null default false,
  shuffle_questions boolean not null default true,
  created_at timestamptz not null default now()
);

-- Öğrencilere görünen sorular (CEVAP ANAHTARI İÇERMEZ!)
create table if not exists public.lc_exam_questions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.lc_exams(id) on delete cascade,
  position int not null,
  q_type text not null,
  kazanim text not null,
  points int not null default 10,
  prompt text not null,
  code_snippet text,
  options jsonb
);

-- YALNIZCA ÖĞRETMEN / SUNUCU TARAFINA AÇIK CEVAP ANAHTARLARI VE GİZLİ TESTLER
create table if not exists public.lc_exam_answer_keys (
  question_id uuid primary key references public.lc_exam_questions(id) on delete cascade,
  correct_answer jsonb not null,
  hidden_tests jsonb
);

-- Sunucu tarafından doğrulanan sınav oturumları
create table if not exists public.lc_exam_sessions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.lc_exams(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  booklet text not null default 'A',
  started_at timestamptz not null default now(),
  expires_at timestamptz not null,
  submitted_at timestamptz,
  draft_answers jsonb not null default '{}'::jsonb,
  auto_score int not null default 0,
  teacher_score int not null default 0,
  status text not null default 'in_progress' check (status in ('in_progress', 'submitted', 'graded')),
  unique (exam_id, student_id)
);

-- RLS Etkinleştirme
alter table public.lc_classes enable row level security;
alter table public.lc_class_members enable row level security;
alter table public.lc_exams enable row level security;
alter table public.lc_exam_questions enable row level security;
alter table public.lc_exam_answer_keys enable row level security;
alter table public.lc_exam_sessions enable row level security;

-- İndeksler
create index if not exists idx_lc_class_members_student on public.lc_class_members(student_id);
create index if not exists idx_lc_exams_teacher on public.lc_exams(teacher_id);
create index if not exists idx_lc_exam_questions_exam on public.lc_exam_questions(exam_id);
create index if not exists idx_lc_exam_sessions_student on public.lc_exam_sessions(student_id);

-- Politikalar: Sınıflar (Öğretmen kendi sınıflarını yönetir; öğrenci üye olduğu sınıfı görür)
create policy "teachers_manage_own_classes" on public.lc_classes
  for all using ((select auth.uid()) = teacher_id);

create policy "students_view_enrolled_classes" on public.lc_classes
  for select using (
    exists (
      select 1 from public.lc_class_members m
      where m.class_id = id and m.student_id = (select auth.uid())
    )
  );

-- Politikalar: Cevap anahtarlarına ÖĞRENCİ ERİŞİMİ KESİNLİKLE YOK!
create policy "only_exam_teacher_reads_answer_keys" on public.lc_exam_answer_keys
  for all using (
    exists (
      select 1 from public.lc_exam_questions q
      join public.lc_exams e on e.id = q.exam_id
      where q.id = question_id and e.teacher_id = (select auth.uid())
    )
  );

-- Politikalar: Sınav oturumları (Öğrenci YALNIZCA kendi oturumunu görür/günceller; süre dolduysa güncelleme reddedilir!)
create policy "students_own_sessions_select" on public.lc_exam_sessions
  for select using ((select auth.uid()) = student_id);

create policy "students_own_sessions_update_before_expiry" on public.lc_exam_sessions
  for update using (
    (select auth.uid()) = student_id
    and status = 'in_progress'
    and now() <= expires_at
  );

create policy "teachers_view_and_grade_class_sessions" on public.lc_exam_sessions
  for all using (
    exists (
      select 1 from public.lc_exams e
      where e.id = exam_id and e.teacher_id = (select auth.uid())
    )
  );

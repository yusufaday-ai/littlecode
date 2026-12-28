-- LittleCode v3.1 — Sınav Merkezi Geri Alma (Rollback) Betiği
-- Mevcut profiles, lesson_progress, quiz_results, announcements ve custom_lessons tablolarına DOKUNMAZ.
drop table if exists public.lc_exam_sessions cascade;
drop table if exists public.lc_exam_answer_keys cascade;
drop table if exists public.lc_exam_questions cascade;
drop table if exists public.lc_exams cascade;
drop table if exists public.lc_class_members cascade;
drop table if exists public.lc_classes cascade;
drop function if exists private.lc_is_student_in_class(uuid);
drop function if exists private.lc_is_class_teacher(uuid);
drop function if exists private.lc_is_teacher_or_admin();
drop function if exists private.lc_is_admin();

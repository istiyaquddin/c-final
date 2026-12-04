-- ============================================================================
-- Personal C Programming Semester-End Exam Prep Platform
-- Simplified Single-User Supabase Schema
-- ============================================================================
-- Run this script in your Supabase Dashboard -> SQL Editor.
-- All curriculum content (modules, topics, lessons, problems, hints) lives in
-- version-controlled TypeScript modules; solutions stay strictly server-side.
-- This schema stores all your personal study progress, submissions, notes,
-- bookmarks, quizzes, and mock exam attempts.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Personal Study Profile (single-row config & streak tracking)
create table if not exists public.study_profile (
  id text primary key default 'owner',
  student_name text not null default 'Istiyaq',
  course_code text not null default 'CSE-1121 / CSE-1122',
  exam_date date,
  current_streak integer not null default 0,
  last_active_date date,
  completed_plan_days integer[] not null default '{}',
  updated_at timestamptz not null default now()
);

insert into public.study_profile (id, student_name)
values ('owner', 'Istiyaq')
on conflict (id) do nothing;

-- 2. Syllabus Topic Progress
create table if not exists public.topic_progress (
  topic_slug text primary key,
  module_slug text not null,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  completed_at timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists idx_topic_progress_module on public.topic_progress (module_slug);

-- 3. Problem Solving Progress (tracks attempts, hints, explicit solution reveals, drafts)
create table if not exists public.problem_progress (
  problem_slug text primary key,
  topic_slug text not null,
  status text not null default 'not_started' check (status in ('not_started', 'attempted', 'solved', 'needs_revision')),
  hints_revealed integer not null default 0 check (hints_revealed >= 0 and hints_revealed <= 4),
  solution_revealed boolean not null default false,
  attempts_count integer not null default 0,
  successful_submissions integer not null default 0,
  time_spent_sec integer not null default 0,
  draft_code text,
  personal_note text,
  last_attempted_at timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists idx_problem_progress_topic on public.problem_progress (topic_slug);
create index if not exists idx_problem_progress_status on public.problem_progress (status);

-- 4. Code Execution & Submission History
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  problem_slug text not null,
  code text not null,
  stdin text default '',
  verdict text not null,
  stdout text default '',
  stderr text default '',
  compile_output text default '',
  passed_cases integer not null default 0,
  total_cases integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_submissions_problem on public.submissions (problem_slug, created_at desc);

-- 5. Personal Study Notes & Code Snippets
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  topic_slug text,
  problem_slug text,
  content text not null,
  code_snippet text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_notes_topic on public.notes (topic_slug);

-- 6. Bookmarks (Lessons & Problems)
create table if not exists public.bookmarks (
  id text primary key, -- format: "<target_type>:<target_slug>"
  target_type text not null check (target_type in ('topic', 'problem')),
  target_slug text not null,
  title text not null,
  topic_slug text,
  created_at timestamptz not null default now()
);

-- 7. Topic Quizzes & Exam Practice Attempts (MCQ, Output Prediction, Debugging)
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  topic_slug text not null,
  mode text not null default 'topic_quiz',
  score integer not null,
  total_questions integer not null,
  details jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_quiz_attempts_topic on public.quiz_attempts (topic_slug, created_at desc);

-- 8. Mock Semester-End Examinations
create table if not exists public.mock_exam_attempts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  config jsonb not null default '{}'::jsonb,
  score integer not null,
  max_score integer not null,
  duration_sec integer not null default 0,
  topic_breakdown jsonb not null default '{}'::jsonb,
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.study_profile enable row level security;
alter table public.topic_progress enable row level security;
alter table public.problem_progress enable row level security;
alter table public.submissions enable row level security;
alter table public.notes enable row level security;
alter table public.bookmarks enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.mock_exam_attempts enable row level security;

-- OPTION A (Recommended for Personal Local / Quick Setup without Service Key):
-- Allows your Next.js app using NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to read/write
-- your personal study tables directly.
--
-- OPTION B (Recommended before deploying to a public Vercel URL):
-- Add SUPABASE_SERVICE_ROLE_KEY + PERSONAL_ACCESS_KEY to Vercel env vars,
-- and drop these "personal_access_*" policies so ONLY the Next.js server can
-- read/write your database via service_role.

drop policy if exists "personal_access_study_profile" on public.study_profile;
create policy "personal_access_study_profile" on public.study_profile
  for all using (true) with check (true);

drop policy if exists "personal_access_topic_progress" on public.topic_progress;
create policy "personal_access_topic_progress" on public.topic_progress
  for all using (true) with check (true);

drop policy if exists "personal_access_problem_progress" on public.problem_progress;
create policy "personal_access_problem_progress" on public.problem_progress
  for all using (true) with check (true);

drop policy if exists "personal_access_submissions" on public.submissions;
create policy "personal_access_submissions" on public.submissions
  for all using (true) with check (true);

drop policy if exists "personal_access_notes" on public.notes;
create policy "personal_access_notes" on public.notes
  for all using (true) with check (true);

drop policy if exists "personal_access_bookmarks" on public.bookmarks;
create policy "personal_access_bookmarks" on public.bookmarks
  for all using (true) with check (true);

drop policy if exists "personal_access_quiz_attempts" on public.quiz_attempts;
create policy "personal_access_quiz_attempts" on public.quiz_attempts
  for all using (true) with check (true);

drop policy if exists "personal_access_mock_exam_attempts" on public.mock_exam_attempts;
create policy "personal_access_mock_exam_attempts" on public.mock_exam_attempts
  for all using (true) with check (true);

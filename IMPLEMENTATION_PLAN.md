# Continuation Plan — Personal C Programming Exam Prep Platform

Use this file to resume immediately in a new session without losing any context.

---

## What Is Already Completed

1. **Project & Dependencies (`package.json`)**
   - Installed via `pnpm`: `next` (`16.5.0`), `react` (`19.3.1`), `react-dom`, `@monaco-editor/react`, `@supabase/supabase-js`, `@supabase/ssr`, `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`, `typescript`, `tailwindcss`, `@tailwindcss/postcss`.
   - Config files created: `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`, `.env.example`, `.env.local` (contains `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`).
   - Note: `pnpm` is available on this machine (`npm` is not on PATH).

2. **Simplified Single-User Supabase Setup**
   - `supabase/schema.sql`: Single-user schema (`study_profile`, `topic_progress`, `problem_progress`, `submissions`, `notes`, `bookmarks`, `quiz_attempts`, `mock_exam_attempts`) with RLS enabled.
   - `src/lib/supabase/config.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/client.ts`.

3. **Domain Types & Complete 5-Module Syllabus (31 Topics)**
   - `src/types/curriculum.ts`
   - `src/data/modules/module1.ts` (4 topics: Nested Looping, Break, Continue, Goto)
   - `src/data/modules/module2.ts` (5 topics: Defining/Accessing Function, Prototypes, Passing Arguments, Recursions, Storage Class)
   - `src/data/modules/module3.ts` (7 topics: 1D Arrays, Passing Arrays, 2D Arrays, String Basics, String Library, Copy/Concat/Compare, Array of Strings & 2D Grids)
   - `src/data/modules/module4.ts` (11 topics: Pointer Declarations, Pointer Operations, Pointers & Arrays, Pointers & Functions, Dynamic Memory, Defining Struct, Processing Struct, Struct & Pointers, Passing Structs, Self-Referential Struct/Linked List, Union)
   - `src/data/modules/module5.ts` (8 topics? Check exact count: 8 topics — Opening/Closing File, Creating File, Processing File, Bitwise Operations, Bit Fields, Enumerations, Command-Line Parameters, Header Files/Preprocessors/Macros)
   - `src/data/syllabus.ts` (exports `SYLLABUS_MODULES`, `ALL_TOPICS`, `getModuleBySlug`, `getTopicBySlug`, `getAdjacentTopics`)

4. **Verified Problems (First Half)**
   - `src/data/problems/verified-problems.ts`: 27 verified problems (3 from `Basic Patterns.pdf`, 2 from Google Doc patterns, 10 inline digit patterns `0`–`9`, 12 PDF Guide coding problems across Modules 1–5) with 4 progressive hints and runnable test cases.

---

## Remaining Steps (Resume Here)

### Step A — Complete Problem Catalog, Server-Only Solutions & Exam Bank
1. `src/data/problems/spreadsheet-problems.ts`: Add all deduplicated problems from the pasted spreadsheet (`Nested Loop`, `Array 1..9`, `2D Array / Array 10..13`, `Function`, `String 1..9`, `2D String`, `Recursion`) with exact `externalUrl`, `duplicateNote` (flagging rows 8–14 and HR/CF pairs), `statementVerified: false`, and 4 progressive hints.
2. `src/data/problems/index.ts`: Export `ALL_PROBLEMS`, `getProblemBySlug`, `getProblemsByTopic`, `getProblemsByModule`.
3. `src/data/solutions.server.ts`: Server-only map of `ProblemSolution` for all verified problems (never imported by `"use client"` files).
4. `src/data/exam-bank.ts`: MCQs, Output Prediction, Debugging questions, 14-Day Study Plan, Top-10 Mistakes, and C Cheat Sheet from `C_Programming_Semester_End_Master_Guide.pdf` Sections 6 & 7.

### Step B — Personal Persistence & API Routes
1. `src/app/api/state/route.ts`: `GET` and `POST`/`PATCH` syncing personal study state with Supabase (`study_profile`, `topic_progress`, `problem_progress`, `notes`, `bookmarks`, `quiz_attempts`, `mock_exam_attempts`).
2. `src/app/api/execute/route.ts`: Judge0 proxy (`JUDGE0_API_URL`, `JUDGE0_API_KEY`, `JUDGE0_API_HOST`) supporting custom `stdin` and hidden test-case verification; returns clear setup instructions if Judge0 env vars are empty.
3. `src/app/api/problems/[slug]/solution/route.ts`: `POST` requiring `{ confirmed: true }`, returning `ProblemSolution` from `solutions.server.ts` and recording `solution_revealed = true`.
4. `src/lib/store/useStudyStore.tsx`: React context/hook loading from `/api/state` with `localStorage` fallback if Supabase tables aren't created yet.

### Step C — App Shell, Theme & Personal Dashboard
1. `src/app/globals.css` & `src/app/layout.tsx` (dark-first `#0B1220` / `#111827` / `#6366F1` / `#06B6D4` + light mode toggle).
2. `src/components/layout/AppShell.tsx`: Desktop sidebar + mobile navigation + Supabase/Judge0 status badge.
3. `src/app/page.tsx`: Personal Study Dashboard with real progress metrics (0% initially, computed from user actions: topic completion, problems solved/attempted, accuracy, streak, weak topics, next recommended lesson, upcoming mock exam).

### Step D — Syllabus & Topic Lesson Pages
1. `src/app/syllabus/page.tsx`: 5-module overview with per-module progress bars.
2. `src/app/syllabus/[moduleSlug]/[topicSlug]/page.tsx`: Full 12-section topic page (Objectives, Prerequisites, Simple Explanation, Syntax, Visuals, Worked Examples, Dry Run table, Common Mistakes, Exam Notes, Inline Quiz, Linked Practice Problems, Mark Complete / Bookmark / Prev-Next).

### Step E — Problem Arena, Progressive Hints & Monaco Editor
1. `src/app/problems/page.tsx`: Searchable, filterable Problem Arena (Module, Topic, Sub-category, Difficulty, Status, Source).
2. `src/app/problems/[slug]/page.tsx`: Split-pane solver with Progressive Hint Ladder (Hints 1–4 revealed one at a time), confirmation modal for `Reveal Full Solution`, Monaco C Editor (`@monaco-editor/react`), custom stdin/stdout, Run Code, Submit Test Cases, draft auto-save, and personal problem notes.

### Step F — Interactive C Visualizers (`/visualizers`)
- Loop Visualizer, Function & Recursion Call Stack Visualizer, 1D/2D Array Visualizer, Pointer & Memory Visualizer, Structure & Linked List Visualizer.

### Step G — Exam Center (`/exam-center`) & Revision Center (`/revision`)
- Exam Center: Topic/Mixed MCQ, Output Prediction, Debugging, Timed Coding Exam, Configurable Mock Semester-End Exam (timer, mark-for-review, post-submit breakdown).
- Revision Center: Personal Notes, Bookmarks, C Syntax Cheat Sheet, Top-10 Mistakes, 14-Day Study Plan tracker, Weak-Topic Queue, Global Search.

### Step H — Final Verification & Docs
- Run `pnpm typecheck` and `pnpm build`.
- Write `README.md` with instructions to run `supabase/schema.sql` in Supabase SQL Editor and configure Judge0 env vars.

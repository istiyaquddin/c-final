# C Exam Studio — Personal C Programming Exam Preparation Platform

A personal, syllabus-aligned C Programming Semester-End Exam Preparation Platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Monaco Editor**, **Supabase**, and **Judge0**.

Designed specifically around **CSE-1121 / CSE-1122** (`C_Programming_Semester_End_Master_Guide.pdf`, your problem spreadsheet, Google Doc pattern sheet, and `Basic Patterns.pdf`).

---

## Features

- **Personal Study Dashboard (`/`)**: Real-time tracking of topic completion, problems solved/attempted/remaining, accuracy rate, study streak, exam countdown date, module progress bars, weak-topic detection, and recommended next lesson.
- **Complete 5-Module Syllabus (`/syllabus`)**: 35 structured lessons covering every syllabus topic with:
  - Learning objectives & prerequisites
  - Beginner-friendly explanations + real-world analogies
  - Syntax breakdowns & visual memory/comparison diagrams
  - Worked examples (Basic, Intermediate, Exam-Oriented) & step-by-step dry-run tables
  - Common mistakes, exam notes, inline topic quizzes, and linked practice problems
- **Problem Solving Arena (`/problems`)**:
  - Deduplicated problems from your spreadsheet, Google Doc, `Basic Patterns.pdf`, and Master Guide
  - **4-Stage Progressive Hint System** (unlocked strictly one hint at a time)
  - **Confirmation-Gated Full Solution Reveal** (never bundled or sent until you explicitly confirm)
  - **Monaco C Editor** with custom `stdin`/`stdout`, draft auto-save, and Judge0 test-case evaluation
- **5 Interactive C Visualizers (`/visualizers`)**: Loop & `break`/`continue`, Function & Recursion Call Stack, 1D/2D Array, Pointer & Memory, Structure & Linked List.
- **Exam Center (`/exam-center`)**: MCQ, Output Prediction, Debugging, Coding Exam, and Configurable Mock Semester-End Exam with countdown timer, mark-for-review, and post-submit explanations.
- **Revision Center (`/revision`)**: Personal notes & code snippets, bookmarks, 14-day study plan tracker, C syntax cheat sheet, Top-10 exam mistakes, and global search.

---

## Setup Instructions

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Configure Supabase (Personal Database)
1. Open your Supabase project (`https://xbwpwkevnazznsrtxlee.supabase.co`) → **SQL Editor**.
2. Paste and run the contents of [`supabase/schema.sql`](./supabase/schema.sql).
3. Your `.env.local` already includes `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
   - *(Optional for public Vercel deployments)*: Add `SUPABASE_SERVICE_ROLE_KEY` and `PERSONAL_ACCESS_KEY` to Vercel environment variables and drop the open `personal_access_*` RLS policies in `schema.sql` so only your Next.js server can access your database.

### 3. Configure Judge0 (Sandboxed C Execution)
Add your Judge0 credentials (e.g. via RapidAPI Judge0 CE or self-hosted Judge0) to `.env.local`:
```env
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=your-rapidapi-key
JUDGE0_API_HOST=judge0-ce.p.rapidapi.com
JUDGE0_C_LANGUAGE_ID=50
```
*(Without Judge0 configured, the code editor displays a clear setup message rather than faking execution.)*

### 4. Run Locally
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000).

# c-final

"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Code2,
  Database,
  FileCheck2,
  Flame,
  Target,
  TrendingUp,
} from "lucide-react";
import { useStudyStore } from "@/lib/store/useStudyStore";
import { SYLLABUS_MODULES } from "@/data/syllabus";

export default function PersonalDashboardPage() {
  const { state, status, analytics, setExamDate } = useStudyStore();

  const daysUntilExam = React.useMemo(() => {
    if (!state.profile.examDate) return null;
    const target = new Date(`${state.profile.examDate}T00:00:00`).getTime();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((target - today.getTime()) / 86400000);
  }, [state.profile.examDate]);

  const recentActivities = React.useMemo(() => {
    const items: { id: string; label: string; detail: string; date: string; href: string }[] = [];
    for (const s of state.submissions.slice(0, 5)) {
      items.push({
        id: `sub-${s.id}`,
        label: `Code submission: ${s.problemSlug}`,
        detail: `${s.verdict}${s.totalCases > 0 ? ` (${s.passedCases}/${s.totalCases})` : ""}`,
        date: s.createdAt,
        href: `/problems/${s.problemSlug}`,
      });
    }
    for (const q of state.quizAttempts.slice(0, 5)) {
      items.push({
        id: `quiz-${q.id}`,
        label: `Quiz: ${q.topicSlug.replace(/-/g, " ")}`,
        detail: `Score ${q.score}/${q.totalQuestions}`,
        date: q.createdAt,
        href: `/exam-center`,
      });
    }
    for (const m of state.mockExamAttempts.slice(0, 3)) {
      items.push({
        id: `mock-${m.id}`,
        label: `Mock Exam: ${m.title}`,
        detail: `Score ${m.score}/${m.maxScore}`,
        date: m.createdAt,
        href: `/exam-center`,
      });
    }
    return items.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  }, [state.submissions, state.quizAttempts, state.mockExamAttempts]);

  const nextLesson = analytics.recommendedNextTopic;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Welcome back, {state.profile.studentName}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Personal C Programming Semester-End Exam Preparation ({state.profile.courseCode})
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs">
            <Calendar className="h-4 w-4 text-cyan-400" />
            <span className="text-[var(--text-secondary)]">Exam Date:</span>
            <input
              type="date"
              value={state.profile.examDate || ""}
              onChange={(e) => setExamDate(e.target.value || null)}
              className="bg-transparent text-[var(--text-primary)] focus:outline-none"
            />
            {daysUntilExam !== null && (
              <span className="ml-1 font-semibold text-amber-400">
                {daysUntilExam >= 0 ? `${daysUntilExam}d left` : "Passed"}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Setup Status Banner (only shown if SQL tables or Judge0 are not yet configured) */}
      {!status.loading && (!status.tablesReady || !status.judge0Configured) && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Database className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-medium text-amber-300">
                Environment Setup Reminder
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {!status.tablesReady && (
                  <span>
                    Supabase URL is connected, but study tables are not initialized yet—run{" "}
                    <code className="px-1.5 py-0.5 rounded bg-black/30 text-amber-200">
                      supabase/schema.sql
                    </code>{" "}
                    in your Supabase SQL Editor (saving to browser localStorage meanwhile).{" "}
                  </span>
                )}
                {!status.judge0Configured && (
                  <span>
                    Judge0 C compiler is not configured yet—add{" "}
                    <code className="px-1.5 py-0.5 rounded bg-black/30 text-amber-200">
                      JUDGE0_API_URL
                    </code>{" "}
                    &amp;{" "}
                    <code className="px-1.5 py-0.5 rounded bg-black/30 text-amber-200">
                      JUDGE0_API_KEY
                    </code>{" "}
                    to <code className="px-1.5 py-0.5 rounded bg-black/30 text-amber-200">.env.local</code>{" "}
                    to run C code online.
                  </span>
                )}
              </p>
            </div>
          </div>
          <Link
            href="/revision"
            className="text-xs font-medium text-amber-300 hover:underline shrink-0"
          >
            View 14-Day Plan →
          </Link>
        </div>
      )}

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Course Completion</span>
            <BookOpen className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="mt-2 text-2xl font-bold">{analytics.courseCompletionPct}%</div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">
            {analytics.completedTopics} completed · {analytics.inProgressTopics} in progress ·{" "}
            {analytics.totalTopics} total
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Problems Solved</span>
            <Code2 className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="mt-2 text-2xl font-bold">{analytics.solvedProblems}</div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">
            {analytics.attemptedProblems} attempted · {analytics.remainingProblems} remaining
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Accuracy Rate</span>
            <Target className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-bold">{analytics.accuracyPct}%</div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">
            Across submissions &amp; topic quizzes
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Study Streak</span>
            <Flame className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 text-2xl font-bold">{state.profile.currentStreak} days</div>
          <div className="mt-1 text-xs text-[var(--text-secondary)]">
            {state.profile.lastActiveDate
              ? `Last active ${state.profile.lastActiveDate}`
              : "Start a lesson or problem today"}
          </div>
        </div>
      </div>

      {/* Recommended Next Lesson + Mock Exam CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 via-[var(--bg-secondary)] to-[var(--bg-secondary)] p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 uppercase tracking-wider">
              <TrendingUp className="h-3.5 w-3.5" />
              Recommended Next Lesson
            </div>
            {nextLesson ? (
              <>
                <h2 className="text-xl font-bold mt-2">{nextLesson.title}</h2>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  {nextLesson.pdfSection} · ~{nextLesson.estimatedMinutes} min ·{" "}
                  {nextLesson.objectives[0]}
                </p>
              </>
            ) : (
              <h2 className="text-xl font-bold mt-2">All syllabus topics completed!</h2>
            )}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {nextLesson && (
              <Link
                href={`/syllabus/${nextLesson.moduleSlug}/${nextLesson.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
              >
                Open Lesson
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <Link
              href="/problems"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-indigo-500/40 text-sm font-medium transition-colors"
            >
              Practice Problems
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 uppercase tracking-wider">
              <FileCheck2 className="h-3.5 w-3.5" />
              Mock Semester-End Exam
            </div>
            <h3 className="text-lg font-bold mt-2">Exam Readiness Check</h3>
            <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
              Test yourself with timed MCQs, output prediction, debugging, and coding questions drawn directly from your 5-module syllabus.
            </p>
          </div>
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>{state.mockExamAttempts.length} mock exams completed</span>
            <Link
              href="/exam-center"
              className="inline-flex items-center gap-1 text-cyan-400 font-medium hover:underline"
            >
              Launch Exam Center <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Syllabus Module Progress + Weak Topics + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Module Progress Chart */}
        <div className="lg:col-span-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-base">Syllabus Module Progress</h3>
            <Link href="/syllabus" className="text-xs text-indigo-400 hover:underline">
              View All 5 Modules →
            </Link>
          </div>
          <div className="space-y-4">
            {SYLLABUS_MODULES.map((mod) => {
              const total = mod.topics.length;
              const done = mod.topics.filter(
                (t) => state.topicProgress[t.slug]?.status === "completed"
              ).length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              return (
                <div key={mod.slug} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <Link
                      href={`/syllabus#${mod.slug}`}
                      className="font-medium hover:text-indigo-400 transition-colors"
                    >
                      {mod.orderIndex}. {mod.title}
                    </Link>
                    <span className="text-xs text-[var(--text-secondary)]">
                      {done}/{total} topics ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weak Topics & Recent Activity */}
        <div className="space-y-6">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
            <h3 className="font-semibold text-base flex items-center gap-2 mb-3">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              Weak Topics to Revise
            </h3>
            {analytics.weakTopics.length === 0 ? (
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                No weak topics detected yet. Complete topic quizzes and practice problems—topics where you score below 70%, reveal solutions, or flag for revision will appear here automatically.
              </p>
            ) : (
              <div className="space-y-2.5">
                {analytics.weakTopics.map((w) => (
                  <Link
                    key={w.topicSlug}
                    href={`/syllabus/${w.moduleSlug}/${w.topicSlug}`}
                    className="block rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 hover:border-amber-500/40 transition-colors"
                  >
                    <div className="text-sm font-medium">{w.title}</div>
                    <div className="text-xs text-amber-400 mt-0.5">{w.reason}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
            <h3 className="font-semibold text-base flex items-center gap-2 mb-3">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Recent Activity
            </h3>
            {recentActivities.length === 0 ? (
              <p className="text-xs text-[var(--text-secondary)]">
                No activity recorded yet. Open a topic lesson or solve your first C problem!
              </p>
            ) : (
              <div className="space-y-2.5">
                {recentActivities.map((act) => (
                  <Link
                    key={act.id}
                    href={act.href}
                    className="block text-xs border-b border-[var(--border-subtle)] last:border-0 pb-2 last:pb-0 hover:text-indigo-400"
                  >
                    <div className="font-medium capitalize">{act.label}</div>
                    <div className="text-[var(--text-secondary)] mt-0.5">{act.detail}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

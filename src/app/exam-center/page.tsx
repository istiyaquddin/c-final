"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bug,
  CheckCircle2,
  Clock,
  Code2,
  FileCheck2,
  Flag,
  HelpCircle,
  Play,
  Terminal,
} from "lucide-react";
import { ALL_EXAM_QUESTIONS } from "@/data/exam-bank";
import { SYLLABUS_MODULES } from "@/data/syllabus";
import { VERIFIED_PROBLEMS } from "@/data/problems/verified-problems";
import { useStudyStore } from "@/lib/store/useStudyStore";
import type { QuizQuestion } from "@/types/curriculum";

type ExamMode = "mcq" | "output_prediction" | "debugging" | "coding" | "mock";

export default function ExamCenterPage() {
  const { state, recordQuizAttempt, recordMockExamAttempt } = useStudyStore();
  const [mode, setMode] = useState<ExamMode>("mock");
  const [moduleFilter, setModuleFilter] = useState("all");

  // Practice mode state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  // Mock exam configuration & runner
  const [mockMinutes, setMockMinutes] = useState(25);
  const [mockCount, setMockCount] = useState(12);
  const [mockActive, setMockActive] = useState(false);
  const [mockQuestions, setMockQuestions] = useState<QuizQuestion[]>([]);
  const [mockIdx, setMockIdx] = useState(0);
  const [mockMarked, setMockMarked] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [mockFinished, setMockFinished] = useState(false);

  const filteredQuestions = useMemo(() => {
    const allowedTopics = new Set(
      SYLLABUS_MODULES.filter(
        (m) => moduleFilter === "all" || m.slug === moduleFilter
      ).flatMap((m) => m.topics.map((t) => t.slug))
    );

    return ALL_EXAM_QUESTIONS.filter((q) => {
      if (!allowedTopics.has(q.topicSlug)) return false;
      if (mode === "mcq") return q.type === "mcq" || q.type === "conceptual";
      if (mode === "output_prediction") return q.type === "output_prediction";
      if (mode === "debugging") return q.type === "debugging";
      return true;
    });
  }, [mode, moduleFilter]);

  useEffect(() => {
    if (!mockActive || mockFinished) return;
    if (secondsLeft <= 0) {
      finishMockExam();
      return;
    }
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [mockActive, mockFinished, secondsLeft]); // eslint-disable-line react-hooks/exhaustive-deps

  const startMockExam = () => {
    const pool = [...filteredQuestions].sort(() => Math.random() - 0.5);
    const chosen = pool.slice(0, Math.min(mockCount, pool.length));
    setMockQuestions(chosen);
    setAnswers({});
    setMockMarked({});
    setMockIdx(0);
    setSecondsLeft(mockMinutes * 60);
    setMockFinished(false);
    setMockActive(true);
  };

  const finishMockExam = () => {
    if (mockFinished) return;
    setMockFinished(true);
    let score = 0;
    const breakdown: Record<string, { correct: number; total: number }> = {};

    for (const q of mockQuestions) {
      if (!breakdown[q.topicSlug]) breakdown[q.topicSlug] = { correct: 0, total: 0 };
      breakdown[q.topicSlug].total += 1;
      if (answers[q.id] === q.correctIndex) {
        score += 1;
        breakdown[q.topicSlug].correct += 1;
      }
    }

    recordMockExamAttempt({
      title:
        moduleFilter === "all"
          ? `Full Syllabus Mock (${mockQuestions.length}Q)`
          : `Module Mock (${mockQuestions.length}Q)`,
      score,
      maxScore: mockQuestions.length,
      durationSec: Math.max(0, mockMinutes * 60 - secondsLeft),
      topicBreakdown: breakdown,
    });
  };

  const submitPracticeSet = () => {
    if (filteredQuestions.length === 0) return;
    let score = 0;
    for (const q of filteredQuestions) {
      if (answers[q.id] === q.correctIndex) score++;
    }
    setSubmitted(true);
    recordQuizAttempt({
      topicSlug: moduleFilter === "all" ? "mixed" : moduleFilter,
      mode,
      score,
      totalQuestions: filteredQuestions.length,
    });
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const modeTabs: { id: ExamMode; label: string; icon: React.ElementType }[] = [
    { id: "mock", label: "Mock Semester Exam", icon: FileCheck2 },
    { id: "mcq", label: "MCQ Practice", icon: HelpCircle },
    { id: "output_prediction", label: "Output Prediction", icon: Terminal },
    { id: "debugging", label: "Debugging Practice", icon: Bug },
    { id: "coding", label: "Coding Exam", icon: Code2 },
  ];

  const examCodingProblems = VERIFIED_PROBLEMS.filter(
    (p) =>
      p.difficulty === "Exam Level" ||
      p.difficulty === "Intermediate" ||
      p.difficulty === "Advanced"
  ).slice(0, 8);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Exam Preparation Center
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Practice MCQs, output prediction, debugging, timed coding, and full configurable mock semester-end exams.
        </p>
      </div>

      {/* Mode Selector */}
      <div className="flex items-center gap-2 flex-wrap">
        {modeTabs.map((t) => {
          const Icon = t.icon;
          const active = mode === t.id;
          return (
            <button
              key={t.id}
              onClick={() => {
                setMode(t.id);
                setSubmitted(false);
                setAnswers({});
                setMockActive(false);
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                active
                  ? "border-indigo-500 bg-indigo-500/15 text-indigo-300"
                  : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}

        {mode !== "coding" && !mockActive && (
          <select
            value={moduleFilter}
            onChange={(e) => {
              setModuleFilter(e.target.value);
              setSubmitted(false);
              setAnswers({});
            }}
            className="ml-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
          >
            <option value="all">All 5 Modules</option>
            {SYLLABUS_MODULES.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.orderIndex}. {m.shortTitle}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* MOCK EXAM MODE */}
      {mode === "mock" && !mockActive && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-5">
            <h2 className="text-lg font-bold">Configure Mock Semester-End Exam</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <label className="space-y-1.5">
                <span className="text-xs text-[var(--text-secondary)] block">
                  Number of Questions (max {filteredQuestions.length})
                </span>
                <input
                  type="number"
                  min={5}
                  max={Math.max(5, filteredQuestions.length)}
                  value={mockCount}
                  onChange={(e) => setMockCount(Number(e.target.value) || 10)}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm"
                />
              </label>
              <label className="space-y-1.5">
                <span className="text-xs text-[var(--text-secondary)] block">
                  Time Limit (minutes)
                </span>
                <input
                  type="number"
                  min={5}
                  max={120}
                  value={mockMinutes}
                  onChange={(e) => setMockMinutes(Number(e.target.value) || 25)}
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm"
                />
              </label>
            </div>

            <button
              onClick={startMockExam}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium"
            >
              <Play className="h-4 w-4" /> Start Timed Mock Exam
            </button>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3">
            <h3 className="font-semibold text-sm">Past Mock Exam Scores</h3>
            {state.mockExamAttempts.length === 0 ? (
              <p className="text-xs text-[var(--text-secondary)]">
                No mock exams taken yet.
              </p>
            ) : (
              <div className="space-y-2 text-xs">
                {state.mockExamAttempts.slice(0, 6).map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between rounded-lg bg-[var(--bg-elevated)] p-2.5"
                  >
                    <span>{m.title}</span>
                    <span className="font-semibold text-cyan-400">
                      {m.score}/{m.maxScore}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ACTIVE MOCK EXAM RUNNER */}
      {mode === "mock" && mockActive && mockQuestions.length > 0 && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3 text-sm font-semibold">
              <Clock className="h-4 w-4 text-amber-400" />
              <span className="font-mono text-amber-300">
                {formatTimer(secondsLeft)}
              </span>
              <span className="text-xs text-[var(--text-secondary)]">
                Question {mockIdx + 1} of {mockQuestions.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {!mockFinished ? (
                <button
                  onClick={finishMockExam}
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium"
                >
                  Submit Exam
                </button>
              ) : (
                <button
                  onClick={() => setMockActive(false)}
                  className="px-4 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs"
                >
                  New Mock Exam
                </button>
              )}
            </div>
          </div>

          {!mockFinished ? (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
              <div className="lg:col-span-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
                {(() => {
                  const q = mockQuestions[mockIdx];
                  return (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-xs uppercase font-semibold text-cyan-400">
                          {q.type.replace("_", " ")} · {q.topicSlug.replace(/-/g, " ")}
                        </span>
                        <button
                          onClick={() =>
                            setMockMarked((prev) => ({
                              ...prev,
                              [q.id]: !prev[q.id],
                            }))
                          }
                          className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded border ${
                            mockMarked[q.id]
                              ? "border-amber-500 bg-amber-500/15 text-amber-300"
                              : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                          }`}
                        >
                          <Flag className="h-3 w-3" />
                          {mockMarked[q.id] ? "Marked for Review" : "Mark for Review"}
                        </button>
                      </div>
                      <p className="text-base font-medium">{q.prompt}</p>
                      {q.codeSnippet && (
                        <pre className="rounded bg-[#070b14] p-3.5 text-xs font-mono text-slate-200 overflow-x-auto">
                          <code>{q.codeSnippet}</code>
                        </pre>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`text-left text-sm px-3.5 py-3 rounded-lg border ${
                              answers[q.id] === idx
                                ? "border-indigo-500 bg-indigo-500/15 text-[var(--text-primary)]"
                                : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                      <div className="flex justify-between pt-2">
                        <button
                          disabled={mockIdx === 0}
                          onClick={() => setMockIdx((i) => i - 1)}
                          className="px-3 py-1.5 rounded border border-[var(--border-subtle)] text-xs disabled:opacity-40"
                        >
                          Previous
                        </button>
                        <button
                          disabled={mockIdx === mockQuestions.length - 1}
                          onClick={() => setMockIdx((i) => i + 1)}
                          className="px-3 py-1.5 rounded bg-indigo-600 text-white text-xs disabled:opacity-40"
                        >
                          Next
                        </button>
                      </div>
                    </>
                  );
                })()}
              </div>

              {/* Navigation Palette */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-3">
                <div className="text-xs font-semibold">Question Navigator</div>
                <div className="grid grid-cols-5 gap-2">
                  {mockQuestions.map((q, idx) => {
                    const answered = answers[q.id] !== undefined;
                    const flagged = mockMarked[q.id];
                    return (
                      <button
                        key={q.id}
                        onClick={() => setMockIdx(idx)}
                        className={`h-8 rounded text-xs font-mono border ${
                          idx === mockIdx
                            ? "border-indigo-400 ring-1 ring-indigo-400"
                            : flagged
                            ? "border-amber-500 bg-amber-500/20 text-amber-300"
                            : answered
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-7 w-7 text-emerald-400" />
                <div>
                  <h2 className="text-xl font-bold">
                    Mock Exam Result:{" "}
                    {
                      mockQuestions.filter((q) => answers[q.id] === q.correctIndex)
                        .length
                    }
                    /{mockQuestions.length}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Review every explanation below to lock in weak concepts.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {mockQuestions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const ok = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`rounded-lg border p-4 text-xs space-y-1.5 ${
                        ok
                          ? "border-emerald-500/30 bg-emerald-500/5"
                          : "border-rose-500/30 bg-rose-500/5"
                      }`}
                    >
                      <div className="font-semibold">
                        Q{idx + 1}. {q.prompt}
                      </div>
                      <div>
                        Your answer:{" "}
                        <span className={ok ? "text-emerald-400" : "text-rose-400"}>
                          {chosen !== undefined ? q.options[chosen] : "Not answered"}
                        </span>{" "}
                        · Correct:{" "}
                        <span className="text-emerald-400">
                          {q.options[q.correctIndex]}
                        </span>
                      </div>
                      <div className="text-[var(--text-secondary)]">
                        {q.explanation}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* PRACTICE SETS (MCQ / Output Prediction / Debugging) */}
      {(mode === "mcq" || mode === "output_prediction" || mode === "debugging") && (
        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 text-sm text-[var(--text-secondary)]">
              No questions found for this filter. Try selecting &quot;All 5 Modules&quot;.
            </div>
          ) : (
            <>
              {filteredQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3"
                >
                  <div className="text-xs text-cyan-400 font-semibold uppercase">
                    Q{idx + 1} · {q.topicSlug.replace(/-/g, " ")}
                  </div>
                  <p className="text-sm font-medium">{q.prompt}</p>
                  {q.codeSnippet && (
                    <pre className="rounded bg-[#070b14] p-3 text-xs font-mono text-slate-200 overflow-x-auto">
                      <code>{q.codeSnippet}</code>
                    </pre>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const chosen = answers[q.id] === oIdx;
                      const correct = q.correctIndex === oIdx;
                      let cls =
                        "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]";
                      if (submitted) {
                        if (correct)
                          cls = "border-emerald-500 bg-emerald-500/15 text-emerald-300";
                        else if (chosen)
                          cls = "border-rose-500 bg-rose-500/15 text-rose-300";
                      } else if (chosen) {
                        cls = "border-indigo-500 bg-indigo-500/15 text-[var(--text-primary)]";
                      }
                      return (
                        <button
                          key={oIdx}
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                          }
                          className={`text-left text-xs sm:text-sm px-3 py-2.5 rounded-lg border ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div className="text-xs text-[var(--text-secondary)] bg-[var(--bg-elevated)] rounded p-2.5">
                      <strong>Explanation:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              ))}

              <div className="flex items-center gap-3">
                {!submitted ? (
                  <button
                    onClick={submitPracticeSet}
                    className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium"
                  >
                    Check Answers
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setAnswers({});
                    }}
                    className="px-5 py-2.5 rounded-lg border border-[var(--border-subtle)] text-sm font-medium"
                  >
                    Practice Again
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* CODING EXAM */}
      {mode === "coding" && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-4">
          <h2 className="text-lg font-bold">Semester-End Coding Exam Problems</h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Pick any exam-oriented problem below to open the Monaco C editor and test against real test cases.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {examCodingProblems.map((p) => (
              <Link
                key={p.slug}
                href={`/problems/${p.slug}`}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 hover:border-indigo-500/50 transition-colors"
              >
                <div className="font-semibold text-sm">{p.title}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1">
                  {p.difficulty} · {p.subCategory}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

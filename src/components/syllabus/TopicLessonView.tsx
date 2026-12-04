"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Code2,
  HelpCircle,
  Lightbulb,
  NotebookPen,
  Play,
  Sparkles,
  Video,
} from "lucide-react";
import type { ProblemItem, SyllabusModule, TopicLesson } from "@/types/curriculum";
import { useStudyStore } from "@/lib/store/useStudyStore";

interface Props {
  module: SyllabusModule;
  topic: TopicLesson;
  prevTopic: TopicLesson | null;
  nextTopic: TopicLesson | null;
  linkedProblems: ProblemItem[];
}

export function TopicLessonView({
  module,
  topic,
  prevTopic,
  nextTopic,
  linkedProblems,
}: Props) {
  const {
    state,
    setTopicStatus,
    toggleBookmark,
    isBookmarked,
    recordQuizAttempt,
    saveNote,
  } = useStudyStore();

  const currentStatus = state.topicProgress[topic.slug]?.status || "not_started";
  const bookmarked = isBookmarked("topic", topic.slug);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Quick personal note state
  const [noteText, setNoteText] = useState("");
  const [noteSavedMsg, setNoteSavedMsg] = useState(false);

  const handleSubmitQuiz = () => {
    if (topic.quiz.length === 0) return;
    let correct = 0;
    for (const q of topic.quiz) {
      if (selectedAnswers[q.id] === q.correctIndex) correct++;
    }
    setQuizSubmitted(true);
    recordQuizAttempt({
      topicSlug: topic.slug,
      mode: "topic_quiz",
      score: correct,
      totalQuestions: topic.quiz.length,
    });
  };

  const handleSaveQuickNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    saveNote({
      title: `${topic.title} — Study Note`,
      topicSlug: topic.slug,
      content: noteText.trim(),
    });
    setNoteText("");
    setNoteSavedMsg(true);
    setTimeout(() => setNoteSavedMsg(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)] flex-wrap">
          <Link href="/syllabus" className="hover:text-indigo-400">
            Syllabus
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href={`/syllabus#${module.slug}`} className="hover:text-indigo-400">
            Module {module.orderIndex}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[var(--text-primary)] font-medium">{topic.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              toggleBookmark("topic", topic.slug, topic.title, topic.slug)
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
              bookmarked
                ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? "fill-amber-300" : ""}`} />
            {bookmarked ? "Bookmarked" : "Bookmark"}
          </button>

          <button
            onClick={() =>
              setTopicStatus(
                topic.slug,
                module.slug,
                currentStatus === "completed" ? "in_progress" : "completed"
              )
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              currentStatus === "completed"
                ? "bg-emerald-600 text-white hover:bg-emerald-500"
                : "bg-indigo-600 text-white hover:bg-indigo-500"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {currentStatus === "completed" ? "Completed ✓" : "Mark Completed"}
          </button>
        </div>
      </div>

      {/* Title Header */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
        <div className="flex items-center gap-2 flex-wrap text-xs text-indigo-400 font-medium">
          <span>{topic.pdfSection}</span>
          <span>·</span>
          <span>~{topic.estimatedMinutes} min study</span>
          {currentStatus === "not_started" && (
            <button
              onClick={() => setTopicStatus(topic.slug, module.slug, "in_progress")}
              className="ml-auto inline-flex items-center gap-1 text-cyan-400 hover:underline"
            >
              <Play className="h-3 w-3" /> Mark In Progress
            </button>
          )}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold mt-2">{topic.title}</h1>
        {topic.videoRefs.length > 0 && (
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            {topic.videoRefs.map((v) => (
              <span
                key={v}
                className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
              >
                <Video className="h-3 w-3" />
                Lecture Ref: {v}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* A. Learning Objectives & B. Prerequisites */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-indigo-400 mb-3">
            A. Learning Objectives
          </h2>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {topic.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-400 mb-3">
            B. Prerequisites
          </h2>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {topic.prerequisites.map((pre, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                <span>{pre}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* C. Simple Explanation */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-4">
        <h2 className="text-lg font-bold">C. Simple Explanation</h2>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          {topic.simpleExplanation.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {topic.simpleExplanation.analogy && (
          <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-4 text-sm">
            <div className="font-semibold text-cyan-300 flex items-center gap-1.5 mb-1">
              <Lightbulb className="h-4 w-4" /> Real-World Analogy
            </div>
            <p className="text-[var(--text-secondary)]">
              {topic.simpleExplanation.analogy}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {topic.simpleExplanation.keyTerms.map((kt) => (
            <div
              key={kt.term}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
            >
              <div className="font-semibold text-sm text-indigo-300">{kt.term}</div>
              <div className="text-xs text-[var(--text-secondary)] mt-1">
                {kt.meaning}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* D. Syntax and Structure */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-4">
        <h2 className="text-lg font-bold">D. Syntax &amp; Structure</h2>
        <pre className="rounded-lg bg-[#070b14] border border-[var(--border-subtle)] p-4 overflow-x-auto text-xs sm:text-sm font-mono text-slate-200 leading-relaxed">
          <code>{topic.syntax.code}</code>
        </pre>
        <div className="space-y-2">
          {topic.syntax.breakdown.map((b, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-sm"
            >
              <code className="font-mono text-xs px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 shrink-0">
                {b.part}
              </code>
              <span className="text-[var(--text-secondary)]">{b.meaning}</span>
            </div>
          ))}
        </div>
      </section>

      {/* E. Visual Explanation */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-5">
        <h2 className="text-lg font-bold">E. Visual Explanation</h2>
        {topic.visuals.map((vis, idx) => (
          <div key={idx} className="space-y-2">
            <div className="font-semibold text-sm">{vis.title}</div>
            <p className="text-xs text-[var(--text-secondary)]">{vis.caption}</p>
            {vis.ascii && (
              <pre className="rounded-lg bg-[#070b14] border border-[var(--border-subtle)] p-4 overflow-x-auto text-xs font-mono text-cyan-300">
                {vis.ascii}
              </pre>
            )}
            {vis.headers && vis.rows && (
              <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                    <tr>
                      {vis.headers.map((h) => (
                        <th key={h} className="px-3 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {vis.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="px-3 py-2 text-[var(--text-secondary)]"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* F. Worked Examples */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold">F. Worked Examples</h2>
        {topic.examples.map((ex, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4"
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="font-semibold text-base">{ex.title}</h3>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  {ex.level}
                </span>
                {ex.sourceNote && (
                  <span className="text-xs text-[var(--text-secondary)]">
                    {ex.sourceNote}
                  </span>
                )}
              </div>
            </div>

            <pre className="rounded-lg bg-[#070b14] border border-[var(--border-subtle)] p-4 overflow-x-auto text-xs sm:text-sm font-mono text-slate-200 leading-relaxed">
              <code>{ex.code}</code>
            </pre>

            <div className="rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 text-xs font-mono">
              <span className="text-[var(--text-secondary)] block mb-1">
                Expected Output:
              </span>
              <pre className="text-emerald-400 whitespace-pre-wrap">
                {ex.expectedOutput}
              </pre>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[var(--text-secondary)]">
              <div>
                <span className="font-semibold text-[var(--text-primary)] block mb-0.5">
                  What it does
                </span>
                {ex.whatItDoes}
              </div>
              <div>
                <span className="font-semibold text-[var(--text-primary)] block mb-0.5">
                  How it executes
                </span>
                {ex.howItExecutes}
              </div>
              <div>
                <span className="font-semibold text-[var(--text-primary)] block mb-0.5">
                  Why result is produced
                </span>
                {ex.whyResultProduced}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* G. Dry Run */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-3">
        <h2 className="text-lg font-bold">G. Step-by-Step Dry Run</h2>
        <div className="text-sm font-medium">{topic.dryRun.title}</div>
        <p className="text-xs text-[var(--text-secondary)]">
          {topic.dryRun.description}
        </p>
        <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[var(--bg-elevated)]">
              <tr>
                {topic.dryRun.columns.map((c) => (
                  <th key={c} className="px-3 py-2 font-semibold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {topic.dryRun.rows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-3 py-2 font-mono text-xs text-[var(--text-secondary)]"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* H. Common Mistakes & I. Important Exam Notes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="rounded-xl border border-rose-500/20 bg-[var(--bg-secondary)] p-5 space-y-3">
          <h2 className="text-base font-bold flex items-center gap-2 text-rose-400">
            <AlertTriangle className="h-4 w-4" />
            H. Common Mistakes
          </h2>
          <div className="space-y-3 text-xs sm:text-sm">
            {topic.commonMistakes.map((m, idx) => (
              <div
                key={idx}
                className="rounded-lg bg-[var(--bg-elevated)] p-3 space-y-1"
              >
                <div className="font-medium text-rose-300">✗ {m.mistake}</div>
                <div className="text-[var(--text-secondary)]">✓ Fix: {m.fix}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-amber-500/20 bg-[var(--bg-secondary)] p-5 space-y-3">
          <h2 className="text-base font-bold flex items-center gap-2 text-amber-400">
            <Sparkles className="h-4 w-4" />
            I. Important Exam Notes
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-[var(--text-secondary)]">
            <div>
              <div className="font-semibold text-[var(--text-primary)] mb-1">
                Key Definitions
              </div>
              <ul className="list-disc pl-4 space-y-1">
                {topic.examNotes.definitions.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-semibold text-[var(--text-primary)] mb-1">
                Frequently Tested
              </div>
              <ul className="list-disc pl-4 space-y-1">
                {topic.examNotes.frequentlyTested.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* J. Topic Quiz */}
      {topic.quiz.length > 0 && (
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-indigo-400" />
              J. Topic Quiz ({topic.quiz.length} Questions)
            </h2>
            {quizSubmitted && (
              <button
                onClick={() => {
                  setSelectedAnswers({});
                  setQuizSubmitted(false);
                }}
                className="text-xs text-cyan-400 hover:underline"
              >
                Retry Quiz
              </button>
            )}
          </div>

          <div className="space-y-5">
            {topic.quiz.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                      Q{qIdx + 1} · {q.type.replace("_", " ")}
                    </span>
                    {q.isSupplementary && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-700/60 text-slate-300">
                        Supplementary
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium">{q.prompt}</p>
                  {q.codeSnippet && (
                    <pre className="rounded bg-[#070b14] p-3 text-xs font-mono text-slate-200 overflow-x-auto">
                      <code>{q.codeSnippet}</code>
                    </pre>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = chosen === oIdx;
                      const isCorrect = q.correctIndex === oIdx;
                      let cls =
                        "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-indigo-500/40";
                      if (quizSubmitted) {
                        if (isCorrect) {
                          cls =
                            "border-emerald-500 bg-emerald-500/15 text-emerald-300";
                        } else if (isSelected) {
                          cls = "border-rose-500 bg-rose-500/15 text-rose-300";
                        }
                      } else if (isSelected) {
                        cls =
                          "border-indigo-500 bg-indigo-500/15 text-[var(--text-primary)]";
                      }
                      return (
                        <button
                          key={oIdx}
                          disabled={quizSubmitted}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: oIdx,
                            }))
                          }
                          className={`text-left text-xs sm:text-sm px-3 py-2.5 rounded-lg border transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="text-xs text-[var(--text-secondary)] bg-black/20 rounded p-2.5">
                      <span className="font-semibold text-[var(--text-primary)]">
                        Explanation:{" "}
                      </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!quizSubmitted && (
            <button
              onClick={handleSubmitQuiz}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
            >
              Submit Topic Quiz
            </button>
          )}
        </section>
      )}

      {/* K. Linked Practice Problems */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Code2 className="h-5 w-5 text-cyan-400" />
            K. Practice Problems ({linkedProblems.length})
          </h2>
          <Link
            href={`/problems?topic=${topic.slug}`}
            className="text-xs text-indigo-400 hover:underline"
          >
            Open in Problem Arena →
          </Link>
        </div>

        {linkedProblems.length === 0 ? (
          <p className="text-xs text-[var(--text-secondary)]">
            No separate judge problems linked directly to this subtopic; practice the worked examples above or explore the Problem Arena.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {linkedProblems.slice(0, 8).map((p) => {
              const pStatus = state.problemProgress[p.slug]?.status || "not_started";
              return (
                <Link
                  key={p.slug}
                  href={`/problems/${p.slug}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 hover:border-indigo-500/40 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{p.title}</div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      {p.difficulty} · {p.sourceLabel}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full shrink-0 ${
                      pStatus === "solved"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : pStatus === "attempted"
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-slate-700/40 text-[var(--text-secondary)]"
                    }`}
                  >
                    {pStatus === "solved"
                      ? "Solved"
                      : pStatus === "attempted"
                      ? "Attempted"
                      : "Solve"}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Quick Study Note */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3">
        <h2 className="text-sm font-bold flex items-center gap-2">
          <NotebookPen className="h-4 w-4 text-indigo-400" />
          Save a Personal Note for This Topic
        </h2>
        <form onSubmit={handleSaveQuickNote} className="space-y-2">
          <textarea
            rows={2}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write key formulas, exam reminders, or questions to revisit..."
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-emerald-400">
              {noteSavedMsg ? "Saved to Revision Center ✓" : ""}
            </span>
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-indigo-500/50 text-xs font-medium"
            >
              Save Note
            </button>
          </div>
        </form>
      </section>

      {/* L. Prev / Next Topic Footer */}
      <div className="flex items-center justify-between gap-4 pt-2 border-t border-[var(--border-subtle)]">
        {prevTopic ? (
          <Link
            href={`/syllabus/${prevTopic.moduleSlug}/${prevTopic.slug}`}
            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{prevTopic.title}</span>
          </Link>
        ) : (
          <div />
        )}

        {nextTopic ? (
          <Link
            href={`/syllabus/${nextTopic.moduleSlug}/${nextTopic.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300"
          >
            <span>Next: {nextTopic.title}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            href="/exam-center"
            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300"
          >
            <span>Ready for Exam Center</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

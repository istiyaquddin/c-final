"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Bookmark,
  CalendarCheck,
  CheckSquare,
  FileCode2,
  NotebookPen,
  Search,
  Square,
  Trash2,
} from "lucide-react";
import { useStudyStore } from "@/lib/store/useStudyStore";
import { ALL_TOPICS } from "@/data/syllabus";
import { ALL_PROBLEMS } from "@/data/problems";
import {
  C_CHEAT_SHEET,
  STUDY_PLAN_14_DAYS,
  TOP_10_EXAM_MISTAKES,
} from "@/data/exam-bank";

export default function RevisionCenterPage() {
  const {
    state,
    analytics,
    saveNote,
    deleteNote,
    toggleBookmark,
    togglePlanDay,
  } = useStudyStore();

  const [query, setQuery] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [codeSnippet, setCodeSnippet] = useState("");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return {
      topics: ALL_TOPICS.filter((t) =>
        `${t.title} ${t.pdfSection}`.toLowerCase().includes(q)
      ).slice(0, 6),
      problems: ALL_PROBLEMS.filter((p) =>
        `${p.title} ${p.subCategory}`.toLowerCase().includes(q)
      ).slice(0, 8),
      notes: state.notes.filter((n) =>
        `${n.title} ${n.content}`.toLowerCase().includes(q)
      ),
    };
  }, [query, state.notes]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    saveNote({
      title: title.trim(),
      content: content.trim(),
      codeSnippet: codeSnippet.trim() || undefined,
    });
    setTitle("");
    setContent("");
    setCodeSnippet("");
  };

  const completedDays = state.profile.completedPlanDays || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Study Notes &amp; Revision Center
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Personal notes, bookmarks, 14-day exam plan, C syntax cheat sheet, top-10 exam mistakes, and weak-topic queue.
        </p>
      </div>

      {/* Global Search */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-3">
        <div className="relative">
          <Search className="h-4 w-4 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across all syllabus topics, practice problems, and your personal notes..."
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>
        {searchResults && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-2">
            <div>
              <div className="font-semibold text-indigo-400 mb-1.5">
                Topics ({searchResults.topics.length})
              </div>
              {searchResults.topics.map((t) => (
                <Link
                  key={t.slug}
                  href={`/syllabus/${t.moduleSlug}/${t.slug}`}
                  className="block py-1 hover:text-indigo-400"
                >
                  • {t.title}
                </Link>
              ))}
            </div>
            <div>
              <div className="font-semibold text-cyan-400 mb-1.5">
                Problems ({searchResults.problems.length})
              </div>
              {searchResults.problems.map((p) => (
                <Link
                  key={p.slug}
                  href={`/problems/${p.slug}`}
                  className="block py-1 hover:text-cyan-400"
                >
                  • {p.title}
                </Link>
              ))}
            </div>
            <div>
              <div className="font-semibold text-emerald-400 mb-1.5">
                Notes ({searchResults.notes.length})
              </div>
              {searchResults.notes.map((n) => (
                <div key={n.id} className="py-1 text-[var(--text-secondary)]">
                  • {n.title}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Personal Notes + Bookmarks & Weak Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3">
            <h2 className="font-bold text-base flex items-center gap-2">
              <NotebookPen className="h-4 w-4 text-indigo-400" />
              Add Personal Study Note / Code Snippet
            </h2>
            <form onSubmit={handleAddNote} className="space-y-3">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Note title (e.g., Pointer to Array vs Array of Pointers)"
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
              />
              <textarea
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your explanation or exam reminder..."
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
              />
              <textarea
                rows={2}
                value={codeSnippet}
                onChange={(e) => setCodeSnippet(e.target.value)}
                placeholder="Optional C code snippet..."
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[#070b14] px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium"
              >
                Save Note
              </button>
            </form>
          </div>

          <div className="space-y-3">
            {state.notes.length === 0 ? (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 text-xs text-[var(--text-secondary)]">
                No personal notes saved yet. Add one above or from any lesson page!
              </div>
            ) : (
              state.notes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-sm">{n.title}</div>
                    <button
                      onClick={() => deleteNote(n.id)}
                      className="text-rose-400 hover:text-rose-300 p-1"
                      title="Delete note"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] whitespace-pre-wrap">
                    {n.content}
                  </p>
                  {n.codeSnippet && (
                    <pre className="rounded bg-[#070b14] p-3 text-xs font-mono text-cyan-300 overflow-x-auto">
                      <code>{n.codeSnippet}</code>
                    </pre>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right column: Bookmarks + Weak Topic List */}
        <div className="space-y-5">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3">
            <h2 className="font-bold text-sm flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-amber-400" />
              Bookmarks ({state.bookmarks.length})
            </h2>
            {state.bookmarks.length === 0 ? (
              <p className="text-xs text-[var(--text-secondary)]">
                Bookmark any lesson or problem to pin it here for last-minute revision.
              </p>
            ) : (
              <div className="space-y-2">
                {state.bookmarks.map((b) => {
                  const href =
                    b.targetType === "problem"
                      ? `/problems/${b.targetSlug}`
                      : `/syllabus/${
                          ALL_TOPICS.find((t) => t.slug === b.targetSlug)?.moduleSlug ||
                          "nested-looping-and-jump-statements"
                        }/${b.targetSlug}`;
                  return (
                    <div
                      key={b.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-[var(--bg-elevated)] px-3 py-2 text-xs"
                    >
                      <Link href={href} className="font-medium hover:text-indigo-400 truncate">
                        {b.title}
                      </Link>
                      <button
                        onClick={() =>
                          toggleBookmark(b.targetType, b.targetSlug, b.title, b.topicSlug)
                        }
                        className="text-[var(--text-secondary)] hover:text-rose-400 text-[10px]"
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3">
            <h2 className="font-bold text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              Weak-Topic Revision Queue
            </h2>
            {analytics.weakTopics.length === 0 ? (
              <p className="text-xs text-[var(--text-secondary)]">
                No weak topics flagged yet based on your quiz &amp; problem history.
              </p>
            ) : (
              <div className="space-y-2">
                {analytics.weakTopics.map((w) => (
                  <Link
                    key={w.topicSlug}
                    href={`/syllabus/${w.moduleSlug}/${w.topicSlug}`}
                    className="block rounded-lg bg-[var(--bg-elevated)] p-2.5 text-xs hover:border-amber-500/40 border border-transparent"
                  >
                    <div className="font-medium">{w.title}</div>
                    <div className="text-amber-400 mt-0.5">{w.reason}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 14-Day Study Plan (PDF Section 7.1) */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <CalendarCheck className="h-5 w-5 text-emerald-400" />
            14-Day Exam Preparation Plan (PDF Section 7.1)
          </h2>
          <span className="text-xs text-cyan-400 font-semibold">
            {completedDays.length}/14 days completed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {STUDY_PLAN_14_DAYS.map((d) => {
            const done = completedDays.includes(d.day);
            return (
              <button
                key={d.day}
                onClick={() => togglePlanDay(d.day)}
                className={`text-left rounded-lg border p-3 flex items-start gap-3 transition-colors ${
                  done
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-indigo-500/40"
                }`}
              >
                {done ? (
                  <CheckSquare className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Square className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                )}
                <div className="text-xs">
                  <div className="font-semibold text-sm">
                    Day {d.day}: {d.title}
                  </div>
                  <div className="text-[var(--text-secondary)] mt-0.5">
                    {d.topics} · {d.target}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* C Programming Cheat Sheet & Top 10 Mistakes (PDF Section 7.3) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <FileCode2 className="h-5 w-5 text-cyan-400" />
            C Syntax Cheat Sheet
          </h2>
          <div className="space-y-4">
            {C_CHEAT_SHEET.map((grp) => (
              <div key={grp.title} className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                  {grp.title}
                </div>
                {grp.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg bg-[var(--bg-elevated)] p-3 text-xs space-y-1"
                  >
                    <div className="font-semibold">{item.label}</div>
                    <pre className="font-mono text-cyan-300 whitespace-pre-wrap">
                      {item.snippet}
                    </pre>
                    <div className="text-[var(--text-secondary)]">{item.note}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2 text-amber-400">
            <AlertTriangle className="h-5 w-5" />
            Top 10 Exam Mistakes to Avoid (PDF Section 7.3)
          </h2>
          <div className="space-y-2.5">
            {TOP_10_EXAM_MISTAKES.map((m) => (
              <div
                key={m.id}
                className="rounded-lg bg-[var(--bg-elevated)] p-3 text-xs space-y-1"
              >
                <div className="font-semibold text-rose-300">
                  #{m.id}. {m.mistake}
                </div>
                <div className="text-[var(--text-secondary)]">Fix: {m.fix}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

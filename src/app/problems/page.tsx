"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Filter,
  Search,
  Sparkles,
} from "lucide-react";
import { ALL_PROBLEMS } from "@/data/problems";
import { SYLLABUS_MODULES, ALL_TOPICS } from "@/data/syllabus";
import { useStudyStore } from "@/lib/store/useStudyStore";

export default function ProblemArenaPage() {
  const { state, isBookmarked } = useStudyStore();
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [topicFilter, setTopicFilter] = useState("all");
  const [diffFilter, setDiffFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_PROBLEMS.filter((p) => {
      if (moduleFilter !== "all" && p.moduleSlug !== moduleFilter) return false;
      if (topicFilter !== "all" && p.topicSlug !== topicFilter) return false;
      if (diffFilter !== "all" && p.difficulty !== diffFilter) return false;
      if (verifiedOnly && !p.statementVerified) return false;

      const pStatus = state.problemProgress[p.slug]?.status || "not_started";
      if (statusFilter === "bookmarked") {
        if (!isBookmarked("problem", p.slug)) return false;
      } else if (statusFilter !== "all" && pStatus !== statusFilter) {
        return false;
      }

      if (q) {
        const hay = `${p.title} ${p.subCategory} ${p.sourceLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    search,
    moduleFilter,
    topicFilter,
    diffFilter,
    statusFilter,
    verifiedOnly,
    state.problemProgress,
    isBookmarked,
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Problem Solving Arena
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {ALL_PROBLEMS.length} deduplicated problems from your syllabus sheet, Google Doc, Basic Patterns PDF, and Master Guide — with 4-stage progressive hints.
          </p>
        </div>
        <button
          onClick={() => setVerifiedOnly((v) => !v)}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
            verifiedOnly
              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {verifiedOnly ? "Showing Runnable Statements Only" : "Runnable Statements Only"}
        </button>
      </div>

      {/* Filters Bar */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="relative lg:col-span-2">
          <Search className="h-4 w-4 text-[var(--text-secondary)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problem title, sub-category, or judge..."
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={moduleFilter}
          onChange={(e) => {
            setModuleFilter(e.target.value);
            setTopicFilter("all");
          }}
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
        >
          <option value="all">All Modules</option>
          {SYLLABUS_MODULES.map((m) => (
            <option key={m.slug} value={m.slug}>
              {m.orderIndex}. {m.shortTitle}
            </option>
          ))}
        </select>

        <select
          value={diffFilter}
          onChange={(e) => setDiffFilter(e.target.value)}
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
        >
          <option value="all">All Difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Easy">Easy</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
          <option value="Exam Level">Exam Level</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
        >
          <option value="all">All Statuses</option>
          <option value="not_started">Not Started</option>
          <option value="attempted">Attempted</option>
          <option value="solved">Solved</option>
          <option value="needs_revision">Needs Revision</option>
          <option value="bookmarked">Bookmarked</option>
        </select>

        <div className="sm:col-span-2 lg:col-span-5 flex items-center gap-2 flex-wrap text-xs">
          <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
            <Filter className="h-3.5 w-3.5" /> Topic:
          </span>
          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs focus:outline-none"
          >
            <option value="all">All Topics</option>
            {ALL_TOPICS.filter(
              (t) => moduleFilter === "all" || t.moduleSlug === moduleFilter
            ).map((t) => (
              <option key={t.slug} value={t.slug}>
                {t.title}
              </option>
            ))}
          </select>
          <span className="ml-auto text-[var(--text-secondary)]">
            Showing {filtered.length} of {ALL_PROBLEMS.length} problems
          </span>
        </div>
      </div>

      {/* Problem List */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] divide-y divide-[var(--border-subtle)] overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-[var(--text-secondary)]">
            No problems match your filters.
          </div>
        ) : (
          filtered.map((p) => {
            const pStatus = state.problemProgress[p.slug]?.status || "not_started";
            const bookmarked = isBookmarked("problem", p.slug);
            return (
              <div
                key={p.slug}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5 hover:bg-[var(--bg-elevated)]/50 transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      href={`/problems/${p.slug}`}
                      className="font-medium text-sm sm:text-base hover:text-indigo-400 transition-colors"
                    >
                      {p.title}
                    </Link>
                    {p.statementVerified && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        Full Statement + Tests
                      </span>
                    )}
                    {bookmarked && (
                      <Bookmark className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                    )}
                  </div>
                  <div className="flex items-center gap-2.5 flex-wrap text-xs text-[var(--text-secondary)]">
                    <span>{p.subCategory}</span>
                    <span>·</span>
                    <span>{p.difficulty}</span>
                    <span>·</span>
                    <span>{p.sourceLabel}</span>
                    {p.duplicateNote && (
                      <span className="text-amber-400/90">· {p.duplicateNote}</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {p.externalUrl && (
                    <a
                      href={p.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      title="Open original judge link"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/problems/${p.slug}`}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      pStatus === "solved"
                        ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                        : pStatus === "attempted"
                        ? "bg-amber-500/15 text-amber-400 border-amber-500/30"
                        : pStatus === "needs_revision"
                        ? "bg-rose-500/15 text-rose-400 border-rose-500/30"
                        : "bg-indigo-600 hover:bg-indigo-500 text-white border-transparent"
                    }`}
                  >
                    {pStatus === "solved" && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {pStatus === "solved"
                      ? "Solved"
                      : pStatus === "attempted"
                      ? "Attempted"
                      : pStatus === "needs_revision"
                      ? "Revise"
                      : "Solve"}
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import {
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  PlayCircle,
  Video,
} from "lucide-react";
import { SYLLABUS_MODULES } from "@/data/syllabus";
import { getProblemsByTopic } from "@/data/problems";
import { useStudyStore } from "@/lib/store/useStudyStore";

export default function SyllabusOverviewPage() {
  const { state, isBookmarked } = useStudyStore();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          CSE-1121 / 1122 Semester-End Syllabus
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          All 5 syllabus modules and 35 structured lessons aligned with{" "}
          <span className="text-[var(--text-primary)] font-medium">
            C_Programming_Semester_End_Master_Guide.pdf
          </span>{" "}
          and your problem sheet.
        </p>
      </div>

      <div className="space-y-6">
        {SYLLABUS_MODULES.map((mod) => {
          const doneCount = mod.topics.filter(
            (t) => state.topicProgress[t.slug]?.status === "completed"
          ).length;
          const pct =
            mod.topics.length > 0
              ? Math.round((doneCount / mod.topics.length) * 100)
              : 0;

          return (
            <section
              key={mod.slug}
              id={mod.slug}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden"
            >
              <div className="p-5 sm:p-6 border-b border-[var(--border-subtle)] bg-gradient-to-r from-indigo-500/5 to-transparent">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                      Module {mod.orderIndex}
                    </div>
                    <h2 className="text-xl font-bold mt-0.5">{mod.title}</h2>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      {mod.description}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-sm font-semibold text-cyan-400">
                      {doneCount}/{mod.topics.length} completed ({pct}%)
                    </div>
                    <div className="mt-1.5 w-36 h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden ml-auto">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
                  {mod.examWeightNote}
                </div>
              </div>

              <div className="divide-y divide-[var(--border-subtle)]">
                {mod.topics.map((topic) => {
                  const status =
                    state.topicProgress[topic.slug]?.status || "not_started";
                  const problemCount = getProblemsByTopic(topic.slug).length;
                  const bookmarked = isBookmarked("topic", topic.slug);

                  return (
                    <Link
                      key={topic.slug}
                      href={`/syllabus/${mod.slug}/${topic.slug}`}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-[var(--bg-elevated)]/60 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5">
                          {status === "completed" ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                          ) : status === "in_progress" ? (
                            <PlayCircle className="h-5 w-5 text-cyan-400" />
                          ) : (
                            <Circle className="h-5 w-5 text-slate-500" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-medium text-sm sm:text-base">
                              {mod.orderIndex}.{topic.orderIndex} {topic.title}
                            </span>
                            {bookmarked && (
                              <Bookmark className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                            )}
                          </div>
                          <div className="flex items-center gap-3 flex-wrap mt-1 text-xs text-[var(--text-secondary)]">
                            <span>{topic.pdfSection}</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {topic.estimatedMinutes}m
                            </span>
                            <span>{problemCount} practice problems</span>
                            {topic.videoRefs.length > 0 && (
                              <span className="inline-flex items-center gap-1 text-indigo-400">
                                <Video className="h-3 w-3" />
                                {topic.videoRefs[0]}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`self-start sm:self-center text-xs px-2.5 py-1 rounded-full font-medium border ${
                          status === "completed"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                            : status === "in_progress"
                            ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                            : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                        }`}
                      >
                        {status === "completed"
                          ? "Completed"
                          : status === "in_progress"
                          ? "In Progress"
                          : "Start Lesson"}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

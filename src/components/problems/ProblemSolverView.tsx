"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Copy,
  Eye,
  ExternalLink,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
} from "lucide-react";
import type { ProblemItem, ProblemSolution } from "@/types/curriculum";
import { useStudyStore } from "@/lib/store/useStudyStore";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="h-[360px] flex items-center justify-center bg-[#070b14] text-xs text-[var(--text-secondary)]">
      Loading Monaco C Editor...
    </div>
  ),
});

interface ExecutionResponse {
  mode?: "run" | "submit";
  code?: string;
  error?: string;
  status?: string;
  stdout?: string;
  stderr?: string;
  compileOutput?: string;
  verdict?: string;
  passedCases?: number;
  totalCases?: number;
  note?: string;
  caseResults?: {
    index: number;
    isSample: boolean;
    passed: boolean;
    status: string;
    input?: string;
    expectedOutput?: string;
    actualOutput?: string;
    stderr?: string;
  }[];
}

export function ProblemSolverView({
  problem,
  topicTitle,
}: {
  problem: ProblemItem;
  topicTitle: string;
}) {
  const {
    state,
    updateProblemProgress,
    recordSubmission,
    toggleBookmark,
    isBookmarked,
  } = useStudyStore();

  const progress = state.problemProgress[problem.slug];
  const bookmarked = isBookmarked("problem", problem.slug);

  const [code, setCode] = useState<string>(
    progress?.draftCode || problem.starterCode
  );
  const [stdin, setStdin] = useState<string>(
    problem.samples[0]?.input || ""
  );
  const [personalNote, setPersonalNote] = useState<string>(
    progress?.personalNote || ""
  );

  // Progressive hints (strictly manual, 1 at a time)
  const [hintsRevealed, setHintsRevealed] = useState<number>(
    progress?.hintsRevealed || 0
  );

  // Explicit solution reveal
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [solution, setSolution] = useState<ProblemSolution | null>(null);
  const [solutionMessage, setSolutionMessage] = useState<string | null>(null);
  const [revealing, setRevealing] = useState(false);

  // Execution state
  const [running, setRunning] = useState(false);
  const [execResult, setExecResult] = useState<ExecutionResponse | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync draft code when problem changes
  useEffect(() => {
    setCode(progress?.draftCode || problem.starterCode);
    setHintsRevealed(progress?.hintsRevealed || 0);
    setPersonalNote(progress?.personalNote || "");
  }, [problem.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCodeChange = (val: string | undefined) => {
    const next = val ?? "";
    setCode(next);
    updateProblemProgress(problem.slug, problem.topicSlug, {
      draftCode: next,
    });
  };

  const handleRevealNextHint = () => {
    const next = Math.min(4, hintsRevealed + 1);
    setHintsRevealed(next);
    updateProblemProgress(problem.slug, problem.topicSlug, {
      hintsRevealed: next,
    });
  };

  const handleConfirmRevealSolution = async () => {
    setRevealing(true);
    setSolutionMessage(null);
    try {
      const res = await fetch(`/api/problems/${problem.slug}/solution`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirmed: true }),
      });
      const data = await res.json();
      if (data.available && data.solution) {
        setSolution(data.solution);
        updateProblemProgress(problem.slug, problem.topicSlug, {
          solutionRevealed: true,
        });
      } else {
        setSolutionMessage(
          data.message || data.error || "Solution unavailable."
        );
      }
    } catch {
      setSolutionMessage("Failed to fetch solution from server.");
    } finally {
      setRevealing(false);
      setShowConfirmModal(false);
    }
  };

  const handleRunOrSubmit = async (mode: "run" | "submit") => {
    setRunning(true);
    setExecResult(null);
    try {
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          stdin,
          mode,
          problemSlug: problem.slug,
        }),
      });
      const data = (await res.json()) as ExecutionResponse;
      setExecResult(data);

      if (mode === "submit" && !data.error) {
        const accepted = data.verdict === "Accepted";
        const prevAttempts = progress?.attemptsCount || 0;
        const prevSuccess = progress?.successfulSubmissions || 0;

        updateProblemProgress(problem.slug, problem.topicSlug, {
          status: accepted ? "solved" : progress?.status === "solved" ? "solved" : "attempted",
          attemptsCount: prevAttempts + 1,
          successfulSubmissions: accepted ? prevSuccess + 1 : prevSuccess,
          draftCode: code,
        });

        recordSubmission({
          problemSlug: problem.slug,
          code,
          stdin,
          verdict: data.verdict || data.status || "Submitted",
          stdout: data.caseResults?.[0]?.actualOutput || data.stdout || "",
          stderr: data.stderr || "",
          compileOutput: data.compileOutput || "",
          passedCases: data.passedCases ?? 0,
          totalCases: data.totalCases ?? 0,
        });
      }
    } catch {
      setExecResult({ error: "Network error while calling code execution API." });
    } finally {
      setRunning(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <Link
            href="/problems"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Problem Arena
          </Link>
          <span className="text-[var(--border-subtle)]">/</span>
          <Link
            href={`/syllabus/${problem.moduleSlug}/${problem.topicSlug}`}
            className="text-xs text-indigo-400 hover:underline"
          >
            {topicTitle}
          </Link>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() =>
              toggleBookmark("problem", problem.slug, problem.title, problem.topicSlug)
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${
              bookmarked
                ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]"
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? "fill-amber-300" : ""}`} />
            Bookmark
          </button>

          <select
            value={progress?.status || "not_started"}
            onChange={(e) =>
              updateProblemProgress(problem.slug, problem.topicSlug, {
                status: e.target.value as "not_started" | "attempted" | "solved" | "needs_revision",
              })
            }
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium"
          >
            <option value="not_started">Status: Not Started</option>
            <option value="attempted">Status: Attempted</option>
            <option value="solved">Status: Solved ✓</option>
            <option value="needs_revision">Status: Needs Revision</option>
          </select>
        </div>
      </div>

      {/* Main Split View */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT PANE: Statement, Progressive Hints, Explicit Solution Reveal */}
        <div className="xl:col-span-5 space-y-5">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap text-xs">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 font-medium">
                    {problem.difficulty}
                  </span>
                  <span className="text-[var(--text-secondary)]">
                    {problem.subCategory}
                  </span>
                </div>
                <h1 className="text-xl font-bold mt-2">{problem.title}</h1>
              </div>
              {problem.externalUrl && (
                <a
                  href={problem.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-medium text-cyan-400 hover:border-cyan-400/50 shrink-0"
                >
                  Open Judge <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {problem.statement}
            </p>

            <div className="grid grid-cols-1 gap-3 text-xs">
              <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
                <span className="font-semibold text-[var(--text-primary)] block mb-1">
                  Input Format
                </span>
                <span className="text-[var(--text-secondary)]">{problem.inputFormat}</span>
              </div>
              <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
                <span className="font-semibold text-[var(--text-primary)] block mb-1">
                  Output Format
                </span>
                <span className="text-[var(--text-secondary)]">{problem.outputFormat}</span>
              </div>
              {problem.constraints && (
                <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
                  <span className="font-semibold text-[var(--text-primary)] block mb-1">
                    Constraints
                  </span>
                  <code className="text-cyan-300 font-mono">{problem.constraints}</code>
                </div>
              )}
            </div>

            {problem.samples.length > 0 && (
              <div className="space-y-3">
                {problem.samples.map((s, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono"
                  >
                    <div className="rounded-lg bg-[#070b14] border border-[var(--border-subtle)] p-3">
                      <div className="text-[10px] uppercase text-[var(--text-secondary)] mb-1">
                        Sample Input {idx + 1}
                      </div>
                      <pre className="whitespace-pre-wrap text-slate-200">{s.input}</pre>
                    </div>
                    <div className="rounded-lg bg-[#070b14] border border-[var(--border-subtle)] p-3">
                      <div className="text-[10px] uppercase text-[var(--text-secondary)] mb-1">
                        Sample Output {idx + 1}
                      </div>
                      <pre className="whitespace-pre-wrap text-emerald-300">{s.output}</pre>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* PROGRESSIVE HINTS (Strict 1-by-1) */}
          <div className="rounded-xl border border-indigo-500/30 bg-[var(--bg-secondary)] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-amber-400" />
                Progressive Hints ({hintsRevealed}/4)
              </h2>
              {hintsRevealed < 4 && (
                <button
                  onClick={handleRevealNextHint}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors"
                >
                  Reveal Hint {hintsRevealed + 1}
                </button>
              )}
            </div>

            {hintsRevealed === 0 ? (
              <p className="text-xs text-[var(--text-secondary)]">
                Try planning your approach first! When you get stuck, request Hint 1 (Conceptual Direction) — hints unlock one step at a time.
              </p>
            ) : (
              <div className="space-y-3">
                {problem.hints.slice(0, hintsRevealed).map((h) => (
                  <div
                    key={h.step}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-xs space-y-1"
                  >
                    <div className="font-semibold text-amber-300">
                      Hint {h.step} — {h.label}
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-[var(--text-secondary)] leading-relaxed">
                      {h.content}
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* EXPLICIT SOLUTION REVEAL */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-bold text-sm flex items-center gap-2">
                <Lock className="h-4 w-4 text-rose-400" />
                Full Solution
              </h2>
              {!solution && (
                <button
                  onClick={() => setShowConfirmModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-medium transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Reveal Full Solution
                </button>
              )}
            </div>

            {!solution && !solutionMessage && (
              <p className="text-xs text-[var(--text-secondary)]">
                Solutions are hidden by default and never sent until you explicitly confirm.
              </p>
            )}

            {solutionMessage && (
              <div className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                {solutionMessage}
              </div>
            )}

            {solution && (
              <div className="space-y-4 pt-2 border-t border-[var(--border-subtle)]">
                <div className="text-xs text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">Approach: </span>
                  {solution.approach}
                </div>
                <pre className="rounded-lg bg-[#070b14] border border-[var(--border-subtle)] p-3.5 overflow-x-auto text-xs font-mono text-slate-200">
                  <code>{solution.code}</code>
                </pre>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {solution.timeComplexity && (
                    <div className="rounded bg-[var(--bg-elevated)] p-2">
                      <span className="text-[var(--text-secondary)]">Time: </span>
                      <span className="font-mono text-cyan-300">{solution.timeComplexity}</span>
                    </div>
                  )}
                  {solution.spaceComplexity && (
                    <div className="rounded bg-[var(--bg-elevated)] p-2">
                      <span className="text-[var(--text-secondary)]">Space: </span>
                      <span className="font-mono text-cyan-300">{solution.spaceComplexity}</span>
                    </div>
                  )}
                </div>
                <div className="text-xs text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)] block mb-1">
                    Dry Run:
                  </span>
                  {solution.dryRun}
                </div>
                <button
                  onClick={() => {
                    setSolution(null);
                    setCode(problem.starterCode);
                  }}
                  className="text-xs text-indigo-400 hover:underline"
                >
                  Hide Solution &amp; Retry Independently
                </button>
              </div>
            )}
          </div>

          {/* Personal Problem Note */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-2">
            <label className="text-xs font-semibold block">Personal Problem Notes</label>
            <textarea
              rows={2}
              value={personalNote}
              onChange={(e) => {
                setPersonalNote(e.target.value);
                updateProblemProgress(problem.slug, problem.topicSlug, {
                  personalNote: e.target.value,
                });
              }}
              placeholder="Write edge cases or mistakes to remember for this problem..."
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* RIGHT PANE: Monaco C Editor + Stdin/Stdout + Test Results */}
        <div className="xl:col-span-7 space-y-4">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden">
            {/* Editor Toolbar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex-wrap gap-2">
              <div className="text-xs font-mono text-[var(--text-secondary)]">
                main.c (C / GCC)
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copied ? "Copied!" : "Copy"}
                </button>
                <button
                  onClick={() => handleCodeChange(problem.starterCode)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
                <button
                  disabled={running}
                  onClick={() => handleRunOrSubmit("run")}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--bg-secondary)] border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10 text-xs font-medium disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5" />
                  Run Code
                </button>
                <button
                  disabled={running}
                  onClick={() => handleRunOrSubmit("submit")}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {running ? "Running..." : "Submit"}
                </button>
              </div>
            </div>

            <MonacoEditor
              height="400px"
              defaultLanguage="c"
              theme="vs-dark"
              value={code}
              onChange={handleCodeChange}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: "on",
                automaticLayout: true,
                scrollBeyondLastLine: false,
                tabSize: 4,
              }}
            />
          </div>

          {/* Stdin + Output */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Standard Input (stdin)
              </label>
              <textarea
                rows={5}
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                placeholder="Enter custom test input here..."
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[#070b14] px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Execution Output
              </div>

              {!execResult ? (
                <div className="text-xs text-[var(--text-secondary)] py-6">
                  Click <strong>Run Code</strong> to test against stdin, or{" "}
                  <strong>Submit</strong> to evaluate test cases.
                </div>
              ) : execResult.code === "JUDGE0_NOT_CONFIGURED" ? (
                <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200 space-y-1">
                  <div className="font-semibold flex items-center gap-1.5">
                    <AlertCircle className="h-4 w-4" /> Judge0 API Not Configured
                  </div>
                  <p className="text-[var(--text-secondary)]">{execResult.error}</p>
                </div>
              ) : execResult.error ? (
                <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
                  {execResult.error}
                </div>
              ) : (
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-cyan-300">
                      {execResult.verdict || execResult.status}
                    </span>
                    {execResult.totalCases !== undefined && (
                      <span className="text-[var(--text-secondary)]">
                        ({execResult.passedCases}/{execResult.totalCases} passed)
                      </span>
                    )}
                  </div>
                  {execResult.compileOutput && (
                    <pre className="rounded bg-rose-950/50 border border-rose-500/30 p-2 text-rose-300 whitespace-pre-wrap overflow-x-auto">
                      {execResult.compileOutput}
                    </pre>
                  )}
                  {execResult.stderr && (
                    <pre className="rounded bg-rose-950/50 border border-rose-500/30 p-2 text-rose-300 whitespace-pre-wrap overflow-x-auto">
                      {execResult.stderr}
                    </pre>
                  )}
                  {execResult.stdout !== undefined && (
                    <pre className="rounded bg-[#070b14] border border-[var(--border-subtle)] p-2.5 text-emerald-300 whitespace-pre-wrap overflow-x-auto">
                      {execResult.stdout || "(empty stdout)"}
                    </pre>
                  )}
                  {execResult.caseResults && (
                    <div className="space-y-1.5 pt-1">
                      {execResult.caseResults.map((tc) => (
                        <div
                          key={tc.index}
                          className={`flex items-center justify-between px-2.5 py-1.5 rounded border ${
                            tc.passed
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                              : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                          }`}
                        >
                          <span>
                            Test Case #{tc.index} {tc.isSample ? "(Sample)" : "(Hidden)"}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            {tc.passed && <CheckCircle2 className="h-3.5 w-3.5" />}
                            {tc.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal for Solution Reveal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2.5 text-amber-400 font-bold">
              <ShieldAlert className="h-5 w-5" />
              Are you sure you want to reveal the complete solution?
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              Try using the 4 progressive hints first! Revealing the full solution will be recorded in your problem-solving analytics, though you can still reset and retry the problem afterward.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-medium"
              >
                Keep Trying
              </button>
              <button
                disabled={revealing}
                onClick={handleConfirmRevealSolution}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-medium"
              >
                {revealing ? "Revealing..." : "Yes, Reveal Solution"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import {
  Box,
  Cpu,
  Grid3X3,
  Layers,
  Play,
  Pointer,
  Repeat,
  RotateCcw,
  StepForward,
} from "lucide-react";

type VisTab = "loop" | "function" | "array" | "pointer" | "struct";

export default function VisualizersPage() {
  const [tab, setTab] = useState<VisTab>("loop");

  const tabs: { id: VisTab; label: string; icon: React.ElementType }[] = [
    { id: "loop", label: "Loop Visualizer", icon: Repeat },
    { id: "function", label: "Function & Call Stack", icon: Layers },
    { id: "array", label: "1D & 2D Array", icon: Grid3X3 },
    { id: "pointer", label: "Pointer & Memory", icon: Pointer },
    { id: "struct", label: "Structure & Linked List", icon: Box },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
          <Cpu className="h-7 w-7 text-cyan-400" />
          Interactive C Programming Visualizers
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Step through nested loops, call stacks, sorting, pointer arithmetic, and linked lists cell-by-cell.
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                active
                  ? "border-indigo-500 bg-indigo-500/15 text-indigo-300"
                  : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === "loop" && <LoopVisualizer />}
      {tab === "function" && <FunctionCallStackVisualizer />}
      {tab === "array" && <ArrayVisualizer />}
      {tab === "pointer" && <PointerVisualizer />}
      {tab === "struct" && <StructureLinkedListVisualizer />}
    </div>
  );
}

/* ==================== 1. LOOP VISUALIZER ==================== */
function LoopVisualizer() {
  const [mode, setMode] = useState<"pyramid" | "break" | "continue">("pyramid");
  const [n, setN] = useState(4);
  const [stepIdx, setStepIdx] = useState(0);

  const steps = useMemo(() => {
    const out: { i: number; j: number; note: string; grid: string[] }[] = [];
    const lines: string[] = [];

    if (mode === "pyramid") {
      for (let i = 1; i <= n; i++) {
        let row = "";
        for (let s = 1; s <= n - i; s++) {
          row += " ";
        }
        for (let j = 1; j <= 2 * i - 1; j++) {
          row += "*";
          out.push({
            i,
            j,
            note: `Row ${i}: printed star ${j}/${2 * i - 1} (after ${n - i} leading spaces)`,
            grid: [...lines, row],
          });
        }
        lines.push(row);
      }
    } else {
      for (let i = 1; i <= 3; i++) {
        let row = "";
        for (let j = 1; j <= 3; j++) {
          if (j === 2 && mode === "break") {
            out.push({
              i,
              j,
              note: `i=${i}, j=2 -> BREAK! Inner loop terminates; j=3 skipped.`,
              grid: [...lines, row],
            });
            break;
          }
          if (j === 2 && mode === "continue") {
            out.push({
              i,
              j,
              note: `i=${i}, j=2 -> CONTINUE! Skips printing (i,2); jumps to j=3.`,
              grid: [...lines, row],
            });
            continue;
          }
          row += `(${i},${j}) `;
          out.push({
            i,
            j,
            note: `Printed (${i},${j})`,
            grid: [...lines, row],
          });
        }
        lines.push(row);
      }
    }
    return out;
  }, [mode, n]);

  const current = steps[Math.min(stepIdx, Math.max(0, steps.length - 1))];

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value as "pyramid" | "break" | "continue");
              setStepIdx(0);
            }}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs"
          >
            <option value="pyramid">Centered Pyramid (n - i spaces, 2i - 1 stars)</option>
            <option value="break">Nested Loop with break (j == 2)</option>
            <option value="continue">Nested Loop with continue (j == 2)</option>
          </select>
          {mode === "pyramid" && (
            <label className="text-xs flex items-center gap-1.5">
              N:
              <input
                type="number"
                min={2}
                max={6}
                value={n}
                onChange={(e) => {
                  setN(Math.min(6, Math.max(2, Number(e.target.value) || 3)));
                  setStepIdx(0);
                }}
                className="w-14 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 text-xs"
              />
            </label>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStepIdx(0)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium"
          >
            <StepForward className="h-3.5 w-3.5" /> Step ({stepIdx + 1}/{steps.length})
          </button>
          <button
            onClick={() => setStepIdx(steps.length - 1)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-600/20 border border-cyan-500/40 text-cyan-300 text-xs font-medium"
          >
            <Play className="h-3.5 w-3.5" /> Finish
          </button>
        </div>
      </div>

      {current && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg bg-[var(--bg-elevated)] p-4 space-y-2 text-xs">
            <div className="font-semibold text-cyan-400">Live Loop State</div>
            <div className="font-mono flex gap-4">
              <span>i = {current.i}</span>
              <span>j = {current.j}</span>
            </div>
            <p className="text-[var(--text-secondary)]">{current.note}</p>
          </div>
          <pre className="rounded-lg bg-[#070b14] border border-[var(--border-subtle)] p-4 font-mono text-sm text-emerald-300 min-h-[120px]">
            {current.grid.join("\n")}
          </pre>
        </div>
      )}
    </div>
  );
}

/* ==================== 2. FUNCTION & CALL STACK VISUALIZER ==================== */
function FunctionCallStackVisualizer() {
  const [n, setN] = useState(4);
  const [step, setStep] = useState(0);

  const trace = useMemo(() => {
    const frames: { stack: string[]; activeNote: string; result?: number }[] = [];
    const curStack: string[] = ["main()"];

    for (let k = n; k >= 1; k--) {
      curStack.push(`fact(${k})`);
      frames.push({
        stack: [...curStack],
        activeNote:
          k === 1
            ? "Base case reached: fact(1) returns 1!"
            : `Push fact(${k}) -> waiting for ${k} * fact(${k - 1})`,
      });
    }

    let prod = 1;
    for (let k = 1; k <= n; k++) {
      prod *= k;
      const popped = curStack.pop();
      frames.push({
        stack: [...curStack],
        activeNote: `Unwind ${popped}: returns ${prod}`,
        result: prod,
      });
    }
    return frames;
  }, [n]);

  const current = trace[Math.min(step, trace.length - 1)];

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs">
          <span className="font-semibold">Recursion Call Stack: fact(N)</span>
          <input
            type="number"
            min={2}
            max={6}
            value={n}
            onChange={(e) => {
              setN(Math.min(6, Math.max(2, Number(e.target.value) || 4)));
              setStep(0);
            }}
            className="w-16 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStep(0)}
            className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs"
          >
            Reset
          </button>
          <button
            onClick={() => setStep((s) => Math.min(trace.length - 1, s + 1))}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium"
          >
            Next Frame ({step + 1}/{trace.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-lg bg-[#070b14] border border-[var(--border-subtle)] p-4 flex flex-col-reverse gap-2 min-h-[200px]">
          {current.stack.map((frame, i) => (
            <div
              key={`${frame}-${i}`}
              className="rounded-lg border border-indigo-500/40 bg-indigo-500/15 px-3 py-2 text-xs font-mono text-indigo-200 flex justify-between"
            >
              <span>{frame}</span>
              <span className="text-[var(--text-secondary)]">
                {i === current.stack.length - 1 ? "← TOP" : ""}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-[var(--bg-elevated)] p-4 space-y-2 text-xs">
          <div className="font-semibold text-cyan-400">LIFO Stack Explanation</div>
          <p className="text-sm">{current.activeNote}</p>
          {current.result !== undefined && (
            <div className="mt-2 font-mono text-emerald-400">
              Returned value: {current.result}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== 3. 1D & 2D ARRAY VISUALIZER ==================== */
function ArrayVisualizer() {
  const [arr, setArr] = useState([64, 25, 12, 22, 11]);
  const [pass, setPass] = useState(0);
  const [highlight, setHighlight] = useState<[number, number] | null>(null);

  const stepSelectionSort = () => {
    if (pass >= arr.length - 1) return;
    const copy = [...arr];
    let minIdx = pass;
    for (let j = pass + 1; j < copy.length; j++) {
      if (copy[j] < copy[minIdx]) minIdx = j;
    }
    const t = copy[pass];
    copy[pass] = copy[minIdx];
    copy[minIdx] = t;
    setArr(copy);
    setHighlight([pass, minIdx]);
    setPass((p) => p + 1);
  };

  const resetSort = () => {
    setArr([64, 25, 12, 22, 11]);
    setPass(0);
    setHighlight(null);
  };

  const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  const [matMode, setMatMode] = useState<"main" | "secondary" | "transpose">("main");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm">1D Selection Sort Stepper</h3>
          <div className="flex gap-2">
            <button
              onClick={resetSort}
              className="px-2.5 py-1 rounded border border-[var(--border-subtle)] text-xs"
            >
              Reset
            </button>
            <button
              onClick={stepSelectionSort}
              disabled={pass >= arr.length - 1}
              className="px-3 py-1 rounded bg-indigo-600 text-white text-xs font-medium disabled:opacity-50"
            >
              Step Pass {Math.min(pass + 1, arr.length - 1)}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {arr.map((val, idx) => {
            const isSorted = idx < pass;
            const isSwapped = highlight && (highlight[0] === idx || highlight[1] === idx);
            return (
              <div
                key={idx}
                className={`w-14 h-16 rounded-lg border flex flex-col items-center justify-center font-mono ${
                  isSwapped
                    ? "border-amber-400 bg-amber-500/15 text-amber-300"
                    : isSorted
                    ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300"
                    : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                }`}
              >
                <span className="text-base font-bold">{val}</span>
                <span className="text-[10px] text-[var(--text-secondary)]">a[{idx}]</span>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-[var(--text-secondary)]">
          Green = sorted prefix; Amber = elements swapped in latest pass.
        </p>
      </div>

      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="font-semibold text-sm">2D Matrix Indexing</h3>
          <select
            value={matMode}
            onChange={(e) => setMatMode(e.target.value as "main" | "secondary" | "transpose")}
            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs"
          >
            <option value="main">Main Diagonal (i == j)</option>
            <option value="secondary">Secondary Diagonal (i + j == n - 1)</option>
            <option value="transpose">Transpose View (t[i][j] = a[j][i])</option>
          </select>
        </div>

        <div className="grid grid-cols-3 gap-2 max-w-[220px]">
          {matrix.map((row, i) =>
            row.map((val, j) => {
              const displayVal = matMode === "transpose" ? matrix[j][i] : val;
              const active =
                (matMode === "main" && i === j) ||
                (matMode === "secondary" && i + j === 2);
              return (
                <div
                  key={`${i}-${j}`}
                  className={`h-14 rounded-lg border flex flex-col items-center justify-center font-mono ${
                    active
                      ? "border-cyan-400 bg-cyan-500/15 text-cyan-300"
                      : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                  }`}
                >
                  <span className="font-bold text-sm">{displayVal}</span>
                  <span className="text-[10px] text-[var(--text-secondary)]">
                    [{i}][{j}]
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== 4. POINTER & MEMORY VISUALIZER ==================== */
function PointerVisualizer() {
  const [values, setValues] = useState([10, 20, 30, 40]);
  const [offset, setOffset] = useState(0);

  const baseAddr = 0x1000;
  const currentAddr = `0x${(baseAddr + offset * 4).toString(16)}`;

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-sm">
            Pointer Arithmetic &amp; Dereferencing (int *p = a + {offset})
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Each `int` occupies 4 bytes: incrementing `p++` adds 4 to the hex address.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOffset((o) => Math.max(0, o - 1))}
            disabled={offset === 0}
            className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs disabled:opacity-40"
          >
            p--
          </button>
          <button
            onClick={() => setOffset((o) => Math.min(3, o + 1))}
            disabled={offset === 3}
            className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs disabled:opacity-40"
          >
            p++
          </button>
          <button
            onClick={() =>
              setValues((prev) => prev.map((v, i) => (i === offset ? v + 5 : v)))
            }
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium"
          >
            *p += 5
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {values.map((v, idx) => {
          const addr = `0x${(baseAddr + idx * 4).toString(16)}`;
          const isPointed = idx === offset;
          return (
            <div
              key={idx}
              className={`rounded-xl border p-3 font-mono text-center space-y-1 ${
                isPointed
                  ? "border-cyan-400 bg-cyan-500/15"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              }`}
            >
              <div className="text-[11px] text-[var(--text-secondary)]">{addr}</div>
              <div className="text-xl font-bold">{v}</div>
              <div className="text-[11px] text-indigo-300">
                a[{idx}] {isPointed ? "← p" : ""}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-lg bg-[#070b14] border border-[var(--border-subtle)] p-3 text-xs font-mono flex flex-wrap gap-6">
        <span>p = {currentAddr}</span>
        <span className="text-emerald-400">*p = {values[offset]}</span>
        <span className="text-cyan-300">p - a = {offset} elements</span>
      </div>
    </div>
  );
}

/* ==================== 5. STRUCTURE & LINKED LIST VISUALIZER ==================== */
function StructureLinkedListVisualizer() {
  const [nodes, setNodes] = useState([10, 20, 30]);
  const [inputVal, setInputVal] = useState("40");

  const insertBegin = () => {
    const num = Number(inputVal);
    if (!Number.isFinite(num)) return;
    setNodes((n) => [num, ...n]);
  };

  const insertEnd = () => {
    const num = Number(inputVal);
    if (!Number.isFinite(num)) return;
    setNodes((n) => [...n, num]);
  };

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-sm">
            Self-Referential Structure (Singly Linked List)
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            <code>struct Node &#123; int data; struct Node *next; &#125;;</code>
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-20 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-mono"
          />
          <button
            onClick={insertBegin}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium"
          >
            insertBegin
          </button>
          <button
            onClick={insertEnd}
            className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-medium"
          >
            insertEnd
          </button>
          <button
            onClick={() => setNodes((n) => [...n].reverse())}
            className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] text-xs"
          >
            reverse()
          </button>
          <button
            onClick={() => setNodes((n) => n.slice(1))}
            disabled={nodes.length === 0}
            className="px-3 py-1.5 rounded-lg border border-rose-500/40 text-rose-300 text-xs disabled:opacity-40"
          >
            deleteFirst
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap py-3 overflow-x-auto">
        <span className="text-xs font-mono text-cyan-400 px-2">head →</span>
        {nodes.map((val, idx) => (
          <React.Fragment key={`${val}-${idx}`}>
            <div className="rounded-lg border border-indigo-500/40 bg-[var(--bg-elevated)] flex overflow-hidden font-mono text-xs">
              <div className="px-3 py-2 font-bold border-r border-[var(--border-subtle)]">
                {val}
              </div>
              <div className="px-2.5 py-2 text-[var(--text-secondary)]">
                {idx === nodes.length - 1 ? "NULL" : "next"}
              </div>
            </div>
            {idx < nodes.length - 1 && (
              <span className="text-indigo-400 font-mono">→</span>
            )}
          </React.Fragment>
        ))}
        {nodes.length === 0 && (
          <span className="text-xs font-mono text-slate-400">NULL (empty list)</span>
        )}
      </div>
    </div>
  );
}

"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  BookmarkRecord,
  MockExamAttemptRecord,
  NoteRecord,
  PersonalStudyState,
  ProblemProgressRecord,
  ProblemStatus,
  QuizAttemptRecord,
  SubmissionRecord,
  TopicProgressRecord,
  TopicStatus,
} from "@/types/curriculum";
import { ALL_TOPICS } from "@/data/syllabus";
import { ALL_PROBLEMS } from "@/data/problems";

const LOCAL_STORAGE_KEY = "c_prep_personal_state_v1";

const DEFAULT_STATE: PersonalStudyState = {
  profile: {
    studentName: "Istiyaq",
    courseCode: "CSE-1121 / CSE-1122",
    examDate: null,
    currentStreak: 0,
    lastActiveDate: null,
    completedPlanDays: [],
  },
  topicProgress: {},
  problemProgress: {},
  submissions: [],
  notes: [],
  bookmarks: [],
  quizAttempts: [],
  mockExamAttempts: [],
};

interface ConnectionStatus {
  loading: boolean;
  supabaseConfigured: boolean;
  tablesReady: boolean;
  judge0Configured: boolean;
}

interface StudyStoreValue {
  state: PersonalStudyState;
  status: ConnectionStatus;
  setTopicStatus: (topicSlug: string, moduleSlug: string, next: TopicStatus) => void;
  updateProblemProgress: (
    problemSlug: string,
    topicSlug: string,
    patch: Partial<ProblemProgressRecord>
  ) => void;
  recordSubmission: (sub: Omit<SubmissionRecord, "id" | "createdAt">) => void;
  saveNote: (note: Omit<NoteRecord, "id" | "updatedAt"> & { id?: string }) => void;
  deleteNote: (id: string) => void;
  toggleBookmark: (
    targetType: "topic" | "problem",
    targetSlug: string,
    title: string,
    topicSlug?: string
  ) => void;
  isBookmarked: (targetType: "topic" | "problem", targetSlug: string) => boolean;
  recordQuizAttempt: (attempt: Omit<QuizAttemptRecord, "id" | "createdAt">) => void;
  recordMockExamAttempt: (attempt: Omit<MockExamAttemptRecord, "id" | "createdAt">) => void;
  togglePlanDay: (day: number) => void;
  setExamDate: (date: string | null) => void;
  analytics: {
    totalTopics: number;
    completedTopics: number;
    inProgressTopics: number;
    courseCompletionPct: number;
    totalProblems: number;
    solvedProblems: number;
    attemptedProblems: number;
    remainingProblems: number;
    accuracyPct: number;
    weakTopics: { topicSlug: string; title: string; moduleSlug: string; reason: string; score: number }[];
    recommendedNextTopic: (typeof ALL_TOPICS)[number] | null;
  };
}

const StudyStoreContext = createContext<StudyStoreValue | null>(null);

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function computeNextStreak(prevStreak: number, lastDate: string | null): {
  currentStreak: number;
  lastActiveDate: string;
} {
  const today = todayIsoDate();
  if (!lastDate) return { currentStreak: 1, lastActiveDate: today };
  if (lastDate === today) return { currentStreak: Math.max(1, prevStreak), lastActiveDate: today };

  const lastMs = new Date(`${lastDate}T00:00:00Z`).getTime();
  const todayMs = new Date(`${today}T00:00:00Z`).getTime();
  const diffDays = Math.round((todayMs - lastMs) / 86400000);
  if (diffDays === 1) return { currentStreak: prevStreak + 1, lastActiveDate: today };
  return { currentStreak: 1, lastActiveDate: today };
}

async function postSync(action: string, payload: Record<string, unknown>) {
  try {
    await fetch("/api/state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, payload }),
    });
  } catch {
    // LocalStorage remains intact if offline
  }
}

export function StudyStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersonalStudyState>(DEFAULT_STATE);
  const [status, setStatus] = useState<ConnectionStatus>({
    loading: true,
    supabaseConfigured: false,
    tablesReady: false,
    judge0Configured: false,
  });

  useEffect(() => {
    let active = true;
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (cached) {
        setState({ ...DEFAULT_STATE, ...JSON.parse(cached) });
      }
    } catch {
      // ignore invalid cache
    }

    fetch("/api/state")
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        setStatus({
          loading: false,
          supabaseConfigured: Boolean(data.supabaseConfigured),
          tablesReady: Boolean(data.tablesReady),
          judge0Configured: Boolean(data.judge0Configured),
        });
        if (data.tablesReady && data.state) {
          setState(data.state);
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data.state));
          } catch {
            // ignore quota errors
          }
        }
      })
      .catch(() => {
        if (!active) return;
        setStatus((prev) => ({ ...prev, loading: false }));
      });

    return () => {
      active = false;
    };
  }, []);

  const persistLocal = useCallback((next: PersonalStudyState) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const touchStreak = useCallback(
    (draft: PersonalStudyState): PersonalStudyState => {
      const s = computeNextStreak(draft.profile.currentStreak, draft.profile.lastActiveDate);
      if (
        s.currentStreak === draft.profile.currentStreak &&
        s.lastActiveDate === draft.profile.lastActiveDate
      ) {
        return draft;
      }
      const nextProfile = { ...draft.profile, ...s };
      void postSync("update_profile", nextProfile);
      return { ...draft, profile: nextProfile };
    },
    []
  );

  const setTopicStatus = useCallback(
    (topicSlug: string, moduleSlug: string, nextStatus: TopicStatus) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const record: TopicProgressRecord = {
          topicSlug,
          moduleSlug,
          status: nextStatus,
          completedAt: nextStatus === "completed" ? now : undefined,
          updatedAt: now,
        };
        const next = touchStreak({
          ...prev,
          topicProgress: { ...prev.topicProgress, [topicSlug]: record },
        });
        persistLocal(next);
        return next;
      });
      void postSync("upsert_topic", { topicSlug, moduleSlug, status: nextStatus });
    },
    [persistLocal, touchStreak]
  );

  const updateProblemProgress = useCallback(
    (
      problemSlug: string,
      topicSlug: string,
      patch: Partial<ProblemProgressRecord>
    ) => {
      const now = new Date().toISOString();
      setState((prev) => {
        const existing = prev.problemProgress[problemSlug];
        const merged: ProblemProgressRecord = {
          problemSlug,
          topicSlug,
          status: (patch.status || existing?.status || "attempted") as ProblemStatus,
          hintsRevealed: Math.max(existing?.hintsRevealed ?? 0, patch.hintsRevealed ?? 0),
          solutionRevealed: Boolean(patch.solutionRevealed ?? existing?.solutionRevealed),
          attemptsCount: patch.attemptsCount ?? existing?.attemptsCount ?? 0,
          successfulSubmissions:
            patch.successfulSubmissions ?? existing?.successfulSubmissions ?? 0,
          timeSpentSec: patch.timeSpentSec ?? existing?.timeSpentSec ?? 0,
          draftCode: patch.draftCode !== undefined ? patch.draftCode : existing?.draftCode,
          personalNote:
            patch.personalNote !== undefined ? patch.personalNote : existing?.personalNote,
          lastAttemptedAt: patch.lastAttemptedAt || now,
          updatedAt: now,
        };
        const next = touchStreak({
          ...prev,
          problemProgress: { ...prev.problemProgress, [problemSlug]: merged },
        });
        persistLocal(next);
        void postSync("upsert_problem", merged as unknown as Record<string, unknown>);
        return next;
      });
    },
    [persistLocal, touchStreak]
  );

  const recordSubmission = useCallback(
    (sub: Omit<SubmissionRecord, "id" | "createdAt">) => {
      const full: SubmissionRecord = {
        ...sub,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setState((prev) => {
        const next = touchStreak({
          ...prev,
          submissions: [full, ...prev.submissions].slice(0, 50),
        });
        persistLocal(next);
        return next;
      });
      void postSync("add_submission", full as unknown as Record<string, unknown>);
    },
    [persistLocal, touchStreak]
  );

  const saveNote = useCallback(
    (note: Omit<NoteRecord, "id" | "updatedAt"> & { id?: string }) => {
      const id = note.id || crypto.randomUUID();
      const updated: NoteRecord = {
        ...note,
        id,
        updatedAt: new Date().toISOString(),
      };
      setState((prev) => {
        const exists = prev.notes.some((n) => n.id === id);
        const notes = exists
          ? prev.notes.map((n) => (n.id === id ? updated : n))
          : [updated, ...prev.notes];
        const next = touchStreak({ ...prev, notes });
        persistLocal(next);
        return next;
      });
      void postSync("save_note", updated as unknown as Record<string, unknown>);
    },
    [persistLocal, touchStreak]
  );

  const deleteNote = useCallback(
    (id: string) => {
      setState((prev) => {
        const next = { ...prev, notes: prev.notes.filter((n) => n.id !== id) };
        persistLocal(next);
        return next;
      });
      void postSync("delete_note", { id });
    },
    [persistLocal]
  );

  const toggleBookmark = useCallback(
    (
      targetType: "topic" | "problem",
      targetSlug: string,
      title: string,
      topicSlug?: string
    ) => {
      const id = `${targetType}:${targetSlug}`;
      setState((prev) => {
        const exists = prev.bookmarks.some((b) => b.id === id);
        const bookmarks: BookmarkRecord[] = exists
          ? prev.bookmarks.filter((b) => b.id !== id)
          : [
              {
                id,
                targetType,
                targetSlug,
                title,
                topicSlug,
                createdAt: new Date().toISOString(),
              },
              ...prev.bookmarks,
            ];
        const next = { ...prev, bookmarks };
        persistLocal(next);
        void postSync("toggle_bookmark", {
          id,
          targetType,
          targetSlug,
          title,
          topicSlug,
          remove: exists,
        });
        return next;
      });
    },
    [persistLocal]
  );

  const isBookmarked = useCallback(
    (targetType: "topic" | "problem", targetSlug: string) =>
      state.bookmarks.some((b) => b.id === `${targetType}:${targetSlug}`),
    [state.bookmarks]
  );

  const recordQuizAttempt = useCallback(
    (attempt: Omit<QuizAttemptRecord, "id" | "createdAt">) => {
      const full: QuizAttemptRecord = {
        ...attempt,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setState((prev) => {
        const next = touchStreak({
          ...prev,
          quizAttempts: [full, ...prev.quizAttempts].slice(0, 100),
        });
        persistLocal(next);
        return next;
      });
      void postSync("add_quiz_attempt", full as unknown as Record<string, unknown>);
    },
    [persistLocal, touchStreak]
  );

  const recordMockExamAttempt = useCallback(
    (attempt: Omit<MockExamAttemptRecord, "id" | "createdAt">) => {
      const full: MockExamAttemptRecord = {
        ...attempt,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setState((prev) => {
        const next = touchStreak({
          ...prev,
          mockExamAttempts: [full, ...prev.mockExamAttempts].slice(0, 50),
        });
        persistLocal(next);
        return next;
      });
      void postSync("add_mock_attempt", full as unknown as Record<string, unknown>);
    },
    [persistLocal, touchStreak]
  );

  const togglePlanDay = useCallback(
    (day: number) => {
      setState((prev) => {
        const cur = prev.profile.completedPlanDays || [];
        const nextDays = cur.includes(day)
          ? cur.filter((d) => d !== day)
          : [...cur, day].sort((a, b) => a - b);
        const nextProfile = { ...prev.profile, completedPlanDays: nextDays };
        const next = touchStreak({ ...prev, profile: nextProfile });
        persistLocal(next);
        void postSync("update_profile", nextProfile as unknown as Record<string, unknown>);
        return next;
      });
    },
    [persistLocal, touchStreak]
  );

  const setExamDate = useCallback(
    (examDate: string | null) => {
      setState((prev) => {
        const nextProfile = { ...prev.profile, examDate };
        const next = { ...prev, profile: nextProfile };
        persistLocal(next);
        void postSync("update_profile", nextProfile as unknown as Record<string, unknown>);
        return next;
      });
    },
    [persistLocal]
  );

  const analytics = useMemo(() => {
    const totalTopics = ALL_TOPICS.length;
    const topicVals = Object.values(state.topicProgress);
    const completedTopics = topicVals.filter((t) => t.status === "completed").length;
    const inProgressTopics = topicVals.filter((t) => t.status === "in_progress").length;
    const courseCompletionPct =
      totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

    const totalProblems = ALL_PROBLEMS.length;
    const probVals = Object.values(state.problemProgress);
    const solvedProblems = probVals.filter((p) => p.status === "solved").length;
    const attemptedProblems = probVals.filter(
      (p) => p.status === "attempted" || p.status === "needs_revision"
    ).length;
    const remainingProblems = Math.max(0, totalProblems - solvedProblems);

    const totalAttempts = probVals.reduce((acc, p) => acc + p.attemptsCount, 0);
    const totalSuccess = probVals.reduce((acc, p) => acc + p.successfulSubmissions, 0);
    const quizTotalQ = state.quizAttempts.reduce((acc, q) => acc + q.totalQuestions, 0);
    const quizTotalCorrect = state.quizAttempts.reduce((acc, q) => acc + q.score, 0);

    const combinedDenom = totalAttempts + quizTotalQ;
    const accuracyPct =
      combinedDenom > 0
        ? Math.round(((totalSuccess + quizTotalCorrect) / combinedDenom) * 100)
        : 0;

    // Weak topic detection strictly from actual user performance
    const weakTopics: {
      topicSlug: string;
      title: string;
      moduleSlug: string;
      reason: string;
      score: number;
    }[] = [];

    for (const topic of ALL_TOPICS) {
      const tQuizzes = state.quizAttempts.filter((q) => q.topicSlug === topic.slug);
      const tProbs = probVals.filter((p) => p.topicSlug === topic.slug);
      if (tQuizzes.length === 0 && tProbs.length === 0) continue;

      const qScore =
        tQuizzes.length > 0
          ? tQuizzes.reduce((s, q) => s + q.score, 0) /
            Math.max(1, tQuizzes.reduce((s, q) => s + q.totalQuestions, 0))
          : 1;
      const needsRev = tProbs.filter((p) => p.status === "needs_revision").length;
      const revealedCount = tProbs.filter((p) => p.solutionRevealed).length;
      const failedAttempts = tProbs.filter(
        (p) => p.attemptsCount > 0 && p.successfulSubmissions === 0
      ).length;

      if (qScore < 0.7 || needsRev > 0 || revealedCount > 0 || failedAttempts > 0) {
        const reasons: string[] = [];
        if (qScore < 0.7) reasons.push(`Quiz ${Math.round(qScore * 100)}%`);
        if (needsRev > 0) reasons.push(`${needsRev} marked for revision`);
        if (revealedCount > 0) reasons.push(`${revealedCount} solution revealed`);
        if (failedAttempts > 0) reasons.push(`${failedAttempts} unsolved attempts`);
        weakTopics.push({
          topicSlug: topic.slug,
          title: topic.title,
          moduleSlug: topic.moduleSlug,
          reason: reasons.join(" · "),
          score: Math.round(qScore * 100),
        });
      }
    }

    const recommendedNextTopic =
      ALL_TOPICS.find((t) => state.topicProgress[t.slug]?.status === "in_progress") ||
      ALL_TOPICS.find((t) => state.topicProgress[t.slug]?.status !== "completed") ||
      ALL_TOPICS[0] ||
      null;

    return {
      totalTopics,
      completedTopics,
      inProgressTopics,
      courseCompletionPct,
      totalProblems,
      solvedProblems,
      attemptedProblems,
      remainingProblems,
      accuracyPct,
      weakTopics: weakTopics.slice(0, 5),
      recommendedNextTopic,
    };
  }, [state]);

  const value = useMemo<StudyStoreValue>(
    () => ({
      state,
      status,
      setTopicStatus,
      updateProblemProgress,
      recordSubmission,
      saveNote,
      deleteNote,
      toggleBookmark,
      isBookmarked,
      recordQuizAttempt,
      recordMockExamAttempt,
      togglePlanDay,
      setExamDate,
      analytics,
    }),
    [
      state,
      status,
      setTopicStatus,
      updateProblemProgress,
      recordSubmission,
      saveNote,
      deleteNote,
      toggleBookmark,
      isBookmarked,
      recordQuizAttempt,
      recordMockExamAttempt,
      togglePlanDay,
      setExamDate,
      analytics,
    ]
  );

  return (
    <StudyStoreContext.Provider value={value}>{children}</StudyStoreContext.Provider>
  );
}

export function useStudyStore(): StudyStoreValue {
  const ctx = useContext(StudyStoreContext);
  if (!ctx) {
    throw new Error("useStudyStore must be used inside StudyStoreProvider");
  }
  return ctx;
}

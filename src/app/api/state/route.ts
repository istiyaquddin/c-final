import { NextResponse } from "next/server";
import { getJudge0Env, getSupabaseEnv } from "@/lib/supabase/config";
import { getServerSupabase, isAuthorizedPersonalRequest } from "@/lib/supabase/server";

export async function GET() {
  const sbEnv = getSupabaseEnv();
  const j0Env = getJudge0Env();
  const supabase = getServerSupabase();

  if (!supabase) {
    return NextResponse.json({
      supabaseConfigured: false,
      tablesReady: false,
      judge0Configured: j0Env.isConfigured,
      state: null,
    });
  }

  try {
    const [
      profileRes,
      topicsRes,
      problemsRes,
      subsRes,
      notesRes,
      bookmarksRes,
      quizzesRes,
      mocksRes,
    ] = await Promise.all([
      supabase.from("study_profile").select("*").eq("id", "owner").maybeSingle(),
      supabase.from("topic_progress").select("*"),
      supabase.from("problem_progress").select("*"),
      supabase.from("submissions").select("*").order("created_at", { ascending: false }).limit(50),
      supabase.from("notes").select("*").order("updated_at", { ascending: false }),
      supabase.from("bookmarks").select("*").order("created_at", { ascending: false }),
      supabase.from("quiz_attempts").select("*").order("created_at", { ascending: false }).limit(100),
      supabase.from("mock_exam_attempts").select("*").order("created_at", { ascending: false }).limit(50),
    ]);

    if (profileRes.error) {
      return NextResponse.json({
        supabaseConfigured: sbEnv.isConfigured,
        tablesReady: false,
        judge0Configured: j0Env.isConfigured,
        error: profileRes.error.message,
        state: null,
      });
    }

    const topicProgress: Record<string, unknown> = {};
    for (const r of topicsRes.data || []) {
      topicProgress[r.topic_slug] = {
        topicSlug: r.topic_slug,
        moduleSlug: r.module_slug,
        status: r.status,
        completedAt: r.completed_at,
        updatedAt: r.updated_at,
      };
    }

    const problemProgress: Record<string, unknown> = {};
    for (const r of problemsRes.data || []) {
      problemProgress[r.problem_slug] = {
        problemSlug: r.problem_slug,
        topicSlug: r.topic_slug,
        status: r.status,
        hintsRevealed: r.hints_revealed,
        solutionRevealed: r.solution_revealed,
        attemptsCount: r.attempts_count,
        successfulSubmissions: r.successful_submissions,
        timeSpentSec: r.time_spent_sec,
        draftCode: r.draft_code,
        personalNote: r.personal_note,
        lastAttemptedAt: r.last_attempted_at,
        updatedAt: r.updated_at,
      };
    }

    const p = profileRes.data;
    return NextResponse.json({
      supabaseConfigured: sbEnv.isConfigured,
      tablesReady: true,
      judge0Configured: j0Env.isConfigured,
      state: {
        profile: {
          studentName: p?.student_name || "Istiyaq",
          courseCode: p?.course_code || "CSE-1121 / CSE-1122",
          examDate: p?.exam_date || null,
          currentStreak: p?.current_streak || 0,
          lastActiveDate: p?.last_active_date || null,
          completedPlanDays: p?.completed_plan_days || [],
        },
        topicProgress,
        problemProgress,
        submissions: (subsRes.data || []).map((s) => ({
          id: s.id,
          problemSlug: s.problem_slug,
          code: s.code,
          stdin: s.stdin || "",
          verdict: s.verdict,
          stdout: s.stdout || "",
          stderr: s.stderr || "",
          compileOutput: s.compile_output || "",
          passedCases: s.passed_cases,
          totalCases: s.total_cases,
          createdAt: s.created_at,
        })),
        notes: (notesRes.data || []).map((n) => ({
          id: n.id,
          title: n.title,
          topicSlug: n.topic_slug || undefined,
          problemSlug: n.problem_slug || undefined,
          content: n.content,
          codeSnippet: n.code_snippet || undefined,
          updatedAt: n.updated_at,
        })),
        bookmarks: (bookmarksRes.data || []).map((b) => ({
          id: b.id,
          targetType: b.target_type,
          targetSlug: b.target_slug,
          title: b.title,
          topicSlug: b.topic_slug || undefined,
          createdAt: b.created_at,
        })),
        quizAttempts: (quizzesRes.data || []).map((q) => ({
          id: q.id,
          topicSlug: q.topic_slug,
          mode: q.mode,
          score: q.score,
          totalQuestions: q.total_questions,
          createdAt: q.created_at,
        })),
        mockExamAttempts: (mocksRes.data || []).map((m) => ({
          id: m.id,
          title: m.title,
          score: m.score,
          maxScore: m.max_score,
          durationSec: m.duration_sec,
          topicBreakdown: m.topic_breakdown || {},
          createdAt: m.created_at,
        })),
      },
    });
  } catch (err) {
    return NextResponse.json({
      supabaseConfigured: sbEnv.isConfigured,
      tablesReady: false,
      judge0Configured: j0Env.isConfigured,
      error: err instanceof Error ? err.message : "Failed to load state",
      state: null,
    });
  }
}

export async function POST(request: Request) {
  if (!isAuthorizedPersonalRequest(request)) {
    return NextResponse.json({ error: "Unauthorized personal access key." }, { status: 401 });
  }

  const supabase = getServerSupabase();
  if (!supabase) {
    return NextResponse.json({ ok: true, persistedTo: "local_only" });
  }

  try {
    const body = await request.json();
    const { action, payload } = body as { action: string; payload: Record<string, unknown> };
    const now = new Date().toISOString();

    if (action === "upsert_topic") {
      await supabase.from("topic_progress").upsert({
        topic_slug: payload.topicSlug,
        module_slug: payload.moduleSlug,
        status: payload.status,
        completed_at: payload.status === "completed" ? now : null,
        updated_at: now,
      });
    } else if (action === "upsert_problem") {
      await supabase.from("problem_progress").upsert({
        problem_slug: payload.problemSlug,
        topic_slug: payload.topicSlug,
        status: payload.status,
        hints_revealed: payload.hintsRevealed ?? 0,
        solution_revealed: payload.solutionRevealed ?? false,
        attempts_count: payload.attemptsCount ?? 0,
        successful_submissions: payload.successfulSubmissions ?? 0,
        time_spent_sec: payload.timeSpentSec ?? 0,
        draft_code: payload.draftCode ?? null,
        personal_note: payload.personalNote ?? null,
        last_attempted_at: payload.lastAttemptedAt ?? now,
        updated_at: now,
      });
    } else if (action === "add_submission") {
      await supabase.from("submissions").insert({
        problem_slug: payload.problemSlug,
        code: payload.code,
        stdin: payload.stdin || "",
        verdict: payload.verdict,
        stdout: payload.stdout || "",
        stderr: payload.stderr || "",
        compile_output: payload.compileOutput || "",
        passed_cases: payload.passedCases ?? 0,
        total_cases: payload.totalCases ?? 0,
      });
    } else if (action === "save_note") {
      await supabase.from("notes").upsert({
        id: payload.id || undefined,
        title: payload.title,
        topic_slug: payload.topicSlug || null,
        problem_slug: payload.problemSlug || null,
        content: payload.content,
        code_snippet: payload.codeSnippet || "",
        updated_at: now,
      });
    } else if (action === "delete_note") {
      await supabase.from("notes").delete().eq("id", payload.id);
    } else if (action === "toggle_bookmark") {
      if (payload.remove) {
        await supabase.from("bookmarks").delete().eq("id", payload.id);
      } else {
        await supabase.from("bookmarks").upsert({
          id: payload.id,
          target_type: payload.targetType,
          target_slug: payload.targetSlug,
          title: payload.title,
          topic_slug: payload.topicSlug || null,
        });
      }
    } else if (action === "add_quiz_attempt") {
      await supabase.from("quiz_attempts").insert({
        topic_slug: payload.topicSlug,
        mode: payload.mode || "topic_quiz",
        score: payload.score,
        total_questions: payload.totalQuestions,
        details: payload.details || [],
      });
    } else if (action === "add_mock_attempt") {
      await supabase.from("mock_exam_attempts").insert({
        title: payload.title,
        config: payload.config || {},
        score: payload.score,
        max_score: payload.maxScore,
        duration_sec: payload.durationSec || 0,
        topic_breakdown: payload.topicBreakdown || {},
        answers: payload.answers || {},
      });
    } else if (action === "update_profile") {
      await supabase.from("study_profile").upsert({
        id: "owner",
        student_name: payload.studentName,
        course_code: payload.courseCode,
        exam_date: payload.examDate || null,
        current_streak: payload.currentStreak ?? 0,
        last_active_date: payload.lastActiveDate || null,
        completed_plan_days: payload.completedPlanDays || [],
        updated_at: now,
      });
    }

    return NextResponse.json({ ok: true, persistedTo: "supabase" });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Sync failed" },
      { status: 500 }
    );
  }
}

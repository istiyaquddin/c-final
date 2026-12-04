import { NextResponse } from "next/server";
import { getJudge0Env } from "@/lib/supabase/config";
import { isAuthorizedPersonalRequest } from "@/lib/supabase/server";
import { getProblemBySlug } from "@/data/problems";

interface Judge0Result {
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  status?: { id: number; description: string };
  time?: string | null;
  memory?: number | null;
}

function normalizeOutput(s: string | null | undefined): string {
  return (s || "")
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""))
    .join("\n")
    .trimEnd();
}

async function runOnJudge0(
  code: string,
  stdin: string
): Promise<Judge0Result> {
  const { url, apiKey, apiHost, languageId } = getJudge0Env();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (apiKey) headers["X-RapidAPI-Key"] = apiKey;
  if (apiHost) headers["X-RapidAPI-Host"] = apiHost;

  const res = await fetch(
    `${url}/submissions?base64_encoded=false&wait=true`,
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        language_id: languageId,
        source_code: code,
        stdin,
      }),
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Judge0 HTTP ${res.status}: ${text.slice(0, 200)}`);
  }

  return (await res.json()) as Judge0Result;
}

export async function POST(request: Request) {
  if (!isAuthorizedPersonalRequest(request)) {
    return NextResponse.json(
      { error: "Unauthorized personal access key." },
      { status: 401 }
    );
  }

  const j0 = getJudge0Env();
  if (!j0.isConfigured) {
    return NextResponse.json(
      {
        code: "JUDGE0_NOT_CONFIGURED",
        error:
          "C code execution is not configured yet. Add JUDGE0_API_URL (and JUDGE0_API_KEY / JUDGE0_API_HOST if using RapidAPI) to .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const { code, stdin = "", mode = "run", problemSlug } = body as {
      code: string;
      stdin?: string;
      mode?: "run" | "submit";
      problemSlug?: string;
    };

    if (!code || typeof code !== "string" || code.length > 64000) {
      return NextResponse.json(
        { error: "Please provide valid C source code (<= 64KB)." },
        { status: 400 }
      );
    }

    if (mode === "run" || !problemSlug) {
      const result = await runOnJudge0(code, stdin);
      return NextResponse.json({
        mode: "run",
        status: result.status?.description || "Completed",
        statusId: result.status?.id ?? 0,
        stdout: result.stdout || "",
        stderr: result.stderr || "",
        compileOutput: result.compile_output || "",
        time: result.time || null,
        memory: result.memory || null,
      });
    }

    const problem = getProblemBySlug(problemSlug);
    if (!problem) {
      return NextResponse.json({ error: "Problem not found." }, { status: 404 });
    }

    if (problem.testCases.length === 0) {
      const result = await runOnJudge0(code, stdin);
      return NextResponse.json({
        mode: "run",
        status: result.status?.description || "Completed",
        statusId: result.status?.id ?? 0,
        stdout: result.stdout || "",
        stderr: result.stderr || "",
        compileOutput: result.compile_output || "",
        note: "This external judge problem has no local test cases; ran against your custom stdin.",
      });
    }

    const caseResults = [];
    let passedCount = 0;

    for (let i = 0; i < problem.testCases.length; i++) {
      const tc = problem.testCases[i];
      const res = await runOnJudge0(code, tc.input);

      // Status 6 = Compilation Error
      if (res.status?.id === 6 || res.compile_output) {
        return NextResponse.json({
          mode: "submit",
          verdict: "Compilation Error",
          passedCases: 0,
          totalCases: problem.testCases.length,
          compileOutput: res.compile_output || "",
          stderr: res.stderr || "",
          caseResults: [
            {
              index: i + 1,
              isSample: tc.isSample,
              status: "Compilation Error",
              passed: false,
            },
          ],
        });
      }

      const actual = normalizeOutput(res.stdout);
      const expected = normalizeOutput(tc.expectedOutput);
      const isRuntimeError = (res.status?.id ?? 3) > 4;
      const passed = !isRuntimeError && actual === expected;
      if (passed) passedCount++;

      caseResults.push({
        index: i + 1,
        isSample: tc.isSample,
        passed,
        status: passed
          ? "Passed"
          : isRuntimeError
          ? res.status?.description || "Runtime Error"
          : "Wrong Answer",
        // Never expose hidden expectedOutput; only expose sample expected output
        input: tc.isSample ? tc.input : undefined,
        expectedOutput: tc.isSample ? expected : undefined,
        actualOutput: tc.isSample ? actual : undefined,
        stderr: res.stderr || undefined,
      });
    }

    const verdict =
      passedCount === problem.testCases.length
        ? "Accepted"
        : caseResults.some((c) => c.status.includes("Error"))
        ? "Runtime Error"
        : "Wrong Answer";

    return NextResponse.json({
      mode: "submit",
      verdict,
      passedCases: passedCount,
      totalCases: problem.testCases.length,
      caseResults,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Code execution failed." },
      { status: 500 }
    );
  }
}

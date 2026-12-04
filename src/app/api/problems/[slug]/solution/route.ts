import { NextResponse } from "next/server";
import { getSolutionBySlug } from "@/data/solutions.server";
import { getProblemBySlug } from "@/data/problems";
import { getServerSupabase, isAuthorizedPersonalRequest } from "@/lib/supabase/server";

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!isAuthorizedPersonalRequest(request)) {
    return NextResponse.json(
      { error: "Unauthorized personal access key." },
      { status: 401 }
    );
  }

  const { slug } = await context.params;
  const body = await request.json().catch(() => ({}));

  if (body?.confirmed !== true) {
    return NextResponse.json(
      {
        error:
          "Explicit confirmation is required before revealing the full solution.",
      },
      { status: 400 }
    );
  }

  const problem = getProblemBySlug(slug);
  if (!problem) {
    return NextResponse.json({ error: "Problem not found." }, { status: 404 });
  }

  const solution = getSolutionBySlug(slug);
  if (!solution) {
    return NextResponse.json(
      {
        available: false,
        message:
          "Full C solution is not bundled for this external judge problem. Use the 4 progressive hints and test your own code against the external judge link.",
      },
      { status: 200 }
    );
  }

  const supabase = getServerSupabase();
  if (supabase) {
    await supabase
      .from("problem_progress")
      .upsert({
        problem_slug: slug,
        topic_slug: problem.topicSlug,
        solution_revealed: true,
        updated_at: new Date().toISOString(),
      })
      .then(() => null);
  }

  return NextResponse.json({ available: true, solution });
}

import { notFound } from "next/navigation";
import { getProblemBySlug } from "@/data/problems";
import { getTopicBySlug } from "@/data/syllabus";
import { ProblemSolverView } from "@/components/problems/ProblemSolverView";

export default async function ProblemDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const problem = getProblemBySlug(slug);
  if (!problem) {
    notFound();
  }

  const topicInfo = getTopicBySlug(problem.topicSlug);

  return (
    <ProblemSolverView
      problem={problem}
      topicTitle={topicInfo?.topic.title || problem.topicSlug}
    />
  );
}

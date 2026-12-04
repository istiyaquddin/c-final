import { notFound } from "next/navigation";
import { getAdjacentTopics, getTopicBySlug } from "@/data/syllabus";
import { getProblemsByTopic } from "@/data/problems";
import { TopicLessonView } from "@/components/syllabus/TopicLessonView";

export default async function TopicPage({
  params,
}: {
  params: Promise<{ moduleSlug: string; topicSlug: string }>;
}) {
  const { moduleSlug, topicSlug } = await params;
  const found = getTopicBySlug(topicSlug);
  if (!found || found.module.slug !== moduleSlug) {
    notFound();
  }

  const { prev, next } = getAdjacentTopics(topicSlug);
  const linkedProblems = getProblemsByTopic(topicSlug);

  return (
    <TopicLessonView
      module={found.module}
      topic={found.topic}
      prevTopic={prev}
      nextTopic={next}
      linkedProblems={linkedProblems}
    />
  );
}

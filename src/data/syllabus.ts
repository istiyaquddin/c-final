import type { SyllabusModule, TopicLesson } from "@/types/curriculum";
import { MODULE_1 } from "./modules/module1";
import { MODULE_2 } from "./modules/module2";
import { MODULE_3 } from "./modules/module3";
import { MODULE_4 } from "./modules/module4";
import { MODULE_5 } from "./modules/module5";

export const SYLLABUS_MODULES: SyllabusModule[] = [
  MODULE_1,
  MODULE_2,
  MODULE_3,
  MODULE_4,
  MODULE_5,
];

export const ALL_TOPICS: TopicLesson[] = SYLLABUS_MODULES.flatMap(
  (m) => m.topics
);

export function getModuleBySlug(slug: string): SyllabusModule | undefined {
  return SYLLABUS_MODULES.find((m) => m.slug === slug);
}

export function getTopicBySlug(
  topicSlug: string
): { module: SyllabusModule; topic: TopicLesson; index: number } | undefined {
  const index = ALL_TOPICS.findIndex((t) => t.slug === topicSlug);
  if (index === -1) return undefined;
  const topic = ALL_TOPICS[index];
  const mod = SYLLABUS_MODULES.find((m) => m.slug === topic.moduleSlug)!;
  return { module: mod, topic, index };
}

export function getAdjacentTopics(topicSlug: string) {
  const idx = ALL_TOPICS.findIndex((t) => t.slug === topicSlug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_TOPICS[idx - 1] : null,
    next: idx < ALL_TOPICS.length - 1 ? ALL_TOPICS[idx + 1] : null,
  };
}

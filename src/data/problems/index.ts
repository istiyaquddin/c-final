import type { ProblemItem } from "@/types/curriculum";
import { VERIFIED_PROBLEMS } from "./verified-problems";
import { SPREADSHEET_PROBLEMS } from "./spreadsheet-problems";

export const ALL_PROBLEMS: ProblemItem[] = [
  ...VERIFIED_PROBLEMS,
  ...SPREADSHEET_PROBLEMS,
];

export function getProblemBySlug(slug: string): ProblemItem | undefined {
  return ALL_PROBLEMS.find((p) => p.slug === slug);
}

export function getProblemsByTopic(topicSlug: string): ProblemItem[] {
  return ALL_PROBLEMS.filter((p) => p.topicSlug === topicSlug);
}

export function getProblemsByModule(moduleSlug: string): ProblemItem[] {
  return ALL_PROBLEMS.filter((p) => p.moduleSlug === moduleSlug);
}

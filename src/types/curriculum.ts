export type DifficultyLevel =
  | "Beginner"
  | "Easy"
  | "Intermediate"
  | "Advanced"
  | "Exam Level";

export type ProblemSourceType =
  | "inline_pattern"
  | "google_doc"
  | "drive_pdf"
  | "pdf_guide"
  | "spreadsheet_cf"
  | "spreadsheet_hr"
  | "spreadsheet_beecrowd"
  | "supplementary";

export interface WorkedExample {
  level: "Basic" | "Intermediate" | "Exam-Oriented";
  title: string;
  code: string;
  expectedOutput: string;
  whatItDoes: string;
  howItExecutes: string;
  whyResultProduced: string;
  importantLines: string[];
  sourceNote?: string;
}

export interface DryRunTable {
  title: string;
  description: string;
  columns: string[];
  rows: string[][];
}

export interface VisualDiagram {
  title: string;
  caption: string;
  kind: "memory" | "comparison" | "flow" | "grid";
  ascii?: string;
  headers?: string[];
  rows?: string[][];
}

export interface QuizQuestion {
  id: string;
  topicSlug: string;
  type: "mcq" | "output_prediction" | "debugging" | "conceptual";
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isSupplementary?: boolean;
}

export interface TopicLesson {
  slug: string;
  moduleSlug: string;
  orderIndex: number;
  title: string;
  pdfSection: string;
  videoRefs: string[];
  estimatedMinutes: number;
  objectives: string[];
  prerequisites: string[];
  simpleExplanation: {
    paragraphs: string[];
    analogy?: string;
    keyTerms: { term: string; meaning: string }[];
  };
  syntax: {
    code: string;
    breakdown: { part: string; meaning: string }[];
  };
  visuals: VisualDiagram[];
  examples: WorkedExample[];
  dryRun: DryRunTable;
  commonMistakes: { mistake: string; fix: string }[];
  examNotes: {
    definitions: string[];
    frequentlyTested: string[];
    differences?: { title: string; headers: string[]; rows: string[][] };
  };
  quiz: QuizQuestion[];
  supplementaryNote?: string;
}

export interface SyllabusModule {
  slug: string;
  orderIndex: number;
  title: string;
  shortTitle: string;
  description: string;
  examWeightNote: string;
  topics: TopicLesson[];
}

export interface ProgressiveHint {
  step: 1 | 2 | 3 | 4;
  label: string;
  content: string;
}

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isSample: boolean;
}

export interface ProblemItem {
  slug: string;
  title: string;
  moduleSlug: string;
  topicSlug: string;
  subCategory: string;
  difficulty: DifficultyLevel;
  sourceType: ProblemSourceType;
  sourceLabel: string;
  externalUrl?: string;
  duplicateNote?: string;
  statementVerified: boolean;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraints?: string;
  samples: { input: string; output: string; explanation?: string }[];
  testCases: TestCase[];
  starterCode: string;
  hints: ProgressiveHint[];
  similarSlugs?: string[];
  isSupplementary?: boolean;
}

export interface ProblemSolution {
  problemSlug: string;
  code: string;
  approach: string;
  lineByLine: { lines: string; explanation: string }[];
  algorithm: string[];
  dryRun: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  commonMistakes: string[];
  alternativeApproaches?: string;
}

export type TopicStatus = "not_started" | "in_progress" | "completed";
export type ProblemStatus =
  | "not_started"
  | "attempted"
  | "solved"
  | "needs_revision";

export interface TopicProgressRecord {
  topicSlug: string;
  moduleSlug: string;
  status: TopicStatus;
  completedAt?: string;
  updatedAt: string;
}

export interface ProblemProgressRecord {
  problemSlug: string;
  topicSlug: string;
  status: ProblemStatus;
  hintsRevealed: number;
  solutionRevealed: boolean;
  attemptsCount: number;
  successfulSubmissions: number;
  timeSpentSec: number;
  draftCode?: string;
  personalNote?: string;
  lastAttemptedAt?: string;
  updatedAt: string;
}

export interface SubmissionRecord {
  id: string;
  problemSlug: string;
  code: string;
  stdin: string;
  verdict: string;
  stdout: string;
  stderr: string;
  compileOutput: string;
  passedCases: number;
  totalCases: number;
  createdAt: string;
}

export interface NoteRecord {
  id: string;
  title: string;
  topicSlug?: string;
  problemSlug?: string;
  content: string;
  codeSnippet?: string;
  updatedAt: string;
}

export interface BookmarkRecord {
  id: string;
  targetType: "topic" | "problem";
  targetSlug: string;
  title: string;
  topicSlug?: string;
  createdAt: string;
}

export interface QuizAttemptRecord {
  id: string;
  topicSlug: string;
  mode: string;
  score: number;
  totalQuestions: number;
  createdAt: string;
}

export interface MockExamAttemptRecord {
  id: string;
  title: string;
  score: number;
  maxScore: number;
  durationSec: number;
  topicBreakdown: Record<string, { correct: number; total: number }>;
  createdAt: string;
}

export interface StudyProfileRecord {
  studentName: string;
  courseCode: string;
  examDate: string | null;
  currentStreak: number;
  lastActiveDate: string | null;
  completedPlanDays: number[];
}

export interface PersonalStudyState {
  profile: StudyProfileRecord;
  topicProgress: Record<string, TopicProgressRecord>;
  problemProgress: Record<string, ProblemProgressRecord>;
  submissions: SubmissionRecord[];
  notes: NoteRecord[];
  bookmarks: BookmarkRecord[];
  quizAttempts: QuizAttemptRecord[];
  mockExamAttempts: MockExamAttemptRecord[];
}

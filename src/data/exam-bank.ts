import type { QuizQuestion } from "@/types/curriculum";
import { ALL_TOPICS } from "./syllabus";

export interface StudyPlanDay {
  day: number;
  title: string;
  topics: string;
  target: string;
  topicSlugs: string[];
}

export interface CheatSheetGroup {
  title: string;
  items: { label: string; snippet: string; note: string }[];
}

export const STUDY_PLAN_14_DAYS: StudyPlanDay[] = [
  { day: 1, title: "Nested Loop + Patterns", topics: "Sec 1.A", target: "Write 10 patterns by hand", topicSlugs: ["nested-looping"] },
  { day: 2, title: "break, continue, goto", topics: "Sec 1.B–1.D", target: "Solve all Section 1 problems", topicSlugs: ["break-statement", "continue-statement", "goto-statement"] },
  { day: 3, title: "Function Basics + Prototypes", topics: "Sec 2.A, 2.B", target: "Modular helper functions & prototypes", topicSlugs: ["defining-and-accessing-a-function", "function-prototypes"] },
  { day: 4, title: "Arguments + Recursion", topics: "Sec 2.C, 2.D", target: "Factorial, Fibonacci, Tower of Hanoi", topicSlugs: ["passing-arguments-to-a-function", "recursions"] },
  { day: 5, title: "Storage Class + Revision", topics: "Sec 2.E", target: "Memorize storage class table + 5 programs", topicSlugs: ["storage-class"] },
  { day: 6, title: "1D Array + Sort/Search", topics: "Sec 3.A, 3.B", target: "Bubble/Selection sort & binary search", topicSlugs: ["defining-and-processing-an-array", "passing-arrays-to-functions"] },
  { day: 7, title: "2D Array (Matrices)", topics: "Sec 3.C", target: "Transpose & matrix multiplication", topicSlugs: ["multidimensional-array"] },
  { day: 8, title: "String Basics + <string.h>", topics: "Sec 3.D–3.I", target: "Palindrome, frequency, custom strlen/strcpy", topicSlugs: ["string-basics", "string-library-functions", "array-of-strings"] },
  { day: 9, title: "Pointers (Basics to Functions)", topics: "Sec 4.A–4.D", target: "Swap, pointer arithmetic, array-pointer relation", topicSlugs: ["pointer-declarations", "operations-on-pointers", "pointers-and-arrays", "pointers-and-functions"] },
  { day: 10, title: "Dynamic Memory Allocation", topics: "Sec 4.E", target: "malloc/calloc/realloc/free 4-step pattern", topicSlugs: ["dynamic-memory-allocation"] },
  { day: 11, title: "Structures + Union", topics: "Sec 4.F–4.I, 4.K", target: "Array of structs sort & struct vs union", topicSlugs: ["defining-a-structure", "processing-a-structure", "structure-and-pointers", "union"] },
  { day: 12, title: "Self-Referential Struct (Linked List)", topics: "Sec 4.J", target: "Insert, traverse, delete & reverse", topicSlugs: ["self-referential-structure"] },
  { day: 13, title: "File Handling + Bitwise + Bit Fields", topics: "Sec 5.A–5.D", target: "File modes table + bitmasks", topicSlugs: ["opening-and-closing-a-file", "processing-a-file", "bitwise-operations", "bit-fields"] },
  { day: 14, title: "Enum, CLI, Headers, Macros + Full Mock", topics: "Sec 5.E–5.I + Sec 6", target: "Complete Mock Semester-End Exam", topicSlugs: ["enumerations", "command-line-parameters", "header-files-preprocessors-and-macros"] },
];

export const TOP_10_EXAM_MISTAKES: { id: number; mistake: string; fix: string }[] = [
  { id: 1, mistake: "Forgetting `&` in `scanf(\"%d\", x)` (except strings).", fix: "Always pass `&x` for scalar variables; omit `&` only for char array strings." },
  { id: 2, mistake: "Forgetting `'\\0'` when building strings manually.", fix: "Always append `out[k] = '\\0';` after the character copy loop." },
  { id: 3, mistake: "Array out-of-bounds access (`a[n]` or `a[-1]`).", fix: "Valid indices for size `n` are strictly `0` to `n - 1`." },
  { id: 4, mistake: "Confusing assignment `=` with comparison `==`.", fix: "Use `==` inside `if`/`while` conditions." },
  { id: 5, mistake: "Missing base case in recursive functions.", fix: "Always write `if (base_condition) return ...;` first to prevent stack overflow." },
  { id: 6, mistake: "Using `malloc` without NULL check or forgetting `free()`.", fix: "Check `if (p == NULL)` and call `free(p); p = NULL;`." },
  { id: 7, mistake: "Using `FILE *fp` without checking `if (fp == NULL)`.", fix: "Always guard `fopen` before reading/writing and call `fclose(fp)`." },
  { id: 8, mistake: "Omitting parentheses in macros (`#define SQ(x) x*x`).", fix: "Wrap every parameter and outer expression: `#define SQ(x) ((x) * (x))`." },
  { id: 9, mistake: "Assigning struct string members with `=` (`s.name = \"Ali\"`).", fix: "Use `strcpy(s.name, \"Ali\");`." },
  { id: 10, mistake: "Expecting floating-point output from integer division (`3 / 2`).", fix: "Cast one operand to `double`: `(double)a / b` or use `3.0 / 2`." },
];

export const C_CHEAT_SHEET: CheatSheetGroup[] = [
  {
    title: "Loops & Jump Statements",
    items: [
      { label: "Pyramid Row Formula", snippet: "spaces: n - i   |   stars: 2*i - 1", note: "1-indexed row i" },
      { label: "break vs continue", snippet: "break -> exits nearest loop/switch\ncontinue -> skips current iteration", note: "In while loops, update counter before continue!" },
      { label: "goto Cleanup", snippet: "if (err) goto cleanup;\n...\ncleanup: free(p);", note: "Same function only; never jump past a VLA" },
    ],
  },
  {
    title: "Functions & Storage Classes",
    items: [
      { label: "Prototype", snippet: "int add(int a, int b);", note: "Semicolon required above main()" },
      { label: "Pass by Address", snippet: "void swap(int *a, int *b) { int t=*a; *a=*b; *b=t; }", note: "Call: swap(&x, &y);" },
      { label: "Static Local", snippet: "static int cnt = 0; cnt++;", note: "Initialized once, retains value in data segment" },
    ],
  },
  {
    title: "Arrays & Strings",
    items: [
      { label: "2D Array Parameter", snippet: "void f(int m[][3], int rows)", note: "Column size must be specified" },
      { label: "Safe Line Input", snippet: "fgets(s, sizeof(s), stdin);", note: "Reads spaces; strip trailing '\\n' if needed" },
      { label: "Swap Strings (2D char)", snippet: "strcpy(tmp, a[i]); strcpy(a[i], a[j]); strcpy(a[j], tmp);", note: "Cannot use `=` on char arrays" },
    ],
  },
  {
    title: "Pointers, Heap & Structs",
    items: [
      { label: "4-Step Heap Pattern", snippet: "int *p = malloc(n * sizeof(int));\nif (!p) return 1;\n/* use p */\nfree(p); p = NULL;", note: "Use `tmp = realloc(p, ...)` when resizing" },
      { label: "Struct Pointer Access", snippet: "ptr->marks   // same as (*ptr).marks", note: "Use `.` for struct values, `->` for pointers" },
      { label: "Linked List Reverse", snippet: "next = cur->next; cur->next = prev; prev = cur; cur = next;", note: "Return `prev` as new head" },
    ],
  },
  {
    title: "Files, Bitwise & Macros",
    items: [
      { label: "EOF Char Loop", snippet: "int c; while ((c = fgetc(fp)) != EOF) { ... }", note: "`c` MUST be `int`, not `char`" },
      { label: "Bit Operations", snippet: "Set: n |= (1u<<k) | Clear: n &= ~(1u<<k)\nToggle: n ^= (1u<<k) | Check: (n>>k)&1u", note: "Power of 2: `n > 0 && (n & (n - 1)) == 0`" },
      { label: "Include Guard", snippet: "#ifndef H_FILE\n#define H_FILE\n...\n#endif", note: "Prevents double-inclusion errors" },
    ],
  },
];

// Additional exam-bank questions supplementing the topic quizzes (clearly marked isSupplementary: true)
const EXTRA_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: "exam-out-1",
    topicSlug: "operations-on-pointers",
    type: "output_prediction",
    prompt: "What does this pointer code print?",
    codeSnippet: `int a[] = {10, 20, 30, 40};
int *p = a + 1;
printf("%d %d", *p, *(p + 2));`,
    options: ["10 30", "20 40", "20 30", "10 40"],
    correctIndex: 1,
    explanation: "`p = a + 1` points to `a[1]` (20), and `*(p + 2)` accesses `a[3]` (40).",
    isSupplementary: true,
  },
  {
    id: "exam-dbg-1",
    topicSlug: "processing-a-file",
    type: "debugging",
    prompt: "Find the bug in this file-reading snippet:",
    codeSnippet: `FILE *fp = fopen("data.txt", "r");
char c;
while ((c = fgetc(fp)) != EOF) {
    putchar(c);
}`,
    options: [
      "\"r\" mode is invalid for text files",
      "Two issues: missing `fp == NULL` check, and `c` must be `int` (not `char`) to hold `EOF`",
      "putchar cannot print chars from files",
      "fgetc takes 2 arguments",
    ],
    correctIndex: 1,
    explanation: "Always check `fp == NULL` and store `fgetc` in `int c` so `EOF` (-1) is never confused with a valid byte.",
  },
  {
    id: "exam-out-2",
    topicSlug: "header-files-preprocessors-and-macros",
    type: "output_prediction",
    prompt: "What is printed by this macro program?",
    codeSnippet: `#define CUBE(x) ((x) * (x) * (x))
int main(void) {
    printf("%d", CUBE(1 + 2));
}`,
    options: ["9", "27", "7", "11"],
    correctIndex: 1,
    explanation: "Because `x` is parenthesized inside `((x) * (x) * (x))`, `CUBE(1 + 2)` expands to `((1 + 2) * (1 + 2) * (1 + 2)) = 27`.",
  },
  {
    id: "exam-mcq-3",
    topicSlug: "union",
    type: "conceptual",
    prompt: "Which statement accurately describes the key difference between `struct` and `union`?",
    options: [
      "struct members share memory; union members have separate memory",
      "struct members each have separate memory; union members share the same memory",
      "union can contain functions; struct cannot",
      "struct cannot be passed to functions",
    ],
    correctIndex: 1,
    explanation: "In a `struct`, size is the sum of members (+ padding); in a `union`, all members overlap at offset 0.",
  },
  {
    id: "exam-out-3",
    topicSlug: "recursions",
    type: "output_prediction",
    prompt: "What does `mystery(4)` return?",
    codeSnippet: `int mystery(int n) {
    if (n <= 1) return 1;
    return n + mystery(n - 2);
}`,
    options: ["10", "7", "6", "5"],
    correctIndex: 1,
    explanation: "`mystery(4) = 4 + mystery(2) = 4 + (2 + mystery(0)) = 4 + 2 + 1 = 7`.",
    isSupplementary: true,
  },
];

export const ALL_EXAM_QUESTIONS: QuizQuestion[] = [
  ...ALL_TOPICS.flatMap((t) => t.quiz),
  ...EXTRA_EXAM_QUESTIONS,
];

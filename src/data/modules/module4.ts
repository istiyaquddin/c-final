import type { SyllabusModule } from "@/types/curriculum";

export const MODULE_4: SyllabusModule = {
  slug: "pointers-and-structures",
  orderIndex: 4,
  title: "Pointers and Structures",
  shortTitle: "Pointers & Structs",
  description:
    "Master memory addresses, pointer arithmetic, dynamic heap allocation, structures, linked lists, and unions.",
  examWeightNote:
    "Guaranteed final-exam topics (PDF Exam Tip): * vs & tracing, pointer swap, array-pointer equivalence, malloc/free 4-step pattern, linked list insert/traverse, struct arrays, and union vs struct.",
  topics: [
    {
      slug: "pointer-declarations",
      moduleSlug: "pointers-and-structures",
      orderIndex: 1,
      title: "Pointer Declarations",
      pdfSection: "PDF Section 4.A",
      videoRefs: ["17. Pointer (Part 1)"],
      estimatedMinutes: 25,
      objectives: [
        "Explain what a pointer stores (a memory address) and how `&` and `*` work.",
        "Distinguish NULL pointers, uninitialized (wild) pointers, dangling pointers, and double pointers (`int **pp`).",
        "Read `const int *p` vs `int *const p` vs `const int *const p` accurately.",
      ],
      prerequisites: ["Variables and data types"],
      simpleExplanation: {
        paragraphs: [
          "Every byte in computer RAM has a unique address (like `0x1000`). A pointer is simply a variable that stores the MEMORY ADDRESS of another variable instead of a normal value.",
          "The `*` symbol has two roles in C: in a declaration (`int *p;`), it means '`p` is a pointer to an int'; in an expression (`*p = 50;`), it is the dereference operator meaning 'go to the address stored in `p` and read/modify that value'.",
          "Always initialize pointers either to `&var` or to `NULL`. An uninitialized pointer holds garbage and is called a wild pointer; a pointer still pointing to freed or returned local memory is a dangling pointer.",
        ],
        analogy:
          "A letter with a house address written on it: the envelope itself is not the house, but following the address takes you straight to the house (where you can inspect or repaint it).",
        keyTerms: [
          { term: "& (Address-of)", meaning: "Returns the memory address of a variable (`&a`)." },
          { term: "* (Dereference)", meaning: "Accesses the value stored at the address inside a pointer (`*p`)." },
          { term: "Wild vs NULL vs Dangling", meaning: "Wild = uninitialized; NULL = safely points to nothing; Dangling = points to freed/expired memory." },
        ],
      },
      syntax: {
        code: `int a = 10;
int *p = &a;        // p stores the address of a
int *pn = NULL;     // safe null pointer
printf("%d", *p);   // 10 (dereference)
*p = 50;            // modifies a to 50!
printf("%p", (void *)p);  // print address with %p`,
        breakdown: [
          { part: "int *p", meaning: "Type (`int`) tells compiler how many bytes `*p` reads/writes (e.g., 4 bytes for int, 1 for char)." },
          { part: "const int *p vs int *const p", meaning: "`const` left of `*` = value is constant; `const` right of `*` = pointer address is constant." },
        ],
      },
      visuals: [
        {
          title: "Pointer & Double Pointer Memory Diagram (PDF 4.A)",
          caption: "a = 10 <-- p (holds &a) <-- pp (holds &p)",
          kind: "memory",
          ascii: `  a (int @ 0x1000)       p (int* @ 0x2000)      pp (int** @ 0x3000)
+------------------+   +------------------+   +-------------------+
|        10        | <-|      0x1000      | <-|       0x2000      |
+------------------+   +------------------+   +-------------------+`,
        },
        {
          title: "3 Forms of const Pointer (Exam Favorite — PDF 4.A P23)",
          caption: "Check which side of `*` the `const` keyword sits on.",
          kind: "comparison",
          headers: ["Declaration", "Can change `*p` (value)?", "Can change `p` (address)?"],
          rows: [
            ["const int *p", "No (*p = 5 is error)", "Yes (p = &b ok)"],
            ["int *const p", "Yes (*p = 5 ok)", "No (p = &b is error)"],
            ["const int *const p", "No", "No"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1-P10. Declare, Dereference, Modify & NULL Check",
          code: `#include <stdio.h>

int main(void)
{
    int a = 10;
    int *pi = &a;
    int *pn = NULL;

    printf("a = %d, *pi = %d\\n", a, *pi);
    *pi = 99;
    printf("a now = %d\\n", a);
    printf("pn is NULL? %d\\n", pn == NULL);
    return 0;
}`,
          expectedOutput: `a = 10, *pi = 10\na now = 99\npn is NULL? 1`,
          whatItDoes: "Reads and modifies `a` indirectly through `pi`, and tests a `NULL` pointer.",
          howItExecutes: "`pi` holds `&a`, so `*pi = 99` writes 99 directly into `a`'s memory location.",
          whyResultProduced: "`pi` and `a` refer to the exact same bytes in RAM.",
          importantLines: ["*pi = 99; updates a without naming a."],
          sourceNote: "PDF Section 4.A (P1-P10)",
        },
        {
          level: "Exam-Oriented",
          title: "P19. Pointer to Pointer (Double Pointer `**pp`) & `(*p)++` Trap",
          code: `#include <stdio.h>

void increment(int *p) { (*p)++; }  // parentheses required! *p++ increments pointer, not value

int main(void)
{
    int a = 10;
    int *p = &a;
    int **pp = &p;

    printf("%d %d %d\\n", a, *p, **pp); // 10 10 10
    **pp = 77;
    increment(p);
    printf("a = %d\\n", a);              // 78
    return 0;
}`,
          expectedOutput: `10 10 10\na = 78`,
          whatItDoes: "Modifies `a` via double pointer `**pp` and safely increments via `(*p)++`.",
          howItExecutes: "`pp` holds `&p`, so `**pp = 77` sets `a = 77`; `(*p)++` increments `a` to 78.",
          whyResultProduced: "Because `++` has higher precedence than `*`, `(*p)++` is mandatory to increment the pointed-to value.",
          importantLines: ["(*p)++ increments *p; *p++ would advance pointer p!"],
          sourceNote: "PDF Section 4.A (P11, P19)",
        },
      ],
      dryRun: {
        title: "Dry Run of Double Pointer Update",
        description: "a=10 at 0x1000, p=&a at 0x2000, pp=&p at 0x3000.",
        columns: ["Expression", "Evaluates To", "Meaning"],
        rows: [
          ["p", "0x1000", "Address of a"],
          ["*p", "10", "Value at 0x1000 (a)"],
          ["*pp", "0x1000", "Value at 0x2000 (p)"],
          ["**pp = 77", "a becomes 77", "Follows pp -> p -> a"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Writing `*p++` when you meant `(*p)++`.",
          fix: "Wrap `*p` in parentheses `(*p)++` to increment the value, not the pointer.",
        },
        {
          mistake: "Returning the address of a local variable (`int x = 10; return &x;`).",
          fix: "Local variables vanish on return, creating a dangling pointer; allocate with `malloc` or pass an output pointer.",
        },
      ],
      examNotes: {
        definitions: ["Wild pointer, NULL pointer, Dangling pointer, Double pointer (`**`)."],
        frequentlyTested: ["`const` pointer table, `(*p)++` vs `*p++` output tracing, and `**pp` tracing."],
      },
      quiz: [
        {
          id: "q-4-1-1",
          topicSlug: "pointer-declarations",
          type: "mcq",
          prompt: "Which declaration makes the pointed-to value read-only while allowing the pointer to point elsewhere?",
          options: ["int *const p", "const int *p", "const int *const p", "int const *const p"],
          correctIndex: 1,
          explanation: "`const` before `*` locks `*p` (the value); `p` itself can still be reassigned.",
        },
        {
          id: "q-4-1-2",
          topicSlug: "pointer-declarations",
          type: "output_prediction",
          prompt: "What is printed?",
          codeSnippet: `int x = 5, *p = &x;
(*p)++;
printf("%d", x);`,
          options: ["5", "6", "Address of x", "Undefined"],
          correctIndex: 1,
          explanation: "`(*p)++` dereferences `p` first, then increments `x` from 5 to 6.",
        },
      ],
    },
    {
      slug: "operations-on-pointers",
      moduleSlug: "pointers-and-structures",
      orderIndex: 2,
      title: "Operations on Pointers",
      pdfSection: "PDF Section 4.B",
      videoRefs: ["17. Pointer (Part 1)"],
      estimatedMinutes: 20,
      objectives: [
        "Apply pointer scaling rules (`p + 1` adds `sizeof(*p)` bytes, not 1 byte).",
        "Traverse and reverse arrays/strings using pointer arithmetic (`p++`, `p--`, `q - p`, `lo < hi`).",
        "Identify illegal pointer operations (adding two pointers, subtracting unrelated pointers).",
      ],
      prerequisites: ["Pointer Declarations", "1D Arrays"],
      simpleExplanation: {
        paragraphs: [
          "C allows a specific set of arithmetic operations on pointers: `p + n`, `p - n`, `p++`, `p--`, `q - p` (difference between two pointers in the same array), and relational comparisons (`<`, `<=`, `==`).",
          "Magic scaling rule: `p + 1` does NOT add 1 byte to the address—it adds `1 * sizeof(data_type)` bytes! For `int *p` (4-byte ints), `p + 1` jumps forward 4 bytes to the next `int`.",
          "Subtracting two pointers into the same array (`q - p`) gives the number of ELEMENTS between them—not bytes! Comparing or subtracting pointers to unrelated variables is undefined behavior.",
        ],
        keyTerms: [
          { term: "Pointer Scaling", meaning: "`p + k` advances by `k * sizeof(*p)` bytes." },
          { term: "Pointer Difference (q - p)", meaning: "Returns `ptrdiff_t` element count between two pointers in the same array." },
        ],
      },
      syntax: {
        code: `int a[4] = {10, 20, 30, 40};
int *p = a, *q = &a[3];
*(p + 2)      // 30 (equals a[2])
q - p         // 3 elements (NOT 12 bytes!)
p < q         // 1 (true, within same array)`,
        breakdown: [
          { part: "p++", meaning: "Moves p to the next element (`+ sizeof(int)` bytes)." },
          { part: "q - p", meaning: "Number of elements separating p and q." },
        ],
      },
      visuals: [
        {
          title: "Pointer Arithmetic Byte Addresses (PDF 4.B)",
          caption: "Each `int` takes 4 bytes; `p + 1` moves from 1000 to 1004.",
          kind: "memory",
          ascii: `address:   1000    1004    1008    1012
value:   [  10  ][  20  ][  30  ][  40  ]
            ^p     ^p+1    ^p+2    ^p+3`,
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Array Traversal, Pointer Difference & Comparison",
          code: `#include <stdio.h>

int main(void)
{
    int a[5] = {10, 20, 30, 40, 50};
    int *p = a, *q = &a[4];

    printf("First=%d Next=%d\\n", *p, *(p + 1)); // 10 20
    for (p = a; p < a + 5; p++) printf("%d ", *p);
    printf("\\nq - a = %ld elements\\n", (long)(q - a)); // 4
    return 0;
}`,
          expectedOutput: `First=10 Next=20\n10 20 30 40 50 \nq - a = 4 elements`,
          whatItDoes: "Walks an array using `p++` and computes element distance `q - a`.",
          howItExecutes: "`p` starts at `a` and increments by 4 bytes per step until `a + 5`.",
          whyResultProduced: "`a + 5` is the valid one-past-the-end sentinel pointer.",
          importantLines: ["for (p = a; p < a + 5; p++)"],
          sourceNote: "PDF Section 4.B",
        },
        {
          level: "Exam-Oriented",
          title: "P13/P14. String Length & Reverse via Pointers Only",
          code: `#include <stdio.h>

int len(const char *s)
{
    const char *start = s;
    while (*s) s++;
    return (int)(s - start); // pointer difference = length
}

void reverse(char *s)
{
    char *lo = s, *hi = s + len(s) - 1, t;
    while (lo < hi) { t = *lo; *lo++ = *hi; *hi-- = t; }
}

int main(void)
{
    char s[] = "pointer";
    printf("len=%d ", len(s));
    reverse(s);
    printf("rev=%s\\n", s);
    return 0;
}`,
          expectedOutput: "len=7 rev=retniop",
          whatItDoes: "Computes string length with `s - start` and reverses in place using two pointers.",
          howItExecutes: "`lo` moves forward and `hi` moves backward while `lo < hi`.",
          whyResultProduced: "Combines pointer dereferencing, increment/decrement, and difference cleanly.",
          importantLines: ["return (int)(s - start);"],
          sourceNote: "PDF Section 4.B (P13/P14)",
        },
      ],
      dryRun: {
        title: "Dry Run of len(\"cat\")",
        description: "start = 0x100 ('c').",
        columns: ["Step", "s address", "*s", "Action"],
        rows: [
          ["1", "0x100", "'c'", "s++ -> 0x101"],
          ["2", "0x101", "'a'", "s++ -> 0x102"],
          ["3", "0x102", "'t'", "s++ -> 0x103"],
          ["4", "0x103", "'\\0'", "Loop stops; s - start = 0x103 - 0x100 = 3"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Trying to add two pointers (`p + q`) or multiply pointers.",
          fix: "Only `pointer +/- integer` and `pointer - pointer` (same array) are legal in C.",
        },
        {
          mistake: "Subtracting pointers belonging to two separate arrays.",
          fix: "Pointer subtraction and `<` comparison are valid only within the same array.",
        },
      ],
      examNotes: {
        definitions: ["Pointer scaling: `p + k` adds `k * sizeof(*p)` bytes."],
        frequentlyTested: ["If `p` is at `1000` (`int *p`, 4-byte int), what is `p + 3`? (`1012`)."],
      },
      quiz: [
        {
          id: "q-4-2-1",
          topicSlug: "operations-on-pointers",
          type: "mcq",
          prompt: "Suppose `int *p` holds address `1000` and `sizeof(int) == 4`. What address does `p + 3` hold?",
          options: ["1003", "1004", "1012", "1016"],
          correctIndex: 2,
          explanation: "Pointer addition scales by `sizeof(int)`: `1000 + 3 * 4 = 1012`.",
        },
      ],
    },
    {
      slug: "pointers-and-arrays",
      moduleSlug: "pointers-and-structures",
      orderIndex: 3,
      title: "Pointers and Arrays",
      pdfSection: "PDF Section 4.C",
      videoRefs: ["17. Pointer (Part 1)"],
      estimatedMinutes: 25,
      objectives: [
        "Explain the equivalence `a[i] == *(a + i)` and `&a[i] == a + i`.",
        "Contrast an array name `int a[5]` vs a pointer variable `int *p` (assignability and `sizeof`).",
        "Distinguish `int *p`, `int (*p)[5]` (pointer to array), and `int *p[5]` (array of pointers), plus 2D traversal `*(*(m + i) + j)`.",
      ],
      prerequisites: ["Operations on Pointers", "Multidimensional Array"],
      simpleExplanation: {
        paragraphs: [
          "In C, an array name `a` evaluates to the address of its first element (`&a[0]`). That is why `a[i]` is literally syntactic sugar for `*(a + i)`.",
          "However, an array is NOT a modifiable pointer variable! You can write `p++` or `p = b;` on a pointer variable `int *p`, but `a++` or `a = b;` on `int a[5]` is a compile error. Also `sizeof(a)` is the whole array (20 bytes), while `sizeof(p)` is just the pointer size (8 bytes on 64-bit).",
          "Operator precedence trick: `[]` binds tighter than `*`. So `int *p[5]` is an ARRAY of 5 int pointers (useful for string lists!), whereas `int (*p)[5]` uses parentheses to make `p` a POINTER to a 5-int array (used for 2D matrices).",
        ],
        keyTerms: [
          { term: "int *p[5]", meaning: "Array of 5 pointers to int (e.g. `const char *names[]`)." },
          { term: "int (*p)[5]", meaning: "Pointer to an entire array of 5 ints (used when passing 2D arrays)." },
        ],
      },
      syntax: {
        code: `a[i] == *(a + i) == *(i + a) == i[a]
&a[i] == a + i
m[i][j] == *(*(m + i) + j)   // 2D pointer dereference`,
        breakdown: [
          { part: "*(*(m + i) + j)", meaning: "`m + i` selects row `i`, `*(m + i)` gives row's first element pointer, `+ j` selects column `j`." },
        ],
      },
      visuals: [
        {
          title: "Array vs Pointer Variable (PDF 4.C P12 — Exam Classic)",
          caption: "Key differences tested in theory questions.",
          kind: "comparison",
          headers: ["Property", "Array `int a[5]`", "Pointer `int *p`"],
          rows: [
            ["What it is", "Fixed named memory block", "Variable holding an address"],
            ["Can reassign / ++?", "No (`a++` is error)", "Yes (`p++` allowed)"],
            ["sizeof (64-bit)", "20 bytes (5 * 4)", "8 bytes (pointer size)"],
            ["Memory allocation", "Allocated automatically", "Must point to existing data or `malloc`"],
          ],
        },
        {
          title: "3 Declarations Compared (PDF 4.C P17 — Exam Classic)",
          caption: "`[]` has higher precedence than `*`.",
          kind: "comparison",
          headers: ["Declaration", "Meaning"],
          rows: [
            ["int *p", "Pointer to a single int"],
            ["int (*p)[5]", "Pointer to an array of 5 ints"],
            ["int *p[5]", "Array of 5 int pointers"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Copy Array via Pointers & Compare sizeof",
          code: `#include <stdio.h>

int main(void)
{
    int a[5] = {10, 20, 30, 40, 50}, b[5], i, *p = a;
    for (i = 0; i < 5; i++) *(b + i) = *(p + i);
    for (i = 0; i < 5; i++) printf("%d ", *(b + i));
    printf("\\nsizeof(a)=%zu sizeof(p)=%zu\\n", sizeof(a), sizeof(p));
    return 0;
}`,
          expectedOutput: `10 20 30 40 50 \nsizeof(a)=20 sizeof(p)=8 (on 64-bit)`,
          whatItDoes: "Copies `a` into `b` using pointer notation and prints `sizeof` difference.",
          howItExecutes: "`*(b + i) = *(p + i)` is equivalent to `b[i] = p[i]`.",
          whyResultProduced: "`a` has array type `int[5]`, whereas `p` has pointer type `int*`.",
          importantLines: ["sizeof(a) vs sizeof(p)"],
          sourceNote: "PDF Section 4.C",
        },
        {
          level: "Exam-Oriented",
          title: "P18. 2D Matrix Addition via Pointer-to-Array",
          code: `#include <stdio.h>

void addMat(int (*a)[3], int (*b)[3], int (*c)[3], int rows)
{
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < 3; j++)
            *(*(c + i) + j) = *(*(a + i) + j) + *(*(b + i) + j);
}

int main(void)
{
    int a[2][3] = {{1,2,3},{4,5,6}}, b[2][3] = {{6,5,4},{3,2,1}}, c[2][3];
    addMat(a, b, c, 2);
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", c[i][j]);
        printf("\\n");
    }
    return 0;
}`,
          expectedOutput: `7 7 7 \n7 7 7 `,
          whatItDoes: "Passes 2D matrices using `int (*a)[3]` and adds elements with `*(*(a + i) + j)`.",
          howItExecutes: "Each row `i` is a 3-int array; `*(c + i) + j` points to `c[i][j]`.",
          whyResultProduced: "Demonstrates exact equivalence between `m[i][j]` and `*(*(m + i) + j)`.",
          importantLines: ["int (*a)[3] is equivalent to int a[][3] in parameters."],
          sourceNote: "PDF Section 4.C (P18)",
        },
      ],
      dryRun: {
        title: "Evaluating *(*(m + 1) + 2) on m[2][3] = {{1,2,3},{4,5,6}}",
        description: "Each row is 3 ints = 12 bytes.",
        columns: ["Expression", "Step", "Value"],
        rows: [
          ["m + 1", "Advance 1 row (3 ints)", "Address of row 1 ({4,5,6})"],
          ["*(m + 1)", "Decay row 1 to int*", "Address of m[1][0] (4)"],
          ["*(m + 1) + 2", "Advance 2 ints", "Address of m[1][2] (6)"],
          ["*(*(m + 1) + 2)", "Dereference", "6"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Writing `a++` on an array `int a[5]`.",
          fix: "Create a pointer `int *p = a;` and increment `p++` instead.",
        },
        {
          mistake: "Confusing `int *p[5]` with `int (*p)[5]`.",
          fix: "Remember `[]` binds before `*`—parentheses around `(*p)` are required for pointer-to-array.",
        },
      ],
      examNotes: {
        definitions: ["`a[i]` is defined by the C standard as `*(a + i)`."],
        frequentlyTested: ["Array vs Pointer table, `int *p[5]` vs `int (*p)[5]`, and `*(*(m+i)+j)` output tracing."],
      },
      quiz: [
        {
          id: "q-4-3-1",
          topicSlug: "pointers-and-arrays",
          type: "mcq",
          prompt: "What is `int (*p)[5];`?",
          options: [
            "An array of 5 int pointers",
            "A pointer to an array of 5 ints",
            "A function returning 5 ints",
            "A 2D array of size 5",
          ],
          correctIndex: 1,
          explanation: "Parentheses bind `*` to `p` first: `p` is a pointer to `int[5]`.",
        },
      ],
    },
    {
      slug: "pointers-and-functions",
      moduleSlug: "pointers-and-structures",
      orderIndex: 4,
      title: "Pointers and Functions",
      pdfSection: "PDF Section 4.D",
      videoRefs: ["Returning multiple values from a function (lecture video)"],
      estimatedMinutes: 25,
      objectives: [
        "Pass pointers (and double pointers `int **`) to functions to mutate caller variables or swap pointers.",
        "Return heap-allocated arrays safely from functions (never local stack addresses).",
        "Declare and use function pointers (`int (*op)(int, int)`) and callback/dispatch tables.",
      ],
      prerequisites: ["Pointer Declarations", "Passing Arguments to a Function"],
      simpleExplanation: {
        paragraphs: [
          "Passing a pointer to a function gives it direct write access to the caller's variable (`minMax(a, n, &mn, &mx)` returns multiple values at once).",
          "If you want a function to change WHERE a caller's pointer points (`swapPtr(&p, &q)`), you must pass the pointer's address (`int **`).",
          "Functions also live at memory addresses! A function pointer (`int (*op)(int, int)`) lets you store a function in a variable or dispatch table and decide which function to call at runtime.",
        ],
        keyTerms: [
          { term: "Output Parameter", meaning: "Pointer parameter used to write results back to caller (`*min`, `*max`)." },
          { term: "Function Pointer", meaning: "Pointer storing a function's entry address: `return_type (*name)(param_types);`." },
        ],
      },
      syntax: {
        code: `void minMax(int a[], int n, int *min, int *max);   // multiple outputs
void swapPtr(int **a, int **b);                    // swap two pointers
int (*op)(int, int) = add;                         // function pointer
int res = op(6, 3);                                // calls add(6, 3)`,
        breakdown: [
          { part: "int (*op)(int, int)", meaning: "Parentheses around `(*op)` distinguish a function pointer from a function returning `int*` (`int *op(int, int)`)." },
        ],
      },
      visuals: [
        {
          title: "Function Returning Heap vs Local Pointer (PDF 4.D)",
          caption: "Returning `&localVar` is a dangling pointer bug; returning `malloc(...)` is valid.",
          kind: "comparison",
          headers: ["Return Pattern", "Valid?", "Why"],
          rows: [
            ["int *bad() { int x = 5; return &x; }", "NO (Dangling!)", "x is destroyed when bad() returns"],
            ["int *makeArray(int n) { return malloc(...); }", "YES", "Heap memory persists until free()"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1-P5. minMax Returning Multiple Values via Pointers",
          code: `#include <stdio.h>

void minMax(int a[], int n, int *min, int *max)
{
    *min = *max = a[0];
    for (int i = 1; i < n; i++)
    {
        if (a[i] < *min) *min = a[i];
        if (a[i] > *max) *max = a[i];
    }
}

int main(void)
{
    int a[] = {5, 2, 9, 1, 7}, mn, mx;
    minMax(a, 5, &mn, &mx);
    printf("min=%d max=%d\\n", mn, mx);
    return 0;
}`,
          expectedOutput: "min=1 max=9",
          whatItDoes: "Computes both minimum and maximum in one pass using pointer output parameters.",
          howItExecutes: "Passes `&mn` and `&mx` so `minMax` writes directly into `mn` and `mx`.",
          whyResultProduced: "Avoids scanning the array twice or wrapping results in a struct.",
          importantLines: ["minMax(a, 5, &mn, &mx);"],
          sourceNote: "PDF Section 4.D (P1-P5)",
        },
        {
          level: "Exam-Oriented",
          title: "P14/P15. Function Pointer & Dispatch Table",
          code: `#include <stdio.h>

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }

int main(void)
{
    int (*op)(int, int) = add;
    int (*table[3])(int, int) = {add, sub, mul};

    printf("%d ", op(6, 3));        // 9
    op = mul;
    printf("%d ", op(6, 3));        // 18
    printf("%d\\n", table[1](10, 4)); // 6 (sub)
    return 0;
}`,
          expectedOutput: "9 18 6",
          whatItDoes: "Calls functions dynamically through a function pointer and a function pointer array.",
          howItExecutes: "Assigns `add` then `mul` to `op`, and indexes `table[1]` to call `sub`.",
          whyResultProduced: "Function names decay to function addresses, enabling runtime selection without switch-case.",
          importantLines: ["int (*table[3])(int, int) = {add, sub, mul};"],
          sourceNote: "PDF Section 4.D (P14/P15)",
        },
      ],
      dryRun: {
        title: "Dry Run of swapPtr(&p, &q)",
        description: "p points to x=1, q points to y=2.",
        columns: ["Step", "*a (p)", "*b (q)", "*p", "*q"],
        rows: [
          ["Initial", "&x", "&y", "1", "2"],
          ["int *t = *a; *a = *b; *b = t;", "&y", "&x", "2", "1"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Returning `&local_variable` from a function.",
          fix: "Return heap memory from `malloc` or modify a caller-owned buffer passed via pointer.",
        },
        {
          mistake: "Omitting parentheses in `int (*op)(int, int)` (writing `int *op(int, int)` instead).",
          fix: "Without parentheses, `int *op(...)` declares a function returning `int*`, not a function pointer.",
        },
      ],
      examNotes: {
        definitions: ["Function pointer: variable holding the memory address of executable function code."],
        frequentlyTested: ["Returning multiple values with pointers, swapping two pointers with `**`, and `int (*fp)(int,int)` syntax."],
      },
      quiz: [
        {
          id: "q-4-4-1",
          topicSlug: "pointers-and-functions",
          type: "mcq",
          prompt: "Which declaration is a pointer to a function taking two `int`s and returning `int`?",
          options: [
            "int *f(int, int);",
            "int (*f)(int, int);",
            "int *(f)(int, int);",
            "func *int f(int, int);",
          ],
          correctIndex: 1,
          explanation: "Parentheses bind `*` to `f` before the parameter list `(int, int)`.",
        },
      ],
    },
    {
      slug: "dynamic-memory-allocation",
      moduleSlug: "pointers-and-structures",
      orderIndex: 5,
      title: "Dynamic Memory Allocation",
      pdfSection: "PDF Section 4.E",
      videoRefs: ["Pointer (Part 2) - dynamic arrays (lecture video)"],
      estimatedMinutes: 30,
      objectives: [
        "Allocate, zero-initialize, resize, and release heap memory with `malloc`, `calloc`, `realloc`, and `free` (`<stdlib.h>`).",
        "Follow the 4-step safety pattern: allocate -> NULL check -> use -> free (and set `= NULL`).",
        "Use a temporary pointer `tmp` with `realloc` to prevent memory leaks, and avoid double-free / use-after-free.",
      ],
      prerequisites: ["Pointers and Arrays"],
      simpleExplanation: {
        paragraphs: [
          "Normal arrays like `int a[100]` have a fixed size decided at compile time. When you only know the needed size at runtime (from user input `n`), you allocate memory from the HEAP using `<stdlib.h>` functions.",
          "`malloc(bytes)` allocates raw memory (garbage values); `calloc(n, size)` allocates `n` items initialized to `0`; `realloc(p, newBytes)` resizes an existing block; `free(p)` returns the memory when done.",
          "Always follow the 5 rules from the PDF: (1) check `if (p == NULL)` after `malloc`/`calloc`, (2) never use memory after `free(p)`, (3) call `free(p)` once only, (4) assign `realloc` to `tmp` first (`tmp = realloc(p, ...)`), and (5) set `p = NULL;` after freeing.",
        ],
        keyTerms: [
          { term: "Memory Leak", meaning: "Allocating with `malloc`/`calloc` and forgetting to `free` (or losing the pointer on failed `realloc`)." },
          { term: "Double Free / Use-After-Free", meaning: "Calling `free(p)` twice or reading `*p` after `free(p)` — both cause undefined behavior/crashes." },
        ],
      },
      syntax: {
        code: `#include <stdlib.h>

int *p = malloc(n * sizeof(int));   // 1. allocate
if (p == NULL) { return 1; }        // 2. NULL check
// use p[0] .. p[n-1]               // 3. use
free(p);                            // 4. release
p = NULL;                           // 5. prevent dangling pointer`,
        breakdown: [
          { part: "n * sizeof(int)", meaning: "Always multiply element count by `sizeof(type)` so code is portable across 32/64-bit." },
          { part: "tmp = realloc(a, ...)", meaning: "If `realloc` returns NULL, `a` still holds the old valid pointer so you don't leak it." },
        ],
      },
      visuals: [
        {
          title: "malloc vs calloc (PDF 4.E P17 — Exam Table)",
          caption: "Memorize arguments, initial value, and speed.",
          kind: "comparison",
          headers: ["Feature", "malloc(size)", "calloc(n, size)"],
          rows: [
            ["Arguments", "1 argument (total bytes)", "2 arguments (count, element size)"],
            ["Initial Values", "Garbage (uninitialized)", "All bytes zeroed (0)"],
            ["Speed", "Slightly faster", "Slightly slower (zero-fills memory)"],
          ],
        },
        {
          title: "Common Heap Errors (PDF 4.E P24-P26)",
          caption: "Exam debugging favorites.",
          kind: "comparison",
          headers: ["Error", "Cause", "Fix"],
          rows: [
            ["Memory leak", "Forgot `free(p)` or `p = realloc(p, ...)` failed", "Always `free(p)` and use `tmp` for `realloc`"],
            ["Double free", "Calling `free(p)` twice on same block", "Set `p = NULL;` right after `free(p)`"],
            ["Use after free", "Dereferencing `p` after `free(p)`", "Never touch `p` after `free(p)`"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1-P8. Dynamic Array Sum & Average with NULL Check and free()",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int n = 4, i, sum = 0;
    int *a = malloc(n * sizeof(int));
    if (a == NULL) { printf("Allocation failed\\n"); return 1; }

    for (i = 0; i < n; i++) a[i] = (i + 1) * 10;
    for (i = 0; i < n; i++) sum += a[i];

    printf("Sum=%d Avg=%.2f\\n", sum, (double)sum / n);
    free(a);
    a = NULL;
    return 0;
}`,
          expectedOutput: "Sum=100 Avg=25.00",
          whatItDoes: "Allocates `n` ints on the heap, computes sum/average, and frees memory.",
          howItExecutes: "Checks `a == NULL`, treats `a` identically to an array via `a[i]`, then calls `free(a)`.",
          whyResultProduced: "Heap memory stays valid across the function until `free(a)` runs.",
          importantLines: ["if (a == NULL) return 1;", "free(a); a = NULL;"],
          sourceNote: "PDF Section 4.E (P1-P8)",
        },
        {
          level: "Exam-Oriented",
          title: "P11 & P15. Safe realloc() and Dynamic 2D Matrix (`int **mat`)",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int r = 2, c = 3, i, j;
    int **mat = malloc(r * sizeof(int *));
    if (mat == NULL) return 1;
    for (i = 0; i < r; i++) {
        mat[i] = calloc(c, sizeof(int));
        if (mat[i] == NULL) return 1;
    }

    mat[1][2] = 42;
    for (i = 0; i < r; i++) {
        for (j = 0; j < c; j++) printf("%3d", mat[i][j]);
        printf("\\n");
    }

    for (i = 0; i < r; i++) free(mat[i]); // free rows FIRST
    free(mat);                            // then free row-pointer array
    return 0;
}`,
          expectedOutput: `  0  0  0\n  0  0 42`,
          whatItDoes: "Allocates a dynamic `r x c` 2D matrix on the heap and frees it in reverse order.",
          howItExecutes: "Allocates `r` row pointers, then `c` zeroed ints per row; frees each `mat[i]` before freeing `mat`.",
          whyResultProduced: "Freeing `mat` before `mat[i]` would lose the row pointers and leak every row.",
          importantLines: ["for (i = 0; i < r; i++) free(mat[i]); free(mat);"],
          sourceNote: "PDF Section 4.E (P15/P27)",
        },
      ],
      dryRun: {
        title: "Safe realloc() Trace (PDF 4.E P11)",
        description: "Growing from 3 ints to 6 ints without risking leaks.",
        columns: ["Step", "a", "tmp", "Outcome"],
        rows: [
          ["1", "malloc(12) -> 0x500", "—", "a[0..2] = 1, 2, 3"],
          ["2", "0x500", "realloc(a, 24)", "If tmp == NULL -> free(a) safely; else tmp = 0x600"],
          ["3", "a = tmp (0x600)", "0x600", "Old 1, 2, 3 preserved; a[3..5] ready to write"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Writing `a = realloc(a, newSize);` directly without a `tmp` pointer.",
          fix: "Assign to `tmp` first; if `tmp == NULL`, you still have `a` to clean up.",
        },
        {
          mistake: "Forgetting `+ 1` for `'\\0'` in `malloc(strlen(src) + 1)` for dynamic strings.",
          fix: "Always add `+ 1` byte for the null terminator.",
        },
      ],
      examNotes: {
        definitions: ["Heap allocation (`malloc`, `calloc`, `realloc`, `free`) in `<stdlib.h>`."],
        frequentlyTested: ["`malloc` vs `calloc` table, 4-step pattern, memory leak / double free / use-after-free identification."],
      },
      quiz: [
        {
          id: "q-4-5-1",
          topicSlug: "dynamic-memory-allocation",
          type: "mcq",
          prompt: "Which function allocates heap memory and initializes every byte to 0?",
          options: ["malloc", "calloc", "realloc", "memset"],
          correctIndex: 1,
          explanation: "`calloc(n, size)` allocates `n * size` bytes and zero-initializes all bits.",
        },
        {
          id: "q-4-5-2",
          topicSlug: "dynamic-memory-allocation",
          type: "debugging",
          prompt: "What bug occurs in: `int *p = malloc(4); free(p); free(p);`?",
          options: ["Memory leak", "Double free", "Null pointer dereference", "Buffer overflow"],
          correctIndex: 1,
          explanation: "Calling `free` twice on the same address causes a double-free undefined behavior / heap corruption.",
        },
      ],
    },
    {
      slug: "defining-a-structure",
      moduleSlug: "pointers-and-structures",
      orderIndex: 6,
      title: "Defining a Structure",
      pdfSection: "PDF Section 4.F",
      videoRefs: ["15. Structure and File Handling (Part 3.1)"],
      estimatedMinutes: 20,
      objectives: [
        "Define custom `struct` templates (with trailing `;`) and `typedef struct` aliases.",
        "Declare structure variables, initialize them, and access members with the dot operator (`.`).",
        "Build nested structures (`struct Employee` containing `struct Date`).",
      ],
      prerequisites: ["Variables", "Arrays and Strings"],
      simpleExplanation: {
        paragraphs: [
          "An array groups values of the SAME type. A structure (`struct`) lets you group DIFFERENT data types (such as a student's `int id`, `char name[30]`, and `float marks`) into a single logical record.",
          "Think of `struct Student { ... };` as a blueprint/template. Creating `struct Student s1;` reserves actual memory, and you access its fields using the dot operator (`s1.id = 101;`).",
          "Using `typedef struct { ... } Student;` gives a clean shorthand alias so you can write `Student s1;` without repeating the `struct` keyword everywhere.",
        ],
        analogy:
          "A student ID card template: every card has the same fields (ID, Name, Marks), even though each field has a different data type.",
        keyTerms: [
          { term: "struct", meaning: "User-defined composite type grouping heterogeneous members." },
          { term: "Dot Operator (.)", meaning: "Accesses a member of a structure variable (`s1.marks`)." },
          { term: "typedef", meaning: "Creates a type alias (`Student s;`) to avoid typing `struct Student` repeatedly." },
        ],
      },
      syntax: {
        code: `struct Student
{
    int id;
    char name[30];
    float marks;
};                     // <-- semicolon is mandatory!

struct Student s1 = {101, "Rahim", 85.5f};
typedef struct { int d, m, y; } Date;`,
        breakdown: [
          { part: "};", meaning: "Closing brace of struct definition must end with a semicolon." },
          { part: "s1.name", meaning: "Use `strcpy(s1.name, \"...\")` when assigning to a char array member after declaration." },
        ],
      },
      visuals: [
        {
          title: "Structure Memory Layout (Distinct Members)",
          caption: "Every member has its own separate storage inside `s1`.",
          kind: "memory",
          ascii: `struct Student s1:
+------------+------------------------------+--------------+
| id (4B)    | name[30] (30B)               | marks (4B)   |  (+ possible padding)
+------------+------------------------------+--------------+`,
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1-P8. Student, Book & Date Structures",
          code: `#include <stdio.h>
#include <string.h>

struct Student { int id; char name[30]; float marks; };
struct Date    { int day, month, year; };

int main(void)
{
    struct Student s1;
    s1.id = 101;
    strcpy(s1.name, "Rahim");
    s1.marks = 85.5f;

    struct Date d = {7, 11, 2026};
    printf("ID=%d Name=%s Marks=%.1f\\n", s1.id, s1.name, s1.marks);
    printf("Date=%02d/%02d/%d\\n", d.day, d.month, d.year);
    return 0;
}`,
          expectedOutput: `ID=101 Name=Rahim Marks=85.5\nDate=07/11/2026`,
          whatItDoes: "Defines `Student` and `Date` structs, populates members, and prints them.",
          howItExecutes: "Assigns `s1.id` directly, copies string into `s1.name` via `strcpy`, and brace-initializes `d`.",
          whyResultProduced: "Each field keeps its own value independently.",
          importantLines: ["strcpy(s1.name, \"Rahim\"); (not s1.name = \"Rahim\";)."],
          sourceNote: "PDF Section 4.F (P1-P8)",
        },
        {
          level: "Intermediate",
          title: "P14. Nested Structure (`Employee` with `Date`)",
          code: `#include <stdio.h>

struct Date { int d, m, y; };
struct Employee
{
    int id;
    char name[20];
    struct Date joining; // nested struct
    float salary;
};

int main(void)
{
    struct Employee e = {1, "Imran", {15, 8, 2022}, 45000.0f};
    printf("%s joined on %d/%d/%d\\n",
           e.name, e.joining.d, e.joining.m, e.joining.y);
    return 0;
}`,
          expectedOutput: "Imran joined on 15/8/2022",
          whatItDoes: "Embeds a `struct Date` inside `struct Employee`.",
          howItExecutes: "Chained dot operators (`e.joining.d`) access fields of the inner struct.",
          whyResultProduced: "Nested braces `{15, 8, 2022}` initialize the inner `joining` struct.",
          importantLines: ["e.joining.d chains outer and inner member names."],
          sourceNote: "PDF Section 4.F (P14)",
        },
      ],
      dryRun: {
        title: "Struct Member Initialization Trace",
        description: "`struct Employee e = {1, \"Imran\", {15, 8, 2022}, 45000.0f};`",
        columns: ["Member Path", "Type", "Stored Value"],
        rows: [
          ["e.id", "int", "1"],
          ["e.name", "char[20]", "\"Imran\""],
          ["e.joining.d / m / y", "int", "15 / 8 / 2022"],
          ["e.salary", "float", "45000.0"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Forgetting the semicolon `;` after the closing `}` of a `struct` definition.",
          fix: "Always end `struct Name { ... };` with a semicolon.",
        },
        {
          mistake: "Writing `s1.name = \"Rahim\";` after declaration.",
          fix: "Use `strcpy(s1.name, \"Rahim\");` for char array fields.",
        },
      ],
      examNotes: {
        definitions: ["`struct`: Heterogeneous user-defined aggregate data type."],
        frequentlyTested: ["Nested structure member access and `typedef struct` syntax."],
      },
      quiz: [
        {
          id: "q-4-6-1",
          topicSlug: "defining-a-structure",
          type: "debugging",
          prompt: "Which line inside `main()` causes a compile error for `struct S { int id; char name[20]; };`?",
          options: [
            "struct S a = {1, \"Ali\"};",
            "a.id = 2;",
            "a.name = \"Sara\";",
            "strcpy(a.name, \"Sara\");",
          ],
          correctIndex: 2,
          explanation: "`a.name` is a char array; you cannot assign a string literal to an array using `=` after declaration.",
        },
      ],
    },
    {
      slug: "processing-a-structure",
      moduleSlug: "pointers-and-structures",
      orderIndex: 7,
      title: "Processing a Structure",
      pdfSection: "PDF Section 4.G",
      videoRefs: ["15. Structure and File Handling (Part 3.1)"],
      estimatedMinutes: 25,
      objectives: [
        "Copy whole structures (`s2 = s1;`) and know why `s1 == s2` is illegal in C.",
        "Process arrays of structures: find topper/max, compute averages, search by ID, and sort records (including multi-criteria sorting).",
      ],
      prerequisites: ["Defining a Structure", "Arrays"],
      simpleExplanation: {
        paragraphs: [
          "Unlike arrays, a whole structure variable CAN be copied directly with `s2 = s1;` (it copies every member, even embedded char arrays!). This makes swapping two structs in a sort loop just `tmp = s[j]; s[j] = s[j+1]; s[j+1] = tmp;`.",
          "However, you CANNOT compare two structures with `s1 == s2` in C (because structs may contain padding bytes). Always compare structures member by member (`s1.id == s2.id && strcmp(s1.name, s2.name) == 0`).",
          "Arrays of structures (`struct Student s[50];`) combine loops with `.` member access—e.g. `s[i].marks`—to build real records systems.",
        ],
        keyTerms: [
          { term: "Whole-Struct Copy", meaning: "`s2 = s1;` performs a member-wise copy (valid even if members include fixed arrays)." },
          { term: "Member-by-Member Compare", meaning: "C forbids `s1 == s2`; compare fields explicitly." },
        ],
      },
      syntax: {
        code: `s2 = s1;                    // VALID: copies entire struct
// if (s1 == s2)            // INVALID: compile error!
if (s1.id == s2.id) { ... } // VALID: compare field by field`,
        breakdown: [
          { part: "s[i].marks", meaning: "Index the array first (`s[i]`), then access member (`.marks`)." },
        ],
      },
      visuals: [
        {
          title: "Structure Operations Summary (PDF 4.G)",
          caption: "What C permits vs forbids on struct variables.",
          kind: "comparison",
          headers: ["Operation", "Syntax", "Allowed?"],
          rows: [
            ["Whole copy", "s2 = s1;", "Yes"],
            ["Whole equality", "s1 == s2", "No (compare fields individually)"],
            ["Swap two structs", "tmp = a; a = b; b = tmp;", "Yes"],
          ],
        },
      ],
      examples: [
        {
          level: "Intermediate",
          title: "P9-P13. Array of Structures: Topper, Average, Search & Sort",
          code: `#include <stdio.h>

struct Student { int id; char name[20]; float marks; };

int main(void)
{
    struct Student s[4] = {
        {101, "Rahim", 78.5f}, {102, "Karim", 92.0f},
        {103, "Ayesha", 85.0f}, {104, "Zara", 67.5f}
    }, tmp;
    int n = 4, i, j, top = 0;
    float total = 0;

    for (i = 0; i < n; i++) {
        total += s[i].marks;
        if (s[i].marks > s[top].marks) top = i;
    }
    printf("Topper: %s (%.1f), Avg: %.2f\\n", s[top].name, s[top].marks, total / n);

    for (i = 0; i < n - 1; i++)
        for (j = 0; j < n - 1 - i; j++)
            if (s[j].marks < s[j + 1].marks) {
                tmp = s[j]; s[j] = s[j + 1]; s[j + 1] = tmp;
            }

    for (i = 0; i < n; i++) printf("%d %-7s %.1f\\n", s[i].id, s[i].name, s[i].marks);
    return 0;
}`,
          expectedOutput: `Topper: Karim (92.0), Avg: 80.75\n102 Karim   92.0\n103 Ayesha  85.0\n101 Rahim   78.5\n104 Zara    67.5`,
          whatItDoes: "Finds the highest scorer, computes class average, and sorts students descending by marks.",
          howItExecutes: "Swaps entire `struct Student` elements in one assignment triplet.",
          whyResultProduced: "`s[j] = s[j+1]` copies id, name, and marks together.",
          importantLines: ["tmp = s[j]; s[j] = s[j + 1]; s[j + 1] = tmp;"],
          sourceNote: "PDF Section 4.F/4.G (P9-P13)",
        },
      ],
      dryRun: {
        title: "Dry Run of Finding Topper",
        description: "Tracking `top` index across `s[0..3]`.",
        columns: ["i", "s[i].name", "s[i].marks", "s[top].marks", "top after"],
        rows: [
          ["0", "Rahim", "78.5", "78.5", "0"],
          ["1", "Karim", "92.0", "78.5", "1"],
          ["2", "Ayesha", "85.0", "92.0", "1"],
          ["3", "Zara", "67.5", "92.0", "1 (Karim)"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Writing `if (s1 == s2)` to check if two structs are equal.",
          fix: "Compare each member manually.",
        },
        {
          mistake: "Putting `.` before `[i]` (`s.marks[i]` instead of `s[i].marks`).",
          fix: "Index the array of structs first: `s[i].marks`.",
        },
      ],
      examNotes: {
        definitions: ["Array of structures: `struct Student s[N];`."],
        frequentlyTested: ["Sort array of `Student` or `Employee` structs by marks/salary (PDF Exam Tip!)."],
      },
      quiz: [
        {
          id: "q-4-7-1",
          topicSlug: "processing-a-structure",
          type: "mcq",
          prompt: "Given `struct Point { int x, y; } p1 = {1, 2}, p2;`, which statement is INVALID in C?",
          options: ["p2 = p1;", "if (p1.x == p2.x)", "if (p1 == p2)", "p2.y = p1.y;"],
          correctIndex: 2,
          explanation: "C allows struct assignment (`p2 = p1;`), but does NOT define `==` on structs.",
        },
      ],
    },
    {
      slug: "structure-and-pointers",
      moduleSlug: "pointers-and-structures",
      orderIndex: 8,
      title: "Structure and Pointers",
      pdfSection: "PDF Section 4.H",
      videoRefs: ["15. Structure and File Handling (Part 3.1)"],
      estimatedMinutes: 20,
      objectives: [
        "Declare pointers to structures (`struct Student *ptr = &s;`).",
        "Access members through a pointer using `ptr->member` and understand its equivalence to `(*ptr).member`.",
        "Dynamically allocate an array of structures with `malloc(n * sizeof(struct Student))`.",
      ],
      prerequisites: ["Pointer Declarations", "Defining a Structure"],
      simpleExplanation: {
        paragraphs: [
          "Just like `int *p` points to an `int`, `struct Student *ptr = &s;` stores the address of a structure variable.",
          "To read or modify a member via a pointer, you can write `(*ptr).id` (parentheses are mandatory because `.` has higher precedence than `*`!), OR use C's clean arrow operator shortcut: `ptr->id`.",
          "You can also allocate a dynamic array of structs using `struct Student *arr = malloc(n * sizeof(struct Student));` and access items with `arr[i].id` or `(arr + i)->id`.",
        ],
        keyTerms: [
          { term: "Arrow Operator (->)", meaning: "`ptr->member` is shorthand for `(*ptr).member`." },
        ],
      },
      syntax: {
        code: `struct Student s = {101, "Rahim", 85.0f};
struct Student *ptr = &s;
ptr->id = 202;        // same as (*ptr).id = 202;`,
        breakdown: [
          { part: "(*ptr).id", meaning: "Parentheses ensure `*ptr` evaluates before `.id`." },
          { part: "ptr->id", meaning: "Preferred arrow syntax for structure pointers." },
        ],
      },
      visuals: [
        {
          title: ". vs -> Operator (PDF Exam Tip)",
          caption: "Use `.` on struct values, `->` on struct pointers.",
          kind: "comparison",
          headers: ["Variable Type", "Operator", "Example"],
          rows: [
            ["struct Student s;", "Dot (.)", "s.id = 101;"],
            ["struct Student *ptr = &s;", "Arrow (->) or (*ptr).", "ptr->id = 101;"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1-P7. Accessing & Modifying Struct via Pointer",
          code: `#include <stdio.h>

struct Student { int id; char name[20]; float marks; };

void curve(struct Student *s, float bonus)
{
    s->marks += bonus; // modifies original struct
    if (s->marks > 100) s->marks = 100;
}

int main(void)
{
    struct Student s = {101, "Rahim", 85.0f};
    struct Student *p = &s;
    printf("%d %s %.1f\\n", p->id, (*p).name, p->marks);
    curve(p, 10);
    printf("After curve: %.1f\\n", s.marks);
    return 0;
}`,
          expectedOutput: `101 Rahim 85.0\nAfter curve: 95.0`,
          whatItDoes: "Accesses members with both `->` and `(*p).`, and curves marks in-place.",
          howItExecutes: "`curve` receives `p` (`&s`), so `s->marks += bonus` updates `main`'s `s`.",
          whyResultProduced: "Passing a pointer avoids copying the struct and enables in-place mutation.",
          importantLines: ["s->marks += bonus;"],
          sourceNote: "PDF Section 4.H (P1-P7)",
        },
        {
          level: "Exam-Oriented",
          title: "P9/P11. Dynamic Array of Structures",
          code: `#include <stdio.h>
#include <stdlib.h>

struct Student { int id; char name[20]; float marks; };

int main(void)
{
    int n = 3, i;
    struct Student *arr = malloc(n * sizeof(struct Student));
    if (arr == NULL) return 1;

    for (i = 0; i < n; i++) {
        arr[i].id = 100 + i;
        sprintf(arr[i].name, "Student%d", i + 1);
        arr[i].marks = 60 + i * 10;
    }
    for (i = 0; i < n; i++)
        printf("%d %s %.0f\\n", (arr + i)->id, arr[i].name, arr[i].marks);

    free(arr);
    return 0;
}`,
          expectedOutput: `100 Student1 60\n101 Student2 70\n102 Student3 80`,
          whatItDoes: "Allocates `n` structs on the heap and prints them using pointer/array syntax.",
          howItExecutes: "`(arr + i)->id` and `arr[i].id` both refer to the `i`-th struct in the block.",
          whyResultProduced: "Array indexing and pointer arithmetic scale by `sizeof(struct Student)`.",
          importantLines: ["(arr + i)->id == arr[i].id"],
          sourceNote: "PDF Section 4.H (P9/P11)",
        },
      ],
      dryRun: {
        title: "Dry Run of curve(&s, 10)",
        description: "s = {101, \"Rahim\", 85.0}.",
        columns: ["Step", "s->marks", "s.marks in main"],
        rows: [
          ["Entry", "85.0", "85.0"],
          ["s->marks += 10", "95.0", "95.0 (same memory!)"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Writing `*ptr.id` without parentheses.",
          fix: "`.` binds tighter than `*`, so `*ptr.id` means `*(ptr.id)` (error!). Write `ptr->id` or `(*ptr).id`.",
        },
        {
          mistake: "Using `ptr.id` on a pointer or `s->id` on a non-pointer struct variable.",
          fix: "Variable -> `.`; Pointer -> `->`.",
        },
      ],
      examNotes: {
        definitions: ["Arrow operator `->`: member access through a structure/union pointer."],
        frequentlyTested: ["`(*p).x` vs `p->x` vs `*p.x` precedence question; `.` vs `->` distinction."],
      },
      quiz: [
        {
          id: "q-4-8-1",
          topicSlug: "structure-and-pointers",
          type: "mcq",
          prompt: "If `struct Node *p;` points to a `struct Node`, which expression is equivalent to `p->data`?",
          options: ["*p.data", "(*p).data", "&p.data", "p.data"],
          correctIndex: 1,
          explanation: "Parentheses are required around `*p` because `.` has higher precedence than `*`.",
        },
      ],
    },
    {
      slug: "passing-structures-to-functions",
      moduleSlug: "pointers-and-structures",
      orderIndex: 9,
      title: "Passing Structures to Functions",
      pdfSection: "PDF Section 4.I",
      videoRefs: ["15. Structure and File Handling (Part 3.1)"],
      estimatedMinutes: 20,
      objectives: [
        "Compare the 3 ways to pass/return structures: by value, by pointer, and returning a struct.",
        "Choose pass-by-pointer for large structs or when modifying fields, and pass-by-value/return for small structs (like `Complex`).",
      ],
      prerequisites: ["Structure and Pointers", "Passing Arguments to a Function"],
      simpleExplanation: {
        paragraphs: [
          "There are three ways to work with structures and functions in C: (1) Pass by value (`void f(struct S s)`), (2) Pass by pointer (`void f(struct S *s)`), and (3) Return a struct (`struct S f(...)`).",
          "Pass by value copies EVERY byte of the struct into the function. For tiny structs (like a 2-field `Point` or `Complex`) that's fine and keeps the original safe; for large structs (like a Student with big arrays), copying is slow and wastes stack memory—pass a pointer `struct S *` instead!",
          "Returning a `struct` directly is valid in C and great for factory functions like `add(Complex a, Complex b)`.",
        ],
        keyTerms: [
          { term: "Pass Struct by Value", meaning: "Copies entire struct; caller's copy is unchanged." },
          { term: "Pass Struct by Pointer", meaning: "Copies only a 8-byte address; fast and allows mutation." },
        ],
      },
      syntax: {
        code: `void show(struct S s);          // by value (copy, read-only)
void update(struct S *s);       // by pointer (fast, modifies original)
struct S create(int x);         // returns a new struct`,
        breakdown: [
          { part: "struct S *s", meaning: "Preferred when struct is large or needs modification." },
        ],
      },
      visuals: [
        {
          title: "3 Ways to Use Structs with Functions (PDF 4.I)",
          caption: "Performance and mutation guide.",
          kind: "comparison",
          headers: ["Method", "Syntax", "Modifies Original?", "Best For"],
          rows: [
            ["By Value", "void f(struct S s)", "No (copy)", "Small read-only structs"],
            ["By Pointer", "void f(struct S *s)", "Yes", "Large structs or updates"],
            ["Return Struct", "struct S f()", "—", "Creating/combining values (Complex add)"],
          ],
        },
      ],
      examples: [
        {
          level: "Intermediate",
          title: "Complex Number Arithmetic (Pass by Value & Return Struct)",
          code: `#include <stdio.h>

struct Complex { double re, im; };

struct Complex add(struct Complex a, struct Complex b)
{
    struct Complex r = {a.re + b.re, a.im + b.im};
    return r;
}

struct Complex multiply(struct Complex a, struct Complex b)
{
    struct Complex r;
    r.re = a.re * b.re - a.im * b.im;
    r.im = a.re * b.im + a.im * b.re;
    return r;
}

int main(void)
{
    struct Complex x = {2, 3}, y = {1, -4};
    struct Complex s = add(x, y), p = multiply(x, y);
    printf("Sum: %.1f %+.1fi\\n", s.re, s.im);
    printf("Prod: %.1f %+.1fi\\n", p.re, p.im);
    return 0;
}`,
          expectedOutput: `Sum: 3.0 -1.0i\nProd: 14.0 -5.0i`,
          whatItDoes: "Adds and multiplies complex numbers using struct parameters and struct return values.",
          howItExecutes: "Copies `x` and `y` into `a` and `b`, computes `r`, and returns `r` by value.",
          whyResultProduced: "(2+3i)(1-4i) = (2 - (-12)) + (-8 + 3)i = 14 - 5i.",
          importantLines: ["struct Complex r = {a.re + b.re, a.im + b.im}; return r;"],
          sourceNote: "PDF Section 4.I",
        },
      ],
      dryRun: {
        title: "Dry Run of multiply({2, 3}, {1, -4})",
        description: "Formula: (ac - bd) + (ad + bc)i.",
        columns: ["Part", "Formula", "Result"],
        rows: [
          ["r.re", "2*1 - 3*(-4)", "2 + 12 = 14.0"],
          ["r.im", "2*(-4) + 3*1", "-8 + 3 = -5.0"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Passing a huge struct by value inside a tight loop.",
          fix: "Pass `const struct Big *s` so only an 8-byte pointer is copied and `const` protects against accidental edits.",
        },
      ],
      examNotes: {
        definitions: ["Structures can be passed by value, by pointer, or returned from functions."],
        frequentlyTested: ["Pass-by-value vs pass-by-pointer performance/behavior difference (PDF 4.I P12)."],
      },
      quiz: [
        {
          id: "q-4-9-1",
          topicSlug: "passing-structures-to-functions",
          type: "mcq",
          prompt: "Why is passing a large structure by pointer (`struct S *`) preferred over passing by value (`struct S`)?",
          options: [
            "C does not allow passing structs by value",
            "Passing by pointer avoids copying the whole struct and allows modifying the original",
            "Pointers automatically allocate heap memory",
            "Struct members become global",
          ],
          correctIndex: 1,
          explanation: "Pass-by-value copies every byte of the struct, whereas a pointer copies only one address.",
        },
      ],
    },
    {
      slug: "self-referential-structure",
      moduleSlug: "pointers-and-structures",
      orderIndex: 10,
      title: "Self-Referential Structure",
      pdfSection: "PDF Section 4.J",
      videoRefs: ["15. Structure and File Handling (Part 3.1)"],
      estimatedMinutes: 40,
      objectives: [
        "Define a self-referential structure (`struct Node { int data; struct Node *next; };`).",
        "Build and traverse a singly linked list (`insertBegin`, `insertEnd`, `display`, `count`, `search`, `deleteFirst`, `deleteLast`, `reverse`, `freeAll`).",
        "Compare arrays vs. linked lists and trace slow/fast pointer algorithms (middle node & cycle check).",
      ],
      prerequisites: ["Structure and Pointers", "Dynamic Memory Allocation"],
      simpleExplanation: {
        paragraphs: [
          "A self-referential structure is a `struct` that contains a pointer to its OWN type (e.g., `struct Node *next;` inside `struct Node`). Note: a struct cannot contain an instance of itself directly (that would be infinite size), only a POINTER to itself.",
          "Self-referential structures are the building block of Linked Lists. Unlike arrays, linked list nodes do not sit side-by-side in memory—each node stores data plus the memory address (`next`) of the following node, ending with `NULL`.",
          "Because `head` is passed by value to functions like `insertBegin` or `deleteFirst`, those functions return the updated `head` pointer so `main` captures `head = insertBegin(head, 10);`.",
        ],
        analogy:
          "A treasure hunt: each clue card holds a value (`data`) and the address of the next clue (`next`), until the final card says `NULL` (end of hunt).",
        keyTerms: [
          { term: "head", meaning: "Pointer to the first node of the linked list (`NULL` if empty)." },
          { term: "NULL Terminator", meaning: "The last node's `next` pointer is `NULL`." },
        ],
      },
      syntax: {
        code: `struct Node
{
    int data;
    struct Node *next;   // pointer to same struct type
};

// Traverse:
while (cur != NULL) { printf("%d -> ", cur->data); cur = cur->next; }`,
        breakdown: [
          { part: "struct Node *next;", meaning: "Legal because all pointers have fixed size (4 or 8 bytes)." },
          { part: "cur = cur->next;", meaning: "Steps forward from one node to the next." },
        ],
      },
      visuals: [
        {
          title: "Singly Linked List in Memory (PDF 4.J)",
          caption: "Nodes can live anywhere in the heap, linked by `next` pointers.",
          kind: "memory",
          ascii: `head
 |
 v
+----+------+     +----+------+     +----+------+
| 10 | next | --> | 20 | next | --> | 30 | NULL |
+----+------+     +----+------+     +----+------+`,
        },
        {
          title: "Array vs Linked List (PDF 4.J)",
          caption: "Key tradeoffs tested in theory exams.",
          kind: "comparison",
          headers: ["Property", "Array", "Linked List"],
          rows: [
            ["Size", "Fixed (unless realloc)", "Dynamic (grows/shrinks per node)"],
            ["Insert/Delete in middle", "Slow O(n) — requires shifting", "Fast O(1) — just update pointers"],
            ["Random access a[i]", "Fast O(1)", "Slow O(n) — must traverse from head"],
            ["Extra memory", "None", "Extra pointer (`next`) per node"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Create Nodes, Insert at Beginning/End, Display & Free",
          code: `#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };

struct Node *newNode(int val) {
    struct Node *n = malloc(sizeof(struct Node));
    if (n == NULL) exit(1);
    n->data = val; n->next = NULL;
    return n;
}

struct Node *insertBegin(struct Node *head, int val) {
    struct Node *n = newNode(val);
    n->next = head;
    return n;
}

struct Node *insertEnd(struct Node *head, int val) {
    struct Node *n = newNode(val), *cur = head;
    if (head == NULL) return n;
    while (cur->next != NULL) cur = cur->next;
    cur->next = n;
    return head;
}

void display(struct Node *cur) {
    while (cur != NULL) { printf("%d -> ", cur->data); cur = cur->next; }
    printf("NULL\\n");
}

int main(void) {
    struct Node *head = NULL;
    head = insertEnd(head, 20);
    head = insertEnd(head, 30);
    head = insertBegin(head, 10);
    display(head);
    return 0;
}`,
          expectedOutput: "10 -> 20 -> 30 -> NULL",
          whatItDoes: "Builds a 3-node linked list using `insertBegin` and `insertEnd`, then prints it.",
          howItExecutes: "`insertEnd` walks until `cur->next == NULL` and links the new node; `insertBegin` links `n->next = head` and returns `n`.",
          whyResultProduced: "Capturing the returned `head` keeps `main` pointing at node 10.",
          importantLines: ["while (cur->next != NULL) cur = cur->next; stops on the last node."],
          sourceNote: "PDF Section 4.J",
        },
        {
          level: "Exam-Oriented",
          title: "Reverse a Linked List & Find Middle (Slow/Fast Pointers)",
          code: `#include <stdio.h>

struct Node { int data; struct Node *next; };

struct Node *reverse(struct Node *head)
{
    struct Node *prev = NULL, *cur = head, *next;
    while (cur != NULL)
    {
        next = cur->next;   // save next node
        cur->next = prev;   // flip pointer backward
        prev = cur;         // advance prev
        cur = next;         // advance cur
    }
    return prev;
}

int main(void)
{
    struct Node n3 = {30, NULL}, n2 = {20, &n3}, n1 = {10, &n2};
    struct Node *h = reverse(&n1);
    while (h) { printf("%d -> ", h->data); h = h->next; }
    printf("NULL\\n");
    return 0;
}`,
          expectedOutput: "30 -> 20 -> 10 -> NULL",
          whatItDoes: "Reverses a linked list in-place in O(n) time and O(1) extra space.",
          howItExecutes: "At every node, saves `cur->next`, reverses `cur->next` to `prev`, then shifts `prev` and `cur` forward.",
          whyResultProduced: "When `cur` hits `NULL`, `prev` points to the new head (old tail 30).",
          importantLines: ["next = cur->next; cur->next = prev;"],
          sourceNote: "PDF Section 4.J (reverse + P15)",
        },
      ],
      dryRun: {
        title: "Dry Run of reverse() on 10 -> 20 -> 30 -> NULL",
        description: "Tracking prev, cur, and next across 3 steps.",
        columns: ["Step", "prev", "cur", "next", "Flipped Link"],
        rows: [
          ["Init", "NULL", "10", "—", "—"],
          ["1", "10", "20", "20", "10 -> NULL"],
          ["2", "20", "30", "30", "20 -> 10"],
          ["3", "30", "NULL", "NULL", "30 -> 20 (returns prev=30)"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Forgetting to update `head = insertBegin(head, 10);` in `main`.",
          fix: "Always assign the returned `head` (or pass `struct Node **head`).",
        },
        {
          mistake: "Accessing `cur->next` when `cur == NULL` (segmentation fault).",
          fix: "Check `if (head == NULL)` before reading `head->next`.",
        },
      ],
      examNotes: {
        definitions: ["Self-referential structure: a struct holding a pointer to its own struct type."],
        frequentlyTested: ["Array vs Linked List table, node `struct` definition, insert/traverse/reverse linked list (PDF Exam Tip!)."],
      },
      quiz: [
        {
          id: "q-4-10-1",
          topicSlug: "self-referential-structure",
          type: "debugging",
          prompt: "Why is `struct Node { int data; struct Node next; };` invalid in C?",
          options: [
            "next is a reserved keyword",
            "A struct cannot contain a direct instance of itself (infinite size); it must be `struct Node *next;`",
            "Structs cannot have two members",
            "Requires typedef",
          ],
          correctIndex: 1,
          explanation: "Containing itself directly would require infinite memory; a pointer `struct Node *next` has fixed size.",
        },
      ],
    },
    {
      slug: "union",
      moduleSlug: "pointers-and-structures",
      orderIndex: 11,
      title: "Union",
      pdfSection: "PDF Section 4.K",
      videoRefs: ["15. Structure and File Handling (Part 3.1)"],
      estimatedMinutes: 20,
      objectives: [
        "Explain how a `union` shares one block of memory across all members.",
        "Calculate `sizeof(union ...)` vs `sizeof(struct ...)`.",
        "Implement a tagged union (`enum Type` + `union`) safely to track the active member.",
      ],
      prerequisites: ["Defining a Structure", "sizeof operator"],
      simpleExplanation: {
        paragraphs: [
          "A `union` looks almost identical to a `struct` in syntax, EXCEPT all members of a union SHARE the exact same memory space!",
          "Because every member starts at offset 0, a union can store ONLY ONE member's value at a time. Writing to `d.f` overwrites `d.i`.",
          "The size of a `union` equals the size of its LARGEST member (plus alignment padding if needed), whereas a `struct`'s size is the SUM of all its members' sizes. To safely remember which member is currently active, pair a `union` with an `enum` tag (a tagged union).",
        ],
        analogy:
          "A single parking space shared by a bicycle, a car, or a truck—only one vehicle can park in it at a time, and the space only needs to be big enough for the largest vehicle (the truck).",
        keyTerms: [
          { term: "Shared Memory", meaning: "All union fields overlap at the same base address." },
          { term: "Tagged Union", meaning: "A `struct` wrapping an `enum` tag + a `union` so you know which field is valid to read." },
        ],
      },
      syntax: {
        code: `union Data
{
    int i;
    float f;
    char c;
}; // size = max(4, 4, 1) = 4 bytes!`,
        breakdown: [
          { part: "sizeof(union Data)", meaning: "4 bytes (largest member), whereas an equivalent struct is 12 bytes." },
        ],
      },
      visuals: [
        {
          title: "struct vs union (PDF 4.K — Guaranteed Exam Table!)",
          caption: "PDF Exam Tip: Memorize all 4 rows.",
          kind: "comparison",
          headers: ["Property", "struct", "union"],
          rows: [
            ["Memory", "Separate memory for every member", "All members share the same memory"],
            ["Size", "Sum of member sizes (+ padding)", "Size of largest member (+ alignment)"],
            ["Simultaneous values", "All members hold valid values at once", "Only the last-written member is valid"],
            ["Use case", "Grouping related fields (Student)", "Saving memory / variant data"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Shared Memory & sizeof(union) vs sizeof(struct)",
          code: `#include <stdio.h>

union Data  { int i; float f; char c; };
struct Info { int i; float f; char c; };

int main(void)
{
    union Data d;
    d.i = 65;
    printf("As int: %d, as char: %c\\n", d.i, d.c); // 65, 'A' (little-endian)
    d.f = 3.14f;                                     // overwrites d.i!
    printf("As float: %.2f\\n", d.f);
    printf("union=%zu struct=%zu\\n", sizeof(union Data), sizeof(struct Info));
    return 0;
}`,
          expectedOutput: `As int: 65, as char: A\nAs float: 3.14\nunion=4 struct=12`,
          whatItDoes: "Demonstrates memory overlap and size difference between `union` and `struct`.",
          howItExecutes: "Setting `d.i = 65` puts byte 65 (`'A'`) at the lowest byte; later `d.f = 3.14f` overwrites those same 4 bytes.",
          whyResultProduced: "All 3 fields occupy the same 4 bytes.",
          importantLines: ["sizeof(union Data) == 4 vs sizeof(struct Info) == 12."],
          sourceNote: "PDF Section 4.K",
        },
        {
          level: "Exam-Oriented",
          title: "P9/P11. Tagged Union (Safe Variant Type)",
          code: `#include <stdio.h>
#include <string.h>

enum Type { INT, FLOAT, STRING };
struct Value {
    enum Type type;
    union { int i; float f; char s[20]; } u;
};

void show(struct Value v) {
    switch (v.type) {
        case INT:    printf("int: %d\\n", v.u.i); break;
        case FLOAT:  printf("float: %.2f\\n", v.u.f); break;
        case STRING: printf("string: %s\\n", v.u.s); break;
    }
}

int main(void) {
    struct Value a = {INT}, b = {FLOAT}, c = {STRING};
    a.u.i = 42; b.u.f = 2.5f; strcpy(c.u.s, "hello");
    show(a); show(b); show(c);
    return 0;
}`,
          expectedOutput: `int: 42\nfloat: 2.50\nstring: hello`,
          whatItDoes: "Uses an `enum` tag to track which union field is active.",
          howItExecutes: "`show()` switches on `v.type` so it only reads the active member.",
          whyResultProduced: "Reading an inactive union member is non-portable/implementation-defined.",
          importantLines: ["enum Type type; tracks the active union member."],
          sourceNote: "PDF Section 4.K (P9/P11)",
        },
      ],
      dryRun: {
        title: "Memory State of union Data d",
        description: "4 shared bytes at address 0x400.",
        columns: ["Statement", "4-Byte Content", "Valid Member"],
        rows: [
          ["d.i = 65;", "0x00000041 (65)", "d.i (65)"],
          ["d.f = 3.14f;", "0x4048F5C3 (IEEE-754 3.14)", "d.f (d.i is now overwritten!)"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Initializing or reading multiple union members at the same time.",
          fix: "Only the most recently assigned member is valid; use a `struct` if you need all fields simultaneously.",
        },
      ],
      examNotes: {
        definitions: ["`union`: User-defined type where all members share the same starting memory address."],
        frequentlyTested: ["`struct` vs `union` 4-point table and `sizeof(union ...)` calculation."],
      },
      quiz: [
        {
          id: "q-4-11-1",
          topicSlug: "union",
          type: "output_prediction",
          prompt: "Assuming `sizeof(int)=4`, `sizeof(double)=8`, `sizeof(char)=1`, what is `sizeof(union U)` for `union U { int a; double b; char c[10]; };` (assuming 8-byte alignment)?",
          options: ["22", "10", "16", "8"],
          correctIndex: 2,
          explanation: "Largest member is `char c[10]` (10 bytes), padded up to a multiple of `double`'s 8-byte alignment = 16 bytes (or at least >= 10, not the sum 22).",
          isSupplementary: true,
        },
      ],
    },
  ],
};

import type { SyllabusModule } from "@/types/curriculum";

export const MODULE_3: SyllabusModule = {
  slug: "array-and-string",
  orderIndex: 3,
  title: "Array and String",
  shortTitle: "Arrays & Strings",
  description:
    "Store and process 1D arrays, pass arrays to functions, manipulate 2D matrices, master null-terminated strings, <string.h>, and 2D string grids.",
  examWeightNote:
    "Biggest problem-solving module: sorting, binary search, matrix transpose/multiplication, palindrome, frequency arrays, and custom string functions.",
  topics: [
    {
      slug: "defining-and-processing-an-array",
      moduleSlug: "array-and-string",
      orderIndex: 1,
      title: "Defining and Processing an Array",
      pdfSection: "PDF Section 3.A",
      videoRefs: [
        "Session 19 (Part 1 of 2): 1D Array (Array Part 1)",
        "Session 19 (Part 2 of 2): Problem Statements (First 10) of Newcomer Array Sheet",
      ],
      estimatedMinutes: 35,
      objectives: [
        "Declare and initialize 1D arrays safely using 0-based indexing.",
        "Perform core array operations: traversal, sum/min/max, in-place reverse, linear/binary search, bubble/selection/insertion sort, frequency array, and Kadane's/sliding window.",
        "Avoid out-of-bounds indexing and negative-max bugs.",
      ],
      prerequisites: ["for loops", "Variables and memory basics"],
      simpleExplanation: {
        paragraphs: [
          "An array stores multiple values of the SAME data type under a single name in contiguous (side-by-side) memory locations.",
          "Array indexing in C always starts at 0. For an array of size 5 (`int a[5]`), valid indices are `0, 1, 2, 3, 4`. Accessing `a[5]` or `a[-1]` is an out-of-bounds error (undefined behavior).",
          "If you partially initialize an array like `int d[5] = {1, 2};`, C automatically fills the remaining slots with `0`. Always initialize `max = min = a[0];` (never `0`) so arrays with negative numbers still give the right maximum!",
        ],
        analogy:
          "A long bookshelf with numbered compartments 0, 1, 2, 3, 4—every compartment holds the same type of item (e.g., an integer), and you jump directly to any slot by its index.",
        keyTerms: [
          { term: "Contiguous Memory", meaning: "Array elements are stored back-to-back without gaps in RAM." },
          { term: "0-Based Indexing", meaning: "First element is a[0], last element is a[n - 1]." },
          { term: "Frequency Array", meaning: "Using array values as indices (`cnt[a[i]]++`) to count occurrences in O(n)." },
        ],
      },
      syntax: {
        code: `int a[5];                          // 5 uninitialized ints
int b[5] = {10, 20, 30, 40, 50};   // full initialization
int c[]  = {1, 2, 3};              // compiler infers size = 3
int d[5] = {1, 2};                 // {1, 2, 0, 0, 0}

for (i = 0; i < n; i++) scanf("%d", &a[i]);   // input
for (i = 0; i < n; i++) printf("%d ", a[i]);  // output`,
        breakdown: [
          { part: "a[size]", meaning: "Declares size contiguous elements." },
          { part: "&a[i]", meaning: "Passes the address of element i into scanf." },
        ],
      },
      visuals: [
        {
          title: "Contiguous Memory Layout (PDF 3.A)",
          caption: "5 integers packed side-by-side in memory.",
          kind: "memory",
          ascii: `index:    0     1     2     3     4
        +----+----+----+----+----+
a   =   | 10 | 20 | 30 | 40 | 50 |
        +----+----+----+----+----+`,
        },
        {
          title: "Sorting Algorithms Compared (PDF 3.A P19-P23)",
          caption: "Three foundational O(n^2) sorts for exam coding.",
          kind: "comparison",
          headers: ["Sort", "Core Mechanism", "Worst Time"],
          rows: [
            ["Bubble Sort", "Compare adjacent pairs; swap if out of order; largest bubbles to end", "O(n^2)"],
            ["Selection Sort", "Find minimum in unsorted suffix and swap into front position", "O(n^2)"],
            ["Insertion Sort", "Insert next element into its sorted position on the left", "O(n^2)"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1-P7. Sum, Average, Max, Min, Even/Odd Count",
          code: `#include <stdio.h>

int main(void)
{
    int a[] = {12, -5, 8, 21, 4}, n = 5, i;
    int sum = 0, max = a[0], min = a[0], even = 0, odd = 0;

    for (i = 0; i < n; i++)
    {
        sum += a[i];
        if (a[i] > max) max = a[i];
        if (a[i] < min) min = a[i];
        if (a[i] % 2 == 0) even++; else odd++;
    }
    printf("Sum=%d Avg=%.2f Max=%d Min=%d Even=%d Odd=%d\\n",
           sum, (double)sum / n, max, min, even, odd);
    return 0;
}`,
          expectedOutput: "Sum=40 Avg=8.00 Max=21 Min=-5 Even=3 Odd=2",
          whatItDoes: "Computes key statistics in a single pass over the array.",
          howItExecutes:
            "Initializes max and min to a[0] (12), then checks each element in a single loop.",
          whyResultProduced:
            "Casting `(double)sum / n` ensures floating-point average instead of integer truncation.",
          importantLines: ["max = min = a[0]; handles negative values safely."],
          sourceNote: "PDF Section 3.A (P1-P7)",
        },
        {
          level: "Intermediate",
          title: "P19 & P24. Bubble Sort & Binary Search",
          code: `#include <stdio.h>

int main(void)
{
    int a[] = {42, 7, 19, 3, 88, 15}, n = 6, i, j, t;
    for (i = 0; i < n - 1; i++)
        for (j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j + 1]) { t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }

    int lo = 0, hi = n - 1, key = 19, pos = -1;
    while (lo <= hi)
    {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == key) { pos = mid; break; }
        else if (key < a[mid]) hi = mid - 1;
        else lo = mid + 1;
    }
    printf("Sorted pos of %d = %d\\n", key, pos);
    return 0;
}`,
          expectedOutput: "Sorted pos of 19 = 3",
          whatItDoes: "Sorts the array ascending with Bubble Sort, then finds 19 in O(log n) using Binary Search.",
          howItExecutes:
            "Sorted array becomes {3, 7, 15, 19, 42, 88}; binary search inspects mid and finds 19 at index 3.",
          whyResultProduced: "Binary search requires the array to be sorted first.",
          importantLines: [
            "j < n - 1 - i skips already-sorted tail elements.",
            "mid = lo + (hi - lo) / 2 avoids (lo + hi) overflow.",
          ],
          sourceNote: "PDF Section 3.A (P19, P24) + Section 6.2",
        },
        {
          level: "Exam-Oriented",
          title: "P36. Maximum Subarray Sum (Kadane's Algorithm)",
          code: `#include <stdio.h>

int main(void)
{
    int a[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4}, n = 9, i;
    int cur = a[0], best = a[0];
    for (i = 1; i < n; i++)
    {
        cur = (cur + a[i] > a[i]) ? cur + a[i] : a[i];
        if (cur > best) best = cur;
    }
    printf("Max subarray sum = %d\\n", best);
    return 0;
}`,
          expectedOutput: "Max subarray sum = 6",
          whatItDoes: "Finds the maximum contiguous subarray sum in O(n) time.",
          howItExecutes:
            "At each index, either extend the running subarray (`cur + a[i]`) or restart fresh at `a[i]`.",
          whyResultProduced: "Subarray `[4, -1, 2, 1]` sums to 6.",
          importantLines: ["cur = (cur + a[i] > a[i]) ? cur + a[i] : a[i];"],
          sourceNote: "PDF Section 3.A (P36)",
        },
      ],
      dryRun: {
        title: "Bubble Sort Pass Trace on {5, 1, 4, 2} (PDF 3.A)",
        description: "Each outer pass places the next largest element at the right end.",
        columns: ["Pass", "Comparisons & Swaps", "Array After Pass"],
        rows: [
          ["Pass 1", "(5,1)->swap, (5,4)->swap, (5,2)->swap", "1 4 2 5"],
          ["Pass 2", "(1,4)->ok, (4,2)->swap", "1 2 4 5"],
          ["Pass 3", "(1,2)->ok", "1 2 4 5 (sorted)"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Accessing `a[n]` or `a[-1]` (out-of-bounds undefined behavior).",
          fix: "Keep loop bounds strictly `0 <= i < n`.",
        },
        {
          mistake: "Initializing `max = 0` instead of `max = a[0]`.",
          fix: "Always start `max = a[0]` so negative-only arrays work properly.",
        },
        {
          mistake: "In Bubble Sort, using `j < n - i` instead of `j < n - 1 - i`.",
          fix: "Since you access `a[j + 1]`, stop at `n - 1 - i` so `j + 1` stays in bounds.",
        },
      ],
      examNotes: {
        definitions: ["Array: Fixed-size collection of homogeneous elements in contiguous memory."],
        frequentlyTested: [
          "Bubble/Selection sort code and pass-by-pass trace.",
          "Binary search, reversing an array in-place, frequency counting, and second largest element.",
        ],
      },
      quiz: [
        {
          id: "q-3-1-1",
          topicSlug: "defining-and-processing-an-array",
          type: "output_prediction",
          prompt: "What is `d[3]` after `int d[5] = {10, 20};`?",
          options: ["Garbage", "20", "0", "Compile error"],
          correctIndex: 2,
          explanation:
            "When an initializer list has fewer elements than the array size, remaining elements are zero-initialized.",
        },
        {
          id: "q-3-1-2",
          topicSlug: "defining-and-processing-an-array",
          type: "mcq",
          prompt: "What is the valid index range for `int arr[10];`?",
          options: ["1 to 10", "0 to 10", "0 to 9", "1 to 9"],
          correctIndex: 2,
          explanation: "C arrays are 0-indexed, so valid indices are `0` through `size - 1` (0..9).",
        },
      ],
    },
    {
      slug: "passing-arrays-to-functions",
      moduleSlug: "array-and-string",
      orderIndex: 2,
      title: "Passing Arrays to Functions",
      pdfSection: "PDF Section 3.B",
      videoRefs: ["Session 19 (Part 1 of 2): 1D Array (Array Part 1)"],
      estimatedMinutes: 20,
      objectives: [
        "Pass 1D arrays cleanly using `int a[]` (or `int *a`) together with length `int n`.",
        "Understand why modifying array elements inside a function modifies the original array.",
        "Build reusable array utility functions (sum, reverse, sort, rotate).",
      ],
      prerequisites: ["Defining and Processing an Array", "Passing Arguments to a Function"],
      simpleExplanation: {
        paragraphs: [
          "When you pass an array to a function in C, the whole array is NOT copied. Instead, only the memory address of the first element (`&a[0]`) is passed.",
          "Because the function gets the address of the original array, any change made inside the function (`a[i] = ...`) directly updates the caller's array!",
          "Because the function receives only a starting address (a pointer), it does not know how many elements the array holds. Therefore, always pass the array size `n` as a second parameter.",
        ],
        analogy:
          "Instead of photocopying a 500-page warehouse ledger, you hand the clerk the aisle location of shelf 0 and tell them how many shelves (`n`) to check.",
        keyTerms: [
          { term: "Array Decay", meaning: "Passing `arr` in a call sends `&arr[0]` (address of first element)." },
          { term: "In-Place Mutation", meaning: "Changes to `a[i]` inside the function persist in `main`." },
        ],
      },
      syntax: {
        code: `void func(int a[], int n)    // equivalent to: void func(int *a, int n)
{
    for (int i = 0; i < n; i++) a[i] *= 2;  // modifies caller's array
}
// Call: func(arr, 5);       // pass array name without []`,
        breakdown: [
          { part: "int a[]", meaning: "Receives starting address; size brackets left empty." },
          { part: "int n", meaning: "Separate size parameter because sizeof(a) inside func gives pointer size (8 bytes), not array length." },
        ],
      },
      visuals: [
        {
          title: "Why sizeof(a) Differs Inside vs Outside Functions",
          caption: "Classic exam MCQ trap.",
          kind: "comparison",
          headers: ["Location", "Expression", "Value (for int arr[5] on 64-bit)"],
          rows: [
            ["Inside main()", "sizeof(arr)", "20 bytes (5 * 4)"],
            ["Inside void f(int arr[])", "sizeof(arr)", "8 bytes (size of int* pointer!)"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Array Sum & Average Functions",
          code: `#include <stdio.h>

int sum(int a[], int n)
{
    int i, s = 0;
    for (i = 0; i < n; i++) s += a[i];
    return s;
}

double avg(int a[], int n)
{
    return (double)sum(a, n) / n;
}

int main(void)
{
    int a[] = {5, 3, 8, 1, 9};
    printf("sum=%d avg=%.1f\\n", sum(a, 5), avg(a, 5));
    return 0;
}`,
          expectedOutput: "sum=26 avg=5.2",
          whatItDoes: "Computes array sum and reuses sum() inside avg().",
          howItExecutes: "main passes array name `a` and length `5` without brackets.",
          whyResultProduced: "Demonstrates modular composition with array parameters.",
          importantLines: ["sum(a, 5) passes the address of a[0] and size 5."],
          sourceNote: "PDF Section 3.B",
        },
        {
          level: "Exam-Oriented",
          title: "In-Place Reverse, Sort & Left Rotate Utility",
          code: `#include <stdio.h>

void printArr(int a[], int n) {
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\\n");
}

void reverse(int a[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int t = a[i]; a[i] = a[n - 1 - i]; a[n - 1 - i] = t;
    }
}

void rotateLeft(int a[], int n) {
    int first = a[0];
    for (int i = 0; i < n - 1; i++) a[i] = a[i + 1];
    a[n - 1] = first;
}

int main(void) {
    int a[] = {5, 3, 8, 1, 9};
    reverse(a, 5);    printArr(a, 5); // 9 1 8 3 5
    rotateLeft(a, 5); printArr(a, 5); // 1 8 3 5 9
    return 0;
}`,
          expectedOutput: `9 1 8 3 5 \n1 8 3 5 9 `,
          whatItDoes: "Modifies the caller's array directly through void functions.",
          howItExecutes: "reverse swaps symmetric ends; rotateLeft shifts every element left by 1.",
          whyResultProduced: "Both operate on the original array in main because arrays decay to addresses.",
          importantLines: ["for (int i = 0; i < n / 2; i++) swaps each pair once."],
          sourceNote: "PDF Section 3.B (P17)",
        },
      ],
      dryRun: {
        title: "Dry Run of reverse({5, 3, 8, 1, 9}, 5)",
        description: "n / 2 = 2 swaps.",
        columns: ["i", "Swaps", "Array State"],
        rows: [
          ["0", "a[0] <-> a[4] (5 <-> 9)", "{9, 3, 8, 1, 5}"],
          ["1", "a[1] <-> a[3] (3 <-> 1)", "{9, 1, 8, 3, 5}"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Calling `func(arr[], 5)` with brackets at the call site.",
          fix: "Pass only `func(arr, 5)`.",
        },
        {
          mistake: "Computing `sizeof(a) / sizeof(a[0])` inside the called function.",
          fix: "Compute length in `main` (where `a` is a true array) and pass `n` as an argument.",
        },
      ],
      examNotes: {
        definitions: ["Passing an array always passes the base address `&a[0]`, not a full copy."],
        frequentlyTested: ["Write `reverse`, `sort`, `findMax`, or `secondLargest` as separate functions taking `(int a[], int n)`."],
      },
      quiz: [
        {
          id: "q-3-2-1",
          topicSlug: "passing-arrays-to-functions",
          type: "output_prediction",
          prompt: "What does this code print?",
          codeSnippet: `void tweak(int b[]) { b[1] = 99; }
int main(void) {
    int a[3] = {1, 2, 3};
    tweak(a);
    printf("%d %d %d", a[0], a[1], a[2]);
}`,
          options: ["1 2 3", "1 99 3", "99 2 3", "Compile error"],
          correctIndex: 1,
          explanation: "`b` points to `a`'s memory, so `b[1] = 99` updates `a[1]` directly.",
        },
      ],
    },
    {
      slug: "multidimensional-array",
      moduleSlug: "array-and-string",
      orderIndex: 3,
      title: "Multidimensional Array",
      pdfSection: "PDF Section 3.C",
      videoRefs: ["Session 20: 2D Array (Array Part 2)"],
      estimatedMinutes: 35,
      objectives: [
        "Declare, initialize, and traverse 2D matrices using row (`i`) and column (`j`) nested loops.",
        "Implement matrix addition, transpose, main/secondary diagonal sums, symmetric/identity checks, and matrix multiplication.",
        "Know why the column dimension must be specified when passing a 2D array to a function (`int m[][3]`).",
      ],
      prerequisites: ["Nested Looping", "1D Arrays"],
      simpleExplanation: {
        paragraphs: [
          "A 2D array is a table (matrix) organized into rows and columns, like a spreadsheet or gradebook (`Student 0..2` x `Subject 0..3`).",
          "Access any cell using `a[row][col]`. Almost every 2D array task uses two nested loops: outer loop `i` for rows and inner loop `j` for columns.",
          "Key Matrix Conditions: Main diagonal has `i == j`; secondary diagonal has `i + j == n - 1`; transpose swaps indices `t[j][i] = a[i][j]`; matrix multiplication `A(m x n) * B(n x p)` requires `A`'s columns == `B`'s rows and produces `C(m x p)`.",
        ],
        analogy:
          "A classroom seating chart with 3 rows and 4 seats per row: seat `m[1][2]` means Row 1, Column 2 (both 0-indexed).",
        keyTerms: [
          { term: "Row-Major Order", meaning: "C stores row 0 completely in memory, then row 1, etc." },
          { term: "Main vs Secondary Diagonal", meaning: "Main: `i == j`. Secondary (anti-diagonal): `i + j == n - 1`." },
        ],
      },
      syntax: {
        code: `int m[3][4];                                // 3 rows, 4 columns
int a[2][3] = {{1, 2, 3}, {4, 5, 6}};       // initialized 2x3 matrix

for (i = 0; i < rows; i++)
    for (j = 0; j < cols; j++)
        scanf("%d", &a[i][j]);`,
        breakdown: [
          { part: "[rows][cols]", meaning: "First bracket is row count, second is column count." },
          { part: "void f(int m[][3], int rows)", meaning: "When passing a 2D array to a function, column size (3) is required." },
        ],
      },
      visuals: [
        {
          title: "2D Matrix Conditions Cheat Table (PDF 3.C P14-P17)",
          caption: "Memorize these index formulas for checks and lab tests.",
          kind: "comparison",
          headers: ["Matrix Property", "Condition / Formula"],
          rows: [
            ["Main Diagonal", "i == j"],
            ["Secondary Diagonal", "i + j == n - 1 (i.e., a[i][n - 1 - i])"],
            ["Transpose", "t[j][i] = a[i][j] (dimensions flip r x c -> c x r)"],
            ["Symmetric", "a[i][j] == a[j][i] for all i, j"],
            ["Identity", "i == j -> 1, and i != j -> 0"],
            ["Upper Triangular", "For i > j, a[i][j] == 0"],
            ["Lower Triangular", "For i < j, a[i][j] == 0"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P13. Matrix Transpose",
          code: `#include <stdio.h>

int main(void)
{
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}}, t[3][2], i, j;
    for (i = 0; i < 2; i++)
        for (j = 0; j < 3; j++)
            t[j][i] = a[i][j];

    for (i = 0; i < 3; i++)
    {
        for (j = 0; j < 2; j++) printf("%d ", t[i][j]);
        printf("\\n");
    }
    return 0;
}`,
          expectedOutput: `1 4 \n2 5 \n3 6 `,
          whatItDoes: "Converts a 2x3 matrix into its 3x2 transpose.",
          howItExecutes: "Copies each `a[i][j]` into `t[j][i]`.",
          whyResultProduced: "Rows become columns and columns become rows.",
          importantLines: ["t[j][i] = a[i][j];", "t has flipped dimensions [3][2]."],
          sourceNote: "PDF Section 3.C (P13)",
        },
        {
          level: "Intermediate",
          title: "P18. Matrix Multiplication (3 Nested Loops)",
          code: `#include <stdio.h>

int main(void)
{
    int a[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int b[3][2] = {{7, 8}, {9, 10}, {11, 12}};
    int c[2][2], i, j, k;

    for (i = 0; i < 2; i++)
        for (j = 0; j < 2; j++)
        {
            c[i][j] = 0;
            for (k = 0; k < 3; k++)
                c[i][j] += a[i][k] * b[k][j];
        }

    for (i = 0; i < 2; i++)
    {
        for (j = 0; j < 2; j++) printf("%4d", c[i][j]);
        printf("\\n");
    }
    return 0;
}`,
          expectedOutput: `  58  64\n 139 154`,
          whatItDoes: "Multiplies a 2x3 matrix by a 3x2 matrix to get a 2x2 result.",
          howItExecutes: "The `k` loop computes the dot product of row `i` of A with column `j` of B.",
          whyResultProduced: "c[0][0] = 1*7 + 2*9 + 3*11 = 7 + 18 + 33 = 58.",
          importantLines: ["c[i][j] = 0; must reset the accumulator before the k loop."],
          sourceNote: "PDF Section 3.C (P18)",
        },
        {
          level: "Exam-Oriented",
          title: "P29. 90-Degree Clockwise Matrix Rotation (In-Place)",
          code: `#include <stdio.h>

int main(void)
{
    int a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}, i, j, t;
    for (i = 0; i < 3; i++)                  // Step 1: transpose (j = i+1!)
        for (j = i + 1; j < 3; j++)
        { t = a[i][j]; a[i][j] = a[j][i]; a[j][i] = t; }

    for (i = 0; i < 3; i++)                  // Step 2: reverse each row
        for (j = 0; j < 3 / 2; j++)
        { t = a[i][j]; a[i][j] = a[i][2 - j]; a[i][2 - j] = t; }

    for (i = 0; i < 3; i++) {
        for (j = 0; j < 3; j++) printf("%d ", a[i][j]);
        printf("\\n");
    }
    return 0;
}`,
          expectedOutput: `7 4 1 \n8 5 2 \n9 6 3 `,
          whatItDoes: "Rotates a square matrix 90 degrees clockwise in-place.",
          howItExecutes:
            "First transposes across the main diagonal (`j = i + 1` so pairs aren't swapped twice!), then reverses each row.",
          whyResultProduced: "Transpose + row-reverse mathematically equals 90-degree clockwise rotation.",
          importantLines: ["for (j = i + 1; j < 3; j++) avoids double-swapping."],
          sourceNote: "PDF Section 3.C (P29)",
        },
      ],
      dryRun: {
        title: "Dry Run of c[0][1] in Matrix Multiplication",
        description: "Row 0 of A = {1,2,3}, Col 1 of B = {8,10,12}.",
        columns: ["k", "a[0][k]", "b[k][1]", "a[0][k]*b[k][1]", "c[0][1]"],
        rows: [
          ["init", "—", "—", "—", "0"],
          ["0", "1", "8", "8", "8"],
          ["1", "2", "10", "20", "28"],
          ["2", "3", "12", "36", "64"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Swapping row/column indices (`a[j][i]` instead of `a[i][j]`) when dimensions differ.",
          fix: "Always keep outer loop `i < rows` and inner loop `j < cols` matching `a[i][j]`.",
        },
        {
          mistake: "Forgetting `c[i][j] = 0;` before accumulating dot products in matrix multiplication.",
          fix: "Zero-initialize each result cell before the inner `k` loop.",
        },
        {
          mistake: "Looping `j = 0; j < n` in an in-place transpose (swapping everything twice back to original!).",
          fix: "Use `j = i + 1` when transposing in place.",
        },
      ],
      examNotes: {
        definitions: ["2D Array: Array of 1D arrays arranged in row-major order."],
        frequentlyTested: [
          "Matrix multiplication (guaranteed exam classic!), transpose, symmetric check, and diagonal sums.",
        ],
      },
      quiz: [
        {
          id: "q-3-3-1",
          topicSlug: "multidimensional-array",
          type: "mcq",
          prompt: "Which condition identifies cells on the secondary (anti-)diagonal of an n x n matrix?",
          options: ["i == j", "i + j == n", "i + j == n - 1", "i - j == 1"],
          correctIndex: 2,
          explanation: "For 0-based indices, (0, n-1), (1, n-2), ..., (n-1, 0) satisfy `i + j == n - 1`.",
        },
        {
          id: "q-3-3-2",
          topicSlug: "multidimensional-array",
          type: "mcq",
          prompt: "If matrix A is 2x3 and matrix B is 3x4, what is the dimension of A x B?",
          options: ["3x3", "2x4", "4x2", "Cannot be multiplied"],
          correctIndex: 1,
          explanation: "Inner dimensions match (3 == 3), and the result takes outer dimensions 2x4.",
        },
      ],
    },
    {
      slug: "string-basics",
      moduleSlug: "array-and-string",
      orderIndex: 4,
      title: "String Basics",
      pdfSection: "PDF Section 3.D",
      videoRefs: ["String (Part 1) - lecture video", "06. String (Part 2)"],
      estimatedMinutes: 30,
      objectives: [
        "Explain how C represents strings as char arrays terminated by `'\\0'`.",
        "Read single words (`scanf(\"%s\", s)`) vs. full lines with spaces (`fgets`), and strip trailing `'\\n'`.",
        "Use ASCII offsets (`'a' - 'A' == 32`) and `freq[256]` frequency arrays for string problems.",
      ],
      prerequisites: ["1D Arrays", "char data type and ASCII"],
      simpleExplanation: {
        paragraphs: [
          "C has no built-in `string` keyword. Instead, a string is a `char` array ending with the special null character `'\\0'` (ASCII 0), which marks where the string stops.",
          "Because of `'\\0'`, a 5-letter word like `\"HELLO\"` requires at least 6 bytes (`char s[6]`).",
          "Input tip: `scanf(\"%s\", s)` stops at whitespace and does NOT take `&` (because `s` is already an address). To read a line containing spaces, use `fgets(s, sizeof(s), stdin);` and remove any trailing `'\\n'`.",
        ],
        analogy:
          "A train of letter cars with a red caboose (`'\\0'`) at the end—`printf(\"%s\")` keeps reading cars until it hits the `'\\0'` caboose.",
        keyTerms: [
          { term: "Null Terminator ('\\0')", meaning: "Sentinel byte marking the end of a C string (distinct from `'0'` which is ASCII 48)." },
          { term: "ASCII Frequency Array", meaning: "`int freq[256] = {0};` indexed by `(unsigned char)s[i]` to count character occurrences." },
        ],
      },
      syntax: {
        code: `char s1[10] = "Hello";            // size 10, ends with '\\0'
char s2[]   = "World";            // auto size = 6 (5 + 1)
scanf("%9s", s1);                 // single word (no & needed!)
fgets(s1, sizeof(s1), stdin);     // reads spaces too (may include '\\n')`,
        breakdown: [
          { part: "s1", meaning: "Array name decays to &s1[0], so scanf(\"%s\", s1) omits &." },
          { part: "'A'=65, 'a'=97, '0'=48", meaning: "Lowercase - Uppercase = 32; digit char - '0' = integer digit." },
        ],
      },
      visuals: [
        {
          title: "\"HELLO\" in Memory (PDF 3.D)",
          caption: "5 characters + 1 null terminator = 6 bytes.",
          kind: "memory",
          ascii: `index:   0     1     2     3     4     5
       +-----+-----+-----+-----+-----+-----+
       | 'H' | 'E' | 'L' | 'L' | 'O' | '\\0'|
       +-----+-----+-----+-----+-----+-----+`,
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P11 & P12. Manual String Reverse & Uppercase Conversion",
          code: `#include <stdio.h>

int main(void)
{
    char s[] = "Hello 123";
    int i;
    for (i = 0; s[i] != '\\0'; i++)
        if (s[i] >= 'a' && s[i] <= 'z') s[i] -= 32;
    printf("Upper: %s\\n", s);

    int n = 0;
    while (s[n] != '\\0') n++;
    for (int l = 0, r = n - 1; l < r; l++, r--)
    {
        char t = s[l]; s[l] = s[r]; s[r] = t;
    }
    printf("Reversed: %s\\n", s);
    return 0;
}`,
          expectedOutput: `Upper: HELLO 123\nReversed: 321 OLLEH`,
          whatItDoes: "Uppercases lowercase letters using ASCII arithmetic and reverses the string in-place without `<string.h>`.",
          howItExecutes:
            "Loops until `'\\0'`; converts `'a'..'z'` by subtracting 32; swaps from both ends toward center.",
          whyResultProduced: "ASCII `'a' - 'A' == 32` is constant for all English letters.",
          importantLines: ["while (s[n] != '\\0') n++; computes length manually."],
          sourceNote: "PDF Section 3.D (P11-P13)",
        },
        {
          level: "Intermediate",
          title: "P16. Palindrome Check",
          code: `#include <stdio.h>
#include <string.h>

int main(void)
{
    char s[] = "madam";
    int i, j, pal = 1;
    for (i = 0, j = strlen(s) - 1; i < j; i++, j--)
        if (s[i] != s[j]) { pal = 0; break; }
    printf(pal ? "Palindrome\\n" : "Not palindrome\\n");
    return 0;
}`,
          expectedOutput: "Palindrome",
          whatItDoes: "Checks whether a string reads the same forward and backward.",
          howItExecutes: "Compares `s[i]` and `s[j]` inward; breaks immediately on mismatch.",
          whyResultProduced: "If all mirror pairs match, `pal` stays 1.",
          importantLines: ["j = strlen(s) - 1 starts at the last character before `'\\0'`."],
          sourceNote: "PDF Section 3.D (P16)",
        },
        {
          level: "Exam-Oriented",
          title: "P31. Anagram Check Using ASCII Frequency Array",
          code: `#include <stdio.h>

int isAnagram(char a[], char b[])
{
    int cnt[256] = {0}, i;
    for (i = 0; a[i] != '\\0'; i++) cnt[(unsigned char)a[i]]++;
    for (i = 0; b[i] != '\\0'; i++) cnt[(unsigned char)b[i]]--;
    for (i = 0; i < 256; i++) if (cnt[i] != 0) return 0;
    return 1;
}

int main(void)
{
    printf("%d %d\\n", isAnagram("listen", "silent"), isAnagram("hello", "world"));
    return 0;
}`,
          expectedOutput: "1 0",
          whatItDoes: "Checks if two strings contain the exact same characters in any order in O(n) time.",
          howItExecutes: "Adds counts from `a`, subtracts counts from `b`, and verifies all 256 buckets return to 0.",
          whyResultProduced: "`listen` and `silent` balance every character count to zero.",
          importantLines: ["cnt[(unsigned char)a[i]]++; safely indexes ASCII 0..255."],
          sourceNote: "PDF Section 3.D (P31)",
        },
      ],
      dryRun: {
        title: "Dry Run of Space-Removal Loop (PDF 3.D P17)",
        description: "Input s = \"I am\", building `out` with index `k`.",
        columns: ["i", "s[i]", "s[i] != ' '", "k before -> after", "out"],
        rows: [
          ["0", "'I'", "Yes", "0 -> 1", "\"I\""],
          ["1", "' '", "No (skip)", "1 -> 1", "\"I\""],
          ["2", "'a'", "Yes", "1 -> 2", "\"Ia\""],
          ["3", "'m'", "Yes", "2 -> 3", "\"Iam\""],
          ["end", "'\\0'", "terminate", "out[3] = '\\0'", "\"Iam\""],
        ],
      },
      commonMistakes: [
        {
          mistake: "Forgetting `out[k] = '\\0';` when manually building a new string.",
          fix: "Always terminate manually constructed char arrays with `'\\0'`, otherwise `printf(\"%s\")` prints garbage.",
        },
        {
          mistake: "Using `s1 == s2` to compare string contents or `scanf(\"%s\", &s)`.",
          fix: "Use `strcmp(s1, s2) == 0` for content comparison and `scanf(\"%s\", s)` without `&`.",
        },
      ],
      examNotes: {
        definitions: ["C String: A `char` array terminated by null character `'\\0'`."],
        frequentlyTested: [
          "Palindrome check, character frequency (`freq[256]`), word count, and manual lowercase/uppercase.",
        ],
      },
      quiz: [
        {
          id: "q-3-4-1",
          topicSlug: "string-basics",
          type: "mcq",
          prompt: "How many bytes does `char s[] = \"CSE\";` occupy in memory?",
          options: ["3", "4", "2", "Depends on compiler"],
          correctIndex: 1,
          explanation: "'C', 'S', 'E', plus the automatic null terminator `'\\0'` = 4 bytes.",
        },
        {
          id: "q-3-4-2",
          topicSlug: "string-basics",
          type: "debugging",
          prompt: "What happens if `out[k] = '\\0';` is omitted after copying characters into `char out[20];`?",
          options: [
            "Nothing, C adds '\\0' automatically",
            "printf(\"%s\", out) reads past the copied characters and prints garbage",
            "Compilation fails",
            "Only the first character prints",
          ],
          correctIndex: 1,
          explanation: "Without `'\\0'`, `%s` continues reading adjacent stack memory until it hits a random zero byte.",
        },
      ],
    },
    {
      slug: "string-library-functions",
      moduleSlug: "array-and-string",
      orderIndex: 5,
      title: "String Library Functions",
      pdfSection: "PDF Section 3.E",
      videoRefs: ["06. String (Part 2)"],
      estimatedMinutes: 25,
      objectives: [
        "Use `<string.h>` functions: `strlen`, `strcpy`, `strncpy`, `strcat`, `strncat`, `strcmp`, `strncmp`, `strchr`, `strrchr`, `strstr`.",
        "Interpret `strcmp` return values (`0`, `< 0`, `> 0`) accurately.",
        "Write custom pointer/index implementations (`myStrlen`, `myStrcpy`, `myStrcat`, `myStrcmp`)—a top exam coding question.",
      ],
      prerequisites: ["String Basics"],
      simpleExplanation: {
        paragraphs: [
          "Including `<string.h>` gives you battle-tested functions for measuring, copying, joining, comparing, and searching C strings.",
          "Critical safety note: `strncpy(d, s, n)` does NOT guarantee a `'\\0'` terminator if `s` has length >= `n`, so you must set `d[n] = '\\0';` manually. Also `strcpy`/`strcat` do not check buffer sizes—ensure the destination array is large enough!",
          "For `strcmp(a, b)`, only the SIGN matters: `0` means equal, `< 0` means `a` comes alphabetically before `b`, and `> 0` means `a` comes after `b`.",
        ],
        keyTerms: [
          { term: "strchr / strrchr", meaning: "Returns pointer to first / last occurrence of character `c` in `s` (or `NULL`)." },
          { term: "strstr(s, sub)", meaning: "Returns pointer to first occurrence of substring `sub` in `s` (or `NULL`)." },
        ],
      },
      syntax: {
        code: `#include <string.h>
size_t len = strlen(s);         // length excluding '\\0'
strcpy(dest, src);              // copies src into dest
strcat(dest, src);              // appends src to end of dest
int cmp = strcmp(a, b);         // 0 if equal, <0 if a<b, >0 if a>b`,
        breakdown: [
          { part: "strlen(s)", meaning: "Returns `size_t` (%zu), counting chars before `'\\0'`." },
          { part: "p - a", meaning: "Pointer subtraction converts strchr/strstr result into an array index." },
        ],
      },
      visuals: [
        {
          title: "<string.h> Quick Reference (PDF 3.E)",
          caption: "All 10 essential functions from the Master Guide.",
          kind: "comparison",
          headers: ["Function", "Action", "Example Result"],
          rows: [
            ["strlen(s)", "Length excluding '\\0'", "strlen(\"abc\") -> 3"],
            ["strcpy(dest, src)", "Copy src to dest", "dest becomes copy of src"],
            ["strncpy(dest, src, n)", "Copy up to n chars (add '\\0' manually!)", "d[n] = '\\0'"],
            ["strcat(dest, src)", "Append src onto dest", "\"Hello\" + \" C\" -> \"Hello C\""],
            ["strcmp(a, b)", "Lexicographical compare", "strcmp(\"apple\", \"banana\") < 0"],
            ["strchr(s, c) / strrchr(s, c)", "First / last char pointer", "p - s gives index"],
            ["strstr(s, sub)", "First substring pointer", "NULL if not found"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Using strlen, strcpy, strcat, strcmp, strchr, strstr",
          code: `#include <stdio.h>
#include <string.h>

int main(void)
{
    char a[50] = "Hello", b[] = " World", c[50], d[50] = "";
    char *p;

    printf("strlen = %zu\\n", strlen(a));        // 5
    strcpy(c, a);                                 // c = "Hello"
    strcat(a, b);                                 // a = "Hello World"
    printf("%s | %s\\n", a, c);
    printf("cmp = %d\\n", strcmp("apple", "banana") < 0); // 1 (negative)

    strncpy(d, a, 5);
    d[5] = '\\0';                                  // manual null terminator
    printf("%s\\n", d);                            // Hello

    p = strstr(a, "World");
    if (p != NULL) printf("World at %ld\\n", (long)(p - a)); // 6
    return 0;
}`,
          expectedOutput: `strlen = 5\nHello World | Hello\ncmp = 1\nHello\nWorld at 6`,
          whatItDoes: "Demonstrates standard `<string.h>` operations and index calculation via `p - a`.",
          howItExecutes: "Modifies `a` in place with `strcat`, safely slices 5 chars into `d`, and locates `\"World\"`.",
          whyResultProduced: "Subtracting base address `a` from returned pointer `p` yields integer index 6.",
          importantLines: ["d[5] = '\\0'; prevents missing terminator after strncpy."],
          sourceNote: "PDF Section 3.E",
        },
        {
          level: "Exam-Oriented",
          title: "P15-P18. Implementing myStrlen, myStrcpy, myStrcat, myStrcmp",
          code: `#include <stdio.h>

int myStrlen(const char *s)
{
    int n = 0;
    while (*s++) n++;
    return n;
}

char *myStrcpy(char *dest, const char *src)
{
    char *start = dest;
    while ((*dest++ = *src++) != '\\0');
    return start;
}

char *myStrcat(char *dest, const char *src)
{
    char *start = dest;
    while (*dest) dest++;
    while ((*dest++ = *src++) != '\\0');
    return start;
}

int myStrcmp(const char *a, const char *b)
{
    while (*a && *a == *b) { a++; b++; }
    return (unsigned char)*a - (unsigned char)*b;
}

int main(void)
{
    char s[50] = "Hello", t[50];
    myStrcat(s, " C");
    myStrcpy(t, s);
    printf("%d | %s | cmp=%d\\n", myStrlen(s), t, myStrcmp(s, t));
    return 0;
}`,
          expectedOutput: "7 | Hello C | cmp=0",
          whatItDoes: "Implements the 4 core `<string.h>` functions from scratch.",
          howItExecutes: "myStrcat advances `dest` to `'\\0'` first, then copies `src` including `'\\0'`.",
          whyResultProduced: "All four rely on `'\\0'` (value 0) as the stopping condition.",
          importantLines: [
            "while (*dest) dest++; locates end of dest before appending.",
            "return (unsigned char)*a - (unsigned char)*b; handles comparison cleanly.",
          ],
          sourceNote: "PDF Section 3.E (P15-P18)",
        },
      ],
      dryRun: {
        title: "Dry Run of myStrcmp(\"cat\", \"car\")",
        description: "Stops at first differing character.",
        columns: ["Step", "*a", "*b", "Equal?", "Return"],
        rows: [
          ["1", "'c'", "'c'", "Yes -> advance", "—"],
          ["2", "'a'", "'a'", "Yes -> advance", "—"],
          ["3", "'t' (116)", "'r' (114)", "No -> stop", "116 - 114 = +2 (> 0)"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Assuming `strcmp(a, b)` returns only `-1`, `0`, or `+1`.",
          fix: "Check `< 0`, `== 0`, or `> 0`; C guarantees only the sign, not `-1/+1`.",
        },
        {
          mistake: "Appending with `strcat(dest, src)` into a `dest` array that has no extra capacity.",
          fix: "Size `dest` to hold `strlen(dest) + strlen(src) + 1` bytes.",
        },
      ],
      examNotes: {
        definitions: ["`<string.h>`: Standard C header for null-terminated string utilities."],
        frequentlyTested: ["Write custom `strlen`, `strcpy`, `strcat`, and `strcmp` without library functions (PDF Exam Tip!)."],
      },
      quiz: [
        {
          id: "q-3-5-1",
          topicSlug: "string-library-functions",
          type: "output_prediction",
          prompt: "If `char a[20] = \"Hi\"; strcat(a, \"!\");`, what is `strlen(a)`?",
          options: ["2", "3", "4", "20"],
          correctIndex: 1,
          explanation: "`\"Hi!\"` has 3 characters excluding `'\\0'` (`strlen` does not count `'\\0'` or unused capacity).",
        },
      ],
    },
    {
      slug: "string-copy-concatenation-comparison",
      moduleSlug: "array-and-string",
      orderIndex: 6,
      title: "String Copy, Concatenation & Comparison",
      pdfSection: "PDF Section 3.F–3.H",
      videoRefs: ["06. String (Part 2)"],
      estimatedMinutes: 20,
      objectives: [
        "Apply selective copy patterns (reverse copy, digits-only copy, prefix slice) using an output index `k++`.",
        "Build formatted strings using multi-step concatenation (`strcpy` + `strcat`).",
        "Implement case-insensitive comparison, prefix check (`strncmp`), and suffix check.",
      ],
      prerequisites: ["String Library Functions"],
      simpleExplanation: {
        paragraphs: [
          "String copy, concatenation, and comparison problems in exams often ask you to customize the rule rather than just calling `strcpy(d, s)` directly.",
          "The core selective-copy pattern is: maintain a write index `int k = 0;`, loop `i` over the source string, copy only characters matching the condition (`out[k++] = s[i];`), and finish with `out[k] = '\\0';`.",
          "For comparison variations: lowercase both characters (`tolower`) for case-insensitive equality, use `strncmp(pre, s, strlen(pre)) == 0` for prefix checks, and compare `s + strlen(s) - strlen(suf)` for suffix checks.",
        ],
        keyTerms: [
          { term: "Write Pointer / Index k", meaning: "Tracks next free slot in `out` when filtering characters." },
          { term: "Prefix / Suffix Check", meaning: "Comparing the leading or trailing `m` characters of a string." },
        ],
      },
      syntax: {
        code: `// Selective copy template
int k = 0;
for (int i = 0; s[i] != '\\0'; i++)
    if (condition(s[i])) out[k++] = s[i];
out[k] = '\\0';`,
        breakdown: [
          { part: "out[k++] = s[i];", meaning: "Writes matching character and increments output position." },
          { part: "out[k] = '\\0';", meaning: "Crucial final step after loop ends." },
        ],
      },
      visuals: [
        {
          title: "Suffix Pointer Math: s + ls - lf",
          caption: "Jumps directly to the last `lf` characters of `s`.",
          kind: "memory",
          ascii: `s = "coding" (ls = 6), suf = "ing" (lf = 3)
ls - lf = 3  -->  s + 3 points to "ing"  -->  strcmp(s + 3, "ing") == 0!`,
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Selective Copy & Formatted Concatenation (PDF 3.F-3.H)",
          code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void)
{
    char s[] = "Hello World 2026", out[50];
    int i, k = 0;

    for (i = 0; s[i]; i++) if (isdigit((unsigned char)s[i])) out[k++] = s[i];
    out[k] = '\\0';
    printf("Digits: %s\\n", out); // 2026

    char first[] = "Istiyaq", sur[] = "Uddin", full[40];
    strcpy(full, first);
    strcat(full, " ");
    strcat(full, sur);
    printf("Full: %s\\n", full);
    return 0;
}`,
          expectedOutput: `Digits: 2026\nFull: Istiyaq Uddin`,
          whatItDoes: "Extracts digits via selective copy and joins two names with a space.",
          howItExecutes:
            "First loop copies `'2'`, `'0'`, `'2'`, `'6'` into `out`. Second section initializes `full` with `strcpy` before appending with `strcat`.",
          whyResultProduced:
            "Using `strcpy` first ensures `full` has a valid starting `'\\0'` before `strcat` runs.",
          importantLines: ["strcpy(full, first); must precede strcat."],
          sourceNote: "PDF Section 3.F–3.H",
        },
        {
          level: "Exam-Oriented",
          title: "Case-Insensitive Compare, Prefix & Suffix Helpers",
          code: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int equalIgnoreCase(char a[], char b[])
{
    int i = 0;
    while (a[i] && b[i])
    {
        if (tolower((unsigned char)a[i]) != tolower((unsigned char)b[i])) return 0;
        i++;
    }
    return a[i] == b[i];
}

int isPrefix(char pre[], char s[]) { return strncmp(pre, s, strlen(pre)) == 0; }

int isSuffix(char suf[], char s[])
{
    size_t ls = strlen(s), lf = strlen(suf);
    return lf <= ls && strcmp(s + ls - lf, suf) == 0;
}

int main(void)
{
    printf("%d %d %d\\n",
           equalIgnoreCase("Hello", "hELLO"),
           isPrefix("pro", "program"),
           isSuffix("ing", "coding"));
    return 0;
}`,
          expectedOutput: "1 1 1",
          whatItDoes: "Checks case-insensitive equality, prefix match, and suffix match.",
          howItExecutes:
            "`equalIgnoreCase` checks `a[i] == b[i]` at the end to verify both strings terminated at the same length.",
          whyResultProduced: "`lf <= ls` guards against negative pointer offset if suffix is longer than `s`.",
          importantLines: ["return a[i] == b[i]; ensures \"app\" != \"apple\"."],
          sourceNote: "PDF Section 3.F–3.H",
        },
      ],
      dryRun: {
        title: "Dry Run of equalIgnoreCase(\"Hi\", \"hi!\")",
        description: "Shows why `return a[i] == b[i];` is essential.",
        columns: ["i", "a[i]", "b[i]", "Action"],
        rows: [
          ["0", "'H'", "'h'", "tolower match -> i=1"],
          ["1", "'i'", "'i'", "tolower match -> i=2"],
          ["2", "'\\0'", "'!'", "Loop exits; a[2] == b[2] is false -> returns 0"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Calling `strcat(full, first)` on an uninitialized `char full[40];`.",
          fix: "Use `strcpy(full, first)` for the first piece (or initialize `full[0] = '\\0'`).",
        },
        {
          mistake: "Forgetting `lf <= ls` before computing `s + ls - lf` in suffix check.",
          fix: "Always verify the suffix isn't longer than the target string.",
        },
      ],
      examNotes: {
        definitions: ["Lexicographical comparison compares ASCII values left-to-right until mismatch or `'\\0'`."],
        frequentlyTested: ["Case-insensitive string compare, string rotation (`strcat(s1, s1)` + `strstr`), and finding smallest/largest string."],
      },
      quiz: [
        {
          id: "q-3-6-1",
          topicSlug: "string-copy-concatenation-comparison",
          type: "debugging",
          prompt: "Why is `char dest[20]; strcat(dest, \"Hi\");` buggy?",
          options: [
            "strcat only works on char*",
            "dest is uninitialized and has no guaranteed '\\0' for strcat to find",
            "\"Hi\" is too short",
            "dest needs size 21",
          ],
          correctIndex: 1,
          explanation: "`strcat` searches for the first `'\\0'` in `dest`; uninitialized stack memory contains garbage.",
        },
      ],
    },
    {
      slug: "array-of-strings",
      moduleSlug: "array-and-string",
      orderIndex: 7,
      title: "Array of Strings & 2D Character Grids",
      pdfSection: "PDF Section 3.I",
      videoRefs: ["06. String (Part 2)", "07. 2D String"],
      estimatedMinutes: 30,
      objectives: [
        "Declare and initialize an array of strings (`char names[N][MAX_LEN]`).",
        "Sort an array of strings alphabetically using `strcmp` and `strcpy` (never `=`).",
        "Treat `char grid[R][C]` as a 2D character grid for row/column counting, palindrome rows, and 8-neighbor checks (Sheet `2D String`).",
      ],
      prerequisites: ["Multidimensional Array", "String Library Functions"],
      simpleExplanation: {
        paragraphs: [
          "An array of strings in C is a 2D `char` array: `char names[5][20]` stores 5 strings, where each row can hold up to 19 characters plus `'\\0'`.",
          "Here `names[i]` is the `i`-th string (you can pass `names[i]` directly to `printf(\"%s\", names[i])`, `strlen`, `strcmp`, or `strcpy`), while `names[i][j]` is the `j`-th character of the `i`-th string.",
          "Crucial rule for sorting strings: you CANNOT swap two string rows with `names[j] = names[j+1];` because arrays are not assignable with `=`. You MUST use `strcpy(tmp, names[j]);`!",
        ],
        analogy:
          "A table of name tags: each row is one full name (`names[i]`), and each column cell inside that row holds one letter (`names[i][j]`).",
        keyTerms: [
          { term: "names[i]", meaning: "i-th string (1D char array row)." },
          { term: "names[i][j]", meaning: "Single char at row i, column j." },
        ],
      },
      syntax: {
        code: `char names[5][20] = {"Rahim", "Karim", "Ayesha", "Zara", "Imran"};
scanf("%19s", names[i]);        // read i-th string (no &)
printf("%s", names[i]);         // print i-th string
char ch = names[i][j];          // access j-th char of i-th string`,
        breakdown: [
          { part: "[5][20]", meaning: "5 rows (strings), each max 19 chars + '\\0'." },
          { part: "strcpy(tmp, names[j])", meaning: "Required when swapping two rows in a 2D char array." },
        ],
      },
      visuals: [
        {
          title: "2D Char Array Memory View (PDF 3.I)",
          caption: "Each row is a null-terminated string.",
          kind: "memory",
          ascii: `names[0] -> [ R | a | h | i | m | \\0 | ... ]
names[1] -> [ K | a | r | i | m | \\0 | ... ]
names[2] -> [ A | y | e | s | h | a  | \\0 ]`,
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1-P8. Longest Name, Search & First-Letter Count",
          code: `#include <stdio.h>
#include <string.h>

int main(void)
{
    char names[5][20] = {"Rahim", "Karim", "Ayesha", "Zara", "Imran"};
    int n = 5, i, longest = 0, cnt = 0;

    for (i = 1; i < n; i++)
        if (strlen(names[i]) > strlen(names[longest])) longest = i;

    for (i = 0; i < n; i++)
        if (names[i][0] == 'A' || names[i][0] == 'a') cnt++;

    printf("Longest=%s, Starts with A=%d\\n", names[longest], cnt);
    return 0;
}`,
          expectedOutput: "Longest=Ayesha, Starts with A=1",
          whatItDoes: "Finds the longest string and counts names starting with 'A'.",
          howItExecutes: "Uses `strlen(names[i])` for whole-string length and `names[i][0]` for first character.",
          whyResultProduced: "Demonstrates combining row-level string functions with character-level indexing.",
          importantLines: ["names[i][0] accesses the first character of the i-th name."],
          sourceNote: "PDF Section 3.I (P1-P8)",
        },
        {
          level: "Exam-Oriented",
          title: "P9. Alphabetical Sort of Strings (Bubble Sort + strcmp + strcpy)",
          code: `#include <stdio.h>
#include <string.h>

int main(void)
{
    char names[5][20] = {"Rahim", "Karim", "Ayesha", "Zara", "Imran"}, tmp[20];
    int n = 5, i, j;

    for (i = 0; i < n - 1; i++)
        for (j = 0; j < n - 1 - i; j++)
            if (strcmp(names[j], names[j + 1]) > 0)
            {
                strcpy(tmp, names[j]);
                strcpy(names[j], names[j + 1]);
                strcpy(names[j + 1], tmp);
            }

    for (i = 0; i < n; i++) printf("%s ", names[i]);
    printf("\\n");
    return 0;
}`,
          expectedOutput: "Ayesha Imran Karim Rahim Zara ",
          whatItDoes: "Sorts an array of 5 names alphabetically.",
          howItExecutes:
            "When `strcmp(names[j], names[j + 1]) > 0`, `names[j]` is alphabetically later, so the three `strcpy` calls swap the rows.",
          whyResultProduced: "Three `strcpy` calls act like `tmp = a; a = b; b = tmp;` for char arrays.",
          importantLines: ["if (strcmp(names[j], names[j + 1]) > 0)"],
          sourceNote: "PDF Section 3.I (P9)",
        },
      ],
      dryRun: {
        title: "Dry Run of First Pass on {\"Rahim\", \"Karim\", \"Ayesha\"}",
        description: "Bubble sort pushing alphabetically largest string to the end.",
        columns: ["j", "Comparison", "Swap?", "Order"],
        rows: [
          ["0", "\"Rahim\" vs \"Karim\" (>0)", "Yes", "Karim, Rahim, Ayesha"],
          ["1", "\"Rahim\" vs \"Ayesha\" (>0)", "Yes", "Karim, Ayesha, Rahim"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Writing `names[j] = names[j + 1];` to swap strings in a 2D array.",
          fix: "Use `strcpy` with a temporary `char tmp[MAX]` buffer.",
        },
        {
          mistake: "Allocating `char names[5][5]` for 5-letter names.",
          fix: "Always leave +1 column for `'\\0'`.",
        },
      ],
      examNotes: {
        definitions: ["Array of strings: 2D char array `char arr[rows][cols]` (or array of string pointers `const char *arr[]`)."],
        frequentlyTested: ["Alphabetical sorting of names using `strcmp` + `strcpy`.", "2D character grid row/column checks (from Sheet `2D String`)."],
      },
      quiz: [
        {
          id: "q-3-7-1",
          topicSlug: "array-of-strings",
          type: "debugging",
          prompt: "Why does `tmp = names[0]; names[0] = names[1];` fail to compile when `char names[3][20], tmp[20];`?",
          options: [
            "names[0] is a char, not a string",
            "Array expressions are non-modifiable lvalues; you must use strcpy()",
            "2D arrays cannot be sorted",
            "tmp is too small",
          ],
          correctIndex: 1,
          explanation: "In C, arrays cannot be assigned directly with `=`. Use `strcpy(tmp, names[0]);`.",
        },
      ],
    },
  ],
};

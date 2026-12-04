import type { ProblemSolution } from "@/types/curriculum";

/**
 * SERVER-ONLY MODULE
 * Never import this file from a "use client" component or initial page props.
 * Solutions are served exclusively by POST /api/problems/[slug]/solution
 * after explicit user confirmation.
 */

function makeDigitSolution(
  digit: number,
  conditionExpr: string,
  approachDesc: string
): ProblemSolution {
  return {
    problemSlug: `pattern-digit-${digit}`,
    code: `#include <stdio.h>

int main(void)
{
    int W, H;
    if (scanf("%d %d", &W, &H) != 2) return 0;

    int mid = H / 2;
    for (int r = 0; r < H; r++)
    {
        for (int c = 0; c < W; c++)
        {
            if (${conditionExpr})
                putchar('*');
            else
                putchar(' ');
        }
        putchar('\\n');
    }
    return 0;
}`,
    approach: approachDesc,
    lineByLine: [
      { lines: "int mid = H / 2;", explanation: "Finds the exact middle row since H is guaranteed odd." },
      { lines: `if (${conditionExpr})`, explanation: "Checks whether cell (r, c) lies on an active 7-segment stroke." },
    ],
    algorithm: [
      "Read W and H.",
      "Compute mid = H / 2.",
      "Iterate r from 0 to H-1 and c from 0 to W-1, printing '*' on active strokes and ' ' elsewhere.",
    ],
    dryRun: `For W=4, H=5, mid=2. Each row checks r against 0, mid, H-1 and c against 0, W-1.`,
    timeComplexity: "O(W * H)",
    spaceComplexity: "O(1)",
    commonMistakes: [
      "Using 1-based indexing and forgetting to adjust H - 1 / W - 1.",
      "Forgetting putchar('\\n') after the column loop.",
    ],
  };
}

const SOLUTIONS: Record<string, ProblemSolution> = {
  "basic-pattern-1-nxn-square": {
    problemSlug: "basic-pattern-1-nxn-square",
    code: `#include <stdio.h>

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++)
            putchar('*');
        putchar('\\n');
    }
    return 0;
}`,
    approach: "Use two nested loops, each running N times.",
    lineByLine: [
      { lines: "for (int i = 0; i < n; i++)", explanation: "Outer loop for N rows." },
      { lines: "for (int j = 0; j < n; j++) putchar('*');", explanation: "Inner loop prints N stars on the current row." },
    ],
    algorithm: ["Read N.", "Run outer loop N times, inner loop N times printing '*'.", "Print newline after each row."],
    dryRun: "N=3: row 0 prints '***\\n', row 1 prints '***\\n', row 2 prints '***\\n'.",
    timeComplexity: "O(N^2)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Printing extra trailing spaces if not requested."],
  },
  "basic-pattern-2-nxm-rectangle": {
    problemSlug: "basic-pattern-2-nxm-rectangle",
    code: `#include <stdio.h>

int main(void)
{
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < m; j++)
            putchar('*');
        putchar('\\n');
    }
    return 0;
}`,
    approach: "Use N as the outer row bound and M as the inner column bound.",
    lineByLine: [
      { lines: "for (int i = 0; i < n; i++)", explanation: "Prints N rows." },
      { lines: "for (int j = 0; j < m; j++)", explanation: "Prints M stars per row." },
    ],
    algorithm: ["Read N and M.", "Loop i=0..N-1, j=0..M-1 printing '*'.", "Print newline after inner loop."],
    dryRun: "N=3, M=2 -> 3 lines of '**'.",
    timeComplexity: "O(N * M)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Swapping N and M in the outer/inner loop bounds."],
  },
  "basic-pattern-6-inverted-pyramid": {
    problemSlug: "basic-pattern-6-inverted-pyramid",
    code: `#include <stdio.h>

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= i - 1; j++) putchar(' ');
        for (int j = 1; j <= 2 * (n - i) + 1; j++) putchar('*');
        putchar('\\n');
    }
    return 0;
}`,
    approach: "For row i (1..N), print i-1 leading spaces followed by 2*(N-i)+1 stars.",
    lineByLine: [
      { lines: "for (int j = 1; j <= i - 1; j++)", explanation: "Indents row i by i-1 spaces." },
      { lines: "for (int j = 1; j <= 2 * (n - i) + 1; j++)", explanation: "Prints 2N-1, 2N-3, ..., 1 stars." },
    ],
    algorithm: ["Read N.", "For each row 1..N, print spaces then stars then newline."],
    dryRun: "N=3: i=1 (0 sp, 5*), i=2 (1 sp, 3*), i=3 (2 sp, 1*).",
    timeComplexity: "O(N^2)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Using 2*i - 1 instead of 2*(N - i) + 1."],
  },
  "gdoc-snake-rectangle": {
    problemSlug: "gdoc-snake-rectangle",
    code: `#include <stdio.h>

int main(void)
{
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++)
    {
        for (int j = 0; j < c; j++)
        {
            int val = (i % 2 == 0) ? (i * c + j + 1) : ((i + 1) * c - j);
            printf("%d%s", val, (j + 1 < c) ? " " : "");
        }
        printf("\\n");
    }
    return 0;
}`,
    approach: "Compute each cell's value directly from row parity: even rows count up, odd rows count down.",
    lineByLine: [
      { lines: "int val = (i % 2 == 0) ? ...", explanation: "Selects left-to-right or right-to-left formula." },
    ],
    algorithm: ["Read R and C.", "For each row i, print C values ascending if i is even, descending if i is odd."],
    dryRun: "R=3, C=4: i=0 -> 1..4; i=1 -> 8..5; i=2 -> 9..12.",
    timeComplexity: "O(R * C)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Trailing spaces or forgetting `(i + 1) * c - j` on odd rows."],
  },
  "gdoc-palindromic-number-pyramid": {
    problemSlug: "gdoc-palindromic-number-pyramid",
    code: `#include <stdio.h>

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++)
    {
        for (int j = 1; j <= n - i; j++) putchar(' ');
        for (int j = 1; j <= i; j++) printf("%d", j);
        for (int j = i - 1; j >= 1; j--) printf("%d", j);
        putchar('\\n');
    }
    return 0;
}`,
    approach: "Three inner loops per row: leading spaces, 1..i ascending, i-1..1 descending.",
    lineByLine: [
      { lines: "for (int j = i - 1; j >= 1; j--)", explanation: "Mirrors digits without repeating peak `i`." },
    ],
    algorithm: ["Read N.", "For row i=1..N: print N-i spaces, 1..i, i-1..1, newline."],
    dryRun: "i=3 (N=4): ' ' + '123' + '21' = ' 12321'.",
    timeComplexity: "O(N^2)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Repeating `i` in the descending loop (printing 123321 instead of 12321)."],
  },
  "pattern-digit-0": makeDigitSolution(0, "r == 0 || r == H - 1 || c == 0 || c == W - 1", "Hollow rectangle border forms digit 0."),
  "pattern-digit-1": makeDigitSolution(1, "c == W - 1", "Rightmost column forms digit 1."),
  "pattern-digit-2": makeDigitSolution(2, "r == 0 || r == mid || r == H - 1 || (r < mid && c == W - 1) || (r > mid && c == 0)", "Three horizontal bars + upper-right + lower-left strokes."),
  "pattern-digit-3": makeDigitSolution(3, "r == 0 || r == mid || r == H - 1 || c == W - 1", "Three horizontal bars + full right stroke."),
  "pattern-digit-4": makeDigitSolution(4, "r == mid || c == W - 1 || (r < mid && c == 0)", "Upper-left + middle bar + full right stroke."),
  "pattern-digit-5": makeDigitSolution(5, "r == 0 || r == mid || r == H - 1 || (r < mid && c == 0) || (r > mid && c == W - 1)", "Three horizontal bars + upper-left + lower-right strokes."),
  "pattern-digit-6": makeDigitSolution(6, "r == 0 || r == mid || r == H - 1 || c == 0 || (r > mid && c == W - 1)", "Three horizontal bars + full left + lower-right strokes."),
  "pattern-digit-7": makeDigitSolution(7, "r == 0 || c == W - 1", "Top bar + full right stroke."),
  "pattern-digit-8": makeDigitSolution(8, "r == 0 || r == mid || r == H - 1 || c == 0 || c == W - 1", "Three horizontal bars + both vertical strokes."),
  "pattern-digit-9": makeDigitSolution(9, "r == 0 || r == mid || r == H - 1 || (r < mid && c == 0) || c == W - 1", "Three horizontal bars + upper-left + full right stroke."),
  "pdf-prime-check-break": {
    problemSlug: "pdf-prime-check-break",
    code: `#include <stdio.h>

int main(void)
{
    int n, isPrime = 1;
    if (scanf("%d", &n) != 1) return 0;
    if (n < 2) isPrime = 0;
    for (int i = 2; i * i <= n; i++)
    {
        if (n % i == 0)
        {
            isPrime = 0;
            break;
        }
    }
    printf(isPrime ? "Prime\\n" : "Not Prime\\n");
    return 0;
}`,
    approach: "Check divisors from 2 up to sqrt(n) and break immediately on first divisor.",
    lineByLine: [
      { lines: "if (n < 2) isPrime = 0;", explanation: "Numbers < 2 (0, 1, negatives) are not prime." },
      { lines: "if (n % i == 0) { isPrime = 0; break; }", explanation: "Early exit once any divisor is found." },
    ],
    algorithm: ["Read N.", "If N < 2, Not Prime.", "Check i from 2 while i*i <= N; break on divisor."],
    dryRun: "N=17: i=2,3,4 (16<=17), none divide -> Prime.",
    timeComplexity: "O(sqrt(N))",
    spaceComplexity: "O(1)",
    commonMistakes: ["Treating 1 as Prime."],
  },
  "pdf-skip-negatives-continue": {
    problemSlug: "pdf-skip-negatives-continue",
    code: `#include <stdio.h>

int main(void)
{
    int n, x, sum = 0;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
    {
        scanf("%d", &x);
        if (x < 0) continue;
        sum += x;
    }
    printf("%d\\n", sum);
    return 0;
}`,
    approach: "Use `continue` to skip adding negative numbers.",
    lineByLine: [{ lines: "if (x < 0) continue;", explanation: "Jumps straight to next iteration." }],
    algorithm: ["Read N.", "Loop N times, read x, skip if x < 0, else add to sum."],
    dryRun: "4, -2(skip), 0, 7, -5(skip) -> sum = 11.",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Using `break` instead of `continue`."],
  },
  "pdf-triple-nested-goto-exit": {
    problemSlug: "pdf-triple-nested-goto-exit",
    code: `#include <stdio.h>

int main(void)
{
    int p;
    if (scanf("%d", &p) != 1) return 0;
    for (int i = 1; i <= 20; i++)
        for (int j = 1; j <= 20; j++)
            for (int k = 1; k <= 20; k++)
                if (i * j * k == p)
                {
                    printf("%d %d %d\\n", i, j, k);
                    goto done;
                }
    printf("Not found\\n");
done:
    return 0;
}`,
    approach: "Break out of all 3 nested loops immediately with `goto done;`.",
    lineByLine: [{ lines: "goto done;", explanation: "Exits all 3 loops at once without extra flags." }],
    algorithm: ["Read P.", "Triple loop 1..20.", "On match, print and goto done; after loops print Not found."],
    dryRun: "P=24 -> i=1, j=2, k=12 (1*2*12=24) -> prints '1 2 12' and exits.",
    timeComplexity: "O(20^3)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Forgetting `done:` at the end or falling into `Not found`."],
  },
  "pdf-gcd-lcm-functions": {
    problemSlug: "pdf-gcd-lcm-functions",
    code: `#include <stdio.h>

long long gcd(long long a, long long b);
long long lcm(long long a, long long b);

int main(void)
{
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    printf("%lld %lld\\n", gcd(a, b), lcm(a, b));
    return 0;
}

long long gcd(long long a, long long b)
{
    while (b != 0) { long long t = b; b = a % b; a = t; }
    return a;
}

long long lcm(long long a, long long b)
{
    return (a / gcd(a, b)) * b;
}`,
    approach: "Euclidean algorithm for GCD, overflow-safe `(a / gcd) * b` for LCM.",
    lineByLine: [{ lines: "return (a / gcd(a, b)) * b;", explanation: "Divides before multiplying to prevent overflow." }],
    algorithm: ["Implement gcd and lcm with prototypes above main."],
    dryRun: "a=12, b=18 -> gcd=6 -> lcm=(12/6)*18=36.",
    timeComplexity: "O(log(min(A, B)))",
    spaceComplexity: "O(1)",
    commonMistakes: ["Multiplying `a * b` before dividing by `gcd`."],
  },
  "pdf-static-call-counter": {
    problemSlug: "pdf-static-call-counter",
    code: `#include <stdio.h>

void track(void)
{
    int normal = 0;
    static int st = 0;
    normal++;
    st++;
    printf("normal=%d static=%d\\n", normal, st);
}

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) track();
    return 0;
}`,
    approach: "Use `static int st = 0;` so `st` retains its count across calls.",
    lineByLine: [{ lines: "static int st = 0;", explanation: "Initialized once for the entire program." }],
    algorithm: ["Read N, call track() N times."],
    dryRun: "Call 1: 1,1; Call 2: 1,2; Call 3: 1,3.",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Forgetting `static` keyword."],
  },
  "pdf-kadane-max-subarray": {
    problemSlug: "pdf-kadane-max-subarray",
    code: `#include <stdio.h>

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    long long x, cur = 0, best = 0;
    for (int i = 0; i < n; i++)
    {
        scanf("%lld", &x);
        if (i == 0) { cur = best = x; }
        else {
            cur = (cur + x > x) ? (cur + x) : x;
            if (cur > best) best = cur;
        }
    }
    printf("%lld\\n", best);
    return 0;
}`,
    approach: "Kadane's O(N) scan maintaining best sum ending here (`cur`) and overall best (`best`).",
    lineByLine: [{ lines: "cur = (cur + x > x) ? (cur + x) : x;", explanation: "Restarts subarray if previous sum hurts." }],
    algorithm: ["Initialize cur and best with a[0].", "Update cur and best for each element."],
    dryRun: "[-2, 1, -3, 4, -1, 2, 1] -> best reaches 6 at [4,-1,2,1].",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Initializing `best = 0` (fails when all numbers are negative)."],
  },
  "pdf-matrix-multiplication": {
    problemSlug: "pdf-matrix-multiplication",
    code: `#include <stdio.h>

int main(void)
{
    int r1, c1, c2;
    if (scanf("%d %d %d", &r1, &c1, &c2) != 3) return 0;
    int a[50][50], b[50][50], c[50][50];
    for (int i = 0; i < r1; i++)
        for (int j = 0; j < c1; j++) scanf("%d", &a[i][j]);
    for (int i = 0; i < c1; i++)
        for (int j = 0; j < c2; j++) scanf("%d", &b[i][j]);

    for (int i = 0; i < r1; i++)
    {
        for (int j = 0; j < c2; j++)
        {
            c[i][j] = 0;
            for (int k = 0; k < c1; k++) c[i][j] += a[i][k] * b[k][j];
            printf("%d%s", c[i][j], (j + 1 < c2) ? " " : "");
        }
        printf("\\n");
    }
    return 0;
}`,
    approach: "Triple nested loop `(i, j, k)` computing dot product of row i and col j.",
    lineByLine: [{ lines: "c[i][j] = 0;", explanation: "Resets accumulator before summing k products." }],
    algorithm: ["Read A (r1xc1) and B (c1xc2).", "Compute C[i][j] = sum_k A[i][k]*B[k][j]."],
    dryRun: "c[0][0] = 1*7 + 2*9 + 3*11 = 58.",
    timeComplexity: "O(r1 * c2 * c1)",
    spaceComplexity: "O(r1 * c2)",
    commonMistakes: ["Forgetting to initialize `c[i][j] = 0`."],
  },
  "pdf-anagram-check": {
    problemSlug: "pdf-anagram-check",
    code: `#include <stdio.h>

int main(void)
{
    char a[1005], b[1005];
    if (scanf("%1000s %1000s", a, b) != 2) return 0;
    int cnt[256] = {0};
    for (int i = 0; a[i]; i++) cnt[(unsigned char)a[i]]++;
    for (int i = 0; b[i]; i++) cnt[(unsigned char)b[i]]--;
    for (int i = 0; i < 256; i++)
        if (cnt[i] != 0) { printf("NO\\n"); return 0; }
    printf("YES\\n");
    return 0;
}`,
    approach: "Increment ASCII bucket counts for A, decrement for B, verify all zeros.",
    lineByLine: [{ lines: "cnt[(unsigned char)a[i]]++;", explanation: "Safely indexes 0..255." }],
    algorithm: ["Read A and B.", "Update 256-entry frequency table.", "Check all entries == 0."],
    dryRun: "listen/silent -> every letter cancels to 0 -> YES.",
    timeComplexity: "O(|A| + |B|)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Not checking lengths or missing frequency reset."],
  },
  "pdf-sort-names-2d-string": {
    problemSlug: "pdf-sort-names-2d-string",
    code: `#include <stdio.h>
#include <string.h>

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char names[100][55], tmp[55];
    for (int i = 0; i < n; i++) scanf("%50s", names[i]);

    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (strcmp(names[j], names[j + 1]) > 0)
            {
                strcpy(tmp, names[j]);
                strcpy(names[j], names[j + 1]);
                strcpy(names[j + 1], tmp);
            }

    for (int i = 0; i < n; i++) printf("%s\\n", names[i]);
    return 0;
}`,
    approach: "Bubble sort 2D char array using `strcmp` and three `strcpy` swaps.",
    lineByLine: [{ lines: "if (strcmp(names[j], names[j + 1]) > 0)", explanation: "Checks alphabetical order." }],
    algorithm: ["Read N names.", "Bubble sort rows with strcpy.", "Print sorted list."],
    dryRun: "Rahim, Karim, Ayesha -> Ayesha, Karim, Rahim.",
    timeComplexity: "O(N^2 * L)",
    spaceComplexity: "O(N * L)",
    commonMistakes: ["Using `names[j] = names[j+1]` instead of `strcpy`."],
  },
  "pdf-pointer-swap-minmax": {
    problemSlug: "pdf-pointer-swap-minmax",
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
    int n, a[1000], mn, mx;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    minMax(a, n, &mn, &mx);
    printf("%d %d\\n", mn, mx);
    return 0;
}`,
    approach: "Pass `&mn` and `&mx` into pointer parameters to return two values at once.",
    lineByLine: [{ lines: "*min = *max = a[0];", explanation: "Initializes both outputs to first element." }],
    algorithm: ["Read array.", "Call minMax(a, n, &mn, &mx).", "Print mn and mx."],
    dryRun: "[5, 2, 9, 1, 7] -> mn=1, mx=9.",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
    commonMistakes: ["Forgetting `*` when writing `*min = a[i]`, which overwrites the pointer instead."],
  },
  "pdf-dynamic-array-average": {
    problemSlug: "pdf-dynamic-array-average",
    code: `#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    int *a = malloc((size_t)n * sizeof(int));
    if (a == NULL) return 1;

    long long sum = 0;
    for (int i = 0; i < n; i++) { scanf("%d", &a[i]); sum += a[i]; }
    printf("Sum=%lld Avg=%.2f\\n", sum, (double)sum / n);

    free(a);
    a = NULL;
    return 0;
}`,
    approach: "Allocate `n * sizeof(int)` on the heap, check NULL, compute sum/avg, and free.",
    lineByLine: [{ lines: "free(a); a = NULL;", explanation: "Releases heap memory cleanly." }],
    algorithm: ["Read N.", "malloc & NULL check.", "Sum elements, print Sum and Avg.", "free(a)."],
    dryRun: "4: 10 20 30 40 -> Sum=100 Avg=25.00.",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
    commonMistakes: ["Integer division `sum / n` without casting to `double`."],
  },
  "pdf-sort-students-struct": {
    problemSlug: "pdf-sort-students-struct",
    code: `#include <stdio.h>

struct Student { int id; char name[30]; float marks; };

int main(void)
{
    int n;
    if (scanf("%d", &n) != 1) return 0;
    struct Student s[100], tmp;
    for (int i = 0; i < n; i++)
        scanf("%d %29s %f", &s[i].id, s[i].name, &s[i].marks);

    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (s[j].marks < s[j + 1].marks ||
               (s[j].marks == s[j + 1].marks && s[j].id > s[j + 1].id))
            {
                tmp = s[j]; s[j] = s[j + 1]; s[j + 1] = tmp;
            }

    for (int i = 0; i < n; i++)
        printf("%d %s %.1f\\n", s[i].id, s[i].name, s[i].marks);
    return 0;
}`,
    approach: "Store students in a struct array and bubble sort with multi-criteria comparison and whole-struct swap.",
    lineByLine: [{ lines: "tmp = s[j]; s[j] = s[j + 1]; s[j + 1] = tmp;", explanation: "Whole structs can be copied with `=`." }],
    algorithm: ["Read N students.", "Bubble sort descending by marks, ascending by id.", "Print sorted records."],
    dryRun: "Karim(92.0), Ayesha(85.0), Rahim(78.5).",
    timeComplexity: "O(N^2)",
    spaceComplexity: "O(N)",
    commonMistakes: ["Using `&` on `s[i].name` in scanf."],
  },
  "pdf-linked-list-operations": {
    problemSlug: "pdf-linked-list-operations",
    code: `#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };

struct Node *insertEnd(struct Node *head, int val)
{
    struct Node *n = malloc(sizeof(struct Node));
    if (!n) exit(1);
    n->data = val; n->next = NULL;
    if (!head) return n;
    struct Node *cur = head;
    while (cur->next) cur = cur->next;
    cur->next = n;
    return head;
}

struct Node *reverse(struct Node *head)
{
    struct Node *prev = NULL, *cur = head, *next;
    while (cur) { next = cur->next; cur->next = prev; prev = cur; cur = next; }
    return prev;
}

int main(void)
{
    int n, x;
    if (scanf("%d", &n) != 1) return 0;
    struct Node *head = NULL;
    for (int i = 0; i < n; i++) { scanf("%d", &x); head = insertEnd(head, x); }
    head = reverse(head);
    for (struct Node *cur = head; cur; cur = cur->next)
        printf("%d -> ", cur->data);
    printf("NULL\\n");
    while (head) { struct Node *t = head; head = head->next; free(t); }
    return 0;
}`,
    approach: "Build singly linked list with `insertEnd`, reverse pointers iteratively, print and free all nodes.",
    lineByLine: [{ lines: "next = cur->next; cur->next = prev;", explanation: "Saves next before flipping pointer." }],
    algorithm: ["Read N ints and append nodes.", "Reverse list in-place.", "Print and free."],
    dryRun: "10->20->30->40->NULL becomes 40->30->20->10->NULL.",
    timeComplexity: "O(N^2) build / O(N) reverse",
    spaceComplexity: "O(N)",
    commonMistakes: ["Forgetting to capture `head = reverse(head);`."],
  },
  "pdf-bitwise-set-bits-count": {
    problemSlug: "pdf-bitwise-set-bits-count",
    code: `#include <stdio.h>

int main(void)
{
    unsigned int n;
    if (scanf("%u", &n) != 1) return 0;
    int c = 0;
    while (n) { n &= (n - 1); c++; }
    printf("%d\\n", c);
    return 0;
}`,
    approach: "Brian Kernighan's algorithm clears the lowest set bit per iteration.",
    lineByLine: [{ lines: "n &= (n - 1);", explanation: "Drops the rightmost 1-bit." }],
    algorithm: ["Read unsigned n.", "Repeat n &= (n-1); c++ while n != 0.", "Print c."],
    dryRun: "29 (11101) -> 11100 -> 11000 -> 10000 -> 0 (4 steps).",
    timeComplexity: "O(set bits)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Using signed `int` for bit operations on high bits."],
  },
  "pdf-file-write-read-sum": {
    problemSlug: "pdf-file-write-read-sum",
    code: `#include <stdio.h>

int main(void)
{
    int n, x, sum = 0;
    if (scanf("%d", &n) != 1) return 0;
    FILE *fp = fopen("numbers.txt", "w");
    if (fp == NULL) return 1;
    for (int i = 0; i < n; i++) { scanf("%d", &x); fprintf(fp, "%d\\n", x); }
    fclose(fp);

    fp = fopen("numbers.txt", "r");
    if (fp == NULL) return 1;
    while (fscanf(fp, "%d", &x) == 1) sum += x;
    fclose(fp);
    printf("%d\\n", sum);
    return 0;
}`,
    approach: "Write inputs to `numbers.txt`, close stream, reopen in `\"r\"` mode, and sum with `fscanf(...) == 1`.",
    lineByLine: [{ lines: "while (fscanf(fp, \"%d\", &x) == 1)", explanation: "Safe EOF loop without `!feof`." }],
    algorithm: ["Open w -> write N ints -> close.", "Open r -> loop fscanf == 1 -> close -> print sum."],
    dryRun: "10 20 30 40 50 written and read back -> 150.",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    commonMistakes: ["Forgetting `fclose(fp)` before reopening for read."],
  },
};

export function getSolutionBySlug(slug: string): ProblemSolution | undefined {
  return SOLUTIONS[slug];
}

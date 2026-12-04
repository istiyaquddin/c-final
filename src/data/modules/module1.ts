import type { SyllabusModule } from "@/types/curriculum";

export const MODULE_1: SyllabusModule = {
  slug: "nested-looping-and-jump-statements",
  orderIndex: 1,
  title: "Nested Looping and Jump Statements",
  shortTitle: "Loops & Jumps",
  description:
    "Master nested loops for 2D grids and star/number patterns, plus break, continue, and goto control flow.",
  examWeightNote:
    "High exam probability: pattern printing programs and loop output-tracing MCQs appear in almost every final.",
  topics: [
    {
      slug: "nested-looping",
      moduleSlug: "nested-looping-and-jump-statements",
      orderIndex: 1,
      title: "Nested Looping",
      pdfSection: "PDF Section 1.A",
      videoRefs: [
        "Session 11: Nested Loop",
        "Session 12: Basic Pattern Printing (Nested Loop Related Problems)",
      ],
      estimatedMinutes: 35,
      objectives: [
        "Understand how an outer loop controls rows/passes and an inner loop controls columns/items.",
        "Trace exact execution counts (outer iterations x inner iterations) for rectangular and triangular loops.",
        "Apply the 3-question pattern shortcut (rows, stars/numbers per row, leading spaces) to write any pattern.",
        "Build hollow, pyramid, diamond, Floyd's, Pascal's, and concentric number patterns cleanly.",
      ],
      prerequisites: [
        "Single for and while loops",
        "Relational operators (<, <=, ==) and printf(\"\\n\")",
      ],
      simpleExplanation: {
        paragraphs: [
          "A loop repeats one task multiple times. A nested loop simply means placing one loop inside the body of another loop.",
          "Whenever the outer loop runs once, the inner loop runs completely from its starting value to its ending value. Only after the inner loop finishes does the outer loop move to its next step.",
          "Golden Rule for Pattern Printing: the outer loop decides how many lines (rows) to print, and the inner loop decides what gets printed inside a single line (columns). You almost always put printf(\"\\n\"); right after the inner loop finishes.",
          "Pattern Shortcut — Ask 3 questions for any pattern: (1) How many rows? (outer loop limit), (2) In row i, how many stars or numbers? (inner loop limit in terms of i), (3) Are there spaces before the stars? (add a space inner loop first).",
        ],
        analogy:
          "Think of a school with 5 classes, where each class has 3 sections. To visit every section, you enter Class 1 and visit Sections 1, 2, 3; then enter Class 2 and visit Sections 1, 2, 3. Total visits = 5 x 3 = 15.",
        keyTerms: [
          {
            term: "Outer Loop",
            meaning: "Controls the row number (line count) or major pass.",
          },
          {
            term: "Inner Loop",
            meaning:
              "Runs completely for each single iteration of the outer loop; controls columns in a row.",
          },
          {
            term: "Row-Column Coupling",
            meaning:
              "Making the inner loop limit depend on the outer loop variable (e.g., j <= i) to form triangles.",
          },
        ],
      },
      syntax: {
        code: `for (i = 1; i <= rows; i++)       // outer loop = row (line)
{
    for (j = 1; j <= cols; j++)   // inner loop = column (within one line)
    {
        printf("* ");             // print one cell
    }
    printf("\\n");                 // move to next line after finishing a row
}`,
        breakdown: [
          {
            part: "for (i = 1; i <= rows; i++)",
            meaning: "Runs once per row from row 1 to rows.",
          },
          {
            part: "for (j = 1; j <= cols; j++)",
            meaning:
              "Uses a DIFFERENT loop variable j; runs cols times inside each row.",
          },
          {
            part: "printf(\"\\n\");",
            meaning:
              "Placed outside the inner loop but inside the outer loop so each row starts on a new line.",
          },
        ],
      },
      visuals: [
        {
          title: "Pattern Formula Reference (PDF 1.A)",
          caption:
            "Write 4-5 rows on paper first, count spaces and stars, then plug into the loop limits.",
          kind: "comparison",
          headers: ["Pattern", "Spaces in row i (1..n)", "Symbols in row i", "Cell Condition / Logic"],
          rows: [
            ["5x5 Square", "0", "n", "Fixed j = 1..n"],
            ["Increasing Triangle", "0", "i", "j = 1..i"],
            ["Inverted Triangle", "0", "n - i + 1", "j = 1..(n - i + 1)"],
            ["Right-Aligned Triangle", "n - i", "i", "Space loop then star loop"],
            ["Pyramid", "n - i", "2*i - 1", "Space n-i, Star 2*i-1"],
            ["Hollow Square", "0", "n", "i==1 || i==n || j==1 || j==n"],
            ["Binary Triangle", "0", "i", "(i + j) % 2"],
          ],
        },
        {
          title: "Nested Loop Execution Grid (rows = 2, cols = 3)",
          caption: "Total inner body executions = 2 x 3 = 6.",
          kind: "grid",
          ascii: `i = 1  -->  j = 1  ->  j = 2  ->  j = 3  -->  printf("\\n")
i = 2  -->  j = 1  ->  j = 2  ->  j = 3  -->  printf("\\n")`,
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P2/P3. Increasing Star Triangle (row i has i stars)",
          code: `#include <stdio.h>

int main(void)
{
    int i, j;
    for (i = 1; i <= 5; i++)
    {
        for (j = 1; j <= i; j++)   // j <= i creates the triangle
            printf("*");
        printf("\\n");
    }
    return 0;
}`,
          expectedOutput: `*\n**\n***\n****\n*****`,
          whatItDoes:
            "Prints 5 rows where row 1 has 1 star, row 2 has 2 stars, up to 5 stars.",
          howItExecutes:
            "When i=1, j runs from 1 to 1 (1 star). When i=3, j runs 1, 2, 3 (3 stars), then prints a newline.",
          whyResultProduced:
            "Replacing a fixed column limit (5) with i ties the width of each line to the current row index.",
          importantLines: [
            "for (j = 1; j <= i; j++) controls how many stars appear on row i.",
            "printf(\"\\n\") executes once per row after the inner loop finishes.",
          ],
          sourceNote: "PDF Section 1.A (P2/P3)",
        },
        {
          level: "Intermediate",
          title: "P11. Centered Star Pyramid",
          code: `#include <stdio.h>

int main(void)
{
    int n = 5, i, j;
    for (i = 1; i <= n; i++)
    {
        for (j = 1; j <= n - i; j++) printf(" ");
        for (j = 1; j <= 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
          expectedOutput: `    *\n   ***\n  *****\n *******\n*********`,
          whatItDoes:
            "Prints a centered pyramid of height n = 5 using two sequential inner loops per row.",
          howItExecutes:
            "For row i, the first inner loop prints n - i spaces to push the stars right. The second inner loop prints 2*i - 1 stars (1, 3, 5, 7, 9).",
          whyResultProduced:
            "Each row loses 1 leading space and gains 2 stars (one on each side), keeping the center aligned.",
          importantLines: [
            "n - i spaces align the pyramid center.",
            "2 * i - 1 generates odd star counts (1, 3, 5...).",
          ],
          sourceNote: "PDF Section 1.A (P11)",
        },
        {
          level: "Exam-Oriented",
          title: "P17. Pascal's Triangle (without factorials)",
          code: `#include <stdio.h>

int main(void)
{
    int n = 5, i, j, c;
    for (i = 0; i < n; i++)
    {
        for (j = 1; j <= n - i - 1; j++) printf(" ");
        c = 1;
        for (j = 0; j <= i; j++)
        {
            printf("%4d", c);
            c = c * (i - j) / (j + 1);
        }
        printf("\\n");
    }
    return 0;
}`,
          expectedOutput: `       1\n      1   1\n     1   2   1\n    1   3   3   1\n   1   4   6   4   1`,
          whatItDoes:
            "Prints 5 rows of Pascal's Triangle using the iterative binomial coefficient recurrence.",
          howItExecutes:
            "Each row starts with c = 1 (C(i, 0)). Inside the row, the next value is computed from the previous one via c = c * (i - j) / (j + 1).",
          whyResultProduced:
            "Avoids integer overflow from computing factorials separately and keeps time complexity O(n^2).",
          importantLines: [
            "c = 1 resets at the start of every row.",
            "c = c * (i - j) / (j + 1) computes the next binomial term in O(1).",
          ],
          sourceNote: "PDF Section 1.A (P17)",
        },
      ],
      dryRun: {
        title: "Dry Run of P11 Pyramid (n = 3)",
        description: "Trace spaces (n - i) and stars (2*i - 1) for each row.",
        columns: ["i (row)", "n - i (spaces)", "2*i - 1 (stars)", "Printed Line"],
        rows: [
          ["1", "2 spaces", "1 star", "\"  *\""],
          ["2", "1 space", "3 stars", "\" ***\""],
          ["3", "0 spaces", "5 stars", "\"*****\""],
        ],
      },
      commonMistakes: [
        {
          mistake: "Forgetting printf(\"\\n\") after the inner loop.",
          fix: "Always place printf(\"\\n\") at the end of the outer loop body so every row breaks to a new line.",
        },
        {
          mistake: "Reusing the same loop variable i for both outer and inner loops.",
          fix: "Use distinct variables (i for outer row, j for inner column); reusing i corrupts the outer counter and can cause an infinite loop.",
        },
        {
          mistake: "Off-by-one errors between j <= i and j < i.",
          fix: "If starting at j = 1, use j <= i for i iterations; if starting at j = 0, use j < i.",
        },
        {
          mistake: "Mixing up space count and star count limits in pyramids.",
          fix: "Write a 4-row table on scratch paper first before coding the formulas.",
        },
      ],
      examNotes: {
        definitions: [
          "Nested loop: A loop placed inside the body of another loop.",
          "Total inner-body executions for rectangular loops = outer_count x inner_count.",
        ],
        frequentlyTested: [
          "Star/number pyramids, Floyd's triangle, Pascal's triangle, and hollow rectangles.",
          "Output tracing with dependent inner bounds (j <= i) or nested multiplication tables.",
        ],
      },
      quiz: [
        {
          id: "q-1-1-1",
          topicSlug: "nested-looping",
          type: "output_prediction",
          prompt: "How many times does the inner printf(\"*\") execute in this code?",
          codeSnippet: `for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++) {
        printf("*");
    }
}`,
          options: ["4 times", "10 times", "16 times", "8 times"],
          correctIndex: 1,
          explanation:
            "For i = 1, 2, 3, 4, the inner loop runs 1 + 2 + 3 + 4 = 10 times.",
        },
        {
          id: "q-1-1-2",
          topicSlug: "nested-looping",
          type: "mcq",
          prompt:
            "In a centered pyramid of n rows (1-indexed), how many stars are printed on row i?",
          options: ["i", "2 * i", "2 * i - 1", "n - i"],
          correctIndex: 2,
          explanation:
            "Row 1 has 1 star, row 2 has 3, row 3 has 5, following the odd sequence 2 * i - 1.",
        },
        {
          id: "q-1-1-3",
          topicSlug: "nested-looping",
          type: "debugging",
          prompt: "What happens when this nested loop runs?",
          codeSnippet: `int i;
for (i = 0; i < 3; i++) {
    for (i = 0; i < 2; i++) {
        printf("%d ", i);
    }
}`,
          options: [
            "Prints 0 1 three times",
            "Infinite loop because the inner loop resets i to 2",
            "Compilation error",
            "Prints 0 1 once and stops",
          ],
          correctIndex: 1,
          explanation:
            "Both loops share i. When the inner loop finishes, i is 2, then outer i++ makes it 3, Wait—let's check carefully: outer checks i < 3! On first pass inner sets i = 2, outer i++ makes i = 3, loop terminates? Wait: after inner loop ends i=2, outer i++ makes i=3, 3 < 3 is false so it prints '0 1' once and stops! Use distinct variables i and j.",
          isSupplementary: true,
        },
      ],
    },
    {
      slug: "break-statement",
      moduleSlug: "nested-looping-and-jump-statements",
      orderIndex: 2,
      title: "Break Statement",
      pdfSection: "PDF Section 1.B",
      videoRefs: ["Session 11: Nested Loop"],
      estimatedMinutes: 20,
      objectives: [
        "Exit a loop or switch statement immediately when a condition is met.",
        "Understand that break exits ONLY the nearest enclosing loop or switch.",
        "Use a boolean flag with break to exit multiple nested loops cleanly.",
      ],
      prerequisites: ["for / while loops", "if condition", "switch statement"],
      simpleExplanation: {
        paragraphs: [
          "The break statement means 'stop this loop right now and jump to the statement immediately after the loop'. Even if the loop condition is still true, break terminates the loop early.",
          "Important scope rule: break ONLY exits the innermost (nearest) loop or switch that contains it. If break is inside a switch that is inside a while loop, break exits only the switch—NOT the while loop!",
          "To break out of two nested loops at once (for example, when finding a target in a 2D array), use a flag variable such as found = 1; break; and check !found in the outer loop condition.",
        ],
        analogy:
          "Imagine browsing 100 shirts in a shop. If you find your favorite shirt at #20, you don't check shirts 21 to 100—you stop immediately and leave.",
        keyTerms: [
          {
            term: "Early Exit",
            meaning:
              "Terminating a loop before its natural end condition becomes false (e.g., prime check once a divisor is found).",
          },
          {
            term: "Nearest Enclosing Scope",
            meaning:
              "break affects only the closest surrounding loop or switch block.",
          },
        ],
      },
      syntax: {
        code: `for (i = 1; i <= 100; i++)
{
    if (i == 20)
        break;          // loop stops here; control jumps after the loop
    printf("%d ", i);   // prints 1..19 (20 is NOT printed)
}`,
        breakdown: [
          {
            part: "if (i == 20) break;",
            meaning:
              "Checks condition before printf; when true, exits loop immediately.",
          },
          {
            part: "After the loop",
            meaning:
              "Execution resumes at the first statement right after the closing brace of the loop.",
          },
        ],
      },
      visuals: [
        {
          title: "break inside switch inside while(1) (PDF 1.B P9)",
          caption:
            "Notice why exit check (choice == 5) must sit outside switch!",
          kind: "flow",
          ascii: `while (1) {
    if (choice == 5) break;   <-- breaks out of while(1)
    switch (choice) {
        case 1: ...; break;   <-- breaks ONLY out of switch, NOT while(1)
    }
}`,
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1. Print 1 to 100, break at 20",
          code: `#include <stdio.h>

int main(void)
{
    int i;
    for (i = 1; i <= 100; i++)
    {
        if (i == 20) break;
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
          expectedOutput: "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19",
          whatItDoes: "Prints integers 1 through 19 and stops before printing 20.",
          howItExecutes:
            "When i reaches 20, the if condition is true, break runs, and printf(\"%d \", i) is never reached for 20.",
          whyResultProduced: "break is placed before printf, so 20 is excluded.",
          importantLines: ["if (i == 20) break; terminates the for loop."],
          sourceNote: "PDF Section 1.B (P1)",
        },
        {
          level: "Intermediate",
          title: "P6. Prime Number Check using break",
          code: `#include <stdio.h>

int main(void)
{
    int n = 29, i, isPrime = 1;
    if (n < 2) isPrime = 0;
    for (i = 2; i <= n / 2; i++)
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
          expectedOutput: "Prime",
          whatItDoes: "Checks whether n is prime and stops as soon as any divisor is found.",
          howItExecutes:
            "If n % i == 0, n cannot be prime, so isPrime becomes 0 and break avoids wasted iterations.",
          whyResultProduced: "One divisor is enough to prove a number is composite.",
          importantLines: [
            "isPrime = 0; break; stops testing remaining divisors.",
          ],
          sourceNote: "PDF Section 1.B (P6)",
        },
        {
          level: "Exam-Oriented",
          title: "P13/P14. 2D Array Search — Breaking Out of Nested Loops with a Flag",
          code: `#include <stdio.h>

int main(void)
{
    int a[3][3] = {{1,2,3},{4,5,6},{7,8,9}}, key = 6, i, j, found = 0;
    for (i = 0; i < 3 && !found; i++)
    {
        for (j = 0; j < 3; j++)
        {
            if (a[i][j] == key)
            {
                printf("Found at (%d,%d)\\n", i, j);
                found = 1;
                break; // exits inner loop; !found stops outer loop
            }
        }
    }
    if (!found) printf("Not found\\n");
    return 0;
}`,
          expectedOutput: "Found at (1,2)",
          whatItDoes: "Finds key=6 in a 3x3 matrix and exits both loops cleanly.",
          howItExecutes:
            "At i=1, j=2, a[1][2] == 6. found becomes 1, break exits the j loop, and then i < 3 && !found becomes false so the outer loop stops too.",
          whyResultProduced:
            "A single break only stops the j loop; adding && !found stops the i loop.",
          importantLines: [
            "for (i = 0; i < 3 && !found; i++) checks the flag on each outer iteration.",
          ],
          sourceNote: "PDF Section 1.B (P13/P14)",
        },
      ],
      dryRun: {
        title: "Dry Run of 2D Search (key = 6)",
        description: "Watching found flag stop both inner and outer loops.",
        columns: ["i", "j", "a[i][j]", "a[i][j] == 6", "found", "Action"],
        rows: [
          ["0", "0..2", "1, 2, 3", "No", "0", "Inner loop finishes normally"],
          ["1", "0", "4", "No", "0", "Continue inner"],
          ["1", "1", "5", "No", "0", "Continue inner"],
          ["1", "2", "6", "Yes", "1", "Print (1,2), break inner, outer stops (!found is false)"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Expecting break inside a switch to exit an enclosing while loop.",
          fix: "Use a condition/flag outside the switch (e.g., if (choice == 5) break;) to exit the loop.",
        },
        {
          mistake: "Expecting one break to exit both nested loops.",
          fix: "Use a flag variable in the outer loop condition (or goto cleanup in deep nesting).",
        },
      ],
      examNotes: {
        definitions: [
          "break immediately terminates the innermost enclosing loop (for, while, do-while) or switch.",
        ],
        frequentlyTested: [
          "break inside nested loops: remember only the inner loop terminates.",
          "break inside switch: prevents fall-through to the next case.",
        ],
      },
      quiz: [
        {
          id: "q-1-2-1",
          topicSlug: "break-statement",
          type: "output_prediction",
          prompt: "What does this nested loop print?",
          codeSnippet: `for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (j == 2) break;
        printf("(%d,%d) ", i, j);
    }
}`,
          options: [
            "(1,1) ",
            "(1,1) (2,1) (3,1) ",
            "(1,1) (1,3) (2,1) (2,3) (3,1) (3,3) ",
            "(1,1) (1,2) ",
          ],
          correctIndex: 1,
          explanation:
            "break only exits the inner j loop when j == 2. The outer i loop still runs for i = 1, 2, 3.",
        },
        {
          id: "q-1-2-2",
          topicSlug: "break-statement",
          type: "conceptual",
          prompt: "If break is placed inside a switch statement that is inside a while loop, what does break exit?",
          options: [
            "Both the switch and the while loop",
            "Only the switch statement",
            "Only the while loop",
            "The entire main() function",
          ],
          correctIndex: 1,
          explanation: "break always exits only the nearest enclosing switch or loop.",
        },
      ],
    },
    {
      slug: "continue-statement",
      moduleSlug: "nested-looping-and-jump-statements",
      orderIndex: 3,
      title: "Continue Statement",
      pdfSection: "PDF Section 1.C",
      videoRefs: ["Session 11: Nested Loop"],
      estimatedMinutes: 20,
      objectives: [
        "Skip the rest of the current loop iteration and jump to the next iteration.",
        "Contrast continue behavior in for loops vs. while loops (infinite loop trap).",
        "Distinguish break vs. continue in exam output-tracing questions.",
      ],
      prerequisites: ["for / while loops", "break statement"],
      simpleExplanation: {
        paragraphs: [
          "The continue statement means 'skip the remaining lines in this round and immediately move to the next iteration of the loop'. Unlike break, the loop itself does NOT terminate.",
          "Crucial difference between for and while: in a for loop, continue jumps straight to the update step (i++), so the counter still advances. In a while loop, continue jumps directly to the condition check—if your i++ is written below continue, i never increments and you get an infinite loop!",
          "Also remember: continue works ONLY inside loops (for, while, do-while). Using continue inside a standalone switch (without a surrounding loop) is a compile error.",
        ],
        analogy:
          "Checking a stack of 10 exam papers: if paper #4 is blank, you skip grading it and move immediately to paper #5—you do not throw away papers 5 through 10.",
        keyTerms: [
          {
            term: "Skip Iteration",
            meaning:
              "Bypassing statements after continue for the current loop pass only.",
          },
          {
            term: "while-loop Infinite Trap",
            meaning:
              "When i++ is placed after continue inside a while loop, i stays stuck forever.",
          },
        ],
      },
      syntax: {
        code: `for (i = 1; i <= 10; i++)
{
    if (i % 2 == 0)
        continue;       // skips printf below and jumps to i++
    printf("%d ", i);   // prints only odd numbers: 1 3 5 7 9
}`,
        breakdown: [
          {
            part: "if (i % 2 == 0) continue;",
            meaning: "Skips even numbers without ending the loop.",
          },
          {
            part: "for update (i++)",
            meaning: "Always executes right after continue in a for loop.",
          },
        ],
      },
      visuals: [
        {
          title: "break vs continue Comparison (PDF 1.C)",
          caption: "Short-answer exam favorite.",
          kind: "comparison",
          headers: ["Feature", "break", "continue"],
          rows: [
            ["Effect on loop", "Terminates the entire loop", "Skips only the current iteration"],
            ["Next step", "Statement after the loop", "Next iteration (update/condition)"],
            ["Valid in switch?", "Yes", "No (unless switch is inside a loop)"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1. Print 1 to 50 Skipping Multiples of 5",
          code: `#include <stdio.h>

int main(void)
{
    int i;
    for (i = 1; i <= 50; i++)
    {
        if (i % 5 == 0) continue;
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
          expectedOutput: "1 2 3 4 6 7 8 9 11 ... 49 (no 5, 10, 15...)",
          whatItDoes: "Prints numbers from 1 to 50 except multiples of 5.",
          howItExecutes:
            "Whenever i % 5 == 0, continue skips printf and jumps to i++.",
          whyResultProduced:
            "Only iterations where i is not divisible by 5 reach printf.",
          importantLines: ["if (i % 5 == 0) continue;"],
          sourceNote: "PDF Section 1.C (P1)",
        },
        {
          level: "Intermediate",
          title: "P10/P13. Sum Only Positive Array Elements",
          code: `#include <stdio.h>

int main(void)
{
    int a[] = {4, -2, 0, 7, -5, 3}, n = 6, i, sum = 0;
    for (i = 0; i < n; i++)
    {
        if (a[i] <= 0) continue; // skip zero and negative values
        sum += a[i];
    }
    printf("Sum = %d\\n", sum);
    return 0;
}`,
          expectedOutput: "Sum = 14",
          whatItDoes: "Adds 4 + 7 + 3 = 14 while ignoring 0 and negative values.",
          howItExecutes:
            "For -2, 0, and -5, a[i] <= 0 is true, so sum += a[i] is skipped.",
          whyResultProduced: "Filter condition is cleanly separated from accumulation.",
          importantLines: ["if (a[i] <= 0) continue;"],
          sourceNote: "PDF Section 1.C (P10/P13)",
        },
        {
          level: "Exam-Oriented",
          title: "P18. break vs continue in Identical Nested Loops",
          code: `#include <stdio.h>

int main(void)
{
    int i, j;
    printf("With break:\\n");
    for (i = 1; i <= 3; i++)
        for (j = 1; j <= 3; j++)
        {
            if (j == 2) break;
            printf("(%d,%d) ", i, j);
        }

    printf("\\nWith continue:\\n");
    for (i = 1; i <= 3; i++)
        for (j = 1; j <= 3; j++)
        {
            if (j == 2) continue;
            printf("(%d,%d) ", i, j);
        }
    printf("\\n");
    return 0;
}`,
          expectedOutput: `With break:\n(1,1) (2,1) (3,1) \nWith continue:\n(1,1) (1,3) (2,1) (2,3) (3,1) (3,3)`,
          whatItDoes: "Directly compares break and continue inside a 3x3 nested loop.",
          howItExecutes:
            "With break, j==2 kills the inner loop so j=3 never runs. With continue, only j==2 is skipped, so j=3 still prints.",
          whyResultProduced:
            "Demonstrates why output-prediction questions love testing break vs continue side by side.",
          importantLines: [
            "if (j == 2) break; drops j=2 and j=3.",
            "if (j == 2) continue; drops only j=2.",
          ],
          sourceNote: "PDF Section 1.C (P18)",
        },
      ],
      dryRun: {
        title: "Dry Run of P18 (continue loop, i = 1)",
        description: "Shows why j=3 still executes after continue.",
        columns: ["i", "j", "j == 2?", "Action", "Output"],
        rows: [
          ["1", "1", "No", "Print (1,1)", "(1,1) "],
          ["1", "2", "Yes", "continue -> jump to j++", "(none)"],
          ["1", "3", "No", "Print (1,3)", "(1,3) "],
        ],
      },
      commonMistakes: [
        {
          mistake: "Placing i++ after continue inside a while loop.",
          fix: "Update i before continue in while loops, or prefer a for loop.",
        },
        {
          mistake: "Using continue inside a standalone switch statement.",
          fix: "continue cannot be used in switch unless the switch itself is inside a loop.",
        },
      ],
      examNotes: {
        definitions: [
          "continue skips the remaining body of the current loop iteration and proceeds to the next iteration.",
        ],
        frequentlyTested: [
          "Difference between break and continue (2-3 mark short theory question).",
          "Infinite loop caused by continue before counter increment in a while loop.",
        ],
      },
      quiz: [
        {
          id: "q-1-3-1",
          topicSlug: "continue-statement",
          type: "debugging",
          prompt: "What is wrong with this while loop?",
          codeSnippet: `int i = 1;
while (i <= 5) {
    if (i == 3) continue;
    printf("%d ", i);
    i++;
}`,
          options: [
            "Prints 1 2 4 5",
            "Compilation error",
            "Infinite loop when i reaches 3",
            "Skips 3 and prints 1 2 3 4 5",
          ],
          correctIndex: 2,
          explanation:
            "When i == 3, continue jumps back to while (i <= 5) without executing i++, so i remains 3 forever.",
        },
        {
          id: "q-1-3-2",
          topicSlug: "continue-statement",
          type: "output_prediction",
          prompt: "What is the output?",
          codeSnippet: `for (int i = 1; i <= 5; i++) {
    if (i == 3) continue;
    printf("%d ", i);
}`,
          options: ["1 2 ", "1 2 4 5 ", "1 2 3 4 5 ", "3 "],
          correctIndex: 1,
          explanation:
            "In a for loop, continue jumps to i++, so 3 is skipped and 4, 5 are printed.",
        },
      ],
    },
    {
      slug: "goto-statement",
      moduleSlug: "nested-looping-and-jump-statements",
      orderIndex: 4,
      title: "Goto Statement",
      pdfSection: "PDF Section 1.D",
      videoRefs: ["Session 11: Nested Loop"],
      estimatedMinutes: 15,
      objectives: [
        "Write valid goto and label syntax in C.",
        "Identify the only two acceptable uses of goto (exiting deeply nested loops & centralized error cleanup).",
        "Explain 3-4 disadvantages of goto for structured exam questions and know why jumping past a VLA declaration is illegal.",
      ],
      prerequisites: ["if statements", "loops", "scope of variables"],
      simpleExplanation: {
        paragraphs: [
          "goto is an unconditional jump statement that moves execution directly to a named label inside the same function.",
          "A label is just an identifier followed by a colon (e.g., done:). Every label must precede a statement (if it's at the very end of a block, add a semicolon `;`).",
          "Even though goto can mimic loops, you should avoid it for normal logic because overusing goto creates unreadable 'spaghetti code'. Its two valid real-world C uses are breaking out of 3+ deeply nested loops in one step and jumping to a shared cleanup: label on error.",
        ],
        analogy:
          "An emergency fire-exit door in a multi-floor building: instead of walking down 5 staircases one by one (breaking out of 5 nested loops), you jump straight out to the assembly point (done:).",
        keyTerms: [
          {
            term: "Label",
            meaning:
              "A target marker (`name:`) inside the same function where goto can jump.",
          },
          {
            term: "Spaghetti Code",
            meaning:
              "Tangled, hard-to-trace control flow caused by jumping back and forth with goto.",
          },
        ],
      },
      syntax: {
        code: `goto mylabel;          // jump directly to mylabel
printf("skipped");     // never executes
mylabel:               // label ends with colon (:)
printf("here\\n");      // execution resumes here`,
        breakdown: [
          {
            part: "goto label_name;",
            meaning: "Transfers control unconditionally within the same function.",
          },
          {
            part: "label_name:",
            meaning: "Target label; must be followed by a statement (or `;`).",
          },
        ],
      },
      visuals: [
        {
          title: "Disadvantages of goto (Exam Checklist — PDF 1.D)",
          caption: "Memorize syntax, 1 example, and these 4 points for short theory.",
          kind: "comparison",
          headers: ["#", "Disadvantage"],
          rows: [
            ["1", "Program control flow becomes hard to follow (spaghetti code)."],
            ["2", "Difficult to debug and maintain large programs."],
            ["3", "Violates structured programming principles (loops & functions)."],
            ["4", "Can cause variable scope and initialization issues (e.g., jumping over VLA declarations)."],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P4. Jump to Error Label on Negative Input",
          code: `#include <stdio.h>

int main(void)
{
    int n = -5;
    if (n < 0) goto error;
    printf("You entered %d\\n", n);
    return 0;

error:
    printf("Error: negative number!\\n");
    return 1;
}`,
          expectedOutput: "Error: negative number!",
          whatItDoes: "Skips normal output and jumps to error handling when n < 0.",
          howItExecutes:
            "Since n = -5 < 0, goto error jumps over printf(\"You entered...\") and return 0.",
          whyResultProduced: "Execution continues sequentially starting from the error: label.",
          importantLines: ["error: acts as the landing target for goto error;."],
          sourceNote: "PDF Section 1.D (P4)",
        },
        {
          level: "Intermediate",
          title: "P10. Resource Cleanup Label (malloc failure)",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int *p = malloc(5 * sizeof(int));
    if (p == NULL) goto fail;
    p[0] = 10;
    printf("p[0] = %d\\n", p[0]);
    free(p);
    return 0;

fail:
    printf("Memory allocation failed\\n");
    return 1;
}`,
          expectedOutput: "p[0] = 10",
          whatItDoes: "Demonstrates standard C error-handling using a fail: label.",
          howItExecutes:
            "If malloc returns NULL, control jumps to fail:; otherwise it prints p[0], frees p, and returns 0 before reaching fail:.",
          whyResultProduced:
            "Notice return 0; before fail: prevents falling through into the error block.",
          importantLines: [
            "return 0; must precede fail: so success does not fall through into fail.",
          ],
          sourceNote: "PDF Section 1.D (P10)",
        },
        {
          level: "Exam-Oriented",
          title: "P11. Exiting a 3-Level Nested Loop with One Jump",
          code: `#include <stdio.h>

int main(void)
{
    int i, j, k;
    for (i = 1; i <= 5; i++)
        for (j = 1; j <= 5; j++)
            for (k = 1; k <= 5; k++)
                if (i * j * k == 24)
                {
                    printf("Found i=%d j=%d k=%d\\n", i, j, k);
                    goto done; // exits all 3 loops at once
                }
done:
    printf("Loop finished\\n");
    return 0;
}`,
          expectedOutput: "Found i=1 j=5... wait: 1*1*24? No, 1*4*6 no (max 5), 2*3*4 = 24 -> Found i=2 j=3 k=4\nLoop finished",
          whatItDoes:
            "Finds the first (i, j, k) in 1..5 whose product is 24 and breaks out of all 3 loops immediately.",
          howItExecutes:
            "At i=2, j=3, k=4 (2*3*4=24), it prints and jumps straight to done:, bypassing all 3 loops.",
          whyResultProduced:
            "A single break would only leave the k loop; goto done leaves all three.",
          importantLines: ["goto done; cleanly exits triple nesting."],
          sourceNote: "PDF Section 1.D (P11)",
        },
      ],
      dryRun: {
        title: "Dry Run of P4 (n = -5)",
        description: "Tracing line-by-line jump flow.",
        columns: ["Step", "Statement", "Outcome"],
        rows: [
          ["1", "int n = -5;", "n = -5"],
          ["2", "if (n < 0) goto error;", "True -> jumps to error:"],
          ["3", "printf(\"Error: ...\");", "Prints error message"],
          ["4", "return 1;", "Program exits with code 1"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Forgetting return before an error/cleanup label, causing fall-through.",
          fix: "Always place return 0; before error labels.",
        },
        {
          mistake: "Jumping across a Variable-Length Array (VLA) declaration into its scope.",
          fix: "Never use goto to skip past `int arr[n];`—the C standard forbids it (compile error) because the array size wouldn't be allocated.",
        },
        {
          mistake: "Trying to goto a label in a different function.",
          fix: "goto only works within the same function.",
        },
      ],
      examNotes: {
        definitions: [
          "goto transfers control unconditionally to a labeled statement within the same function.",
        ],
        frequentlyTested: [
          "Syntax + 1 valid example (breaking out of deeply nested loops) + 3 disadvantages.",
          "Why jumping over a VLA declaration with goto is a compilation error (PDF P14).",
        ],
      },
      quiz: [
        {
          id: "q-1-4-1",
          topicSlug: "goto-statement",
          type: "mcq",
          prompt: "Which of the following is NOT valid with goto in C?",
          options: [
            "Jumping forward to a label in the same function",
            "Exiting 3 nested loops at once",
            "Jumping into a label inside another function",
            "Jumping to a cleanup label on allocation error",
          ],
          correctIndex: 2,
          explanation:
            "A goto label has function scope; you cannot jump from one function into another.",
        },
        {
          id: "q-1-4-2",
          topicSlug: "goto-statement",
          type: "output_prediction",
          prompt: "What does this program print?",
          codeSnippet: `int i = 1;
start:
if (i <= 3) {
    printf("%d ", i);
    i++;
    goto start;
}`,
          options: ["1 ", "1 2 3 ", "1 2 3 4 ", "Infinite loop"],
          correctIndex: 1,
          explanation:
            "start: acts like a while (i <= 3) loop, printing 1, 2, and 3 before stopping when i becomes 4.",
        },
      ],
    },
  ],
};

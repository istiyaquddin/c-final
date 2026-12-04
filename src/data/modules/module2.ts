import type { SyllabusModule } from "@/types/curriculum";

export const MODULE_2: SyllabusModule = {
  slug: "function",
  orderIndex: 2,
  title: "Function",
  shortTitle: "Functions",
  description:
    "Write modular C programs with user-defined functions, prototypes, pass-by-value vs. address, recursion, and storage classes.",
  examWeightNote:
    "Core exam focus: recursion call-stack tracing, static variable output prediction, and pass-by-value vs. pass-by-reference.",
  topics: [
    {
      slug: "defining-and-accessing-a-function",
      moduleSlug: "function",
      orderIndex: 1,
      title: "Defining and Accessing a Function",
      pdfSection: "PDF Section 2.A",
      videoRefs: ["Session 18: Function (Part 1)", "09. Function (Part 2)"],
      estimatedMinutes: 30,
      objectives: [
        "Explain why modular functions improve code reuse, readability, and debugging.",
        "Distinguish the 3 parts of using a function: declaration, definition, and call.",
        "Choose appropriate return types (int, double, char, void) and use return correctly.",
      ],
      prerequisites: ["Variables and data types", "Basic loops and conditionals"],
      simpleExplanation: {
        paragraphs: [
          "A function is a small, named block of code designed to perform one specific job. Once written, you can call it by name as many times as you need.",
          "Using functions avoids repeating the same logic, breaks a large problem into small testable pieces, and lets you call built-in library functions (like printf or sqrt) as well as your own.",
          "Every non-void function must return a value matching its return_type using the return statement, which also immediately ends that function call. A void function returns nothing.",
        ],
        analogy:
          "Think of a blender: you put fruit in (parameters), the blender spins inside (function body), and pours out juice (return value). You don't rebuild the blender every time—you just press the button (function call).",
        keyTerms: [
          {
            term: "return_type",
            meaning:
              "Data type of the result sent back (int, float, double, char, or void for no return value).",
          },
          {
            term: "Function Call",
            meaning:
              "Invoking the function by name with parentheses, e.g., s = add(3, 4);.",
          },
          {
            term: "Modular Programming",
            meaning:
              "Building small helper functions (e.g., isPrime) and composing higher-level tasks (like primesInRange) from them.",
          },
        ],
      },
      syntax: {
        code: `return_type function_name(parameter_list)
{
    // function body
    return value;   // omit or use bare 'return;' if return_type is void
}`,
        breakdown: [
          {
            part: "return_type",
            meaning: "Type of value returned to caller (use void if none).",
          },
          {
            part: "function_name",
            meaning: "Valid C identifier used to call the function.",
          },
          {
            part: "parameter_list",
            meaning: "Comma-separated input variables (or void if no inputs).",
          },
          {
            part: "return value;",
            meaning: "Sends result back to caller and exits the function.",
          },
        ],
      },
      visuals: [
        {
          title: "Three Parts of a Function (PDF 2.A)",
          caption: "Every C function involves declaration, definition, and call.",
          kind: "comparison",
          headers: ["Part", "Purpose", "Example"],
          rows: [
            ["Declaration (prototype)", "Tells compiler the signature ahead of time", "int add(int, int);"],
            ["Definition", "Contains the actual implementation body", "int add(int a, int b) { return a + b; }"],
            ["Call (accessing)", "Executes the function with arguments", "s = add(3, 4);"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1-P3. void vs Returning Functions (hello, add)",
          code: `#include <stdio.h>

void hello(void)
{
    printf("Hello World\\n");
}

int add(int a, int b)
{
    return a + b;
}

int main(void)
{
    hello();
    printf("Sum = %d\\n", add(10, 20));
    return 0;
}`,
          expectedOutput: `Hello World\nSum = 30`,
          whatItDoes:
            "Demonstrates calling a void function with no parameters and an int-returning function.",
          howItExecutes:
            "main calls hello() which prints and returns; then add(10, 20) computes 30 and passes it to printf.",
          whyResultProduced:
            "hello() executes side effects (printing) without returning a value, while add() evaluates to 30.",
          importantLines: [
            "void hello(void) takes no arguments and returns nothing.",
            "return a + b; hands 30 back to printf.",
          ],
          sourceNote: "PDF Section 2.A (P1-P3)",
        },
        {
          level: "Intermediate",
          title: "P16 & P31. Modular Prime Check and Primes in Range",
          code: `#include <stdio.h>

int isPrime(int n)
{
    int i;
    if (n < 2) return 0;
    for (i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

void primesInRange(int lo, int hi)
{
    int i;
    for (i = lo; i <= hi; i++)
        if (isPrime(i)) printf("%d ", i);
    printf("\\n");
}

int main(void)
{
    primesInRange(10, 30);
    return 0;
}`,
          expectedOutput: "11 13 17 19 23 29",
          whatItDoes:
            "Uses a single-purpose isPrime(n) helper inside primesInRange(lo, hi).",
          howItExecutes:
            "isPrime checks divisors up to sqrt(n) via i * i <= n and returns 0 immediately upon finding any divisor.",
          whyResultProduced:
            "Returning early inside a function works just like break+flag, making the code concise.",
          importantLines: [
            "if (n % i == 0) return 0; immediately exits isPrime.",
            "primesInRange reuses isPrime cleanly.",
          ],
          sourceNote: "PDF Section 2.A (P16, P31-P33)",
        },
        {
          level: "Exam-Oriented",
          title: "P23/P24. Euclid GCD & Overflow-Safe LCM Functions",
          code: `#include <stdio.h>

int gcd(int a, int b)
{
    int t;
    while (b != 0)
    {
        t = b;
        b = a % b;
        a = t;
    }
    return a;
}

int lcm(int a, int b)
{
    return a / gcd(a, b) * b; // divide first to reduce overflow risk
}

int main(void)
{
    printf("GCD=%d LCM=%d\\n", gcd(12, 18), lcm(12, 18));
    return 0;
}`,
          expectedOutput: "GCD=6 LCM=36",
          whatItDoes: "Computes GCD using Euclid's algorithm and LCM using GCD.",
          howItExecutes:
            "gcd(12, 18) -> (18, 12) -> (12, 6) -> (6, 0) returns 6. lcm evaluates 12 / 6 * 18 = 36.",
          whyResultProduced: "Dividing by gcd(a, b) before multiplying by b avoids intermediate overflow.",
          importantLines: ["return a / gcd(a, b) * b;"],
          sourceNote: "PDF Section 2.A (P23/P24)",
        },
      ],
      dryRun: {
        title: "Dry Run of gcd(12, 18)",
        description: "Tracing Euclidean remainder steps until b becomes 0.",
        columns: ["Iteration", "a", "b", "a % b", "Next (a, b)"],
        rows: [
          ["1", "12", "18", "12", "(18, 12)"],
          ["2", "18", "12", "6", "(12, 6)"],
          ["3", "12", "6", "0", "(6, 0) -> loop ends, returns 6"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Trying to assign or print the result of a void function (`x = hello();`).",
          fix: "Only call void functions as standalone statements.",
        },
        {
          mistake: "Returning int from a division function (`7 / 2` gives `3`, not `3.5`).",
          fix: "Use double/float return type and parameters for fractional division.",
        },
        {
          mistake: "Forgetting the return statement in a non-void function.",
          fix: "Ensure every code path in a non-void function returns a value.",
        },
      ],
      examNotes: {
        definitions: [
          "Function: A self-contained subprogram that performs a specific task and optionally returns a value.",
        ],
        frequentlyTested: [
          "Writing helper functions for prime, palindrome, Armstrong, GCD/LCM, and series sum.",
          "Tracing calls where one function calls another (e.g., max3 calling max2, lcm calling gcd).",
        ],
      },
      quiz: [
        {
          id: "q-2-1-1",
          topicSlug: "defining-and-accessing-a-function",
          type: "debugging",
          prompt: "Why does `int x = greet();` fail to compile if `void greet(void)` is used?",
          options: [
            "greet has no parameters",
            "A void function does not produce a value to assign to x",
            "int cannot store function names",
            "greet must be declared after main",
          ],
          correctIndex: 1,
          explanation:
            "Functions with return type `void` return no value, so they cannot appear on the right-hand side of an assignment.",
        },
        {
          id: "q-2-1-2",
          topicSlug: "defining-and-accessing-a-function",
          type: "output_prediction",
          prompt: "What does `divide(7, 2)` return if defined as `int divide(int a, int b) { return a / b; }`?",
          options: ["3.5", "3", "4", "3.0"],
          correctIndex: 1,
          explanation:
            "Both `a` and `b` are ints and the return type is `int`, so integer division yields 3.",
        },
      ],
    },
    {
      slug: "function-prototypes",
      moduleSlug: "function",
      orderIndex: 2,
      title: "Function Prototypes",
      pdfSection: "PDF Section 2.B",
      videoRefs: ["Session 18: Function (Part 1)"],
      estimatedMinutes: 15,
      objectives: [
        "Write correct function prototypes with trailing semicolons.",
        "Explain why prototypes are needed when defining functions below main().",
        "Identify conflicting-type errors between prototype and definition.",
      ],
      prerequisites: ["Defining and Accessing a Function"],
      simpleExplanation: {
        paragraphs: [
          "A function prototype is the 'ID card' of a function: it tells the compiler the function's name, return type, and parameter types—without the body.",
          "Because a C compiler reads your file from top to bottom, if main() calls add(4, 5) before add's definition appears later in the file, the compiler needs a prototype above main() so it knows how to type-check the call.",
          "In a prototype, parameter variable names are optional (both `int add(int, int);` and `int add(int a, int b);` are valid), and the semicolon at the end is mandatory.",
        ],
        analogy:
          "Like a table of contents at the front of a book: it tells you chapter titles and locations before you read the full chapters later.",
        keyTerms: [
          {
            term: "Prototype (Declaration)",
            meaning:
              "Header signature ending with `;` placed before the first call (or in a `.h` file).",
          },
          {
            term: "Implicit Declaration",
            meaning:
              "Old C89 assumed undeclared functions returned int; modern C99+ treats missing prototypes as warnings/errors.",
          },
        ],
      },
      syntax: {
        code: `return_type function_name(type1, type2);   // semicolon is mandatory!

// Example:
int add(int a, int b);   // parameter names optional: int add(int, int);`,
        breakdown: [
          {
            part: "; (semicolon)",
            meaning: "Distinguishes a declaration from a function definition.",
          },
          {
            part: "(type1, type2)",
            meaning: "Lets compiler verify argument count and types at every call site.",
          },
        ],
      },
      visuals: [
        {
          title: "Declaration vs Definition vs Call (PDF 2.B P17)",
          caption: "Classic 3-mark comparison question.",
          kind: "comparison",
          headers: ["Concept", "What It Does", "Code Example"],
          rows: [
            ["Declaration (Prototype)", "Tells compiler the signature; no body", "int add(int, int);"],
            ["Definition", "Provides actual executable body", "int add(int a, int b) { return a + b; }"],
            ["Call", "Invokes the function at runtime", "sum = add(3, 4);"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1-P4. Prototypes Above main(), Definitions Below",
          code: `#include <stdio.h>

int   add(int a, int b);
float average(float a, float b);
void  greet(void);
char  firstLetter(char s[]);

int main(void)
{
    greet();
    printf("%d\\n", add(4, 5));
    printf("%.1f\\n", average(3, 4));
    printf("%c\\n", firstLetter("hello"));
    return 0;
}

int add(int a, int b)           { return a + b; }
float average(float a, float b) { return (a + b) / 2; }
void greet(void)                { printf("Hello!\\n"); }
char firstLetter(char s[])      { return s[0]; }`,
          expectedOutput: `Hello!\n9\n3.5\nh`,
          whatItDoes:
            "Declares four prototypes before main() and places all function bodies after main().",
          howItExecutes:
            "The compiler checks every call inside main() against the prototypes, and the linker connects them to the definitions below.",
          whyResultProduced:
            "Organizing main() at the top keeps high-level program flow immediately readable.",
          importantLines: [
            "Lines 3-6 are prototypes ending with semicolons.",
            "Lines 17-20 are matching definitions.",
          ],
          sourceNote: "PDF Section 2.B (P1-P4)",
        },
        {
          level: "Exam-Oriented",
          title: "P6/P11. Conflicting Types Error (Prototype Mismatch)",
          code: `// ERROR EXAMPLE (will NOT compile):
int calc(int a, int b);                 // prototype says returns int

double calc(int a, int b) {             // definition says returns double -> CONFLICT!
    return (a + b) / 2.0;
}`,
          expectedOutput: "Compile Error: conflicting types for 'calc'",
          whatItDoes:
            "Illustrates what happens when a prototype and definition disagree on return type or parameter types.",
          howItExecutes: "The compiler rejects the file before linking.",
          whyResultProduced:
            "The prototype promised callers an int, while the definition produces a double.",
          importantLines: [
            "Return types and parameter lists must match identically between prototype and definition.",
          ],
          sourceNote: "PDF Section 2.B (P6, P11)",
        },
      ],
      dryRun: {
        title: "Compiler Top-Down Pass Trace",
        description: "How the compiler resolves functions placed below main().",
        columns: ["File Position", "Compiler Sees", "Compiler Action"],
        rows: [
          ["Line 3", "int add(int, int);", "Records signature: takes 2 ints, returns int"],
          ["Line 11", "add(4, 5)", "Matches 2 ints against signature -> valid!"],
          ["Line 17", "int add(int a, int b) {...}", "Matches signature -> generates code"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Forgetting the semicolon at the end of a prototype.",
          fix: "Always end prototypes with `;`.",
        },
        {
          mistake: "Changing a function's return type or parameter list without updating its prototype.",
          fix: "Keep prototype and definition synchronized (or put prototypes in a `.h` header included by both).",
        },
      ],
      examNotes: {
        definitions: [
          "Function prototype: A declaration before first call specifying return type, name, and parameter types.",
        ],
        frequentlyTested: [
          "3-line answer: (1) What is a prototype, (2) Why needed (top-down compilation before definition), (3) Syntax example.",
          "Difference between function declaration, definition, and call.",
        ],
      },
      quiz: [
        {
          id: "q-2-2-1",
          topicSlug: "function-prototypes",
          type: "mcq",
          prompt: "Which of the following is a valid C function prototype?",
          options: [
            "int sum(int a, int b) {}",
            "int sum(int, int);",
            "sum(int, int)",
            "function int sum(int, int);",
          ],
          correctIndex: 1,
          explanation:
            "A prototype omits the body `{}` and ends with a semicolon; parameter names are optional.",
        },
        {
          id: "q-2-2-2",
          topicSlug: "function-prototypes",
          type: "debugging",
          prompt: "What happens if `float area(int r);` is declared above main, and `double area(int r) { ... }` is defined below main?",
          options: [
            "Silent conversion to float",
            "Compile error: conflicting types for 'area'",
            "Linker picks double automatically",
            "Runtime segmentation fault",
          ],
          correctIndex: 1,
          explanation:
            "The return type in the prototype (`float`) conflicts with the definition (`double`).",
        },
      ],
    },
    {
      slug: "passing-arguments-to-a-function",
      moduleSlug: "function",
      orderIndex: 3,
      title: "Passing Arguments to a Function",
      pdfSection: "PDF Section 2.C",
      videoRefs: ["09. Function (Part 2)", "Returning multiple values from a function (lecture video)"],
      estimatedMinutes: 30,
      objectives: [
        "Distinguish arguments (caller values) from parameters (callee variables).",
        "Trace why C's default Pass by Value copies values and cannot swap caller variables.",
        "Use pointer parameters (Pass by Address/Reference) to modify caller variables or return multiple results.",
      ],
      prerequisites: ["Function Prototypes", "Basic `&` address-of idea"],
      simpleExplanation: {
        paragraphs: [
          "Argument = the actual value you pass inside a function call, like `3, 4` in `add(3, 4)`. Parameter = the receiving variable listed in the function header, like `int a, int b`.",
          "C's default rule is Pass by Value: the function receives a COPY of each argument. Changing the parameter inside the function changes only the local copy, leaving the caller's original variable untouched.",
          "To modify the caller's variable (or return more than one output from a function), pass its memory address (`&x`) into a pointer parameter (`int *p`) and dereference it (`*p = ...`). Note: arrays automatically pass their starting address.",
        ],
        analogy:
          "Pass by Value is like sending a photocopy of a form: writing on the photocopy does not alter the original sheet on your desk. Pass by Address is giving someone your home address so they can visit and rearrange the furniture.",
        keyTerms: [
          {
            term: "Pass by Value",
            meaning:
              "Copies the argument's value into a separate parameter variable; original stays unchanged.",
          },
          {
            term: "Pass by Address (Pointer)",
            meaning:
              "Passes `&var` into `int *p` so `*p = ...` mutates the caller's original variable.",
          },
        ],
      },
      syntax: {
        code: `// Pass by Value (original NOT modified)
void changeCopy(int x) { x = 100; }

// Pass by Address (original IS modified)
void changeReal(int *p) { *p = 100; }
// Call: changeReal(&a);`,
        breakdown: [
          {
            part: "int x",
            meaning: "Receives a copy; modifying x affects only changeCopy.",
          },
          {
            part: "int *p and &a",
            meaning: "&a gets a's address; *p accesses the memory at that address.",
          },
        ],
      },
      visuals: [
        {
          title: "Call by Value vs Call by Address (PDF 2.C)",
          caption: "High-frequency short theory comparison.",
          kind: "comparison",
          headers: ["Aspect", "Pass by Value", "Pass by Address (Pointer)"],
          rows: [
            ["What is passed", "Copy of variable's value", "Memory address (&var)"],
            ["Original variable changed?", "No", "Yes (via *p)"],
            ["Multiple outputs?", "Only 1 via return", "Yes, via multiple pointer parameters"],
            ["Syntax example", "swap(x, y);", "swap(&x, &y);"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P8. Why Swap with Pass by Value FAILS",
          code: `#include <stdio.h>

void swapWrong(int a, int b)
{
    int t = a;
    a = b;
    b = t; // swaps only local copies a and b
}

int main(void)
{
    int x = 5, y = 10;
    swapWrong(x, y);
    printf("x=%d y=%d\\n", x, y);
    return 0;
}`,
          expectedOutput: "x=5 y=10",
          whatItDoes:
            "Demonstrates that swapping parameters passed by value leaves x and y unchanged.",
          howItExecutes:
            "a gets 5 and b gets 10; swapWrong exchanges a and b to 10 and 5, then a and b vanish when swapWrong returns.",
          whyResultProduced: "x and y in main occupy separate memory from copies a and b.",
          importantLines: ["swapWrong(x, y) passes copies, not addresses."],
          sourceNote: "PDF Section 2.C (P8)",
        },
        {
          level: "Intermediate",
          title: "P14. Returning Multiple Results (Quotient & Remainder)",
          code: `#include <stdio.h>

void divide(int a, int b, int *q, int *r)
{
    *q = a / b;
    *r = a % b;
}

int main(void)
{
    int q, r;
    divide(17, 5, &q, &r);
    printf("Q=%d R=%d\\n", q, r);
    return 0;
}`,
          expectedOutput: "Q=3 R=2",
          whatItDoes: "Computes both quotient and remainder in one function call.",
          howItExecutes:
            "main passes &q and &r; divide writes 17/5 into *q and 17%5 into *r.",
          whyResultProduced:
            "C functions can only `return` one value, so output pointer parameters deliver multiple results.",
          importantLines: [
            "*q = a / b; writes directly to main's q.",
            "divide(17, 5, &q, &r); passes addresses.",
          ],
          sourceNote: "PDF Section 2.C (P14)",
        },
        {
          level: "Exam-Oriented",
          title: "P16. Correct Swap Using Pointers",
          code: `#include <stdio.h>

void swap(int *a, int *b)
{
    int t = *a;
    *a = *b;
    *b = t;
}

int main(void)
{
    int x = 5, y = 10;
    swap(&x, &y);
    printf("x=%d y=%d\\n", x, y);
    return 0;
}`,
          expectedOutput: "x=10 y=5",
          whatItDoes: "Swaps x and y in main using pointer parameters.",
          howItExecutes:
            "a holds &x and b holds &y. t reads *a (5), *a receives *b (10), and *b receives t (5).",
          whyResultProduced: "Dereferencing modifies the original variables in main.",
          importantLines: ["swap(&x, &y);", "*a = *b;"],
          sourceNote: "PDF Section 2.C (P16)",
        },
      ],
      dryRun: {
        title: "Dry Run of swap(&x, &y) where x=5, y=10",
        description: "Step-by-step memory updates via pointers.",
        columns: ["Line", "t", "*a (x)", "*b (y)"],
        rows: [
          ["Initial", "—", "5", "10"],
          ["int t = *a;", "5", "5", "10"],
          ["*a = *b;", "5", "10", "10"],
          ["*b = t;", "5", "10", "5"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Forgetting `&` at the call site when a function expects `int *` (`swap(x, y)` instead of `swap(&x, &y)`).",
          fix: "Match `int *` parameters with `&variable` arguments.",
        },
        {
          mistake: "Passing an array without its size (`int n`) and expecting `sizeof(a)` inside the function to give array length.",
          fix: "Always pass array length as a separate parameter (`int n`).",
        },
      ],
      examNotes: {
        definitions: [
          "Actual argument: expression passed in the call. Formal parameter: variable in the function header.",
        ],
        frequentlyTested: [
          "Call by value vs. call by reference/address with swap example.",
          "Tracing output when one parameter is passed by value and another by pointer.",
        ],
      },
      quiz: [
        {
          id: "q-2-3-1",
          topicSlug: "passing-arguments-to-a-function",
          type: "output_prediction",
          prompt: "What does this program print?",
          codeSnippet: `void f(int a, int *b) {
    a = 20;
    *b = 30;
}
int main(void) {
    int x = 5, y = 10;
    f(x, &y);
    printf("%d %d", x, y);
}`,
          options: ["5 10", "20 30", "5 30", "20 10"],
          correctIndex: 2,
          explanation:
            "`a` is passed by value (x stays 5), while `b` receives `&y` so `*b = 30` changes y to 30.",
        },
      ],
    },
    {
      slug: "recursions",
      moduleSlug: "function",
      orderIndex: 4,
      title: "Recursions",
      pdfSection: "PDF Section 2.D",
      videoRefs: [
        "10. Function (part 3) - Recursion",
        "11. Function (Part 4) - Recursion 2",
        "12. Function (Part 5) - Recursion 3",
      ],
      estimatedMinutes: 40,
      objectives: [
        "Design recursive functions with an explicit base case and smaller recursive case.",
        "Trace the LIFO call stack for forward (before-call) vs. unwinding (after-call) actions.",
        "Compare recursive vs. iterative Fibonacci complexity (O(2^n) vs O(n)).",
        "Implement classic recursions: factorial, Fibonacci, GCD, binary conversion, binary search, and Tower of Hanoi.",
      ],
      prerequisites: ["Defining and Accessing a Function"],
      simpleExplanation: {
        paragraphs: [
          "Recursion happens when a function calls itself on a smaller subproblem of the same type.",
          "Every valid recursive function MUST have two parts: (1) a Base Case that stops recursion when the input is trivially small, and (2) a Recursive Case that shrinks the input toward the base case.",
          "Each recursive call pushes a new frame onto the Call Stack (Last-In, First-Out). Statements written BEFORE the recursive call run on the way down; statements written AFTER the recursive call run on the way back up (unwinding).",
        ],
        analogy:
          "Russian Matryoshka dolls: opening a big doll reveals a smaller identical doll inside, until you reach the tiniest solid doll (the base case) that cannot be opened further.",
        keyTerms: [
          {
            term: "Base Case",
            meaning:
              "Stopping condition with a direct answer; without it, infinite calls cause a stack overflow.",
          },
          {
            term: "Call Stack (LIFO)",
            meaning:
              "Memory stack holding active function frames until the base case returns.",
          },
          {
            term: "Stack Overflow",
            meaning:
              "Program crash when too many recursive frames exhaust stack memory (usually due to missing base case).",
          },
        ],
      },
      syntax: {
        code: `return_type f(parameter)
{
    if (base_case_condition)
        return simple_answer;      // 1. Base case (stops recursion)

    return combine(f(smaller));    // 2. Recursive case (shrinks problem)
}`,
        breakdown: [
          {
            part: "if (base_case_condition)",
            meaning: "Checked first to terminate recursion safely.",
          },
          {
            part: "f(smaller)",
            meaning: "Must move strictly closer to the base case (e.g., n - 1 or n / 2).",
          },
        ],
      },
      visuals: [
        {
          title: "Call Stack Trace of fact(4) (PDF 2.D)",
          caption: "Downward calls wait on the stack; unwinding multiplies results back up.",
          kind: "flow",
          ascii: `fact(4) = 4 * fact(3)
                fact(3) = 3 * fact(2)
                                fact(2) = 2 * fact(1)
                                                fact(1) = 1   <-- base case
                                fact(2) = 2 * 1 = 2
                fact(3) = 3 * 2 = 6
fact(4) = 4 * 6 = 24`,
        },
        {
          title: "Fibonacci: Recursion vs Iteration (PDF 2.D P24)",
          caption: "Exam question: why is fib(40) slow recursively?",
          kind: "comparison",
          headers: ["Aspect", "Recursion fib(n-1)+fib(n-2)", "Iteration (Loop)"],
          rows: [
            ["Time Complexity", "O(2^n) — very slow", "O(n) — fast"],
            ["Reason", "Recomputes fib(38), fib(37), etc. repeatedly", "Computes each term once"],
            ["Code Length", "Very short, mirrors math", "Slightly longer"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P1/P2. Print 1..n vs n..1 (Before vs After Recursive Call)",
          code: `#include <stdio.h>

void up(int n)
{
    if (n == 0) return;
    up(n - 1);              // recurse first
    printf("%d ", n);       // print on return -> 1 2 3 4 5
}

void down(int n)
{
    if (n == 0) return;
    printf("%d ", n);       // print before call -> 5 4 3 2 1
    down(n - 1);
}

int main(void)
{
    up(5);   printf("\\n");
    down(5); printf("\\n");
    return 0;
}`,
          expectedOutput: `1 2 3 4 5 \n5 4 3 2 1 `,
          whatItDoes:
            "Shows how placing printf before vs. after the recursive call reverses output order.",
          howItExecutes:
            "up(5) waits for up(4)...up(1)->up(0) before printing, so 1 prints first. down(5) prints 5 before calling down(4).",
          whyResultProduced:
            "The call stack reverses the execution order of statements placed after the recursive call.",
          importantLines: [
            "up(n - 1); followed by printf prints ascending.",
            "printf followed by down(n - 1); prints descending.",
          ],
          sourceNote: "PDF Section 2.D (P1/P2)",
        },
        {
          level: "Intermediate",
          title: "P12. Decimal to Binary Using Recursion",
          code: `#include <stdio.h>

void toBin(int n)
{
    if (n == 0) return;
    toBin(n / 2);          // print higher bits first
    printf("%d", n % 2);   // print current remainder on unwind
}

int main(void)
{
    toBin(13);
    printf("\\n");
    return 0;
}`,
          expectedOutput: "1101",
          whatItDoes: "Converts 13 to binary without needing a temporary array.",
          howItExecutes:
            "13%2=1 waits, 6%2=0 waits, 3%2=1 waits, 1%2=1 waits; unwinding prints 1, 1, 0, 1.",
          whyResultProduced:
            "The call stack naturally reverses the remainders from MSB to LSB.",
          importantLines: ["toBin(n / 2); before printf(\"%d\", n % 2);"],
          sourceNote: "PDF Section 2.D (P12)",
        },
        {
          level: "Exam-Oriented",
          title: "P21. Tower of Hanoi (2^n - 1 Moves)",
          code: `#include <stdio.h>

void hanoi(int n, char from, char to, char via)
{
    if (n == 1)
    {
        printf("Move disk 1 from %c to %c\\n", from, to);
        return;
    }
    hanoi(n - 1, from, via, to);
    printf("Move disk %d from %c to %c\\n", n, from, to);
    hanoi(n - 1, via, to, from);
}

int main(void)
{
    hanoi(3, 'A', 'C', 'B'); // 2^3 - 1 = 7 moves
    return 0;
}`,
          expectedOutput: `Move disk 1 from A to C\nMove disk 2 from A to B\nMove disk 1 from C to B\nMove disk 3 from A to C\nMove disk 1 from B to A\nMove disk 2 from B to C\nMove disk 1 from A to C`,
          whatItDoes: "Moves n disks from rod A to rod C using helper rod B.",
          howItExecutes:
            "Moves n-1 disks A->B, moves largest disk n A->C, then moves n-1 disks B->C.",
          whyResultProduced: "Total moves for n disks is always 2^n - 1.",
          importantLines: [
            "hanoi(n - 1, from, via, to); moves top n-1 out of the way.",
            "hanoi(n - 1, via, to, from); places them on top of disk n.",
          ],
          sourceNote: "PDF Section 2.D (P21)",
        },
      ],
      dryRun: {
        title: "Dry Run of toBin(13)",
        description: "Tracking stack push and unwind phases.",
        columns: ["Call", "n / 2", "Saved n % 2", "Unwind Print Order"],
        rows: [
          ["toBin(13)", "6", "1", "4th (prints 1)"],
          ["toBin(6)", "3", "0", "3rd (prints 0)"],
          ["toBin(3)", "1", "1", "2nd (prints 1)"],
          ["toBin(1)", "0 (base)", "1", "1st (prints 1) -> 1101"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Missing or unreachable base case (`n == 0` when n can go negative).",
          fix: "Use defensive base checks like `if (n <= 0) return;`.",
        },
        {
          mistake: "Calling `f(n)` instead of `f(n - 1)` inside the recursion.",
          fix: "Verify every recursive call shrinks toward the base case.",
        },
        {
          mistake: "Forgetting `return` in a value-returning recursive call (`fact(n - 1);` instead of `return n * fact(n - 1);`).",
          fix: "Always combine and return the recursive result.",
        },
      ],
      examNotes: {
        definitions: [
          "Base case, recursive case, call stack (LIFO), stack overflow.",
        ],
        frequentlyTested: [
          "Draw the full call stack trace for fact(4), fib(4), or print-up/down output prediction.",
          "Explain why recursive Fibonacci is O(2^n).",
        ],
      },
      quiz: [
        {
          id: "q-2-4-1",
          topicSlug: "recursions",
          type: "output_prediction",
          prompt: "What does `fun(3)` print?",
          codeSnippet: `void fun(int n) {
    if (n == 0) return;
    fun(n - 1);
    printf("%d ", n);
}`,
          options: ["3 2 1 ", "1 2 3 ", "0 1 2 3 ", "3 2 1 0 "],
          correctIndex: 1,
          explanation:
            "Because printf appears AFTER fun(n - 1), numbers print during stack unwinding: 1, then 2, then 3.",
        },
        {
          id: "q-2-4-2",
          topicSlug: "recursions",
          type: "mcq",
          prompt: "What happens if a recursive function has no base case?",
          options: [
            "It runs once and returns 0",
            "Compile-time syntax error",
            "Infinite recursion leading to stack overflow crash",
            "Automatically converts to a for loop",
          ],
          correctIndex: 2,
          explanation:
            "Without a base case, stack frames accumulate until stack memory overflows.",
        },
      ],
    },
    {
      slug: "storage-class",
      moduleSlug: "function",
      orderIndex: 5,
      title: "Storage Class",
      pdfSection: "PDF Section 2.E",
      videoRefs: ["Storage Class - lecture video"],
      estimatedMinutes: 25,
      objectives: [
        "Compare all four C storage classes (auto, static, extern, register) by scope, lifetime, default value, and memory location.",
        "Predict outputs of functions using local static variables (retained state across calls).",
        "Distinguish local static vs. file-scope static (internal linkage) and variable shadowing.",
      ],
      prerequisites: ["Functions", "Block scope `{ ... }`"],
      simpleExplanation: {
        paragraphs: [
          "A storage class tells the compiler four properties of a variable: (1) Scope (where it is visible), (2) Lifetime (how long it stays in memory), (3) Default initial value (if uninitialized), and (4) Memory location (stack, data segment, or CPU register).",
          "Local variables default to `auto` (created on the stack when a block starts, destroyed when it ends, starting with garbage value).",
          "`static` inside a function keeps the variable alive in the data segment for the entire program run, initializing it ONLY ONCE (default 0) and remembering its value between function calls! `static` outside all functions restricts visibility to that single `.c` file (internal linkage).",
          "`extern` declares a global variable defined elsewhere (or lower in the file) without allocating new memory. `register` hints to store a fast loop counter in a CPU register (and you cannot take `&r`).",
        ],
        analogy:
          "An `auto` variable is a sticky note you throw away after every meeting. A local `static` variable is a tally counter kept in a locked drawer—every time you come back to the room, the old count is still there.",
        keyTerms: [
          { term: "Scope", meaning: "Region of code where the identifier is visible (block vs. file)." },
          { term: "Lifetime", meaning: "Duration the variable occupies memory (block vs. entire program)." },
          { term: "Shadowing", meaning: "A local variable with the same name temporarily hides an outer/global variable." },
        ],
      },
      syntax: {
        code: `auto int a = 10;      // default for local variables (stack, garbage if uninit)
static int st = 0;    // initialized once, retains value across calls (default 0)
extern int total;     // refers to global defined elsewhere (default 0)
register int r = 3;   // hint for CPU register (cannot take &r)`,
        breakdown: [
          { part: "static int st = 0;", meaning: "Initializer runs only once; persists until program ends." },
          { part: "extern int total;", meaning: "Declares linkage without re-defining storage." },
        ],
      },
      visuals: [
        {
          title: "Complete Storage Class Table (MEMORIZE FOR EXAM — PDF 2.E)",
          caption: "PDF Exam Tip: This table is tested almost every semester.",
          kind: "comparison",
          headers: ["Storage Class", "Keyword", "Scope", "Lifetime", "Default Value", "Location"],
          rows: [
            ["Automatic", "auto (default)", "Block", "Until block ends", "Garbage", "Stack"],
            ["Static", "static", "Block (local) / File (global)", "Entire program", "0", "Data segment"],
            ["External", "extern", "Entire program (multi-file)", "Entire program", "0", "Data segment"],
            ["Register", "register", "Block", "Until block ends", "Garbage", "CPU register (hint)"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P8/P9. Normal vs Static Variable Call Counter (MOST IMPORTANT)",
          code: `#include <stdio.h>

void counter(void)
{
    int normal = 0;        // re-created and reset to 0 on every call
    static int st = 0;     // initialized ONCE; retains value across calls
    normal++;
    st++;
    printf("normal=%d static=%d\\n", normal, st);
}

int main(void)
{
    counter();
    counter();
    counter();
    return 0;
}`,
          expectedOutput: `normal=1 static=1\nnormal=1 static=2\nnormal=1 static=3`,
          whatItDoes:
            "Shows how `normal` resets to 0 on every call while `static int st` remembers 1 -> 2 -> 3.",
          howItExecutes:
            "On call 1 both become 1. On call 2 normal is recreated at 0 -> 1, while st starts at 1 -> 2.",
          whyResultProduced:
            "static local variables live in the data segment for the whole program, not on the temporary call stack.",
          importantLines: ["static int st = 0; runs initialization only once."],
          sourceNote: "PDF Section 2.E (P8/P9)",
        },
        {
          level: "Intermediate",
          title: "P11 & P12. Block Scope Shadowing & extern Declaration",
          code: `#include <stdio.h>

extern int total;          // forward-declares global defined below
void addTo(int x) { total += x; }
int total = 0;             // actual definition

int x = 10;                // file scope

int main(void)
{
    addTo(5);
    addTo(7);
    printf("total=%d\\n", total); // 12

    printf("%d ", x);      // 10 (global)
    {
        int x = 20;        // shadows global x inside this block
        printf("%d ", x);  // 20
    }
    printf("%d\\n", x);    // 10 (global again)
    return 0;
}`,
          expectedOutput: `total=12\n10 20 10`,
          whatItDoes:
            "Demonstrates `extern` referring to a later global variable and `{}` block shadowing.",
          howItExecutes:
            "Inside the inner braces, local x=20 hides global x=10; once the brace closes, global x=10 is visible again.",
          whyResultProduced: "C resolves names from innermost enclosing scope outward.",
          importantLines: [
            "extern int total; lets addTo use total before its definition.",
            "int x = 20; shadows global x without modifying it.",
          ],
          sourceNote: "PDF Section 2.E (P11, P12)",
        },
        {
          level: "Exam-Oriented",
          title: "P19. Recursion + Static Variable Output Tracing",
          code: `#include <stdio.h>

int f(int n)
{
    static int calls = 0;   // shared across all recursive calls
    calls++;
    if (n == 0) return calls;
    return f(n - 1);
}

int main(void)
{
    printf("%d\\n", f(4));
    return 0;
}`,
          expectedOutput: "5",
          whatItDoes: "Counts total recursive invocations using a static counter.",
          howItExecutes: "f(4), f(3), f(2), f(1), f(0) each increment calls -> 5.",
          whyResultProduced:
            "All 5 stack frames share the same static variable `calls` instead of having 5 separate copies.",
          importantLines: ["static int calls = 0; shares state across frames."],
          sourceNote: "PDF Section 2.E (P19)",
        },
      ],
      dryRun: {
        title: "Dry Run of counter() across 3 calls",
        description: "Comparing stack (normal) vs data-segment (st) lifetime.",
        columns: ["Call #", "normal at entry", "normal after ++", "st at entry", "st after ++"],
        rows: [
          ["Call 1", "0 (re-init)", "1", "0 (init once)", "1"],
          ["Call 2", "0 (re-init)", "1", "1 (retained)", "2"],
          ["Call 3", "0 (re-init)", "1", "2 (retained)", "3"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Using an uninitialized local (`auto`) variable and expecting it to be 0.",
          fix: "Local `auto` variables hold garbage; initialize explicitly.",
        },
        {
          mistake: "Trying to take the address (`&r`) of a `register` variable.",
          fix: "C forbids applying `&` to `register` variables (compile error).",
        },
      ],
      examNotes: {
        definitions: [
          "Internal linkage (`static` global) vs External linkage (default global + `extern`).",
        ],
        frequentlyTested: [
          "Complete 4-row storage class comparison table (scope, lifetime, default value, storage location).",
          "Output tracing with `static` inside loops or recursive functions.",
        ],
      },
      quiz: [
        {
          id: "q-2-5-1",
          topicSlug: "storage-class",
          type: "mcq",
          prompt: "Which storage class has a default initial value of garbage and block lifetime?",
          options: ["static", "extern", "auto", "static global"],
          correctIndex: 2,
          explanation:
            "`auto` (and `register`) local variables start with garbage values and are destroyed when the block exits.",
        },
        {
          id: "q-2-5-2",
          topicSlug: "storage-class",
          type: "output_prediction",
          prompt: "What is the output?",
          codeSnippet: `int fn(void) {
    static int x = 5;
    return x++;
}
int main(void) {
    printf("%d %d %d", fn(), fn(), fn());
}`,
          options: ["5 5 5", "5 6 7", "6 7 8", "6 6 6"],
          correctIndex: 1,
          explanation:
            "`x` is initialized to 5 once. Post-increment returns 5, then 6, then 7.",
        },
      ],
    },
  ],
};

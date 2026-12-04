import type { SyllabusModule } from "@/types/curriculum";

export const MODULE_5: SyllabusModule = {
  slug: "file-and-low-level-programming",
  orderIndex: 5,
  title: "File and Low Level Programming",
  shortTitle: "Files & Low-Level",
  description:
    "Persist data in text/binary files, manipulate individual bits and bit fields, and master enums, CLI arguments, headers, preprocessors, and macros.",
  examWeightNote:
    "Top exam items (PDF Exam Tip): file mode table (r/w/a/r+/w+/a+), bitwise set/clear/toggle/check, macro vs function table, SQUARE(x) brackets, and MAX(i++, j++) side effects.",
  topics: [
    {
      slug: "opening-and-closing-a-file",
      moduleSlug: "file-and-low-level-programming",
      orderIndex: 1,
      title: "Opening and Closing a File",
      pdfSection: "PDF Section 5.A",
      videoRefs: ["13. File Handling (Part 1)"],
      estimatedMinutes: 20,
      objectives: [
        "Declare a `FILE *fp` pointer and open files safely using `fopen(filename, mode)`.",
        "Always check `if (fp == NULL)` before reading/writing and close with `fclose(fp)`.",
        "Memorize all 6 text modes (`r`, `w`, `a`, `r+`, `w+`, `a+`) and their binary variants (`rb`, `wb`, `ab`).",
      ],
      prerequisites: ["Pointers", "Strings"],
      simpleExplanation: {
        paragraphs: [
          "Variables in RAM disappear as soon as your program finishes. File handling lets your program store data permanently on disk using a special `FILE *` pointer from `<stdio.h>`.",
          "Every C file program follows the same 4-step lifecycle: (1) declare `FILE *fp;`, (2) open with `fp = fopen(\"file.txt\", mode);`, (3) check `if (fp == NULL)` (because opening fails if `\"r\"` file doesn't exist), and (4) read/write, then call `fclose(fp);`.",
          "Knowing the exact behavior of `\"r\"`, `\"w\"`, `\"a\"`, `\"r+\"`, `\"w+\"`, and `\"a+\"` when a file already exists vs. doesn't exist is a classic exam question!",
        ],
        analogy:
          "Opening a notebook (`fopen`), checking that you actually grabbed the right book (`fp != NULL`), reading or writing on pages, and closing the cover (`fclose`) so your ink dries and saves.",
        keyTerms: [
          { term: "FILE *", meaning: "Stream pointer tracking file position, buffer, and error/EOF flags." },
          { term: "fclose(fp)", meaning: "Flushes buffered output to disk and releases the OS file handle." },
        ],
      },
      syntax: {
        code: `FILE *fp = fopen("data.txt", "r");
if (fp == NULL)
{
    perror("Cannot open file");
    return 1;
}
// ... file operations ...
fclose(fp);`,
        breakdown: [
          { part: "fopen(name, mode)", meaning: "Returns `FILE*` on success or `NULL` on failure." },
          { part: "perror(...)", meaning: "Prints your message plus the system's exact error reason." },
        ],
      },
      visuals: [
        {
          title: "File Modes Table (EXAM FAVORITE — PDF 5.A)",
          caption: "Add `b` (e.g., `\"rb\"`, `\"wb\"`) for binary files.",
          kind: "comparison",
          headers: ["Mode", "Meaning", "If File Missing", "If File Exists"],
          rows: [
            ["\"r\"", "Read only", "Returns NULL (error)", "Opens at start to read"],
            ["\"w\"", "Write only", "Creates new file", "WIPES existing content!"],
            ["\"a\"", "Append", "Creates new file", "Writes at end (preserves old)"],
            ["\"r+\"", "Read + Write", "Returns NULL", "Preserves content; can overwrite"],
            ["\"w+\"", "Read + Write", "Creates new file", "WIPES existing content!"],
            ["\"a+\"", "Read + Append", "Creates new file", "Reads + appends at end"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P34. Safe Open, NULL Check with perror(), and Close",
          code: `#include <stdio.h>

int main(void)
{
    FILE *fp = fopen("nonexistent.txt", "r");
    if (fp == NULL)
    {
        perror("fopen failed");
        return 1;
    }
    fclose(fp);
    return 0;
}`,
          expectedOutput: "fopen failed: No such file or directory",
          whatItDoes: "Demonstrates safe error handling when a read-mode file does not exist.",
          howItExecutes: "`fopen(..., \"r\")` returns `NULL`; `if (fp == NULL)` prevents crashing and reports the error.",
          whyResultProduced: "`\"r\"` mode never creates a missing file.",
          importantLines: ["if (fp == NULL) { perror(...); return 1; }"],
          sourceNote: "PDF Section 5.A (P34)",
        },
      ],
      dryRun: {
        title: "Choosing Between \"w\" and \"a\"",
        description: "Suppose `log.txt` currently contains `Line1\\n`.",
        columns: ["Mode", "Action", "Resulting File Content"],
        rows: [
          ["\"w\"", "fprintf(fp, \"Line2\\n\")", "Line2\\n (Line1 was erased!)"],
          ["\"a\"", "fprintf(fp, \"Line2\\n\")", "Line1\\nLine2\\n"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Calling `fgetc(fp)` or `fclose(fp)` without checking `if (fp == NULL)`.",
          fix: "Always verify `fp != NULL` right after `fopen`.",
        },
        {
          mistake: "Forgetting `fclose(fp)` before exiting.",
          fix: "Always call `fclose(fp)` so buffered writes flush to disk.",
        },
      ],
      examNotes: {
        definitions: ["`fopen`, `fclose`, `FILE *`, text vs binary modes."],
        frequentlyTested: ["Complete 6-mode table (`r`, `w`, `a`, `r+`, `w+`, `a+`) in short theory."],
      },
      quiz: [
        {
          id: "q-5-1-1",
          topicSlug: "opening-and-closing-a-file",
          type: "mcq",
          prompt: "Which file mode erases existing data if the file already exists, or creates a new file if it does not?",
          options: ["\"r\"", "\"r+\"", "\"w\"", "\"a\""],
          correctIndex: 2,
          explanation: "`\"w\"` (and `\"w+\"`) truncates existing files to zero length on open.",
        },
      ],
    },
    {
      slug: "creating-a-file",
      moduleSlug: "file-and-low-level-programming",
      orderIndex: 2,
      title: "Creating a File",
      pdfSection: "PDF Section 5.A (Write/Append/Binary)",
      videoRefs: ["13. File Handling (Part 1)"],
      estimatedMinutes: 20,
      objectives: [
        "Create new text files using `\"w\"` or `\"a\"` and write data with `fputc`, `fputs`, and `fprintf`.",
        "Create binary files using `\"wb\"` / `\"ab\"` and write whole structs with `fwrite`.",
      ],
      prerequisites: ["Opening and Closing a File"],
      simpleExplanation: {
        paragraphs: [
          "In C, there is no separate `create_file()` function—opening a nonexistent file with `\"w\"`, `\"w+\"`, `\"a\"`, `\"a+\"` (or binary `\"wb\"`, `\"ab\"`) automatically creates it on disk!",
          "For human-readable text files, write characters with `fputc(c, fp)`, lines with `fputs(str, fp)`, or formatted values with `fprintf(fp, \"%d %s\\n\", id, name)`.",
          "For binary files (like saving an array of `struct Student`), open in `\"wb\"` or `\"ab\"` mode and write raw bytes in one call using `fwrite(&s, sizeof(s), count, fp);`.",
        ],
        keyTerms: [
          { term: "fprintf / fputs / fputc", meaning: "Text-file output functions mirroring `printf`, `puts`, `putchar`." },
          { term: "fwrite", meaning: "Writes `count` raw binary items of `size` bytes each from memory to file." },
        ],
      },
      syntax: {
        code: `// Text file creation
FILE *fp = fopen("students.txt", "w");
fprintf(fp, "101 Rahim 78.5\\n");
fclose(fp);

// Binary file creation
FILE *bf = fopen("students.dat", "wb");
fwrite(list, sizeof(struct Student), 3, bf);
fclose(bf);`,
        breakdown: [
          { part: "fwrite(ptr, size, count, fp)", meaning: "Returns number of items successfully written." },
        ],
      },
      visuals: [
        {
          title: "Text File vs Binary File (PDF 5.A)",
          caption: "Know when to use `fprintf` vs `fwrite`.",
          kind: "comparison",
          headers: ["Aspect", "Text File", "Binary File"],
          rows: [
            ["Format", "Human-readable ASCII text", "Raw machine bytes"],
            ["Functions", "fprintf / fscanf / fgets / fgetc", "fwrite / fread"],
            ["Struct storage", "Written member by member", "Entire struct saved in 1 call"],
            ["File size", "Usually larger", "Compact, exact struct size"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Creating a Multiplication Table Text File (PDF 5.A P19/P20)",
          code: `#include <stdio.h>

int main(void)
{
    FILE *fp = fopen("table.txt", "w");
    int i, n = 5;
    if (fp == NULL) return 1;
    for (i = 1; i <= 10; i++)
        fprintf(fp, "%d x %d = %d\\n", n, i, n * i);
    fclose(fp);
    printf("Table written to table.txt\\n");
    return 0;
}`,
          expectedOutput: "Table written to table.txt (contains 5 x 1 = 5 ... 5 x 10 = 50)",
          whatItDoes: "Creates `table.txt` and writes 10 formatted lines into it.",
          howItExecutes: "Loop runs 1..10, formatting each row into the open file stream.",
          whyResultProduced: "`\"w\"` creates `table.txt` if missing.",
          importantLines: ["fprintf(fp, \"%d x %d = %d\\n\", n, i, n * i);"],
          sourceNote: "PDF Section 5.A (P19/P20)",
        },
        {
          level: "Exam-Oriented",
          title: "Saving Student Records to a Binary File (`fwrite`)",
          code: `#include <stdio.h>

struct Student { int id; char name[20]; float marks; };

int main(void)
{
    struct Student list[3] = {
        {101, "Rahim", 78.5f}, {102, "Karim", 92.0f}, {103, "Ayesha", 85.0f}
    };
    FILE *fp = fopen("students.dat", "wb");
    if (fp == NULL) return 1;
    fwrite(list, sizeof(struct Student), 3, fp);
    fclose(fp);
    return 0;
}`,
          expectedOutput: "(Creates binary file students.dat with 3 Student records)",
          whatItDoes: "Writes an array of 3 structures directly to `students.dat` in one `fwrite` call.",
          howItExecutes: "Copies `3 * sizeof(struct Student)` bytes verbatim to disk.",
          whyResultProduced: "Binary mode `\"wb\"` avoids newline translation and stores exact struct bytes.",
          importantLines: ["fwrite(list, sizeof(struct Student), 3, fp);"],
          sourceNote: "PDF Section 5.A (Level 3)",
        },
      ],
      dryRun: {
        title: "Dry Run of Binary Write",
        description: "Writing 3 structs of 28 bytes each.",
        columns: ["Argument", "Value", "Role"],
        rows: [
          ["ptr", "list", "Start address of struct array"],
          ["size", "sizeof(struct Student)", "Bytes per record"],
          ["count", "3", "Number of records written"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Opening a binary file with `\"w\"` instead of `\"wb\"`.",
          fix: "Always include `b` (`\"wb\"`, `\"rb\"`, `\"ab\"`) for `fwrite`/`fread`, especially on Windows.",
        },
      ],
      examNotes: {
        definitions: ["`fwrite(&data, sizeof(data), count, fp)`"],
        frequentlyTested: ["Text vs binary file comparison table; creating and writing student records."],
      },
      quiz: [
        {
          id: "q-5-2-1",
          topicSlug: "creating-a-file",
          type: "mcq",
          prompt: "Which `fopen` call creates a binary file for writing without preserving old contents?",
          options: ["fopen(\"a.dat\", \"rb\")", "fopen(\"a.dat\", \"wb\")", "fopen(\"a.dat\", \"ab\")", "fopen(\"a.dat\", \"r+\")"],
          correctIndex: 1,
          explanation: "`\"wb\"` creates a binary file for writing (truncating if it already exists).",
        },
      ],
    },
    {
      slug: "processing-a-file",
      moduleSlug: "file-and-low-level-programming",
      orderIndex: 3,
      title: "Processing a File",
      pdfSection: "PDF Section 5.A (Read/Count/Seek/Delete)",
      videoRefs: [
        "File Handling (Part 2) - lecture video",
        "16. Structure and File Handling (Part 3.2)",
      ],
      estimatedMinutes: 35,
      objectives: [
        "Read files cleanly using `(c = fgetc(fp)) != EOF` (storing `c` in `int`, NOT `char`), `fgets(...) != NULL`, `fscanf(...) == N`, and `fread(...) == 1`.",
        "Avoid the `while (!feof(fp))` double-last-line bug.",
        "Update records in-place with `fseek` / `ftell` / `rewind` and delete records via a temp file (`remove` + `rename`).",
      ],
      prerequisites: ["Creating a File"],
      simpleExplanation: {
        paragraphs: [
          "Processing an existing file means reading, counting (chars, lines, words), searching, updating, merging, or deleting records.",
          "CRITICAL C RULE: Store `fgetc(fp)` in an `int` variable (`int c;`), NEVER `char`, because `EOF` (`-1`) cannot be reliably distinguished from valid byte `255` in a `char`! Also, loop on `while ((c = fgetc(fp)) != EOF)` or `while (fscanf(fp, ...) == count)`—NEVER `while (!feof(fp))`, which repeats the last line twice!",
          "To update a binary record in-place (`\"rb+\"`), read it with `fread`, move back one record with `fseek(fp, -(long)sizeof(s), SEEK_CUR);`, and overwrite with `fwrite`. To delete a record, copy all non-matching records to `temp.dat`, close both, then `remove` + `rename`.",
        ],
        keyTerms: [
          { term: "EOF (-1)", meaning: "End-of-File integer constant returned by `fgetc` when reading finishes." },
          { term: "fseek / ftell / rewind", meaning: "Move file cursor (`SEEK_SET`, `SEEK_CUR`, `SEEK_END`), query byte offset, or reset to start." },
        ],
      },
      syntax: {
        code: `int c;
while ((c = fgetc(fp)) != EOF) { ... }          // char-by-char
while (fgets(line, sizeof(line), fp) != NULL)   // line-by-line
while (fscanf(fp, "%d", &x) == 1) { ... }       // formatted tokens
fseek(fp, 0, SEEK_END); long sz = ftell(fp);    // file size in bytes`,
        breakdown: [
          { part: "int c", meaning: "Must be `int` to hold `EOF` (-1) safely." },
          { part: "SEEK_SET / SEEK_CUR / SEEK_END", meaning: "Origins for `fseek(fp, offset, origin)`: beginning, current position, end." },
        ],
      },
      visuals: [
        {
          title: "File Processing Functions (PDF 5.A)",
          caption: "Complete I/O and random-access function reference.",
          kind: "comparison",
          headers: ["Function", "Purpose"],
          rows: [
            ["fgetc(fp) / fputc(c, fp)", "Read / write one character (`int`)"],
            ["fgets(s, n, fp) / fputs(s, fp)", "Read / write one line"],
            ["fscanf(fp, ...) / fprintf(fp, ...)", "Formatted read / write"],
            ["fread / fwrite", "Binary block/struct read / write"],
            ["fseek(fp, offset, origin)", "Jump to byte position"],
            ["ftell(fp) / rewind(fp)", "Get current byte offset / jump back to start"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Count Characters, Lines, Words & Digits in a Text File",
          code: `#include <stdio.h>
#include <ctype.h>

int main(void)
{
    FILE *fp = fopen("demo.txt", "r");
    int c, chars = 0, lines = 0, words = 0, inWord = 0;
    if (fp == NULL) { printf("demo.txt missing\\n"); return 1; }

    while ((c = fgetc(fp)) != EOF)
    {
        chars++;
        if (c == '\\n') lines++;
        if (isspace(c)) inWord = 0;
        else if (!inWord) { words++; inWord = 1; }
    }
    fclose(fp);
    printf("chars=%d lines=%d words=%d\\n", chars, lines, words);
    return 0;
}`,
          expectedOutput: "chars=... lines=... words=...",
          whatItDoes: "Counts total characters, lines, and words in `demo.txt`.",
          howItExecutes: "Uses `int c` with `(c = fgetc(fp)) != EOF` and tracks `inWord` transitions.",
          whyResultProduced: "Entering a non-space character while `!inWord` marks the start of each new word.",
          importantLines: ["while ((c = fgetc(fp)) != EOF)"],
          sourceNote: "PDF Section 5.A (Level 1 Count)",
        },
        {
          level: "Exam-Oriented",
          title: "P26 & P27. Update Binary Record (`fseek`) & Delete via Temp File",
          code: `// Update marks for target id in "rb+" mode:
while (fread(&s, sizeof(s), 1, fp) == 1)
{
    if (s.id == targetId)
    {
        s.marks = 99.0f;
        fseek(fp, -(long)sizeof(s), SEEK_CUR); // step back 1 record
        fwrite(&s, sizeof(s), 1, fp);           // overwrite in place
        break;
    }
}

// Delete pattern ("rb" input + "wb" temp):
while (fread(&s, sizeof(s), 1, in) == 1)
    if (s.id != delId) fwrite(&s, sizeof(s), 1, out);
fclose(in); fclose(out);
remove("students.dat");
rename("temp.dat", "students.dat");`,
          expectedOutput: "Record updated in-place / non-matching records preserved after delete",
          whatItDoes: "Shows the two standard binary-file CRUD patterns from PDF 5.A / Section 6.3.",
          howItExecutes: "After `fread`, the file cursor sits AFTER the record just read, so `fseek(..., -(long)sizeof(s), SEEK_CUR)` steps back to overwrite it.",
          whyResultProduced: "Files don't have a built-in mid-file delete; copying survivors to a temp file and renaming is standard C practice.",
          importantLines: ["fseek(fp, -(long)sizeof(s), SEEK_CUR);"],
          sourceNote: "PDF Section 5.A (P26, P27)",
        },
      ],
      dryRun: {
        title: "fseek Update Cursor Trace",
        description: "Each `struct Student` is 28 bytes; target is record #1 (bytes 28..56).",
        columns: ["Step", "Cursor Offset", "Action"],
        rows: [
          ["After fread #2", "56", "Found s.id == 102"],
          ["fseek(fp, -28L, SEEK_CUR)", "28", "Back at start of record #2"],
          ["fwrite(&s, 28, 1, fp)", "56", "Record #2 overwritten cleanly"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Using `char c; while ((c = fgetc(fp)) != EOF)`.",
          fix: "Always declare `int c;` so `EOF` (-1) works reliably.",
        },
        {
          mistake: "Writing `while (!feof(fp)) { fscanf(...); ... }`.",
          fix: "`feof` only becomes true AFTER a failed read, so the last line processes twice. Loop on `fscanf(...) == N` or `fgets(...) != NULL`.",
        },
      ],
      examNotes: {
        definitions: ["`fseek(fp, offset, origin)`, `ftell(fp)`, `rewind(fp)`, `EOF`."],
        frequentlyTested: ["File copy / character-line-word count / student record read+average."],
      },
      quiz: [
        {
          id: "q-5-3-1",
          topicSlug: "processing-a-file",
          type: "debugging",
          prompt: "Why should you prefer `while (fgets(buf, sizeof(buf), fp) != NULL)` over `while (!feof(fp))`?",
          options: [
            "feof() is deprecated in C99",
            "feof() only triggers AFTER a read fails, causing the last line to be processed twice",
            "fgets() is faster than feof()",
            "feof() only works for binary files",
          ],
          correctIndex: 1,
          explanation: "Testing the return value of `fgets`/`fscanf`/`fgetc` directly avoids processing an extra stale buffer at EOF.",
        },
      ],
    },
    {
      slug: "bitwise-operations",
      moduleSlug: "file-and-low-level-programming",
      orderIndex: 4,
      title: "Low Level Programming - Bitwise Operations",
      pdfSection: "PDF Section 5.C",
      videoRefs: ["20. Pointer (Part 2), Bitwise Operators and Macro 0.3"],
      estimatedMinutes: 30,
      objectives: [
        "Evaluate all 6 bitwise operators: `&`, `|`, `^`, `~`, `<<`, `>>`.",
        "Apply the 4 core bit-manipulation formulas: Set, Clear, Toggle, and Check the k-th bit.",
        "Use bit tricks in exams: odd/even (`n & 1`), power-of-2 (`(n & (n - 1)) == 0`), Brian Kernighan's popcount, XOR unique element, and bitmask subsets.",
      ],
      prerequisites: ["Binary number representation", "Unsigned integers"],
      simpleExplanation: {
        paragraphs: [
          "Computers store every number in binary (`13` = `00001101`). Bitwise operators operate directly on individual bits (`0` or `1`) in a single CPU instruction.",
          "`&` (AND) outputs 1 only when BOTH bits are 1; `|` (OR) outputs 1 if EITHER bit is 1; `^` (XOR) outputs 1 when bits DIFFER; `~` (NOT) flips every bit; `x << k` shifts left (multiplies by `2^k`), and `x >> k` shifts right (divides unsigned `x` by `2^k`).",
          "Always use `unsigned` integers for bitwise shifts so signed right-shift or shifting into the sign bit doesn't trigger implementation-defined / undefined behavior!",
        ],
        keyTerms: [
          { term: "Bitmask (1u << k)", meaning: "Creates an integer with only bit `k` set to 1." },
          { term: "XOR Magic", meaning: "`x ^ x = 0`, `x ^ 0 = x`, `a ^ b ^ a = b`." },
        ],
      },
      syntax: {
        code: `n |=  (1u << k);       // Set k-th bit to 1
n &= ~(1u << k);       // Clear k-th bit to 0
n ^=  (1u << k);       // Toggle k-th bit (flip 0 <-> 1)
bit = (n >> k) & 1u;   // Check k-th bit (0 or 1)`,
        breakdown: [
          { part: "n |= (1u << k)", meaning: "OR with 1 forces bit k to 1, leaving others untouched." },
          { part: "n &= ~(1u << k)", meaning: "AND with 0 at bit k forces bit k to 0, leaving others untouched." },
        ],
      },
      visuals: [
        {
          title: "Bitwise Operators & 4 Essential Bit Operations (PDF 5.C)",
          caption: "Example with a = 12 (1100) and b = 10 (1010).",
          kind: "comparison",
          headers: ["Operator / Task", "Expression", "Result"],
          rows: [
            ["AND (&)", "1100 & 1010", "1000 (8)"],
            ["OR (|)", "1100 | 1010", "1110 (14)"],
            ["XOR (^)", "1100 ^ 1010", "0110 (6)"],
            ["Left Shift (<<)", "3 << 2", "12 (3 * 2^2)"],
            ["Right Shift (>>)", "12 >> 2", "3 (12 / 2^2)"],
            ["Power of 2 check", "n > 0 && (n & (n - 1)) == 0", "1 if power of 2"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Set, Clear, Toggle, Check Bits & Odd/Even Test",
          code: `#include <stdio.h>

int main(void)
{
    unsigned int n = 13, k = 1; // 13 = 00001101
    printf("13 is %s\\n", (n & 1) ? "odd" : "even");
    n |= (1u << k);   printf("set bit 1: %u\\n", n);   // 15 (1111)
    n &= ~(1u << 0);  printf("clear bit 0: %u\\n", n); // 14 (1110)
    n ^= (1u << 2);   printf("toggle bit 2: %u\\n", n);// 10 (1010)
    printf("bit 1 is: %u\\n", (n >> 1) & 1u);          // 1
    return 0;
}`,
          expectedOutput: `13 is odd\nset bit 1: 15\nclear bit 0: 14\ntoggle bit 2: 10\nbit 1 is: 1`,
          whatItDoes: "Demonstrates all 4 fundamental bit operations on `n = 13`.",
          howItExecutes: "Applies `(1u << k)` bitmasks step-by-step on `n`.",
          whyResultProduced: "Each mask isolates or modifies exactly one bit position.",
          importantLines: ["n |= (1u << k);", "n &= ~(1u << 0);"],
          sourceNote: "PDF Section 5.C",
        },
        {
          level: "Exam-Oriented",
          title: "P21 & P16. Brian Kernighan Popcount & Unique Element via XOR",
          code: `#include <stdio.h>

int main(void)
{
    unsigned int n = 0xF0F0, c = 0;
    while (n) { n &= (n - 1); c++; } // clears lowest set bit each step
    printf("Set bits = %u\\n", c);    // 8

    int a[] = {4, 1, 2, 1, 2}, x = 0;
    for (int i = 0; i < 5; i++) x ^= a[i];
    printf("Unique = %d\\n", x);      // 4
    return 0;
}`,
          expectedOutput: `Set bits = 8\nUnique = 4`,
          whatItDoes: "Counts 1-bits in O(number of set bits) and finds the single non-paired number using XOR.",
          howItExecutes: "`n &= (n - 1)` strips the rightmost 1-bit on each iteration; `x ^= a[i]` cancels duplicates because `y ^ y == 0`.",
          whyResultProduced: "`1^1 = 0`, `2^2 = 0`, leaving `4 ^ 0 = 4`.",
          importantLines: ["n &= (n - 1);", "x ^= a[i];"],
          sourceNote: "PDF Section 5.C (P16, P21)",
        },
      ],
      dryRun: {
        title: "Dry Run of Brian Kernighan on n = 13 (1101)",
        description: "Runs only 3 times (for the 3 set bits).",
        columns: ["Iteration", "n (binary)", "n - 1 (binary)", "n & (n - 1)", "c"],
        rows: [
          ["1", "1101 (13)", "1100 (12)", "1100 (12)", "1"],
          ["2", "1100 (12)", "1011 (11)", "1000 (8)", "2"],
          ["3", "1000 (8)", "0111 (7)", "0000 (0)", "3 (stops)"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Confusing bitwise `&` / `|` with logical `&&` / `||`.",
          fix: "`&` works bit-by-bit (`12 & 10 == 8`); `&&` evaluates truthiness (`12 && 10 == 1`).",
        },
        {
          mistake: "Shifting signed negative numbers or shifting by >= 32.",
          fix: "Always use `unsigned int` (e.g., `1u << k`) for bitmasks.",
        },
      ],
      examNotes: {
        definitions: ["Bitwise AND, OR, XOR, NOT, Left Shift, Right Shift."],
        frequentlyTested: ["4 bit operations table (Set/Clear/Toggle/Check), power-of-2 check, and bitmask output tracing."],
      },
      quiz: [
        {
          id: "q-5-4-1",
          topicSlug: "bitwise-operations",
          type: "output_prediction",
          prompt: "What is `(12 ^ 10)` in decimal?",
          options: ["8", "14", "6", "2"],
          correctIndex: 2,
          explanation: "`12 = 1100`, `10 = 1010`; `1100 ^ 1010 = 0110` = `6`.",
        },
        {
          id: "q-5-4-2",
          topicSlug: "bitwise-operations",
          type: "mcq",
          prompt: "Which expression clears the k-th bit (0-indexed) of unsigned `n`?",
          options: ["n |= (1u << k)", "n &= ~(1u << k)", "n ^= (1u << k)", "n &= (1u << k)"],
          correctIndex: 1,
          explanation: "`~(1u << k)` has 0 at bit `k` and 1s everywhere else, clearing only bit `k` with `&=`.",
        },
      ],
    },
    {
      slug: "bit-fields",
      moduleSlug: "file-and-low-level-programming",
      orderIndex: 5,
      title: "Bit Fields",
      pdfSection: "PDF Section 5.D",
      videoRefs: ["20. Pointer (Part 2), Bitwise Operators and Macro 0.3"],
      estimatedMinutes: 15,
      objectives: [
        "Pack small integer fields inside a `struct` by specifying bit widths (`unsigned int day : 5;`).",
        "Know the 3 key rules/limitations of bit fields (no `&`, truncation on overflow, compiler-dependent layout).",
        "Compare bit fields vs. manual bitmasks (`&`, `|`).",
      ],
      prerequisites: ["Defining a Structure", "Bitwise Operations"],
      simpleExplanation: {
        paragraphs: [
          "A bit field inside a `struct` lets you specify the exact number of BITS a member needs instead of wasting a full 32-bit `int`.",
          "For example, a day (1–31) fits in 5 bits (`0..31`), a month (1–12) fits in 4 bits (`0..15`), and a year (0–4095) fits in 12 bits—totaling 21 bits packed into a single 4-byte `unsigned int` instead of 12 bytes!",
          "Three important rules: (1) you CANNOT take the address (`&d.day`) of a bit field because bytes are the smallest addressable unit, (2) values beyond the bit width truncate silently (`d.month = 20` in 4 bits becomes `20 % 16 = 4`), and (3) exact bit ordering is compiler-dependent.",
        ],
        keyTerms: [
          { term: "Bit Width (: N)", meaning: "Limits a struct member to N bits (`unsigned int flag : 1;`)." },
        ],
      },
      syntax: {
        code: `struct Date
{
    unsigned int day   : 5;  // 0..31
    unsigned int month : 4;  // 0..15
    unsigned int year  : 12; // 0..4095
};`,
        breakdown: [
          { part: ": 5", meaning: "Allocates 5 bits; values > 31 wrap modulo 32." },
        ],
      },
      visuals: [
        {
          title: "Bit Field vs Bit Mask (PDF 5.D)",
          caption: "Tradeoffs for readability vs hardware portability.",
          kind: "comparison",
          headers: ["Property", "Bit Field (`: N`)", "Bit Mask (`&`, `|`)"],
          rows: [
            ["Readability", "Easy (`f.wifi = 1`)", "Slightly verbose (`flags |= WIFI`)"],
            ["Portability", "Lower (bit layout compiler-dependent)", "High (explicit bit positions)"],
            ["Hardware registers", "Not reliable across compilers", "Preferred"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Packed Date & Hardware Flags (4 bytes vs 12 bytes)",
          code: `#include <stdio.h>

struct Date   { unsigned int day : 5; unsigned int month : 4; unsigned int year : 12; };
struct Normal { unsigned int day; unsigned int month; unsigned int year; };

int main(void)
{
    struct Date d = {7, 11, 2026};
    printf("%u/%u/%u\\n", d.day, d.month, d.year);
    printf("Bit-field=%zu, Normal=%zu\\n", sizeof(struct Date), sizeof(struct Normal));
    d.month = 20; // overflows 4 bits (max 15) -> 20 & 15 = 4
    printf("month after overflow = %u\\n", d.month);
    return 0;
}`,
          expectedOutput: `7/11/2026\nBit-field=4, Normal=12\nmonth after overflow = 4`,
          whatItDoes: "Packs day/month/year into 4 bytes and shows 4-bit truncation when assigning 20.",
          howItExecutes: "21 total bits fit inside one 32-bit `unsigned int` (4 bytes); `20` in binary `10100` truncates to lowest 4 bits `0100` (`4`).",
          whyResultProduced: "Demonstrates both memory savings and bit-width overflow.",
          importantLines: ["d.month = 20; truncates to 4."],
          sourceNote: "PDF Section 5.D",
        },
      ],
      dryRun: {
        title: "4-Bit Truncation of d.month = 20",
        description: "20 in binary = 10100 (5 bits); 4-bit field keeps lowest 4 bits.",
        columns: ["Assigned", "Binary", "Kept 4 Bits", "Stored Value"],
        rows: [["20", "1 0100", "0100", "4"]],
      },
      commonMistakes: [
        {
          mistake: "Using `scanf(\"%u\", &d.day);` on a bit field.",
          fix: "Bit fields cannot have `&` taken; scan into a temporary `unsigned int` and assign `d.day = tmp;`.",
        },
      ],
      examNotes: {
        definitions: ["Bit field: struct member with explicit bit width (`: N`)."],
        frequentlyTested: ["Why `&d.bitfield` is illegal, overflow truncation, and bit field vs bit mask."],
      },
      quiz: [
        {
          id: "q-5-5-1",
          topicSlug: "bit-fields",
          type: "mcq",
          prompt: "Which operation is ILLEGAL on a C bit field `s.flag`?",
          options: ["Reading `s.flag`", "Assigning `s.flag = 1`", "Taking address `&s.flag`", "Comparing `s.flag == 0`"],
          correctIndex: 2,
          explanation: "Memory addresses point to whole bytes, not individual bits, so `&s.flag` is a compile error.",
        },
      ],
    },
    {
      slug: "enumerations",
      moduleSlug: "file-and-low-level-programming",
      orderIndex: 6,
      title: "Additional Features: Enumerations",
      pdfSection: "PDF Section 5.E",
      videoRefs: [],
      estimatedMinutes: 15,
      objectives: [
        "Define `enum` sets of named integer constants and compute auto-incremented values.",
        "Use `enum` with `switch` to build clean finite-state machines and readable menus.",
        "Contrast `enum` vs `#define` (PDF P15).",
      ],
      prerequisites: ["switch statement", "Constants"],
      simpleExplanation: {
        paragraphs: [
          "An `enum` (enumeration) gives meaningful names to a set of integer constants so you don't have to remember magic numbers like `0 = RED, 1 = YELLOW, 2 = GREEN`.",
          "By default, the first constant starts at `0`, and each next constant adds `+1`. If you assign a custom value (e.g., `GREEN = 5`), the following constant becomes `6`.",
          "Unlike `#define` (which is a blind text replacement by the preprocessor), `enum` is handled by the compiler, respects normal scope rules, and shows its names inside debuggers.",
        ],
        keyTerms: [
          { term: "enum", meaning: "Named integer constant set handled by the compiler." },
        ],
      },
      syntax: {
        code: `enum Day   { MON, TUE, WED, THU, FRI, SAT, SUN }; // 0..6
enum Color { RED = 1, GREEN = 5, BLUE };          // 1, 5, 6
enum Day today = WED;`,
        breakdown: [
          { part: "BLUE", meaning: "Automatically takes `GREEN + 1 = 6`." },
        ],
      },
      visuals: [
        {
          title: "enum vs #define (PDF 5.E P15)",
          caption: "Classic short comparison question.",
          kind: "comparison",
          headers: ["Property", "enum", "#define"],
          rows: [
            ["Processed by", "Compiler", "Preprocessor (text replacement)"],
            ["Scope", "Follows block/file scope rules", "Global until `#undef` or EOF"],
            ["Type", "Integer constants", "Typeless text substitution"],
            ["Debugger visibility", "Symbol names visible", "Names replaced before compile"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P12. Finite-State Machine with enum + switch",
          code: `#include <stdio.h>

enum State { IDLE, RUNNING, PAUSED, STOPPED };

int main(void)
{
    enum State s = IDLE;
    char input[] = {'s', 'p', 'r', 'x'}; // start, pause, resume, stop
    for (int i = 0; i < 4; i++)
    {
        switch (s)
        {
            case IDLE:    if (input[i] == 's') s = RUNNING; break;
            case RUNNING: if (input[i] == 'p') s = PAUSED;
                          else if (input[i] == 'x') s = STOPPED; break;
            case PAUSED:  if (input[i] == 'r') s = RUNNING;
                          else if (input[i] == 'x') s = STOPPED; break;
            case STOPPED: break;
        }
        printf("after '%c' -> state %d\\n", input[i], s);
    }
    return 0;
}`,
          expectedOutput: `after 's' -> state 1\nafter 'p' -> state 2\nafter 'r' -> state 1\nafter 'x' -> state 3`,
          whatItDoes: "Models a clean 4-state machine using `enum State` and `switch`.",
          howItExecutes: "`IDLE=0, RUNNING=1, PAUSED=2, STOPPED=3`; transitions update `s` based on each input event.",
          whyResultProduced: "Named enum labels make state transitions self-documenting.",
          importantLines: ["enum State { IDLE, RUNNING, PAUSED, STOPPED };"],
          sourceNote: "PDF Section 5.E (P12)",
        },
      ],
      dryRun: {
        title: "Auto-Numbering Trace",
        description: "`enum Code { A = 10, B, C = 2, D };`",
        columns: ["Enumerator", "Rule", "Integer Value"],
        rows: [
          ["A", "Explicit", "10"],
          ["B", "A + 1", "11"],
          ["C", "Explicit", "2"],
          ["D", "C + 1", "3"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Expecting `printf(\"%s\", WED)` to print the text `\"WED\"`.",
          fix: "Enum constants are integers (`%d`); write a helper `switch` function if you need display strings.",
        },
      ],
      examNotes: {
        definitions: ["`enum`: Named integral constant group."],
        frequentlyTested: ["Predicting values with gaps (`A=1, B=5, C`), and `enum` vs `#define` table."],
      },
      quiz: [
        {
          id: "q-5-6-1",
          topicSlug: "enumerations",
          type: "output_prediction",
          prompt: "Given `enum E { X = 3, Y, Z = 10, W };`, what is `Y + W`?",
          options: ["14", "15", "13", "11"],
          correctIndex: 1,
          explanation: "`Y = 3 + 1 = 4` and `W = 10 + 1 = 11`, so `4 + 11 = 15`.",
        },
      ],
    },
    {
      slug: "command-line-parameters",
      moduleSlug: "file-and-low-level-programming",
      orderIndex: 7,
      title: "Additional Features: Command-Line Parameters",
      pdfSection: "PDF Section 5.F",
      videoRefs: [],
      estimatedMinutes: 20,
      objectives: [
        "Use `int main(int argc, char *argv[])` to accept terminal arguments.",
        "Know that `argv[0]` is the program name and all `argv[i]` values are strings.",
        "Convert argument strings safely using `atoi`, `atof`, or `strtol`, and build CLI utilities (calculator, file copy).",
      ],
      prerequisites: ["Strings", "Array of Strings", "Files"],
      simpleExplanation: {
        paragraphs: [
          "When you run a compiled C program from a terminal like `./calc 10 + 5`, the operating system passes those arguments into `main(int argc, char *argv[])`.",
          "`argc` (argument count) tells you how many arguments were passed INCLUDING the program name itself (`argv[0]`). So `./calc 10 + 5` gives `argc = 4`.",
          "Every element of `argv` is a STRING (`char *`). To do math with `argv[1]`, convert it using `atoi(argv[1])`, `atof(argv[1])`, or `strtol` (which also catches invalid non-numeric input).",
        ],
        keyTerms: [
          { term: "argc", meaning: "Total number of command-line tokens including `argv[0]`." },
          { term: "argv", meaning: "Array of `char *` strings (`argv[argc] == NULL`)." },
        ],
      },
      syntax: {
        code: `int main(int argc, char *argv[])
{
    if (argc < 2) { printf("Usage: %s <arg>\\n", argv[0]); return 1; }
    int x = atoi(argv[1]);
    return 0;
}`,
        breakdown: [
          { part: "argv[0]", meaning: "Program invocation name (e.g. `./app`)." },
          { part: "atoi / strtol", meaning: "Converts string digits to numbers (`strtol` detects invalid chars via `*end != '\\0'`)." },
        ],
      },
      visuals: [
        {
          title: "argv Layout for `./prog 10 20 hello` (PDF 5.F)",
          caption: "`argc = 4` (user arguments start at index 1).",
          kind: "memory",
          ascii: `argc = 4
argv[0] -> "./prog"
argv[1] -> "10"
argv[2] -> "20"
argv[3] -> "hello"
argv[4] -> NULL`,
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "P7. Command-Line Calculator & File Copy Utility",
          code: `#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[])
{
    if (argc != 4) {
        printf("Usage: %s num1 op num2 (op: + - x /)\\n", argv[0]);
        return 1;
    }
    double a = atof(argv[1]), b = atof(argv[3]);
    char op = argv[2][0];
    switch (op) {
        case '+': printf("%.2f\\n", a + b); break;
        case '-': printf("%.2f\\n", a - b); break;
        case 'x': printf("%.2f\\n", a * b); break; // '*' is shell wildcard!
        case '/': if (b == 0) printf("Div by 0\\n"); else printf("%.2f\\n", a / b); break;
        default:  printf("Unknown operator\\n"); return 1;
    }
    return 0;
}`,
          expectedOutput: "./calc 10 + 5  -->  15.00",
          whatItDoes: "Evaluates binary arithmetic directly from command-line arguments.",
          howItExecutes: "Validates `argc == 4`, parses `argv[1]` and `argv[3]` with `atof`, and inspects `argv[2][0]`.",
          whyResultProduced: "Uses `'x'` for multiplication because unquoted `*` expands filenames in the shell.",
          importantLines: ["if (argc != 4) guards against out-of-bounds argv access."],
          sourceNote: "PDF Section 5.F (P7)",
        },
      ],
      dryRun: {
        title: "Dry Run for `./calc 10 x 5`",
        description: "argc = 4.",
        columns: ["Variable", "Value", "Source"],
        rows: [
          ["argc", "4", "4 tokens"],
          ["a", "10.0", "atof(argv[1])"],
          ["op", "'x'", "argv[2][0]"],
          ["b", "5.0", "atof(argv[3]) -> prints 50.00"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Reading `argv[1]` without checking `if (argc < 2)` first.",
          fix: "Always validate `argc` before indexing `argv[1..]`.",
        },
        {
          mistake: "Treating `argv[1]` directly as an integer (`int n = argv[1];`).",
          fix: "Convert with `atoi` or `strtol`.",
        },
      ],
      examNotes: {
        definitions: ["`argc`: argument count; `argv`: argument vector (`char *[]`)."],
        frequentlyTested: ["What is `argc` and `argv[0]` for `./a.out 10 20`? (`argc = 3`, `argv[0] = \"./a.out\"`)."],
      },
      quiz: [
        {
          id: "q-5-7-1",
          topicSlug: "command-line-parameters",
          type: "mcq",
          prompt: "If you execute `./sum 10 20 30`, what are `argc` and `argv[1]`?",
          options: [
            "argc = 3, argv[1] = \"10\"",
            "argc = 4, argv[1] = \"10\"",
            "argc = 4, argv[1] = 10",
            "argc = 3, argv[1] = \"20\"",
          ],
          correctIndex: 1,
          explanation: "`argv[0]` is `\"./sum\"`, so `argc` is 4 and `argv[1]` is the string `\"10\"`.",
        },
      ],
    },
    {
      slug: "header-files-preprocessors-and-macros",
      moduleSlug: "file-and-low-level-programming",
      orderIndex: 8,
      title: "Additional Features: Header Files, Preprocessors & Macros",
      pdfSection: "PDF Section 5.G–5.I",
      videoRefs: ["20. Pointer (Part 2), Bitwise Operators and Macro 0.3"],
      estimatedMinutes: 30,
      objectives: [
        "Distinguish `#include <...>` vs `#include \"...\"` and write include guards (`#ifndef` / `#define` / `#endif`).",
        "Trace the C build pipeline (Source -> Preprocessor -> Compiler -> Assembler -> Linker -> Executable) and directives (`#define`, `#undef`, `#ifdef`, `#if`).",
        "Write safe parenthesized function-like macros (`#define SQUARE(x) ((x) * (x))`) and explain macro side-effect bugs like `MAX(i++, j++)`.",
      ],
      prerequisites: ["Function Prototypes"],
      simpleExplanation: {
        paragraphs: [
          "Before the C compiler even runs, the Preprocessor processes lines starting with `#` by performing text substitution and conditional compilation.",
          "Header files (`.h`) store shared prototypes, macros, and struct declarations. Use `<stdio.h>` for system headers and `\"mymath.h\"` for your own headers (searches current folder first). Wrap every `.h` file in an Include Guard (`#ifndef MYMATH_H ... #endif`) so multiple includes never cause redefinition errors.",
          "Macros (`#define SQUARE(x) ((x) * (x))`) replace text directly without function-call overhead—ALWAYS wrap both each parameter `(x)` and the whole body `((x) * (x))` in parentheses! And NEVER pass `i++` into a macro like `MAX(i++, j++)`, because the preprocessor substitutes `i++` twice and increments `i` twice!",
        ],
        keyTerms: [
          { term: "Include Guard", meaning: "`#ifndef HEADER_H / #define HEADER_H / #endif` prevents double inclusion." },
          { term: "Macro Side-Effect", meaning: "Arguments like `i++` get evaluated multiple times if used more than once in the macro body." },
        ],
      },
      syntax: {
        code: `// Include guard (mymath.h)
#ifndef MYMATH_H
#define MYMATH_H
int add(int a, int b);
#endif

// Safe function-like macro (parentheses everywhere, NO trailing ;)
#define SQUARE(x) ((x) * (x))`,
        breakdown: [
          { part: "#define SQUARE(x) x * x", meaning: "BUG: `SQUARE(2 + 3)` expands to `2 + 3 * 2 + 3 = 11` instead of 25!" },
          { part: "# and ##", meaning: "`#x` stringifies an argument; `a##b` pastes two tokens together." },
        ],
      },
      visuals: [
        {
          title: "Macro vs Function (PDF 5.I — Exam Table)",
          caption: "High-frequency comparison question.",
          kind: "comparison",
          headers: ["Property", "Macro (#define)", "Function"],
          rows: [
            ["Processed by", "Preprocessor (text replacement)", "Compiler (real call)"],
            ["Type checking", "None", "Strict parameter/return types"],
            ["Speed", "Slightly faster (no call overhead)", "Tiny call overhead (inline solves)"],
            ["Code size", "Larger (copied at every use)", "Smaller (single body)"],
            ["Side effects (i++)", "Dangerous (double evaluation)", "Safe (evaluated once)"],
          ],
        },
      ],
      examples: [
        {
          level: "Basic",
          title: "Conditional Compilation & Predefined Macros (PDF 5.H)",
          code: `#include <stdio.h>
#define MAX 100
#define DEBUG 1

int main(void)
{
    printf("MAX=%d\\n", MAX);
#ifdef DEBUG
    printf("[DEBUG] File: %s, Line: %d\\n", __FILE__, __LINE__);
#endif
#if MAX > 50
    printf("MAX is large\\n");
#endif
    return 0;
}`,
          expectedOutput: `MAX=100\n[DEBUG] File: main.c, Line: 9\nMAX is large`,
          whatItDoes: "Uses `#ifdef`, `#if`, and predefined `__FILE__` / `__LINE__` macros.",
          howItExecutes: "Preprocessor keeps or strips blocks BEFORE compilation starts.",
          whyResultProduced: "Ideal for toggling debug logs without runtime overhead.",
          importantLines: ["#ifdef DEBUG ... #endif"],
          sourceNote: "PDF Section 5.H",
        },
        {
          level: "Exam-Oriented",
          title: "P16/P17. Macro Bracket Trap & `MAX(i++, j++)` Side-Effect Exam Question",
          code: `#include <stdio.h>

#define BAD_SQ(x) x * x
#define GOOD_SQ(x) ((x) * (x))
#define MAX(a, b) (((a) > (b)) ? (a) : (b))

int main(void)
{
    printf("BAD=%d GOOD=%d\\n", BAD_SQ(2 + 3), GOOD_SQ(2 + 3)); // 11 vs 25

    int i = 5, j = 3, m;
    m = MAX(i++, j++); // expands to (((i++) > (j++)) ? (i++) : (j++)) -> i++ runs TWICE!
    printf("m=%d i=%d j=%d\\n", m, i, j); // m=6 i=7 j=4
    return 0;
}`,
          expectedOutput: `BAD=11 GOOD=25\nm=6 i=7 j=4`,
          whatItDoes: "Demonstrates the two classic exam traps for C macros.",
          howItExecutes: "`BAD_SQ(2+3)` expands to `2 + 3 * 2 + 3 = 11`. `MAX(i++, j++)` evaluates `5 > 3` (true, i=6, j=4), then evaluates `i++` AGAIN returning 6 and bumping `i` to 7!",
          whyResultProduced: "Preprocessor does pure token substitution without evaluating arguments first.",
          importantLines: ["m = MAX(i++, j++); produces m=6, i=7, j=4 (NOT m=5!)."],
          sourceNote: "PDF Section 5.I (P16/P17)",
        },
      ],
      dryRun: {
        title: "Expansion Trace of MAX(i++, j++) with i=5, j=3",
        description: "Text substitution happens BEFORE execution.",
        columns: ["Phase", "Expression / State", "Values After"],
        rows: [
          ["1. Expand", "(((i++) > (j++)) ? (i++) : (j++))", "i=5, j=3"],
          ["2. Compare", "(5 > 3) is true; post-inc runs", "i=6, j=4"],
          ["3. Result branch", "True branch evaluates (i++) -> returns 6, post-inc runs again", "m=6, i=7, j=4"],
        ],
      },
      commonMistakes: [
        {
          mistake: "Putting a semicolon at the end of `#define PI 3.14;`.",
          fix: "Never end `#define` lines with `;`—it injects unexpected semicolons into expressions.",
        },
        {
          mistake: "Omitting parentheses around macro parameters or the outer expression.",
          fix: "Always write `((x) * (x))`.",
        },
      ],
      examNotes: {
        definitions: ["Preprocessor directives (`#include`, `#define`, `#ifdef`, `#ifndef`, `#endif`)."],
        frequentlyTested: ["Macro vs Function table, `SQUARE(2+3)` expansion, `MAX(i++, j++)` output trace, and include guards (PDF Exam Tip!)."],
      },
      quiz: [
        {
          id: "q-5-8-1",
          topicSlug: "header-files-preprocessors-and-macros",
          type: "output_prediction",
          prompt: "Given `#define SQ(x) x * x`, what does `printf(\"%d\", SQ(2 + 3));` print?",
          options: ["25", "11", "10", "Compile error"],
          correctIndex: 1,
          explanation: "It expands literally to `2 + 3 * 2 + 3`, which by multiplication precedence equals `2 + 6 + 3 = 11`.",
        },
        {
          id: "q-5-8-2",
          topicSlug: "header-files-preprocessors-and-macros",
          type: "output_prediction",
          prompt: "With `#define MAX(a,b) (((a)>(b))?(a):(b))`, `int i=5, j=3; int m = MAX(i++, j++);` sets `m, i, j` to:",
          options: ["m=5, i=6, j=4", "m=6, i=7, j=4", "m=6, i=6, j=4", "m=5, i=7, j=4"],
          correctIndex: 1,
          explanation: "`i++` executes once in the condition (`5 > 3`, `i` becomes 6) and once in the true branch (returns 6, `i` becomes 7).",
        },
      ],
    },
  ],
};

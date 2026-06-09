/* =============================================================
   Chapter 3 — Data Types, Variables, and Arrays
   Source: L03_CH03 slides + Schildt Ch.3.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[3] = {
  n: 3,
  title: "Data Types, Variables, and Arrays",
  subtitle: "Chapter 3 · Lecture 03",
  pdfPath: "../assets/pdfs/L03_CH03_Data_Types_Variables_and_Arrays.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "State why Java is a <b>strongly typed</b> language and what the compiler enforces.",
    "Name the <b>eight primitive types</b> and group them into Integers / Floating-point / Character / Boolean.",
    "Recall the <b>width and range</b> of every primitive (<code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>, <code>char</code>).",
    "Write integer literals in decimal, <b>octal</b> (leading <code>0</code>), <b>hex</b> (<code>0x</code>), and <b>binary</b> (<code>0b</code>), with underscores for readability.",
    "Distinguish <b>widening</b> (automatic) from <b>narrowing</b> (explicit cast) conversions, and state when each applies.",
    "Apply the four <b>type-promotion rules</b> to evaluate mixed-type expressions.",
    "Declare and allocate <b>1-D and multi-dimensional arrays</b> with <code>new</code>, and explain default element values.",
    "Use <b>local variable type inference</b> with <code>var</code> — state where it is and is not legal.",
    "Explain why <code>String</code> is <b>not</b> a primitive and <b>not</b> an array of <code>char</code>.",
  ],

  /* ---------- 2. Pre-quiz (intentionally empty per user scope) ---------- */
  preQuiz: [],

  /* ---------- 3. Theory (stacked subsections) ---------- */
  theory: [
    {
      id: "strongly-typed",
      title: "Java Is a Strongly Typed Language",
      body: `
        <ul>
          <li>Every variable has a <b>type</b>, every expression has a type, and every type is <mark data-term="strictly-defined">strictly defined</mark>.</li>
          <li>All assignments — explicit or via parameter passing — are checked for <b>type compatibility</b>.</li>
          <li>There are <b>no automatic coercions</b> of conflicting types as in some languages (C's <code>char</code>↔<code>int</code> free-mixing, for example).</li>
          <li>The Java compiler checks every expression and parameter to ensure the types are compatible.</li>
        </ul>
        <blockquote>
          Strongly typed ⇒ many bugs are caught at compile time, not after the program has shipped.
        </blockquote>
      `,
      why: "One-line exam answer: 'Java checks every type at compile time; no silent conversions.'",
    },

    {
      id: "primitive-types",
      title: "The Eight Primitive Types",
      body: `
        <p>Java defines <b>eight</b> primitive types (also called <i>simple types</i>),
        grouped into four families:</p>
        <ul>
          <li><b>Integers</b> — <code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>. Whole-valued <b>signed</b> numbers. Java has <b>no unsigned</b> integer types.</li>
          <li><b>Floating-point</b> — <code>float</code>, <code>double</code>. Fractional precision.</li>
          <li><b>Characters</b> — <code>char</code>. Symbols in a character set (Unicode).</li>
          <li><b>Boolean</b> — <code>boolean</code>. The logical <code>true</code>/<code>false</code> type.</li>
        </ul>
        <h5>Why primitives exist in an OOP language</h5>
        <ul>
          <li>Primitives represent <b>single values — not complex objects</b>.</li>
          <li>Making them objects would have degraded <mark data-term="performance">performance</mark> too much.</li>
          <li>Each primitive has an <b>explicit, strictly defined range</b> — <code>int</code> is always 32 bits <i>regardless of platform</i>. This lets programs run on any machine architecture without porting.</li>
        </ul>
      `,
      why: "Two classic short-answer pieces: (1) list all 8 + groups; (2) state why Java keeps primitives despite being OOP — performance + fixed range for portability.",
    },

    {
      id: "integers",
      title: "Integer Types — Widths and Ranges",
      body: `
        <p>All four integer types are <b>signed</b> (positive and negative). Memorize widths and ranges:</p>
        <ul>
          <li><b><code>byte</code></b> — 8 bits, <b>−128 to 127</b>.</li>
          <li><b><code>short</code></b> — 16 bits, <b>−32,768 to 32,767</b>.</li>
          <li><b><code>int</code></b> — 32 bits, <b>−2,147,483,648 to 2,147,483,647</b> (≈ ±2.1 × 10⁹).</li>
          <li><b><code>long</code></b> — 64 bits, <b>−9,223,372,036,854,775,808 to 9,223,372,036,854,775,807</b> (≈ ±9.2 × 10¹⁸).</li>
        </ul>
        <blockquote>
          <b>No unsigned integers in Java.</b> If a question starts "which is the unsigned version of…", the answer is
          <i>there isn't one</i>.
        </blockquote>
      `,
      why: "Width-vs-range pairs are a guaranteed MCQ. Byte 8/±128 and int 32/±2.1×10⁹ are the two most asked.",
    },

    {
      id: "floating-point",
      title: "Floating-Point Types",
      body: `
        <p>Used when evaluating expressions that require fractional precision.</p>
        <ul>
          <li><b><code>float</code></b> — 32-bit single-precision. Range ≈ <b>1.4e−45 to 3.4e+38</b>.</li>
          <li><b><code>double</code></b> — 64-bit double-precision. Range ≈ <b>4.9e−324 to 1.8e+308</b>.</li>
        </ul>
        <p><b>Default</b> floating-point literal type is <code>double</code>. To get a <code>float</code>,
        append <code>f</code> or <code>F</code>:</p>
        <pre><code>float  pi = 3.14f;    // OK
float  bad = 3.14;    // compile error — double cannot be assigned to float</code></pre>
      `,
      why: "The '3.14 won't fit in a float' trap is a very common compile-error MCQ.",
    },

    {
      id: "char",
      title: "Characters — <code>char</code> Is 16-bit Unicode",
      body: `
        <ul>
          <li>Java uses <mark data-term="unicode">Unicode</mark> to represent characters. At the time of Java's creation, Unicode required <b>16 bits</b>.</li>
          <li>Therefore <code>char</code> is a <b>16-bit unsigned</b> type. Range: <b>0 to 65,535</b>. <b>No negative chars.</b></li>
          <li>Although designed for Unicode characters, <code>char</code> can also be used as an <b>integer type</b>: arithmetic is legal.</li>
        </ul>
        <pre><code>char c = 'A';     // 65
c++;               // c is now 'B'
int  n = c + 1;    // 67 — char promotes to int</code></pre>
        <blockquote>
          <code>char</code> is the <b>only unsigned</b> numeric type in Java.
        </blockquote>
      `,
      why: "Two exam staples: char is 16 bits (not 8!) and char is Java's only unsigned type.",
    },

    {
      id: "boolean",
      title: "Booleans",
      body: `
        <ul>
          <li><code>boolean</code> has exactly two values: <code>true</code> and <code>false</code>.</li>
          <li>All relational operators (<code>&lt;</code>, <code>==</code>, …) return <code>boolean</code>.</li>
          <li><code>boolean</code> is required by conditional expressions in <code>if</code>, <code>for</code>, <code>while</code>.</li>
          <li><b><code>true</code> ≠ 1 and <code>false</code> ≠ 0.</b> No numeric conversion.</li>
        </ul>
        <pre><code>if (x)       // ERROR if x is int — unlike C/C++
if (x != 0)  // correct Java form</code></pre>
      `,
      why: "C/C++ habit trap — 'if (someInt)' does not compile in Java. Classic MCQ distractor.",
    },

    {
      id: "integer-literals",
      title: "Integer Literals",
      body: `
        <p>Integer literals come in four bases:</p>
        <ul>
          <li><b>Decimal</b> — no prefix: <code>1, 3, 42</code></li>
          <li><b>Octal</b> — <b>leading zero</b>: <code>01, 03, 042</code>  <i>(042 = decimal 34!)</i></li>
          <li><b>Hexadecimal</b> — leading <code>0x</code> or <code>0X</code>: <code>0x1, 0X2f, 0xFF</code></li>
          <li><b>Binary</b> — leading <code>0b</code> or <code>0B</code>: <code>0b1010, 0B110</code></li>
        </ul>

        <h5>Underscores as digit separators (JDK 7+)</h5>
        <ul>
          <li>Permissible <b>between digits</b> in numeric literals (more than one in a row allowed).</li>
          <li><b>Cannot</b> appear at the beginning or the end of a literal, nor next to the decimal point, nor next to the type suffix.</li>
        </ul>
        <pre><code>int    m = 123_456_789;         // OK
int    n = 123___456___789;     // OK — multiple allowed
int    b = 0b1101_0101_0001_1010; // OK — inside binary literal
// int bad = _123;              // ERROR — leading underscore</code></pre>

        <h5>Long literal</h5>
        <p>Append <b><code>L</code></b> (or lowercase <code>l</code>, but uppercase is safer — lowercase <code>l</code>
        looks like <code>1</code>):</p>
        <pre><code>long big = 9223372036854775807L;
long hex = 0x7fffffffffffffffL;</code></pre>
      `,
      why: "Leading-zero octal is a huge trap: <code>int x = 09;</code> does not even compile (9 is not an octal digit). 'What is <code>042</code>?' → 34.",
    },

    {
      id: "fp-literals",
      title: "Floating-Point Literals",
      body: `
        <ul>
          <li><b>Standard</b> — decimal point + fractional component: <code>2.0, 3.14159, 0.6667</code>.</li>
          <li><b>Scientific</b> — append <code>E</code> or <code>e</code> and a (signed) decimal exponent: <code>6.022E23, 314159E−05, 2e+100</code>.</li>
          <li><b>Default type is <code>double</code></b>. Appending <code>D</code> / <code>d</code> is optional and redundant.</li>
          <li>For a <code>float</code> literal you <b>must</b> append <code>F</code> or <code>f</code>.</li>
          <li><b>No</b> binary (<code>0b</code>) or octal (<code>0</code>) representation for floating-point.</li>
          <li>Hex FP literals are supported but must look like <i>scientific</i> notation with <code>P</code>/<code>p</code> giving a power-of-two:
          <code>0x12.2P2</code> = <code>0x12.2</code> × 2² = 18.125 × 4 = <b>72.5</b>.</li>
          <li>Underscores allowed only <b>between two digits</b>: <code>9_423_497.1_0_9</code>.</li>
        </ul>
      `,
      why: "'Default FP type' and 'float needs f suffix' are exam-favorites. The <code>P</code> hex-FP notation is an obscure MCQ distractor — recognize it as legal.",
    },

    {
      id: "bool-literals",
      title: "Boolean and Character Literals",
      body: `
        <h5>Boolean</h5>
        <ul>
          <li>Only <code>true</code> and <code>false</code>.</li>
          <li>They do <b>not</b> convert to any numeric value. <code>true</code> ≠ 1, <code>false</code> ≠ 0.</li>
          <li>Can only be assigned to <code>boolean</code> variables or used in Boolean expressions.</li>
        </ul>

        <h5>Character literals</h5>
        <ul>
          <li>Written inside a pair of <b>single quotes</b>: <code>'a'</code>, <code>'z'</code>, <code>'@'</code>.</li>
          <li>For non-typable characters, use <b>escape sequences</b> (see table below).</li>
          <li>Octal: backslash + 3 octal digits. <code>'\\141'</code> is <code>'a'</code>.</li>
          <li>Hex Unicode: <code>'\\u</code> + exactly 4 hex digits. <code>'\\u0061'</code> is <code>'a'</code>.</li>
        </ul>

        <h5>Escape sequences (memorize — short-answer fodder)</h5>
        <ul>
          <li><code>\\ddd</code> — octal character (3 octal digits)</li>
          <li><code>\\uxxxx</code> — hexadecimal Unicode character (4 hex digits)</li>
          <li><code>\\'</code> single quote &nbsp;·&nbsp; <code>\\"</code> double quote &nbsp;·&nbsp; <code>\\\\</code> backslash</li>
          <li><code>\\n</code> newline (line feed) &nbsp;·&nbsp; <code>\\r</code> carriage return</li>
          <li><code>\\t</code> tab &nbsp;·&nbsp; <code>\\b</code> backspace &nbsp;·&nbsp; <code>\\f</code> form feed</li>
          <li><code>\\s</code> space <i>(added JDK 15)</i></li>
          <li><code>\\&lt;endofline&gt;</code> continue line <i>(text blocks only, added JDK 15)</i></li>
        </ul>
      `,
      why: "The escape table shows up as 'match the escape sequence' in most papers. \\u (4 hex) and \\ (octal 3 digits) widths are the common traps.",
    },

    {
      id: "string-literals",
      title: "String Literals",
      body: `
        <ul>
          <li>A sequence of characters between a pair of <b>double quotes</b>: <code>"Hello World"</code>.</li>
          <li>Must appear on a <b>single line</b> in the source (escape <code>\\n</code> for a newline inside).</li>
          <li>Examples: <code>"two\\nlines"</code>, <code>"\\"This is in quotes\\""</code>.</li>
        </ul>

        <h5>Text blocks (JDK 15+) — for multi-line strings</h5>
        <pre><code>String msg = """
              This is a
              Multiline
              String""";</code></pre>
        <blockquote>
          Triple-double-quote <code>"""</code> delimits the block. Common leading whitespace is stripped automatically.
        </blockquote>
      `,
      why: "The 'string literal must be on one line' rule and the existence of text blocks (JDK 15) are both common MCQs.",
    },

    {
      id: "variables",
      title: "Variables — Declaration and Initialization",
      body: `
        <p>All variables must be <b>declared before use</b>. Basic form:</p>
        <pre><code>type identifier [ = value ] [, identifier [= value] ... ];</code></pre>
        <h5>Three ways to initialize</h5>
        <ul>
          <li><b>Declare then assign</b>: <code>int a; a = 10;</code></li>
          <li><b>Declare and initialize</b>: <code>int a = 10;</code></li>
          <li><b>Dynamic initialization</b> — initializer is a full expression, not just a constant:
          <pre><code>double hyp = Math.sqrt(a*a + b*b);</code></pre>
          Legal because the initializer is evaluated at the point of declaration, using any values currently in scope.</li>
        </ul>
      `,
      why: "'Dynamic initialization' is a named concept the exam may ask about. It simply means: the right-hand side can be any expression.",
    },

    {
      id: "scope-lifetime",
      title: "Scope and Lifetime of Variables",
      body: `
        <ul>
          <li>A <b>block</b> (<code>{ … }</code>) defines a <mark data-term="scope">scope</mark>.
          Each new block creates a new scope.</li>
          <li>Scope determines what is <b>visible</b> and the <b>lifetime</b> of variables in it.</li>
          <li>Traditional "global / local" doesn't fit — Java has only <b>class-defined</b> and <b>method-defined</b> scopes.</li>
          <li>A method's scope begins at <code>{</code>; if the method has parameters, they are included in the scope; scope ends at <code>}</code>.</li>
          <li>Variables declared in a block (including method bodies) are called <b>local variables</b>.</li>
        </ul>

        <h5>Nesting</h5>
        <ul>
          <li>Blocks nest. Outer scope encloses inner.</li>
          <li>Inner scope <b>can see</b> outer variables. <b>Reverse is not true.</b></li>
          <li>Within a block, a variable is valid <b>only after its declaration line</b>.</li>
        </ul>

        <h5>Lifetime</h5>
        <blockquote>
          Variables are <b>created when their scope is entered</b> and <b>destroyed when their scope is left</b> — the value does not survive across re-entry.
        </blockquote>

        <h5>The no-shadow rule</h5>
        <p>Although blocks can be nested, <b>you cannot declare an inner-block variable with the same name as one in an enclosing block</b> (inside a method).
        This is stricter than C/C++, where shadowing is allowed.</p>
        <pre><code>int x = 10;
{
    int x = 20;  // COMPILE ERROR — already defined in outer block
}</code></pre>
      `,
      why: "The no-shadow rule is a very common compile-error MCQ. Also know: inner sees outer, outer cannot see inner.",
    },

    {
      id: "auto-conversion",
      title: "Java's Automatic Conversions (Widening)",
      body: `
        <p>When assigning one type to a variable of a different type, an automatic
        <mark data-term="widening">widening</mark> conversion happens <b>only if</b>:</p>
        <ol>
          <li>The two types are <b>compatible</b>.</li>
          <li>The destination type is <b>larger</b> than the source type.</li>
        </ol>

        <h5>Compatibility rules</h5>
        <ul>
          <li>The numeric types (integer + floating-point) are compatible with each other.</li>
          <li><b>No automatic conversion</b> from numeric to <code>char</code> or <code>boolean</code>.</li>
          <li><code>char</code> and <code>boolean</code> are <b>not compatible with each other</b>.</li>
        </ul>

        <h5>Special case — literal integer constants</h5>
        <p>Java <b>does</b> auto-convert a <i>literal</i> <code>int</code> constant into <code>byte</code>,
        <code>short</code>, <code>long</code>, or <code>char</code> — provided the destination
        can hold the value.</p>
        <pre><code>byte b = 127;     // OK — literal fits
byte c = 128;     // ERROR — out of range
</code></pre>
      `,
      why: "The literal-fits rule is a classic trap: <code>byte b = 100</code> compiles, <code>byte b = 200</code> does not. Also: the two compatibility rules are memorize-word-for-word.",
    },

    {
      id: "casting",
      title: "Casting Incompatible Types (Narrowing)",
      body: `
        <p>When the automatic rule doesn't apply, use an <b>explicit cast</b>:</p>
        <pre><code>(target-type) value</code></pre>
        <p>This is a <mark data-term="narrowing">narrowing conversion</mark> — you are deliberately making the value fit a smaller type, accepting the loss.</p>

        <h5>Integer → smaller integer (overflow)</h5>
        <ul>
          <li>If the value exceeds the target's range, it is <b>reduced modulo</b> the target's range.</li>
          <li>Example: <code>(byte) 257</code> → <code>1</code> (because 257 mod 256 = 1).</li>
        </ul>

        <h5>Floating-point → integer (truncation)</h5>
        <ul>
          <li>The fractional part is <b>truncated</b> (not rounded).</li>
          <li>Example: <code>(int) 323.142</code> → <code>323</code>.</li>
          <li><code>(byte) 323.142</code> → first truncate to <code>323</code>, then modulo 256 → <code>67</code>.</li>
        </ul>

        <pre><code>int    i = 257;
byte   b = (byte) i;            // b = 1

double d = 323.142;
int    j = (int) d;             // j = 323
byte   k = (byte) d;            // k = 67</code></pre>
      `,
      why: "The double→byte chain is a textbook exam problem: truncate, then modulo 256. Practice the arithmetic.",
    },

    {
      id: "promotion",
      title: "Automatic Type Promotion in Expressions",
      body: `
        <p>In arithmetic expressions, Java silently <b>promotes</b> smaller types to a common, larger type before evaluating.</p>
        <ul>
          <li>Every <code>byte</code>, <code>short</code>, or <code>char</code> operand is promoted to <code>int</code>.</li>
          <li>This promotion rule can cause surprising compile-time errors.</li>
        </ul>

        <pre><code>byte a = 40, b = 50;
byte c = a * b;   // ERROR — result is int, needs cast
byte c = (byte)(a * b);  // OK</code></pre>

        <h5>The four type-promotion rules</h5>
        <ol>
          <li>All <code>byte</code>, <code>short</code>, and <code>char</code> values are promoted to <code>int</code>.</li>
          <li>If any operand is <code>long</code>, the whole expression becomes <code>long</code>.</li>
          <li>If any operand is <code>float</code>, the whole expression becomes <code>float</code>.</li>
          <li>If any operand is <code>double</code>, the result is <code>double</code>.</li>
        </ol>
        <blockquote>
          Think of it as a ladder: <code>int → long → float → double</code>.
          The expression climbs to the highest operand, then the whole expression is that type.
        </blockquote>
      `,
      why: "THE central concept of this lecture for problem-solving. Almost every short-answer question on this chapter involves walking through the four rules on a mixed expression.",
    },

    {
      id: "arrays-1d",
      title: "Arrays — One-Dimensional",
      body: `
        <p>An <mark data-term="array">array</mark> is a group of like-typed variables referred to by a common name.
        A specific element is accessed by its <b>index</b> (zero-based).</p>

        <h5>Two-step creation</h5>
        <ol>
          <li><b>Declare</b>: <code>type[] var;</code>  — declaration only, no memory yet.</li>
          <li><b>Allocate</b> with <code>new</code>: <code>var = new type[size];</code></li>
        </ol>
        <pre><code>int[] scores;            // declare
scores = new int[10];    // allocate — 10 ints

int[] xs = new int[5];   // combined</code></pre>

        <h5>Default initial values</h5>
        <ul>
          <li>Numeric types → <b>0</b></li>
          <li><code>boolean</code> → <b><code>false</code></b></li>
          <li>Reference types → <b><code>null</code></b></li>
        </ul>

        <h5>Array initializer (literal)</h5>
        <pre><code>int[] primes = { 2, 3, 5, 7, 11 };   // size inferred</code></pre>

        <blockquote>
          In Java <b>all arrays are dynamically allocated</b> — there are no fixed-size stack arrays as in C.
        </blockquote>

        <h5>Length</h5>
        <p>Use the <b>field</b> <code>arr.length</code> — not a method. <code>arr.length()</code> is a compile error.</p>
      `,
      why: "Three near-guaranteed MCQs: (1) default element values, (2) length is a field not a method, (3) arrays are always heap-allocated in Java.",
    },

    {
      id: "arrays-multi",
      title: "Multidimensional Arrays",
      body: `
        <p>In Java, multi-dimensional arrays are <b>arrays of arrays</b>, not a flat rectangular block.</p>
        <pre><code>int[][] twoD = new int[4][5];   // 4 rows, 5 columns</code></pre>

        <h5>Jagged arrays (rows of different lengths)</h5>
        <p>Because each row is its own array, rows can have different sizes:</p>
        <pre><code>int[][] jag = new int[3][];     // rows allocated, columns not
jag[0] = new int[2];
jag[1] = new int[4];
jag[2] = new int[1];</code></pre>

        <blockquote>
          When you write <code>new int[3][]</code>, only the outer array is created; the inner arrays are <code>null</code>
          until you allocate them individually.
        </blockquote>
      `,
      why: "'Jagged array' is the key term. Also: <code>new int[3][]</code> leaves inner arrays null — common compile/runtime distinction question.",
    },

    {
      id: "alt-decl",
      title: "Alternative Array Declaration Syntax",
      body: `
        <p>Two equivalent syntaxes — the brackets can attach to the type <b>or</b> to the variable name:</p>
        <pre><code>int[] a;        // preferred — reads as 'array of int'
int   b[];      // legal but discouraged — C-style</code></pre>

        <p>Same choice applies to multi-dimensional arrays and method return types:</p>
        <pre><code>int[][] twoD;
int     twoD2[][];

int[] makeArray() { ... }   // preferred
int   makeArray()[] { ... } // legal C-style</code></pre>
      `,
      why: "Small but exam-favored: 'which of these is a valid array declaration?' — both forms are.",
    },

    {
      id: "var-inference",
      title: "Type Inference with <code>var</code> (JDK 10)",
      body: `
        <p>From JDK 10, a context-sensitive keyword <b><code>var</code></b> lets the compiler <b>infer</b>
        the type of a <b>local</b> variable from its initializer — you don't write the type.</p>

        <pre><code>double avg = 10.0;      // old
var    avg = 10.0;      // new — still double

var myArray = new int[10];   // int[]
var list = new ArrayList&lt;String&gt;();  // ArrayList&lt;String&gt;</code></pre>

        <h5>Restrictions on <code>var</code></h5>
        <ol>
          <li><b>Local variables only.</b> Cannot be used for fields, parameters, or return types.</li>
          <li><b>Must be initialized</b> at declaration. Only one variable at a time. Cannot be initialized to <code>null</code>. The variable being declared cannot appear in its own initializer.</li>
          <li>Cannot be used as the name of a class, interface, enum, annotation, or generic type parameter.</li>
          <li>Cannot declare the exception type in a <code>catch</code> clause. Lambdas and method references cannot be the initializer.</li>
        </ol>

        <blockquote>
          <code>var</code> is a <mark data-term="context-sensitive">context-sensitive</mark> identifier — it's a keyword
          only where the compiler expects a type. You <b>can</b> name a local variable <code>var</code>
          (confusing, but legal). You <b>cannot</b> name a <b>class</b> <code>var</code>.
        </blockquote>
      `,
      why: "Three exam slots: (1) JDK 10 — know the version; (2) 'local variables only' restriction; (3) must have an initializer (no <code>var x;</code>).",
    },

    {
      id: "strings",
      title: "A Few Words About Strings",
      body: `
        <ul>
          <li><code>String</code> in Java is <b>not</b> a primitive type.</li>
          <li><code>String</code> is <b>not</b> an array of characters.</li>
          <li><code>String</code> is a <b>class</b> — its instances are objects.</li>
          <li>A quoted string constant can be assigned to a <code>String</code> variable; a <code>String</code> variable can be assigned to another <code>String</code>.</li>
        </ul>
        <pre><code>String greeting = "Hello";
String other    = greeting;   // reference copy</code></pre>
        <p>A full description requires object-related features introduced in later chapters.</p>
      `,
      why: "'Is String a primitive?' → no. 'Is String an array of char?' → no. Both are frequent true/false MCQs.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-primitives",
      title: "Java primitive types — width, range, default",
      headers: ["Type", "Group", "Width (bits)", "Range", "Default"],
      rows: [
        ["<code>byte</code>", "Integer", "8", "−128 to 127", "0"],
        ["<code>short</code>", "Integer", "16", "−32,768 to 32,767", "0"],
        ["<code>int</code>", "Integer", "32", "−2,147,483,648 to 2,147,483,647", "0"],
        ["<code>long</code>", "Integer", "64", "−9.2×10¹⁸ to 9.2×10¹⁸", "0L"],
        ["<code>float</code>", "Floating-point", "32", "≈ 1.4e−45 to 3.4e+38", "0.0f"],
        ["<code>double</code>", "Floating-point", "64", "≈ 4.9e−324 to 1.8e+308", "0.0d"],
        ["<code>char</code>", "Character", "16", "0 to 65,535 (unsigned, Unicode)", "'\\u0000'"],
        ["<code>boolean</code>", "Boolean", "JVM-defined", "<code>true</code> / <code>false</code>", "<code>false</code>"],
      ],
    },
    {
      id: "table-literals",
      title: "Integer literal notations",
      headers: ["Base", "Prefix / Rule", "Examples"],
      rows: [
        ["Decimal", "no prefix", "<code>1, 3, 42</code>"],
        ["Octal", "leading <code>0</code>", "<code>01, 03, 042</code> (=34)"],
        ["Hexadecimal", "<code>0x</code> or <code>0X</code>", "<code>0x1, 0X2f, 0xFF</code>"],
        ["Binary", "<code>0b</code> or <code>0B</code>", "<code>0b1010, 0B110</code>"],
        ["Long suffix", "append <code>L</code> / <code>l</code>", "<code>9223372036854775807L</code>"],
        ["Underscores", "between digits only (JDK 7+)", "<code>123_456_789, 0b1101_0101</code>"],
      ],
    },
    {
      id: "table-conversions",
      title: "Widening vs narrowing — when each applies",
      headers: ["Direction", "Automatic?", "Condition", "Example"],
      rows: [
        ["Widening", "Yes", "Compatible types, destination larger", "<code>int i = myByte;</code>"],
        ["Narrowing", "No — cast required", "Destination smaller or incompatible", "<code>byte b = (byte) myInt;</code>"],
        ["Literal → smaller int", "Yes", "Literal fits in destination's range", "<code>byte b = 100;</code> (OK)"],
        ["Numeric ↔ <code>char</code>", "No", "Needs explicit cast", "<code>char c = (char) 65;</code>"],
        ["Numeric ↔ <code>boolean</code>", "Never", "No conversion exists", "—"],
      ],
    },
    {
      id: "table-promotion",
      title: "Promotion ladder in expressions",
      headers: ["Rule", "Trigger", "Result type"],
      rows: [
        ["1", "Any <code>byte</code>, <code>short</code>, or <code>char</code> operand", "Promoted to <code>int</code>"],
        ["2", "Any operand is <code>long</code>", "Whole expression → <code>long</code>"],
        ["3", "Any operand is <code>float</code>", "Whole expression → <code>float</code>"],
        ["4", "Any operand is <code>double</code>", "Whole expression → <code>double</code>"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases ---------- */
  edgeCases: [
    {
      fact: "<code>char</code> is 16 bits, not 8 — and it's the only unsigned numeric type in Java.",
      explain: "Because Java chose Unicode (16-bit at the time) instead of ASCII. Range 0 to 65,535. The 8-bit C assumption is wrong here.",
      link: "char",
    },
    {
      fact: "<code>042</code> is not 42 — it's 34.",
      explain: "A leading zero makes it an octal literal. <code>042</code> in base 8 is 4×8 + 2 = 34 in decimal.",
      link: "integer-literals",
    },
    {
      fact: "<code>byte b = 100;</code> compiles. <code>byte b = 200;</code> does not.",
      explain: "Java auto-converts a literal int to byte only if it fits in the byte's range (−128 to 127). 200 is out of range.",
      link: "auto-conversion",
    },
    {
      fact: "<code>byte c = a + b;</code> fails even when a and b are bytes that sum to a small number.",
      explain: "Promotion rule 1: byte/short/char operands are promoted to int, so <code>a + b</code> is an int, and assigning int to byte needs a cast. Use <code>(byte)(a + b)</code>.",
      link: "promotion",
    },
    {
      fact: "<code>(byte) 257</code> equals 1.",
      explain: "Narrowing reduces modulo the destination's range. 257 mod 256 = 1. Casting <code>(byte) 323.142</code> goes through 323 first, then 323 mod 256 = 67.",
      link: "casting",
    },
    {
      fact: "<code>if (x)</code> where <code>x</code> is an <code>int</code> does not compile in Java.",
      explain: "Unlike C/C++, <code>boolean</code> is not convertible from numeric types. Write <code>if (x != 0)</code>.",
      link: "boolean",
    },
    {
      fact: "<code>arr.length</code> is a field, not a method.",
      explain: "No parentheses — <code>arr.length()</code> is a compile error. Contrast with <code>String</code>, which uses <code>s.length()</code> (method).",
      link: "arrays-1d",
    },
    {
      fact: "<code>new int[3][]</code> leaves the inner arrays as <code>null</code>.",
      explain: "Only the outer array is allocated — rows must be allocated individually. Accessing <code>jag[0][0]</code> would throw <code>NullPointerException</code>.",
      link: "arrays-multi",
    },
    {
      fact: "<code>var x;</code> — no initializer — is illegal.",
      explain: "Local variable type inference needs the initializer to determine the type. Also: cannot initialize with <code>null</code>, cannot use the variable in its own initializer.",
      link: "var-inference",
    },
    {
      fact: "A local variable named <code>var</code> is legal; a class named <code>var</code> is not.",
      explain: "<code>var</code> is context-sensitive — a reserved type name, not a reserved word. Local variables can still use it; type names cannot.",
      link: "var-inference",
    },
    {
      fact: "<code>3.14</code> is a <code>double</code>, so <code>float f = 3.14;</code> does not compile.",
      explain: "Floating-point literals default to <code>double</code>. Write <code>float f = 3.14f;</code> or <code>float f = (float) 3.14;</code>.",
      link: "fp-literals",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "<code>int i = 042;</code> — students think <code>i</code> is 42.",
      correct: "Leading <code>0</code> is octal, so <code>i</code> is 34. Use no prefix for decimal.",
      why: "Classic 'spot the bug' MCQ. Remember: <code>0</code> = octal, <code>0x</code> = hex, <code>0b</code> = binary.",
    },
    {
      wrong: "<code>byte c = a + b;</code> where <code>a</code>, <code>b</code> are bytes.",
      correct: "<code>byte c = (byte)(a + b);</code> — promotion rule forces the sum to <code>int</code>.",
      why: "Promotion rule 1. Without the cast, the compiler rejects the assignment of <code>int</code> to <code>byte</code>.",
    },
    {
      wrong: "<code>char c = 65;</code> treated as compile error.",
      correct: "It actually compiles — literal-int-constant-fits rule extends to <code>char</code>. <code>c</code> becomes <code>'A'</code>.",
      why: "Students over-apply 'no numeric→char auto-conversion'. The rule covers non-literal ints; literal constants that fit the range are accepted.",
    },
    {
      wrong: "<code>boolean b = 0;</code>",
      correct: "<code>boolean b = false;</code> — no numeric-to-boolean conversion exists in Java.",
      why: "C/C++ habit. Booleans are not numbers in Java, not even 0/1.",
    },
    {
      wrong: "Using <code>arr.length()</code>.",
      correct: "<code>arr.length</code> — it's a public final field on arrays, not a method.",
      why: "Mixing up array's <code>length</code> field with <code>String.length()</code> method. One-letter difference; one is a compile error.",
    },
    {
      wrong: "Declaring <code>int x = 10; { int x = 20; }</code> expecting C-style shadowing.",
      correct: "Compile error — inside a method you cannot redeclare a local name in a nested block.",
      why: "Stricter than C/C++. Applies to method-local nesting. (Shadowing a field with a parameter/local <b>is</b> allowed — but not local-over-local.)",
    },
    {
      wrong: "<code>float f = 3.14;</code>",
      correct: "<code>float f = 3.14f;</code>  — or <code>float f = (float) 3.14;</code>.",
      why: "Literal defaults to <code>double</code> (64-bit). Assigning <code>double</code> to <code>float</code> needs an explicit narrowing.",
    },
    {
      wrong: "Declaring a field with <code>var</code>: <code>class C { var count = 0; }</code>",
      correct: "<code>var</code> is local-only. Fields need an explicit type: <code>int count = 0;</code>",
      why: "Restriction #1 of <code>var</code> — no fields, parameters, or return types.",
    },
    {
      wrong: "Thinking <code>int[][] m = new int[3][]</code> gives three ready-to-use rows.",
      correct: "Only the outer array is allocated. Each <code>m[i]</code> is <code>null</code> until you do <code>m[i] = new int[...]</code>.",
      why: "Leads to <code>NullPointerException</code> at runtime. Either pre-fill rows or use the full <code>new int[3][5]</code> form.",
    },
    {
      wrong: "<code>String s = new char[]{'h','i'};</code>  — thinking String is an array of char.",
      correct: "<code>String s = \"hi\";</code>  — String is a class, not an array. Use <code>new String(new char[]{'h','i'})</code> to convert.",
      why: "The PDF states this explicitly: String is not a primitive AND not an array of characters.",
    },
  ],

  /* ---------- 7. Flashcards (term ↔ definition) ---------- */
  flashcards: [
    { front: "How many primitive types in Java?", back: "Eight: byte, short, int, long, float, double, char, boolean." },
    { front: "Four primitive groups", back: "Integers (byte/short/int/long), Floating-point (float/double), Character (char), Boolean (boolean)." },
    { front: "Width of <code>byte</code>", back: "8 bits. Range −128 to 127. Signed." },
    { front: "Width of <code>short</code>", back: "16 bits. Range −32,768 to 32,767." },
    { front: "Width of <code>int</code>", back: "32 bits. Range ≈ ±2.1 × 10⁹." },
    { front: "Width of <code>long</code>", back: "64 bits. Range ≈ ±9.2 × 10¹⁸. Literal suffix L." },
    { front: "Width of <code>float</code>", back: "32-bit single precision. Range ≈ 1.4e−45 to 3.4e+38. Suffix f/F required." },
    { front: "Width of <code>double</code>", back: "64-bit double precision. Range ≈ 4.9e−324 to 1.8e+308. Default FP type." },
    { front: "Width and signedness of <code>char</code>", back: "16 bits, UNSIGNED (0 to 65,535). Uses Unicode." },
    { front: "Octal literal prefix", back: "Leading <code>0</code>, e.g. <code>042</code> = decimal 34." },
    { front: "Hex literal prefix", back: "<code>0x</code> or <code>0X</code>." },
    { front: "Binary literal prefix", back: "<code>0b</code> or <code>0B</code> (JDK 7+)." },
    { front: "Long literal suffix", back: "<code>L</code> (or lowercase <code>l</code>). Use uppercase to avoid confusion with 1." },
    { front: "Float literal suffix", back: "<code>F</code> or <code>f</code> — mandatory (otherwise double)." },
    { front: "Hex floating-point literal format", back: "Like scientific but with <code>P</code>/<code>p</code> for a power of two. <code>0x12.2P2</code> = 72.5." },
    { front: "Underscore rule in literals", back: "Between digits only. Not at start, end, or adjacent to decimal point / type suffix." },
    { front: "Widening conversion — two conditions", back: "(1) types compatible, (2) destination larger than source." },
    { front: "When is automatic conversion FORBIDDEN?", back: "Numeric ↔ <code>char</code> or <code>boolean</code> (without cast), and <code>char</code> ↔ <code>boolean</code> always." },
    { front: "Narrowing cast syntax", back: "<code>(target-type) value</code>" },
    { front: "Result of <code>(byte) 257</code>", back: "1. Reduced modulo the byte range (257 mod 256 = 1)." },
    { front: "Result of <code>(int) 323.142</code>", back: "323. Floating-point → integer truncates (not rounds)." },
    { front: "Four type-promotion rules", back: "(1) byte/short/char → int. (2) any long → long. (3) any float → float. (4) any double → double." },
    { front: "Default values in an array", back: "Numerics → 0, boolean → false, references → null." },
    { front: "How to get an array's size", back: "Field <code>arr.length</code> — no parentheses. Method form is a compile error." },
    { front: "Are arrays stack or heap?", back: "Heap — all arrays in Java are dynamically allocated." },
    { front: "What is a jagged array?", back: "A multi-dim array whose rows can have different lengths. Build with <code>new int[3][]</code> then fill each row." },
    { front: "Alternative array declaration", back: "<code>int[] a;</code> (preferred) or <code>int a[];</code> (C-style, legal)." },
    { front: "What does <code>var</code> do?", back: "JDK 10 local-variable type inference — compiler infers type from the initializer." },
    { front: "Where is <code>var</code> NOT allowed?", back: "Fields, method parameters, return types, <code>catch</code> exception type, class/interface/enum names, lambdas/method references as initializer, null initializer, self-referential initializer, multi-declaration." },
    { front: "Is <code>String</code> a primitive?", back: "No. String is a class; its instances are objects." },
    { front: "Is <code>String</code> an array of chars?", back: "No. Related, but distinct — String is a class with its own methods." },
    { front: "Text block syntax", back: "Triple double-quote <code>\"\"\"</code> delimits a multi-line string. Added in JDK 15." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "How many primitive types does Java define?",
        options: ["6", "7", "8", "9"],
        answer: 2,
        why: "Eight: byte, short, int, long, float, double, char, boolean.",
      },
      {
        q: "Which is NOT a primitive type in Java?",
        options: ["<code>byte</code>", "<code>char</code>", "<code>String</code>", "<code>boolean</code>"],
        answer: 2,
        why: "<code>String</code> is a class, not a primitive.",
      },
      {
        q: "Width of <code>char</code> in Java is:",
        options: ["8 bits", "16 bits", "32 bits", "Platform-dependent"],
        answer: 1,
        why: "16 bits — Java uses Unicode. Unsigned, range 0 to 65,535.",
      },
      {
        q: "Which primitive type is UNSIGNED in Java?",
        options: ["<code>byte</code>", "<code>short</code>", "<code>int</code>", "<code>char</code>"],
        answer: 3,
        why: "<code>char</code> is the only unsigned numeric primitive. All four integer types are signed.",
      },
      {
        q: "The value of <code>int x = 042;</code> is:",
        options: ["42", "34", "66", "compile error"],
        answer: 1,
        why: "Leading 0 makes it octal: 4×8 + 2 = 34.",
      },
      {
        q: "Which declaration COMPILES?",
        options: [
          "<code>byte b = 200;</code>",
          "<code>float f = 3.14;</code>",
          "<code>boolean flag = 0;</code>",
          "<code>char c = 65;</code>",
        ],
        answer: 3,
        why: "(1) 200 out of byte range. (2) 3.14 is double, can't assign to float without cast or f-suffix. (3) no int→boolean. (4) literal int 65 fits in char's range — allowed.",
      },
      {
        q: "Result of <code>(byte) 257</code> is:",
        options: ["0", "1", "127", "−1"],
        answer: 1,
        why: "257 mod 256 = 1 (narrowing reduces modulo the destination range).",
      },
      {
        q: "In <code>byte a = 40, b = 50; byte c = a * b;</code> the code:",
        options: [
          "compiles and assigns 2000 to c",
          "compiles but overflows silently",
          "fails — result is <code>int</code>, needs cast",
          "fails — 2000 is out of int range",
        ],
        answer: 2,
        why: "Promotion rule 1: byte operands are promoted to int, so <code>a * b</code> is int and the assignment to byte needs an explicit cast.",
      },
      {
        q: "Which type does <code>double d = 1.0f + 1;</code> produce?",
        options: ["<code>int</code>", "<code>long</code>", "<code>float</code>", "<code>double</code>"],
        answer: 2,
        why: "<code>1.0f</code> is float, <code>1</code> is int → rule 3 promotes to float. Assignment to double then widens automatically.",
      },
      {
        q: "Default value of an uninitialized <code>boolean</code> element in an array is:",
        options: ["<code>true</code>", "<code>false</code>", "<code>null</code>", "compile error"],
        answer: 1,
        why: "Array elements are default-initialized: 0 for numerics, <code>false</code> for boolean, <code>null</code> for references.",
      },
      {
        q: "The size of an array is obtained by:",
        options: ["<code>arr.size()</code>", "<code>arr.length()</code>", "<code>arr.length</code>", "<code>sizeof(arr)</code>"],
        answer: 2,
        why: "<code>length</code> is a public final field on arrays, not a method.",
      },
      {
        q: "<code>int[][] m = new int[3][];</code>  — immediately after this line, <code>m[0]</code> is:",
        options: ["a new <code>int[0]</code>", "<code>null</code>", "compile error", "<code>new int[3]</code>"],
        answer: 1,
        why: "Only the outer array is allocated. Inner rows are <code>null</code> until assigned.",
      },
      {
        q: "Which is ILLEGAL use of <code>var</code>?",
        options: [
          "<code>var x = 10;</code>",
          "<code>var list = new ArrayList&lt;Integer&gt;();</code>",
          "<code>var arr = new int[5];</code>",
          "<code>var x;</code>",
        ],
        answer: 3,
        why: "<code>var</code> requires an initializer — compiler infers the type from it.",
      },
      {
        q: "<code>var</code> was introduced in:",
        options: ["JDK 7", "JDK 8", "JDK 10", "JDK 11"],
        answer: 2,
        why: "Local variable type inference added in JDK 10.",
      },
      {
        q: "Which statement about <code>String</code> is TRUE?",
        options: [
          "<code>String</code> is one of the eight primitive types.",
          "<code>String</code> is an array of <code>char</code>.",
          "<code>String</code> is a class; its instances are objects.",
          "<code>String</code> values are compared with <code>==</code>.",
        ],
        answer: 2,
        why: "String is neither a primitive nor an array of char. It is a class with its own methods (and should be compared with <code>.equals</code>).",
      },
    ],

    short: [
      {
        q: "List Java's eight primitive types grouped into their four families.",
        model: "Integers: <code>byte</code> (8), <code>short</code> (16), <code>int</code> (32), <code>long</code> (64). Floating-point: <code>float</code> (32), <code>double</code> (64). Character: <code>char</code> (16, unsigned Unicode). Boolean: <code>boolean</code>.",
      },
      {
        q: "State the two conditions for Java to perform an automatic (widening) conversion.",
        model: "(1) The source and destination types are compatible. (2) The destination type is larger than the source type. When both hold, the conversion is automatic. Additionally: char/boolean are not mutually compatible; a literal integer constant auto-converts to byte/short/long/char if it fits the destination range.",
      },
      {
        q: "State the four type-promotion rules Java applies to expressions.",
        model: "(1) All <code>byte</code>, <code>short</code>, and <code>char</code> operands are promoted to <code>int</code>. (2) If any operand is <code>long</code>, the entire expression is promoted to <code>long</code>. (3) If any operand is <code>float</code>, the entire expression is promoted to <code>float</code>. (4) If any operand is <code>double</code>, the whole expression becomes <code>double</code>.",
      },
      {
        q: "Differentiate between widening and narrowing conversion with one example each.",
        model: "A widening conversion goes from a smaller-range type to a larger one (e.g. <code>long x = myInt;</code>) and is performed automatically when types are compatible. A narrowing conversion goes from a larger type to a smaller or incompatible type (e.g. <code>byte b = (byte) myInt;</code>) and must use an explicit cast <code>(target) value</code>. For floating-point to integer narrowing, the fractional part is truncated.",
      },
      {
        q: "Explain variable scope and lifetime in Java and state the no-shadowing rule.",
        model: "A scope is defined by a block <code>{…}</code> — primarily class scopes and method scopes. A local variable is visible only within its block and is created when the block is entered and destroyed when it is left (its value does not survive). Inner scopes can see outer variables but not the reverse. The no-shadowing rule: inside a method, you cannot declare a variable in a nested block with the same name as one already in an enclosing local scope — the compiler rejects it.",
      },
      {
        q: "What is local variable type inference in Java, and state four restrictions on <code>var</code>.",
        model: "Local variable type inference (JDK 10) lets the compiler infer a local variable's type from its initializer, using the context-sensitive keyword <code>var</code>. Restrictions: (1) local variables only — not fields, parameters, or return types; (2) must have an initializer — cannot be <code>null</code>, cannot self-reference, only one variable per declaration; (3) cannot be used as a class/interface/enum/annotation/generic-type-parameter name; (4) cannot declare a catch-clause exception type; lambdas and method references cannot initialize a <code>var</code>.",
      },
      {
        q: "How are multi-dimensional arrays implemented in Java? Explain jagged arrays.",
        model: "Multi-dimensional arrays in Java are implemented as <b>arrays of arrays</b>, not a single contiguous block. <code>int[][] m = new int[4][5]</code> creates a 4-element outer array whose elements each reference a 5-element int array. Because each row is its own array, rows can have different lengths — a jagged array. Syntax: <code>int[][] jag = new int[3][];</code> allocates only the outer; each <code>jag[i]</code> is <code>null</code> until assigned, e.g. <code>jag[0] = new int[2]; jag[1] = new int[4];</code>.",
      },
      {
        q: "Why is <code>String</code> not considered a primitive type in Java?",
        model: "The eight primitive types represent single values and are built into the language for efficiency. <code>String</code> is a class — its instances are objects that wrap an immutable sequence of characters and provide methods. It is also not simply an array of <code>char</code>: it has additional behavior (length, comparison, substring, pooling) accessible only through the class. Because <code>String</code> is an object type, <code>String</code> variables are references and should be compared with <code>.equals()</code>, not <code>==</code>.",
      },
    ],

    past: [],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "8 primitives — widths",
      items: [
        "byte 8 · short 16 · int 32 · long 64",
        "float 32 · double 64",
        "char 16 (UNSIGNED, Unicode)",
        "boolean — true/false, no numeric conversion",
      ],
    },
    {
      title: "Integer ranges",
      items: [
        "byte  −128 … 127",
        "short −32,768 … 32,767",
        "int   ±2.1 × 10⁹",
        "long  ±9.2 × 10¹⁸  (suffix L)",
      ],
    },
    {
      title: "Literal prefixes",
      items: [
        "decimal — no prefix",
        "octal — leading 0",
        "hex — 0x / 0X",
        "binary — 0b / 0B",
        "long — suffix L",
        "float — suffix f/F  (else double)",
        "underscore — between digits only",
      ],
    },
    {
      title: "Widening rules",
      items: [
        "compatible + dest larger → automatic",
        "char, boolean — NEVER auto-convert with numerics",
        "literal int → byte/short/long/char if it FITS",
      ],
    },
    {
      title: "Promotion ladder",
      items: [
        "byte/short/char  →  int  →  long  →  float  →  double",
        "one operand drags the whole expression up",
        "byte c = a + b  →  needs (byte) cast",
        "(byte) 257  =  1  (modulo)",
        "(int) 3.9  =  3   (truncate)",
      ],
    },
    {
      title: "Arrays",
      items: [
        "all dynamically allocated (heap)",
        "default: 0 / false / null",
        "length is a FIELD — arr.length (no parens)",
        "new int[3][]  →  inner rows null",
        "int[] a;  ≡  int a[];",
      ],
    },
    {
      title: "<code>var</code> (JDK 10)",
      items: [
        "LOCAL only — no fields, params, returns",
        "must have initializer, not null",
        "no self-reference, one variable at a time",
        "cannot name class/interface/enum <code>var</code>",
      ],
    },
    {
      title: "Trap answers",
      items: [
        "042 = 34 (octal), NOT 42",
        "char is 16 bits, unsigned",
        "String is NOT a primitive, NOT an array of char",
        "boolean is NOT numeric",
        "arr.length  (field, no parens)",
        "inner blocks CANNOT shadow local names",
      ],
    },
  ],
};

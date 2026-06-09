/* =============================================================
   Chapter 4 — Operators
   Source: L04_CH04 slides + Schildt Ch.4.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[4] = {
  n: 4,
  title: "Operators",
  subtitle: "Chapter 4 · Lecture 04",
  pdfPath: "../assets/pdfs/L04_CH04_Operators.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Name the five <b>arithmetic</b> operators and the seven <b>arithmetic assignment</b> compound forms.",
    "Predict output of <b>integer</b> vs <b>floating-point</b> division and <code>%</code> (modulus) on both.",
    "Distinguish <b>prefix</b> (<code>++x</code>) from <b>postfix</b> (<code>x++</code>) and explain the difference in expression value.",
    "Apply each <b>bitwise</b> operator (<code>~</code>, <code>&</code>, <code>|</code>, <code>^</code>, <code>&lt;&lt;</code>, <code>&gt;&gt;</code>, <code>&gt;&gt;&gt;</code>) on signed <code>byte</code>/<code>int</code> patterns.",
    "Explain <b>two's complement</b> representation of negative integers and decode a negative binary pattern.",
    "Describe the difference between <code>&gt;&gt;</code> (<b>sign extension</b>) and <code>&gt;&gt;&gt;</code> (<b>zero fill</b>).",
    "List all six <b>relational</b> operators and the types they work on.",
    "Distinguish <b>short-circuit</b> (<code>&&</code>, <code>||</code>) from their full-evaluation siblings (<code>&</code>, <code>|</code>) on booleans, and name a case where full evaluation is wanted.",
    "Use the <b>ternary</b> <code>?:</code> operator correctly, including its type-compatibility rule.",
    "Recite the high-level <b>precedence ladder</b> from highest to lowest and apply parentheses to force order.",
  ],

  /* ---------- 2. Pre-quiz (empty per scope) ---------- */
  preQuiz: [],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "arithmetic",
      title: "Arithmetic Operators",
      body: `
        <p>Operands must be <b>numeric</b>. Cannot be applied to <code>boolean</code>.
        <b>Can</b> be applied to <code>char</code> — <code>char</code> is essentially a subset of <code>int</code>.</p>
        <ul>
          <li><code>+</code> addition (also unary plus)</li>
          <li><code>-</code> subtraction (also unary minus)</li>
          <li><code>*</code> multiplication</li>
          <li><code>/</code> division</li>
          <li><code>%</code> modulus (remainder)</li>
          <li><code>++</code> increment &nbsp;·&nbsp; <code>--</code> decrement</li>
          <li>Compound: <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code></li>
        </ul>
        <blockquote>
          Integer division <b>has no fractional component</b>. <code>7 / 2</code> is <code>3</code>, not <code>3.5</code>.
          <code>7.0 / 2</code> is <code>3.5</code> (one operand is <code>double</code> → rule 4).
        </blockquote>
      `,
      why: "Every paper asks at least one int-division result. Memorize: '/ on ints truncates toward zero'.",
    },

    {
      id: "modulus",
      title: "The Modulus Operator <code>%</code>",
      body: `
        <p>Returns the <b>remainder</b> after division. Works for <b>both integer and floating-point</b> types — unlike C/C++, which restricts it to integers.</p>
        <pre><code>int    x = 42;      // x % 10 = 2
double y = 42.25;   // y % 10 = 2.25</code></pre>
        <p>Sign of the result follows the <b>left</b> (dividend) operand:
        <code>-7 % 3</code> is <code>-1</code>, not <code>2</code>.</p>
      `,
      why: "The '% on doubles' fact is an easy MCQ. Also know: sign follows the dividend.",
    },

    {
      id: "compound",
      title: "Arithmetic Compound Assignment",
      body: `
        <p>Every binary arithmetic operator has a compound assignment form:</p>
        <pre><code>var = var op expression;     // long form
var op= expression;          // short form

a = a + 4;      →   a += 4;
a = a * (b+3);  →   a *= b + 3;</code></pre>
        <p><b>Hidden benefit</b>: compound forms <b>auto-cast</b> the result back to the variable's type.</p>
        <pre><code>byte b = 10;
b = b + 5;    // ERROR — int + int → int, needs (byte) cast
b += 5;       // OK   — implicit (byte) cast</code></pre>
      `,
      why: "The implicit-cast trick is a common 'which compiles?' MCQ. <code>b += 5</code> compiles, <code>b = b + 5</code> does not.",
    },

    {
      id: "inc-dec",
      title: "Increment and Decrement — Prefix vs Postfix",
      body: `
        <ul>
          <li><code>x++</code> / <code>x--</code> — <b>postfix</b>. Expression value is the <i>old</i> value; variable is updated after.</li>
          <li><code>++x</code> / <code>--x</code> — <b>prefix</b>. Variable is updated first; expression value is the <i>new</i> value.</li>
        </ul>
        <pre><code>int x = 42;
int y = x++;     // y = 42, then x = 43
int z = ++x;     // x = 44, then z = 44</code></pre>
        <p>As standalone statements (<code>x++;</code>) there is no difference. The distinction only matters inside a larger expression.</p>
      `,
      why: "A 2-line trace of <code>y = x++</code> vs <code>y = ++x</code> is the single most common operator MCQ.",
    },

    {
      id: "bitwise-types",
      title: "Bitwise Operators — Applicable Types",
      body: `
        <p>Apply to the <b>integer</b> types: <code>long</code>, <code>int</code>, <code>short</code>, <code>char</code>, <code>byte</code>.
        <b>Not</b> on <code>boolean</code> (those get the logical versions of the same symbols).</p>
        <ul>
          <li><code>~</code> bitwise unary NOT (complement)</li>
          <li><code>&</code> bitwise AND &nbsp;·&nbsp; <code>|</code> bitwise OR &nbsp;·&nbsp; <code>^</code> bitwise XOR</li>
          <li><code>&lt;&lt;</code> left shift &nbsp;·&nbsp; <code>&gt;&gt;</code> signed right shift &nbsp;·&nbsp; <code>&gt;&gt;&gt;</code> unsigned right shift</li>
          <li>Compound assignments: <code>&=</code>, <code>|=</code>, <code>^=</code>, <code>&lt;&lt;=</code>, <code>&gt;&gt;=</code>, <code>&gt;&gt;&gt;=</code></li>
        </ul>
      `,
      why: "List + applicable types = a frequent short-answer slot.",
    },

    {
      id: "twos-complement",
      title: "Two's Complement — How Java Stores Negatives",
      body: `
        <p>All integer types <b>except <code>char</code></b> are <b>signed</b> and use <mark data-term="twos-complement">two's complement</mark>.</p>

        <h5>Encoding <code>−42</code> as a <code>byte</code></h5>
        <ol>
          <li>Write <code>42</code> in binary: <code>00101010</code>.</li>
          <li><b>Invert</b> every bit: <code>11010101</code>.</li>
          <li><b>Add 1</b>: <code>11010110</code>. That's <code>−42</code>.</li>
        </ol>

        <h5>Decoding a negative pattern</h5>
        <p>Given <code>11010110</code>: invert → <code>00101001</code> (= 41), then add 1 → 42. So the value is <code>−42</code>.</p>

        <blockquote>
          The <b>top (leftmost) bit is the sign bit</b>: 0 positive, 1 negative.
          A <code>byte</code>'s 8 bits give the range −128 to 127.
        </blockquote>
      `,
      why: "Expect a byte-level 'convert −N to 8-bit two's complement' question. Follow the three steps mechanically.",
    },

    {
      id: "bitwise-not",
      title: "Bitwise NOT <code>~</code> (Complement)",
      body: `
        <p>Flips every bit of its operand. Also called the <b>one's complement</b>.</p>
        <pre><code> 42 → 00101010
~42 → 11010101      // that pattern, as a signed byte, = −43</code></pre>
        <p>Identity: <code>~x == -x - 1</code>.</p>
      `,
      why: "<code>~x = -x - 1</code> is a classic MCQ. Use it to sanity-check any answer.",
    },

    {
      id: "bitwise-and-or-xor",
      title: "Bitwise AND, OR, XOR",
      body: `
        <p>Bit-by-bit combining of two operands.</p>
        <pre><code>   00101010   42
   00001111   15
   --------
&  00001010   10
|  00101111   47
^  00100101   37</code></pre>

        <h5>Truth table</h5>
        <table>
          <thead><tr><th>A</th><th>B</th><th>A|B</th><th>A&amp;B</th><th>A^B</th><th>~A</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
            <tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr>
            <tr><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
            <tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
          </tbody>
        </table>

        <p><b>Common idioms</b>:</p>
        <ul>
          <li><code>x & 0xFF</code> — keep only the low 8 bits.</li>
          <li><code>x | mask</code> — turn bits on.</li>
          <li><code>x & ~mask</code> — turn bits off.</li>
          <li><code>x ^ mask</code> — toggle bits.</li>
        </ul>
      `,
      why: "Truth table is rote-memorizable. The four idioms frequently appear as 'what does this line do?' MCQs.",
    },

    {
      id: "left-shift",
      title: "Left Shift <code>&lt;&lt;</code>",
      body: `
        <p>General form: <code>value &lt;&lt; num</code>. Shifts bits left <code>num</code> places. Zeros fill from the right; high-order bits are <b>lost</b>.</p>

        <pre><code>byte a = 64;          // 01000000
int  i = a &lt;&lt; 2;     // 256  — as int, bits don't overflow
byte b = (byte)(a &lt;&lt; 2); // 0  — high bit shifted out of the byte</code></pre>

        <p>Each left shift by 1 is equivalent to <b>multiplication by 2</b> (so long as no high bit is lost).</p>
        <pre><code>int n = 1;
n &lt;&lt;= 31;   // sets the sign bit → Integer.MIN_VALUE (−2,147,483,648)</code></pre>

        <blockquote>
          <code>byte</code> and <code>short</code> operands are promoted to <code>int</code> before the shift (rule 1
          from Ch.3). Result is <code>int</code> unless the left operand is <code>long</code>.
        </blockquote>
      `,
      why: "'Shift left = ×2' and 'byte promotes to int first' combine into nearly every shift MCQ.",
    },

    {
      id: "right-shift",
      title: "Signed Right Shift <code>&gt;&gt;</code>",
      body: `
        <p>Shifts bits right by <code>num</code>. The top bits exposed on the left are filled with <b>copies of the original sign bit</b> — called <mark data-term="sign-extension">sign extension</mark>. Positive numbers grow more zeros; negative numbers grow more ones.</p>

        <pre><code>00100011  35   &gt;&gt; 2   00001000   8

11111000  −8   &gt;&gt; 1   11111100  −4</code></pre>

        <p>Sign extension means <code>&gt;&gt;</code> preserves the sign. Each shift right by 1 is integer division by 2 (toward negative infinity).</p>
        <p><b>Curiosity</b>: <code>−1 &gt;&gt; n</code> is always <code>−1</code> — ones keep flowing in from the left.</p>
      `,
      why: "'&gt;&gt; preserves the sign' is exam-line-worthy. Know that -1 &gt;&gt; anything is still -1.",
    },

    {
      id: "unsigned-right",
      title: "Unsigned Right Shift <code>&gt;&gt;&gt;</code>",
      body: `
        <p>Always shifts <b>zeros</b> into the high-order bits regardless of sign.</p>
        <pre><code>11111111 11111111 11111111 11111111   −1 (int)
&gt;&gt;&gt; 24
00000000 00000000 00000000 11111111   255</code></pre>

        <p>Used when bits represent raw data (colors, flags) rather than a signed number.</p>
        <blockquote>
          <b>Trap</b>: <code>&gt;&gt;&gt;</code> on a <code>byte</code> or <code>short</code> may surprise you, because the value is first promoted to <code>int</code> — which sign-extends the byte <i>before</i> the zero-fill shift.
        </blockquote>
      `,
      why: "The &gt;&gt;&gt; on byte/short gotcha is a frequent 'what does it print?' question. First promote (sign-extend), <i>then</i> shift zeros.",
    },

    {
      id: "bitwise-compound",
      title: "Bitwise Compound Assignment",
      body: `
        <p>Every binary bitwise operator has a compound form — same pattern as the arithmetic compounds:</p>
        <pre><code>a = a &gt;&gt; 4;     →   a &gt;&gt;= 4;
a = a | b;      →   a |= b;
a = a &amp; mask;   →   a &amp;= mask;</code></pre>
      `,
      why: "Short-answer gift — just state the mechanical rule.",
    },

    {
      id: "relational",
      title: "Relational Operators",
      body: `
        <p>Determine the relationship of one operand to another. Every relational expression yields a <code>boolean</code>.</p>
        <ul>
          <li><code>==</code> equal to &nbsp;·&nbsp; <code>!=</code> not equal to</li>
          <li><code>&gt;</code> &nbsp;·&nbsp; <code>&lt;</code> &nbsp;·&nbsp; <code>&gt;=</code> &nbsp;·&nbsp; <code>&lt;=</code></li>
        </ul>
        <p>Work on all numeric types, on <code>char</code>, and on <code>boolean</code> (only <code>==</code> and <code>!=</code> for boolean).
        On objects, <code>==</code> compares <b>references</b> — use <code>.equals()</code> for content.</p>
      `,
      why: "'== compares references for objects' is the one trap that costs most marks in object questions later.",
    },

    {
      id: "boolean-logical",
      title: "Boolean Logical Operators",
      body: `
        <p>Operate only on <code>boolean</code> operands; yield a <code>boolean</code>.</p>
        <ul>
          <li><code>&</code> logical AND &nbsp;·&nbsp; <code>|</code> logical OR &nbsp;·&nbsp; <code>^</code> logical XOR</li>
          <li><code>&&</code> short-circuit AND &nbsp;·&nbsp; <code>||</code> short-circuit OR</li>
          <li><code>!</code> logical unary NOT</li>
          <li><code>==</code>, <code>!=</code> on booleans &nbsp;·&nbsp; <code>?:</code> ternary</li>
          <li>Compound: <code>&=</code>, <code>|=</code>, <code>^=</code></li>
        </ul>

        <h5>Truth table</h5>
        <table>
          <thead><tr><th>A</th><th>B</th><th>A|B</th><th>A&amp;B</th><th>A^B</th><th>!A</th></tr></thead>
          <tbody>
            <tr><td>F</td><td>F</td><td>F</td><td>F</td><td>F</td><td>T</td></tr>
            <tr><td>T</td><td>F</td><td>T</td><td>F</td><td>T</td><td>F</td></tr>
            <tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td></tr>
            <tr><td>T</td><td>T</td><td>T</td><td>T</td><td>F</td><td>F</td></tr>
          </tbody>
        </table>
      `,
      why: "Booleans reuse the bitwise symbols with logical semantics. Don't confuse <code>&</code>-on-int (bitwise) with <code>&</code>-on-boolean (full-eval logical).",
    },

    {
      id: "short-circuit",
      title: "Short-Circuit Logical Operators",
      body: `
        <p>Secondary forms <code>&&</code> and <code>||</code> <b>skip</b> the right operand when the result is already determined by the left.</p>

        <pre><code>if (denom != 0 && num / denom &gt; 10) { ... }
// if denom == 0, the right side is NEVER evaluated — no divide-by-zero</code></pre>

        <h5>Standard practice</h5>
        <p>Use <code>&&</code>/<code>||</code> by default. They are <b>faster</b> (fewer evaluations) and <b>safer</b> (guard clauses).</p>

        <h5>Exception — when to use the non-short-circuit forms</h5>
        <p>When the right operand has a <b>side effect</b> you want to happen every time:</p>
        <pre><code>if (c == 1 & e++ &lt; 100) d = 100;
// we want e++ to run on every test, whatever c is</code></pre>

        <blockquote>
          Rule of thumb: use <code>&&</code>/<code>||</code> for logic; use <code>&</code>/<code>|</code> only when the side effect of the right operand is required.
        </blockquote>
      `,
      why: "Divide-by-zero guard and the side-effect exception are both classic short-answer items.",
    },

    {
      id: "assignment",
      title: "The Assignment Operator and Chaining",
      body: `
        <p>Assignment is the single <code>=</code>. Form: <code>var = expression;</code>. The <b>expression type must be compatible</b> with <code>var</code>'s type.</p>

        <h5>Chaining</h5>
        <p><code>=</code> is itself an operator — it returns the value it assigned. You can chain:</p>
        <pre><code>int x, y, z;
x = y = z = 100;   // all three become 100</code></pre>
        <p>Evaluation is <b>right-to-left</b>: <code>z = 100</code> → 100 → assigned to <code>y</code> → 100 → assigned to <code>x</code>.</p>
      `,
      why: "Right-to-left evaluation direction of <code>=</code> is unique among common operators. Single MCQ opportunity.",
    },

    {
      id: "ternary",
      title: "The Ternary Operator <code>?:</code>",
      body: `
        <p>Java's <b>ternary</b> (three-way) operator — a compact replacement for some <code>if</code>-<code>else</code> statements.</p>

        <pre><code>expression1 ? expression2 : expression3</code></pre>

        <ul>
          <li><code>expression1</code> must evaluate to <b>boolean</b>.</li>
          <li>If true, <code>expression2</code> is evaluated and used as the result.</li>
          <li>If false, <code>expression3</code> is evaluated and used as the result.</li>
          <li>Both branch expressions must return the <b>same (or compatible) type</b>, and the type <b>cannot be <code>void</code></b>.</li>
        </ul>

        <pre><code>ratio = (denom == 0) ? 0 : num / denom;</code></pre>
      `,
      why: "'Both branches must have compatible non-void type' is a quieter rule that shows up in MCQ distractors.",
    },

    {
      id: "precedence",
      title: "Operator Precedence",
      body: `
        <p>From highest to lowest. Operators in the same row have equal precedence — evaluated <b>left-to-right</b>, except assignment which is <b>right-to-left</b>.</p>

        <ol>
          <li><code>x++</code>  <code>x--</code>  (postfix)</li>
          <li><code>++x</code>  <code>--x</code>  <code>~</code>  <code>!</code>  unary <code>+</code>/<code>-</code>  <code>(type-cast)</code></li>
          <li><code>*</code>  <code>/</code>  <code>%</code></li>
          <li><code>+</code>  <code>-</code></li>
          <li><code>&lt;&lt;</code>  <code>&gt;&gt;</code>  <code>&gt;&gt;&gt;</code></li>
          <li><code>&lt;</code>  <code>&lt;=</code>  <code>&gt;</code>  <code>&gt;=</code>  <code>instanceof</code></li>
          <li><code>==</code>  <code>!=</code></li>
          <li><code>&amp;</code></li>
          <li><code>^</code></li>
          <li><code>|</code></li>
          <li><code>&amp;&amp;</code></li>
          <li><code>||</code></li>
          <li><code>?:</code></li>
          <li><code>-&gt;</code>  (lambda)</li>
          <li><code>=</code>  <code>op=</code>  (all compound assignments)</li>
        </ol>

        <blockquote>
          Notes: <code>[ ]</code>, <code>( )</code>, and <code>.</code> are technically separators, but acting as operators they have the <b>highest precedence</b>. The <code>-&gt;</code> operator is used in lambda expressions.
        </blockquote>
      `,
      why: "Exam MCQ often picks two rows of the ladder and asks 'which runs first?'. Memorize the top half (unary → * / % → + - → shifts → relational → equality) plus the bottom (assignment lowest).",
    },

    {
      id: "parentheses",
      title: "Using Parentheses",
      body: `
        <p>Parentheses <b>raise the precedence</b> of whatever is inside. They make intent explicit and override the default order.</p>

        <pre><code>a &gt;&gt; b + 3      // + has higher precedence → a &gt;&gt; (b+3)
a &gt;&gt; (b + 3)    // same — redundant but clearer
(a &gt;&gt; b) + 3    // different — shift first, then add 3</code></pre>

        <p>Rule of thumb: when shifts, bitwise, and arithmetic mix, add parentheses. It costs nothing and eliminates bugs.</p>
      `,
      why: "Good style point and an easy 'which one is different?' MCQ source.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-arithmetic",
      title: "Arithmetic and arithmetic-assignment operators",
      headers: ["Operator", "Meaning", "Compound form", "Example"],
      rows: [
        ["<code>+</code>", "Addition (also unary plus)", "<code>+=</code>", "<code>a += 4</code>"],
        ["<code>-</code>", "Subtraction (also unary minus)", "<code>-=</code>", "<code>a -= 4</code>"],
        ["<code>*</code>", "Multiplication", "<code>*=</code>", "<code>a *= 4</code>"],
        ["<code>/</code>", "Division (integer div truncates)", "<code>/=</code>", "<code>a /= 4</code>"],
        ["<code>%</code>", "Modulus (int and float)", "<code>%=</code>", "<code>a %= 4</code>"],
        ["<code>++</code>", "Increment by 1 (prefix or postfix)", "—", "<code>x++</code> / <code>++x</code>"],
        ["<code>--</code>", "Decrement by 1 (prefix or postfix)", "—", "<code>x--</code> / <code>--x</code>"],
      ],
    },
    {
      id: "table-bitwise",
      title: "Bitwise operators (integer types only)",
      headers: ["Operator", "Name", "Key rule"],
      rows: [
        ["<code>~</code>", "Unary NOT / complement", "Inverts every bit. <code>~x == -x - 1</code>"],
        ["<code>&</code>", "Bitwise AND", "1 only if both bits are 1"],
        ["<code>|</code>", "Bitwise OR", "1 if either bit is 1"],
        ["<code>^</code>", "Bitwise XOR", "1 if exactly one bit is 1"],
        ["<code>&lt;&lt;</code>", "Left shift", "Bits move left, zeros fill from right, high bits lost. ≈ ×2 per shift."],
        ["<code>&gt;&gt;</code>", "Signed right shift", "Sign bit fills from the left (sign extension). ≈ ÷2."],
        ["<code>&gt;&gt;&gt;</code>", "Unsigned right shift", "Zeros always fill from the left."],
      ],
    },
    {
      id: "table-short-circuit",
      title: "Short-circuit vs full-evaluation logical operators",
      headers: ["Aspect", "<code>&</code>  /  <code>|</code>", "<code>&&</code>  /  <code>||</code>"],
      rows: [
        ["Operand type", "Works on <code>boolean</code> AND on integer bitwise", "<code>boolean</code> only"],
        ["Right operand", "Always evaluated", "Skipped if left settles the result"],
        ["Side effects", "Always run", "May not run"],
        ["Use when", "Side effects required on every test", "Logical guard — the common case"],
        ["Example", "<code>if (c == 1 & e++ &lt; 100)</code>", "<code>if (denom != 0 && num / denom &gt; 10)</code>"],
      ],
    },
    {
      id: "table-precedence",
      title: "Operator precedence — highest to lowest",
      headers: ["Rank", "Operators", "Category"],
      rows: [
        ["1", "<code>[ ]</code>  <code>( )</code>  <code>.</code>", "Separators (acting as operators)"],
        ["2", "<code>x++</code>  <code>x--</code>", "Postfix"],
        ["3", "<code>++x</code>  <code>--x</code>  <code>~</code>  <code>!</code>  unary <code>+</code>/<code>-</code>  <code>(cast)</code>", "Unary / cast"],
        ["4", "<code>*</code>  <code>/</code>  <code>%</code>", "Multiplicative"],
        ["5", "<code>+</code>  <code>-</code>", "Additive"],
        ["6", "<code>&lt;&lt;</code>  <code>&gt;&gt;</code>  <code>&gt;&gt;&gt;</code>", "Shift"],
        ["7", "<code>&lt;</code>  <code>&lt;=</code>  <code>&gt;</code>  <code>&gt;=</code>  <code>instanceof</code>", "Relational"],
        ["8", "<code>==</code>  <code>!=</code>", "Equality"],
        ["9", "<code>&amp;</code>", "Bitwise / logical AND"],
        ["10", "<code>^</code>", "Bitwise / logical XOR"],
        ["11", "<code>|</code>", "Bitwise / logical OR"],
        ["12", "<code>&&</code>", "Short-circuit AND"],
        ["13", "<code>||</code>", "Short-circuit OR"],
        ["14", "<code>?:</code>", "Ternary"],
        ["15", "<code>-&gt;</code>", "Lambda"],
        ["16", "<code>=</code>  <code>op=</code>", "Assignment (right-to-left)"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases ---------- */
  edgeCases: [
    {
      fact: "Integer division truncates toward zero — fractional part is lost.",
      explain: "<code>7 / 2</code> is <code>3</code>, not <code>3.5</code>. To keep the fraction, make at least one operand floating-point: <code>7.0 / 2</code> = <code>3.5</code>.",
      link: "arithmetic",
    },
    {
      fact: "<code>%</code> works on floating-point types in Java.",
      explain: "Unlike C, <code>42.25 % 10</code> is legal and equals <code>2.25</code>. The sign of the result follows the dividend (left operand).",
      link: "modulus",
    },
    {
      fact: "<code>byte b = b + 5;</code> fails, but <code>b += 5;</code> succeeds.",
      explain: "Compound assignment silently inserts a narrowing cast back to the variable's type. Long form triggers int-promotion and refuses the assignment.",
      link: "compound",
    },
    {
      fact: "<code>int y = x++;</code> and <code>int y = ++x;</code> give different values.",
      explain: "Postfix uses the old value in the expression; prefix uses the new. Matters only when the increment is embedded in a larger expression.",
      link: "inc-dec",
    },
    {
      fact: "<code>~x</code> equals <code>-x - 1</code>.",
      explain: "Two's complement identity. Useful sanity check: <code>~42</code> → <code>-43</code>. Also <code>~0</code> is <code>-1</code>.",
      link: "bitwise-not",
    },
    {
      fact: "<code>-1 &gt;&gt; n</code> is always <code>-1</code>.",
      explain: "Sign extension keeps feeding ones in from the left. Any number of signed right shifts on <code>-1</code> leaves it unchanged.",
      link: "right-shift",
    },
    {
      fact: "<code>&gt;&gt;&gt;</code> on a <code>byte</code> doesn't give what you expect.",
      explain: "The <code>byte</code> is first sign-extended to an <code>int</code> (rule 1). So <code>(byte)-1 &gt;&gt;&gt; 1</code> operates on <code>0xFFFFFFFF</code>, not <code>0xFF</code>.",
      link: "unsigned-right",
    },
    {
      fact: "<code>1 &lt;&lt; 31</code> is <code>Integer.MIN_VALUE</code>, not a huge positive number.",
      explain: "Setting the 32nd bit of an <code>int</code> makes it the sign bit in two's complement, producing −2,147,483,648.",
      link: "left-shift",
    },
    {
      fact: "<code>if (c == 1 & e++ &lt; 100)</code> deliberately uses single <code>&</code>.",
      explain: "Non-short-circuit AND forces evaluation of <code>e++</code> every time, regardless of <code>c</code>. Using <code>&&</code> would sometimes skip the increment.",
      link: "short-circuit",
    },
    {
      fact: "<code>==</code> on two <code>String</code> variables compares references, not text.",
      explain: "Use <code>.equals()</code> for content comparison. <code>==</code> on objects answers 'same object?', not 'same value?'.",
      link: "relational",
    },
    {
      fact: "Both branches of a ternary must have compatible types.",
      explain: "<code>(cond) ? 1 : \"x\"</code> is a compile error. Neither branch may be <code>void</code> — you cannot ternary-call two methods that return nothing.",
      link: "ternary",
    },
    {
      fact: "Assignment is right-to-left — unlike almost every other operator.",
      explain: "<code>x = y = z = 100</code> works because <code>z = 100</code> evaluates to <code>100</code>, which is assigned to <code>y</code>, then to <code>x</code>.",
      link: "assignment",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "<code>double avg = 5 / 2;</code>  — expecting 2.5.",
      correct: "<code>double avg = 5.0 / 2;</code>  → 2.5. Or <code>(double) 5 / 2</code>.",
      why: "Both operands are <code>int</code>, so division truncates to 2 BEFORE the assignment widens to double. Widening happens after the operation, not during.",
    },
    {
      wrong: "<code>byte b = 1; b = b &lt;&lt; 2;</code>",
      correct: "<code>b &lt;&lt;= 2;</code> or <code>b = (byte)(b &lt;&lt; 2);</code>",
      why: "Shift promotes byte to int — result is int, assignment to byte needs a cast. Compound form inserts it automatically.",
    },
    {
      wrong: "Reading <code>~x</code> as 'negative of x'.",
      correct: "<code>~x</code> is bitwise NOT — equal to <code>-x - 1</code>, not <code>-x</code>. <code>~5</code> is <code>-6</code>, not <code>-5</code>.",
      why: "Unary minus and bitwise NOT look similar in prose but differ by 1 due to two's complement.",
    },
    {
      wrong: "Using <code>&</code> and <code>|</code> with booleans 'because they look like AND/OR'.",
      correct: "Prefer <code>&&</code> and <code>||</code> — they short-circuit and are safer. Use <code>&</code>/<code>|</code> only when you need side effects on both sides.",
      why: "Sub-case: <code>x != 0 & y/x &gt; 10</code> still divides by zero. <code>&&</code> would short-circuit.",
    },
    {
      wrong: "<code>if (flag)</code> where <code>flag</code> is an <code>int</code>.",
      correct: "<code>if (flag != 0)</code>  — Java does not auto-convert int to boolean.",
      why: "C habit. Relational result is what <code>if</code> needs.",
    },
    {
      wrong: "<code>y = ++x + x++;</code>  — reading left to right and guessing.",
      correct: "Evaluate in source order: both operands are <code>x</code>, both mutated. Never write this — it's unreadable even if defined.",
      why: "Java does evaluate left-to-right within one expression, but code that <i>requires</i> knowing that rule is a maintenance bomb. Break it into separate statements.",
    },
    {
      wrong: "<code>a &gt;&gt; b + 3</code> treated as <code>(a &gt;&gt; b) + 3</code>.",
      correct: "<code>+</code> has higher precedence than <code>&gt;&gt;</code>, so it is <code>a &gt;&gt; (b + 3)</code>. Use parentheses to make intent explicit.",
      why: "Shifts sit lower on the precedence ladder than people expect.",
    },
    {
      wrong: "Expecting <code>-1 &gt;&gt;&gt; 1</code> to give 0.",
      correct: "<code>-1 &gt;&gt;&gt; 1</code> gives <code>2147483647</code> (Integer.MAX_VALUE) — zero fill brings in a 0 on the left, clearing the sign bit.",
      why: "<code>&gt;&gt;&gt;</code> is what makes −1 become a huge positive number. Common trace question.",
    },
    {
      wrong: "<code>String a = \"hi\", b = new String(\"hi\"); if (a == b)...</code> expecting true.",
      correct: "Use <code>a.equals(b)</code>. <code>==</code> compares references.",
      why: "Reference vs value equality — classic Ch.4 follow-on question, especially with mix of literals and <code>new String(...)</code>.",
    },
    {
      wrong: "<code>(x &gt; 0) ? print(\"+\") : print(\"-\")</code>  where <code>print</code> returns <code>void</code>.",
      correct: "Use <code>if</code>-<code>else</code>. Ternary branches cannot be <code>void</code> expressions.",
      why: "Branches must return the same (non-void) compatible type.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Five arithmetic operators", back: "<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code>. Plus <code>++</code> / <code>--</code>." },
    { front: "Integer division behavior", back: "Truncates toward zero. <code>7 / 2</code> = 3. No fractional part." },
    { front: "Java's <code>%</code> on doubles", back: "Legal. <code>42.25 % 10</code> = 2.25. Sign of result follows the dividend." },
    { front: "Compound form of <code>a = a + 4</code>", back: "<code>a += 4</code>. All arithmetic ops have compounds; compounds auto-cast the result back to var type." },
    { front: "Prefix vs postfix", back: "Postfix <code>x++</code>: expression yields old value, then x increments. Prefix <code>++x</code>: x increments first, expression yields new value." },
    { front: "Bitwise operand types", back: "Integer types only: long, int, short, char, byte. Not boolean, not float/double." },
    { front: "Two's complement — encode −N", back: "Take binary of N, invert all bits, add 1. Top bit = sign." },
    { front: "<code>~x</code> identity", back: "<code>~x == -x - 1</code>. <code>~42 == -43</code>." },
    { front: "Bitwise AND rule", back: "1 iff both bits are 1. Used to mask off bits: <code>x & 0xFF</code>." },
    { front: "Bitwise OR rule", back: "1 iff at least one bit is 1. Used to set bits: <code>x | mask</code>." },
    { front: "Bitwise XOR rule", back: "1 iff exactly one bit is 1. Used to toggle bits: <code>x ^ mask</code>." },
    { front: "Left shift — semantics", back: "<code>v &lt;&lt; n</code>: bits shift left n places, zeros fill from right, high-order bits lost. Each shift ≈ ×2." },
    { front: "Signed right shift <code>&gt;&gt;</code>", back: "Shifts right, sign-extends (top bit copies fill from left). Preserves sign. <code>-1 &gt;&gt; n == -1</code>." },
    { front: "Unsigned right shift <code>&gt;&gt;&gt;</code>", back: "Always fills zeros on the left. Used when the bits are raw data, not a signed number." },
    { front: "Six relational operators", back: "<code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>. All yield <code>boolean</code>." },
    { front: "Boolean logical operators", back: "<code>&</code>, <code>|</code>, <code>^</code>, <code>!</code> (full evaluation). <code>&&</code>, <code>||</code> (short-circuit). Plus <code>==</code>, <code>!=</code>, <code>?:</code>, and compounds." },
    { front: "Short-circuit rule", back: "<code>&&</code>/<code>||</code> skip the right operand when the left already determines the result." },
    { front: "When to use <code>&</code>/<code>|</code> on booleans", back: "When the right-hand side has a required side effect (e.g., <code>e++</code>) that must happen every time." },
    { front: "Assignment chain", back: "<code>x = y = z = 100</code> — = is an operator that yields its assigned value. Evaluated right-to-left." },
    { front: "Ternary form", back: "<code>cond ? a : b</code>. <code>cond</code> must be boolean. <code>a</code> and <code>b</code> must be compatible non-void types." },
    { front: "Highest-precedence group", back: "Separators <code>[ ] ( ) .</code> acting as operators. Then postfix <code>x++</code>/<code>x--</code>." },
    { front: "Lowest-precedence group", back: "Assignment <code>=</code> and compound assignments <code>op=</code>. Right-to-left associative." },
    { front: "Lambda operator precedence", back: "<code>-&gt;</code> sits just above assignment — very low. Used in lambda expressions." },
    { front: "Parentheses rule", back: "Force precedence. <code>a &gt;&gt; b + 3</code> is <code>a &gt;&gt; (b+3)</code>. Add parens when shifts mix with arithmetic." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Value of <code>7 / 2</code> in Java is:",
        options: ["3", "3.5", "4", "compile error"],
        answer: 0,
        why: "Both operands are int → integer division truncates toward zero.",
      },
      {
        q: "Value of <code>7.0 / 2</code> is:",
        options: ["3", "3.5", "3.0", "compile error"],
        answer: 1,
        why: "One operand is double → promotion rule 4, expression is double.",
      },
      {
        q: "Java's <code>%</code> operator works on:",
        options: ["Integers only", "Floats only", "Integer and floating-point types", "Any numeric type including boolean"],
        answer: 2,
        why: "Unlike C, Java's <code>%</code> is defined for float and double too.",
      },
      {
        q: "After <code>int x = 5; int y = x++;</code> the values are:",
        options: ["x=5, y=5", "x=5, y=6", "x=6, y=5", "x=6, y=6"],
        answer: 2,
        why: "Postfix: y gets the OLD x (5), then x is incremented to 6.",
      },
      {
        q: "After <code>int x = 5; int y = ++x;</code> the values are:",
        options: ["x=5, y=5", "x=5, y=6", "x=6, y=5", "x=6, y=6"],
        answer: 3,
        why: "Prefix: x becomes 6 first, then y gets the new value.",
      },
      {
        q: "<code>~0</code> in Java equals:",
        options: ["0", "1", "-1", "Integer.MAX_VALUE"],
        answer: 2,
        why: "<code>~x == -x - 1</code>. <code>~0 == -1</code>.",
      },
      {
        q: "Which line produces a compile error?",
        options: [
          "<code>byte b = 1; b += 5;</code>",
          "<code>byte b = 1; b = b + 5;</code>",
          "<code>byte b = 1; b = (byte)(b + 5);</code>",
          "<code>byte b = 1; b &lt;&lt;= 2;</code>",
        ],
        answer: 1,
        why: "Long form promotes to int. Compound forms insert an implicit narrowing cast.",
      },
      {
        q: "Result of <code>-1 &gt;&gt; 24</code> is:",
        options: ["0", "-1", "255", "16777215"],
        answer: 1,
        why: "Signed right shift sign-extends. −1 shifted right any number of times remains −1.",
      },
      {
        q: "Result of <code>-1 &gt;&gt;&gt; 24</code> is:",
        options: ["-1", "0", "255", "Integer.MAX_VALUE"],
        answer: 2,
        why: "Unsigned right shift fills zeros on the left. 0xFFFFFFFF &gt;&gt;&gt; 24 = 0x000000FF = 255.",
      },
      {
        q: "The expression <code>1 &lt;&lt; 31</code> has value:",
        options: ["2147483648", "Integer.MAX_VALUE", "Integer.MIN_VALUE", "-1"],
        answer: 2,
        why: "Sets the sign bit of an int → −2,147,483,648 = <code>Integer.MIN_VALUE</code>.",
      },
      {
        q: "The ternary <code>(x &gt; 0) ? 1 : -1</code> requires:",
        options: [
          "Both branches to have the same exact type",
          "Both branches to be compatible non-void types",
          "The condition to be an int",
          "Parentheses around the condition",
        ],
        answer: 1,
        why: "Same OR compatible types, and neither branch may be void. Condition must be boolean, parentheses are optional.",
      },
      {
        q: "In <code>if (denom != 0 && num / denom &gt; 10)</code>, using <code>&&</code> matters because:",
        options: [
          "It is faster than <code>&</code>",
          "It prevents evaluating the right side when denom == 0",
          "It converts int to boolean",
          "It is higher precedence",
        ],
        answer: 1,
        why: "Short-circuit avoids the divide-by-zero by skipping the right side when the left is false.",
      },
      {
        q: "Which has the HIGHEST precedence?",
        options: ["<code>||</code>", "<code>?:</code>", "<code>*</code>", "<code>=</code>"],
        answer: 2,
        why: "Multiplicative rank 4. ?: and || sit near the bottom; = is lowest.",
      },
      {
        q: "Assignment in Java is associative:",
        options: ["Left-to-right", "Right-to-left", "Not associative", "Same as <code>+</code>"],
        answer: 1,
        why: "Unique among common operators. Enables <code>x = y = z = 100</code>.",
      },
      {
        q: "<code>a &gt;&gt; b + 3</code> is parsed as:",
        options: [
          "<code>(a &gt;&gt; b) + 3</code>",
          "<code>a &gt;&gt; (b + 3)</code>",
          "compile error due to ambiguity",
          "<code>a &gt;&gt; b, then + 3</code>",
        ],
        answer: 1,
        why: "<code>+</code> is rank 5, <code>&gt;&gt;</code> is rank 6 — <code>+</code> binds tighter.",
      },
    ],

    short: [
      {
        q: "Explain integer division vs floating-point division with an example.",
        model: "If both operands of <code>/</code> are integer types, the result is an integer and any fractional component is truncated toward zero — <code>7 / 2</code> is <code>3</code>. If at least one operand is floating-point, promotion rules make the whole expression floating-point and the fraction is preserved — <code>7.0 / 2</code> is <code>3.5</code>. To force fractional division, cast one operand: <code>(double) a / b</code>.",
      },
      {
        q: "Distinguish prefix from postfix increment in Java with a worked example.",
        model: "Postfix <code>x++</code> uses the current value of <code>x</code> in the surrounding expression, then increments. Prefix <code>++x</code> increments first, then uses the new value. Example: starting with <code>x = 5</code>, <code>int y = x++;</code> leaves <code>y = 5</code> and <code>x = 6</code>, whereas <code>int y = ++x;</code> leaves <code>y = 6</code> and <code>x = 6</code>. As a standalone statement (<code>x++;</code>) the two forms are identical.",
      },
      {
        q: "Describe Java's two's complement representation and encode −42 as a byte.",
        model: "Java uses two's complement for all signed integer types. To encode −42 as an 8-bit byte: (1) write 42 in binary as <code>00101010</code>; (2) invert every bit to get <code>11010101</code> (one's complement); (3) add 1 to obtain <code>11010110</code>, which is −42. The leftmost bit is the sign bit (0 = non-negative, 1 = negative). To decode a negative pattern, invert and add 1, then negate.",
      },
      {
        q: "Differentiate <code>&gt;&gt;</code> from <code>&gt;&gt;&gt;</code> with an example on a negative integer.",
        model: "<code>&gt;&gt;</code> is the signed right shift: it fills the vacated high bits with copies of the original sign bit (sign extension), so it preserves the sign. <code>&gt;&gt;&gt;</code> is the unsigned right shift: it always fills zeros on the left regardless of sign. Example: <code>-1</code> as an <code>int</code> is <code>0xFFFFFFFF</code>. <code>-1 &gt;&gt; 24</code> is still <code>-1</code> because ones keep being copied in. <code>-1 &gt;&gt;&gt; 24</code> is <code>0x000000FF</code>, that is <code>255</code>.",
      },
      {
        q: "Compare short-circuit (<code>&&</code>, <code>||</code>) and full-evaluation (<code>&</code>, <code>|</code>) logical operators. When is each preferred?",
        model: "Short-circuit operators do not evaluate their right operand when the left operand alone determines the result — <code>&&</code> stops as soon as the left is <code>false</code>; <code>||</code> stops as soon as the left is <code>true</code>. The full-evaluation forms always evaluate both sides. Prefer <code>&&</code>/<code>||</code> in normal logical code: they are faster and act as safety guards, e.g. <code>if (denom != 0 && num / denom &gt; 10)</code> avoids divide-by-zero. Use <code>&</code>/<code>|</code> only when the right-hand side carries a side effect that must happen on every test, e.g. <code>if (c == 1 & e++ &lt; 100)</code> where we want <code>e</code> incremented regardless of <code>c</code>.",
      },
      {
        q: "Describe the ternary operator. State all three type rules it imposes.",
        model: "The ternary operator has the form <code>condition ? expr1 : expr2</code> and replaces some <code>if</code>-<code>else</code> statements with a single expression. Rules: (1) the condition must evaluate to <code>boolean</code>; (2) <code>expr1</code> and <code>expr2</code> must return the same type or types that are compatible and can be coerced into a common type; (3) neither branch may have type <code>void</code>. The value of the ternary expression is whichever branch was evaluated.",
      },
      {
        q: "Given <code>int x, y, z;</code>, explain how and why <code>x = y = z = 100</code> works.",
        model: "Assignment <code>=</code> in Java is itself an operator that yields the value it assigned, and it is right-associative. Evaluation proceeds from the rightmost assignment leftward: <code>z = 100</code> executes first and produces the value 100; that value is then assigned to <code>y</code>, which also produces 100; finally 100 is assigned to <code>x</code>. All three variables end up equal to 100 after a single statement.",
      },
      {
        q: "Summarize Java's operator precedence from highest to lowest and give the role of parentheses.",
        model: "Highest: separators acting as operators (<code>[ ]</code>, <code>( )</code>, <code>.</code>), then postfix <code>x++</code>/<code>x--</code>, then unary and cast (<code>++x</code>, <code>--x</code>, <code>~</code>, <code>!</code>, unary <code>+</code>/<code>-</code>, <code>(type)</code>), then multiplicative (<code>*</code>, <code>/</code>, <code>%</code>), additive (<code>+</code>, <code>-</code>), shifts (<code>&lt;&lt;</code>, <code>&gt;&gt;</code>, <code>&gt;&gt;&gt;</code>), relational (<code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>, <code>instanceof</code>), equality (<code>==</code>, <code>!=</code>), bitwise <code>&amp;</code>, <code>^</code>, <code>|</code>, short-circuit <code>&&</code>, <code>||</code>, ternary <code>?:</code>, lambda <code>-&gt;</code>, and finally assignment <code>=</code> and <code>op=</code> at the bottom. Within a row evaluation is left-to-right, except assignment is right-to-left. Parentheses raise the precedence of whatever they enclose, letting you override the default order and make intent explicit — e.g. <code>a &gt;&gt; b + 3</code> is <code>a &gt;&gt; (b + 3)</code> by default, but <code>(a &gt;&gt; b) + 3</code> forces the shift first.",
      },
    ],

    past: [],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Arithmetic ops",
      items: [
        "+  -  *  /  %  ++  --",
        "Compound: +=  -=  *=  /=  %=",
        "int / int truncates toward zero",
        "% works on int AND floating-point",
      ],
    },
    {
      title: "Prefix vs postfix",
      items: [
        "x++  → use old value, then increment",
        "++x  → increment first, then use new",
        "Alone, <code>x++;</code> = <code>++x;</code>",
      ],
    },
    {
      title: "Bitwise ops (integer types)",
      items: [
        "~ (NOT)  — <code>~x = -x - 1</code>",
        "&amp; AND  — mask OFF bits via <code>& ~m</code>",
        "| OR   — set bits via <code>| m</code>",
        "^ XOR  — toggle bits via <code>^ m</code>",
        "&lt;&lt; zero-fill left  (≈ ×2)",
        "&gt;&gt; sign-extend right  (≈ ÷2)",
        "&gt;&gt;&gt; zero-fill right",
      ],
    },
    {
      title: "Two's complement",
      items: [
        "Encode −N: flip bits of N, add 1",
        "Decode neg: flip bits, add 1, negate",
        "Top bit = sign (0 positive, 1 negative)",
      ],
    },
    {
      title: "Shift gotchas",
      items: [
        "-1 &gt;&gt; n  =  -1 (ones flow in)",
        "-1 &gt;&gt;&gt; n  ≠ -1 (zeros flow in)",
        "byte/short promote to int FIRST",
        "1 &lt;&lt; 31  =  Integer.MIN_VALUE",
      ],
    },
    {
      title: "Boolean logical",
      items: [
        "== != on boolean OK",
        "&& || short-circuit (default choice)",
        "& | force both sides (for side effects)",
        "No int→boolean conversion",
      ],
    },
    {
      title: "Ternary & assignment",
      items: [
        "<code>c ? a : b</code> — a, b compatible, non-void",
        "= is right-to-left",
        "= is an operator — allows chaining",
        "== on objects compares references",
      ],
    },
    {
      title: "Precedence ladder (high → low)",
      items: [
        "postfix  →  unary/cast",
        "* / %  →  + -",
        "&lt;&lt; &gt;&gt; &gt;&gt;&gt;  →  relational  →  == !=",
        "&amp;  →  ^  →  |",
        "&&  →  ||  →  ?:  →  ->",
        "=  op=  (lowest, right-to-left)",
      ],
    },
  ],
};

/* =============================================================
   Practice Set 4 — Mock paper drawing on 18 / 19 / 20 / 21 PYQs
   Course: CSE 233 — Object-Oriented Programming
   NOT a real past paper. 60-mark layout (Q1a/Q1b, Q2, Q3+OR,
   Q4a/Q4b, Q5a/Q5b, Q6+OR). Themes sourced from the older papers
   (18-21) rather than the Jun-2024 (22.pdf) Final.

   Every question has a worked solution + "Why" panel.
   All scenarios are novel — nothing repeats 22.pdf, Practice Set 1,
   Practice Set 2, or Practice Set 3.
   ============================================================= */

window.PYQ = {
  id:    "practice-4",
  year:  "2025",
  label: "Practice Set 4 · Style of 18-21 PYQs",
  course:"CSE 233 · Mock practice — NOT a real past paper · 60 marks · 3 hours",
  marks: 60,
  durationHours: 3,
  sources: [],
  questions: [

  /* ---------------- Q1a ---------------- */
  { n: "1a", marks: 5, topic: "Validity of literals & identifiers",
    questionHtml: `
      <p>Write <strong>valid / invalid</strong> for the following literals and identifiers in Java.</p>
      <p><strong>Literals:</strong>
        i) <code>0b_1010</code>,
        ii) <code>10_000.5e2f</code>,
        iii) <code>'\\u0009'</code>,
        iv) <code>1L_000</code>,
        v) <code>0xAB.</code></p>
      <p><strong>Identifiers:</strong>
        vi) <code>var</code>,
        vii) <code>goto</code>,
        viii) <code>$_$</code>,
        ix) <code>null</code>,
        x) <code>récord</code></p>`,
    solutionHtml: `
      <p><strong>Literals</strong></p>
      <ul>
        <li>i) <code>0b_1010</code> — <strong>Invalid</strong>. JLS §3.10.1 forbids an underscore <em>immediately after</em> the <code>0b</code>/<code>0x</code>/<code>0</code> radix prefix. Underscores must sit strictly between two digits. Fix: <code>0b1_010</code>.</li>
        <li>ii) <code>10_000.5e2f</code> — <strong>Valid</strong>. Decimal float literal with a digit-group underscore (between <code>10</code> and <code>000</code>), a fractional part, a decimal exponent <code>e2</code>, and the <code>f</code> type suffix. Value: 10 000.5 × 10² = 1 000 050.0f.</li>
        <li>iii) <code>'\\u0009'</code> — <strong>Valid</strong>. Unicode escape inside a <code>char</code> literal — U+0009 is the horizontal tab (also writable as <code>'\\t'</code>).</li>
        <li>iv) <code>1L_000</code> — <strong>Invalid</strong>. The <code>L</code> suffix ends the integer literal; <code>_000</code> cannot attach after. And JLS §3.10.2 specifically forbids an underscore adjacent to a type suffix. Fix: <code>1_000L</code>.</li>
        <li>v) <code>0xAB.</code> — <strong>Invalid</strong>. A trailing dot by itself is not a valid literal terminator. Hex <em>integers</em> have no fractional part (<code>0xAB</code> alone is fine). Hex <em>floats</em> need a <code>p</code> binary exponent (e.g. <code>0xAB.0p0</code>). The bare <code>0xAB.</code> is neither.</li>
      </ul>
      <p><strong>Identifiers</strong></p>
      <ul>
        <li>vi) <code>var</code> — <strong>Valid</strong>. <code>var</code> is a <em>contextual</em> keyword (only special when it appears as a local-variable type). Using it as an identifier compiles: <code>int var = 3;</code>.</li>
        <li>vii) <code>goto</code> — <strong>Invalid</strong>. Reserved keyword — present in the language spec since Java 1.0 even though Java does not use <code>goto</code>.</li>
        <li>viii) <code>$_$</code> — <strong>Valid</strong>. Identifier start characters are letters, <code>$</code>, and <code>_</code>; <code>_</code> is legal in non-leading positions. The whole token is legal (ugly, but legal).</li>
        <li>ix) <code>null</code> — <strong>Invalid</strong>. Reserved literal (along with <code>true</code> and <code>false</code>). Cannot be used as an identifier.</li>
        <li>x) <code>récord</code> — <strong>Valid</strong>. <code>é</code> (U+00E9) is a Unicode letter, and Java identifiers accept any Unicode letter/digit (JLS §3.8). Note: it is distinct from <code>record</code> (the contextual keyword), but even <code>record</code> itself is allowed as an identifier because it is contextual.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Underscore rule — short version</strong></p>
      <p>An underscore inside a numeric literal must have a <em>digit on each side</em>. Disallowed positions: leading, trailing, between the prefix and the first digit, between the last digit and a type suffix, between the last digit and a decimal point. That rules out <code>_10</code>, <code>10_</code>, <code>0x_F</code>, <code>1_L</code>, and <code>1_.0</code>.</p>

      <p><strong>Hex-integer vs hex-float</strong></p>
      <ul>
        <li><strong>Hex integer</strong> — <code>0x</code> followed by hex digits: <code>0xAB</code>, <code>0xCAFE_BABEL</code>, <code>0xFFL</code>. No fractional part, no exponent.</li>
        <li><strong>Hex float</strong> — <code>0x</code> mantissa with optional fractional part, <em>mandatory</em> <code>p</code>/<code>P</code> binary exponent, optional type suffix: <code>0x1.8p+1</code> (= 3.0), <code>0xA.Bp0f</code>. Without the <code>p…</code> it is a parse error.</li>
      </ul>

      <p><strong>Unicode in identifiers</strong></p>
      <p>Java identifier rules are Unicode-aware. Any <code>Character.isJavaIdentifierStart</code> codepoint (letters, <code>$</code>, <code>_</code>, plus some currency and connector codepoints) starts an identifier; <code>Character.isJavaIdentifierPart</code> governs the rest (letters, digits, plus combining marks). That allows French, Bengali, Chinese, Arabic, etc. as identifiers — which is nice for non-English codebases, but easy to abuse.</p>

      <p><strong>Reserved vs contextual — quick refresher</strong></p>
      <ul>
        <li><strong>Reserved</strong> (never valid identifiers) — <code>abstract, assert, boolean, break, byte, case, catch, char, class, const, continue, default, do, double, else, enum, extends, final, finally, float, for, goto, if, implements, import, instanceof, int, interface, long, native, new, package, private, protected, public, return, short, static, strictfp, super, switch, synchronized, this, throw, throws, transient, try, void, volatile, while</code>.</li>
        <li><strong>Reserved literals</strong> — <code>true</code>, <code>false</code>, <code>null</code>.</li>
        <li><strong>Contextual</strong> (legal as identifiers, special only in specific syntactic slots) — <code>var</code>, <code>yield</code>, <code>record</code>, <code>sealed</code>, <code>permits</code>, <code>non-sealed</code>.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types, Variables, and Arrays</a>.</p>`,
  },

  /* ---------------- Q1b ---------------- */
  { n: "1b", marks: 5, topic: "Autoboxing + Integer cache (== vs equals)",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. public class BoxEq {
02.     public static void main(String[] args) {
03.         Integer a = 100, b = 100;
04.         Integer c = 200, d = 200;
05.         System.out.println(a == b);
06.         System.out.println(a.equals(b));
07.         System.out.println(c == d);
08.         System.out.println(c.equals(d));
09.         System.out.println(c == d.intValue());
10.     }
11. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">true
true
false
true
true</div>`,
    explanationHtml: `
      <p><strong>The five prints are three distinct concepts</strong></p>
      <ol>
        <li><strong>Lines 5 &amp; 7 — <code>Integer == Integer</code></strong>. Reference comparison. Two <code>Integer</code> references are <code>==</code> iff they point to the <em>same object</em>.</li>
        <li><strong>Lines 6 &amp; 8 — <code>Integer.equals(Integer)</code></strong>. Value comparison. Overridden in <code>java.lang.Integer</code> to compare the boxed <code>int</code> values.</li>
        <li><strong>Line 9 — <code>Integer == int</code></strong>. The <code>int</code> operand forces <em>numeric</em> comparison. The <code>Integer</code> is unboxed via <code>intValue()</code> (Java supplies it automatically anyway — the explicit call here just makes it visible). Numeric <code>200 == 200</code> → <code>true</code>.</li>
      </ol>

      <p><strong>Why line 5 prints <code>true</code> but line 7 prints <code>false</code></strong></p>
      <p>This is the <strong>Integer cache</strong> (JLS §5.1.7, <code>Integer.valueOf(int)</code>). The JDK caches <code>Integer</code> instances for values in the range <code>-128</code> to <code>127</code> (inclusive). Autoboxing <code>100</code> returns a shared cached object — so <code>a</code> and <code>b</code> both refer to the <em>same</em> <code>Integer(100)</code>. Autoboxing <code>200</code> exceeds the cache range, so each boxing allocates a fresh <code>Integer</code> — <code>c</code> and <code>d</code> are distinct objects, and <code>c == d</code> is <code>false</code>.</p>

      <p><strong>Where the cache comes from</strong></p>
      <pre><code>public static Integer valueOf(int i) {
    if (i &gt;= IntegerCache.low &amp;&amp; i &lt;= IntegerCache.high)
        return IntegerCache.cache[i + (-IntegerCache.low)];
    return new Integer(i);
}</code></pre>
      <p>The upper bound <code>127</code> can actually be raised at JVM start via <code>-XX:AutoBoxCacheMax=N</code>, which widens the shared range. The lower bound is fixed at <code>-128</code>. Relying on this is a <em>bad</em> idea — real code should never use <code>==</code> on wrappers.</p>

      <p><strong>What about <code>Long</code>, <code>Short</code>, <code>Byte</code>, <code>Character</code>?</strong></p>
      <ul>
        <li><code>Long</code>, <code>Short</code> — cache <code>-128…127</code> (fixed).</li>
        <li><code>Byte</code> — cache the full <code>byte</code> range <code>-128…127</code> (so <em>every</em> boxed byte is cached).</li>
        <li><code>Character</code> — cache <code>0…127</code> (ASCII).</li>
        <li><code>Boolean</code> — cache the two singletons <code>TRUE</code>/<code>FALSE</code>.</li>
        <li><code>Float</code>, <code>Double</code> — <strong>no cache</strong>. Every autobox allocates.</li>
      </ul>

      <p><strong>The rule for wrapper equality</strong></p>
      <p>Never trust <code>==</code> on wrapper references. Use <code>.equals(…)</code> or unbox at least one side to a primitive (like line 9) so the comparison becomes numeric. If both operands are boxed, the sensitivity to whether a value happens to be inside the cache range makes <code>==</code> a landmine.</p>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, and Annotations</a>.</p>`,
  },

  /* ---------------- Q2 ---------------- */
  { n: "2", marks: 10, topic: "try-with-resources — suppressed exceptions, five traces",
    questionHtml: `
<pre><code>01. class Res implements AutoCloseable {
02.     String n; boolean failClose;
03.     Res(String n, boolean fc)
04.     { this.n = n; this.failClose = fc; System.out.println("open " + n); }
05.     public void close() {
06.         System.out.println("close " + n);
07.         if (failClose) throw new RuntimeException("c-" + n);
08.     }
09. }
10. public class TWR {
11.     static void run(int k) {
12.         try (Res a = new Res("A", k &gt;= 3);
13.              Res b = new Res("B", k &gt;= 2)) {
14.             System.out.println("body start");
15.             if (k == 1 || k == 4) throw new RuntimeException("body-" + k);
16.             System.out.println("body ok");
17.         } catch (Exception e) {
18.             System.out.println("catch: " + e.getMessage());
19.             for (Throwable s : e.getSuppressed())
20.                 System.out.println("supp: " + s.getMessage());
21.         }
22.     }
23.     public static void main(String[] args) {
24.         int e = args.length;
25.         System.out.println("k=" + e);
26.         run(e);
27.         System.out.println("END");
28.     }
29. }</code></pre>
      <p>Write the output for each command:</p>
      <p>i) <code>java TWR</code><br/>
         ii) <code>java TWR A</code><br/>
         iii) <code>java TWR A B</code><br/>
         iv) <code>java TWR A B C</code><br/>
         v) <code>java TWR A B C D</code></p>`,
    solutionHtml: `
      <p><strong>i) <code>java TWR</code> &nbsp;(k = 0)</strong> — no close fails, body succeeds.</p>
      <div class="pyq-output">k=0
open A
open B
body start
body ok
close B
close A
END</div>

      <p><strong>ii) <code>java TWR A</code> &nbsp;(k = 1)</strong> — body throws, closes succeed.</p>
      <div class="pyq-output">k=1
open A
open B
body start
close B
close A
catch: body-1
END</div>

      <p><strong>iii) <code>java TWR A B</code> &nbsp;(k = 2)</strong> — body ok, close B throws.</p>
      <div class="pyq-output">k=2
open A
open B
body start
body ok
close B
close A
catch: c-B
END</div>

      <p><strong>iv) <code>java TWR A B C</code> &nbsp;(k = 3)</strong> — body ok, close B throws (primary), close A throws (suppressed).</p>
      <div class="pyq-output">k=3
open A
open B
body start
body ok
close B
close A
catch: c-B
supp: c-A
END</div>

      <p><strong>v) <code>java TWR A B C D</code> &nbsp;(k = 4)</strong> — body throws (primary), close B and close A both throw (suppressed).</p>
      <div class="pyq-output">k=4
open A
open B
body start
close B
close A
catch: body-4
supp: c-B
supp: c-A
END</div>`,
    explanationHtml: `
      <p><strong>How try-with-resources desugars (JLS §14.20.3)</strong></p>
      <p>Each resource opens a separate try block, nested in declaration order. Closes run in <em>reverse</em> order. A hidden <code>primaryExc</code> variable tracks the first exception; every subsequent throw from a <code>close()</code> is added to it via <code>addSuppressed</code>.</p>
      <pre><code>// try (A; B) { body } translates roughly to:
try (A) {
    try (B) {
        body;
    }
    // B.close() runs here. If body already threw, B's close exception is suppressed.
    // If body succeeded and B.close() throws, that throw becomes the primary.
}
// A.close() runs here, same rules apply with whatever exception is pending.</code></pre>

      <p><strong>Walking case (iv) step-by-step — k = 3</strong></p>
      <ol>
        <li>Resource <code>a</code> opens with <code>failClose = true</code>.</li>
        <li>Resource <code>b</code> opens with <code>failClose = true</code>.</li>
        <li>Body runs to completion — prints <em>body start</em>, <em>body ok</em>. No exception pending.</li>
        <li>Inner try ends. <code>b.close()</code> runs — prints <em>close B</em>, throws <code>c-B</code>. Because no primary existed, <code>c-B</code> becomes the primary and propagates out.</li>
        <li>Outer try's catch-branch is entered with primary = <code>c-B</code>. Its finally calls <code>a.close()</code> — prints <em>close A</em>, throws <code>c-A</code>. Because a primary already exists, <code>c-A</code> is added as suppressed to <code>c-B</code> (not re-thrown).</li>
        <li><code>c-B</code> propagates into the user's <code>catch (Exception e)</code>. <code>e.getMessage()</code> = <em>"c-B"</em>. <code>e.getSuppressed()</code> returns <code>[c-A]</code>.</li>
      </ol>

      <p><strong>Case (v) — k = 4 — <em>three</em> exceptions in flight</strong></p>
      <p>Body throws <em>body-4</em> (primary). Close of <code>b</code> throws <em>c-B</em> → suppressed. Close of <code>a</code> throws <em>c-A</em> → suppressed. The catch sees the primary plus two suppressed, printed in the order they were added (B first, A second — because resources close in reverse declaration order).</p>

      <p><strong>Three rules every TWR question tests</strong></p>
      <ul>
        <li><strong>Close order is reverse of declaration.</strong> Declare <code>A; B</code> → close <code>B</code> first, then <code>A</code>.</li>
        <li><strong>Primary wins.</strong> The <em>first</em> exception thrown (body > close-of-B > close-of-A, in that priority) becomes the primary. Later throws are attached as suppressed.</li>
        <li><strong>AutoCloseable vs Closeable.</strong> <code>AutoCloseable.close()</code> throws <code>Exception</code> (any throwable allowed). <code>Closeable</code> (the older interface) narrows to <code>IOException</code>. Our <code>Res</code> throws <code>RuntimeException</code> — legal for both.</li>
      </ul>

      <p><strong>Pre-Java 7 equivalent</strong></p>
      <p>Without TWR you'd write nested <code>try/finally</code>, and if a <code>close()</code> in <code>finally</code> threw, it would <em>replace</em> the body's pending exception — losing the root cause. TWR exists precisely to preserve that root cause via <code>addSuppressed</code>.</p>
      <p>See <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ---------------- Q3 ---------------- */
  { n: "3", marks: 10, topic: "Find compile errors — override narrows throws + abstract instantiation",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. import java.io.IOException;
02. abstract class Pipe {
03.     protected int flow = 1;
04.     static   int count = 0;
05.     Pipe()   { count++; System.out.println("P#" + count); }
06.     void push() throws IOException { System.out.println("P.push"); }
07.     abstract int rate();
08. }
09. class Hose extends Pipe {
10.     int flow = 2;
11.     void push() throws Exception { System.out.println("H.push"); }
12.     int rate() { return flow * 10; }
13. }
14. public class App3 {
15.     public static void main(String[] args) throws Exception {
16.         Pipe p = new Pipe();
17.         Hose h = new Hose();
18.         h.push(); p = h; p.push();
19.         System.out.println("rate=" + h.rate() + ", count=" + Pipe.count);
20.     }
21. }</code></pre>`,
    solutionHtml: `
      <p><strong>Two compile errors</strong></p>
      <ul class="pyq-errors">
        <li><strong>Line 11</strong> — <code>error: push() in Hose cannot override push() in Pipe; overridden method does not throw Exception</code>.<br/>An overriding method cannot throw a <em>broader</em> checked exception than the method it overrides. <code>Pipe.push</code> throws only <code>IOException</code>; <code>Hose.push</code> promises <code>Exception</code> — which covers <code>IOException</code> plus every other checked type. Illegal.<br/><em>Fix (single-line edit to line 11):</em> narrow the throws clause — e.g. replace <code>Exception</code> with <code>IOException</code>, or drop the <code>throws</code> clause entirely. <code>void push() throws IOException { System.out.println("H.push"); }</code>.</li>
        <li><strong>Line 16</strong> — <code>error: Pipe is abstract; cannot be instantiated</code>.<br/><code>Pipe</code> is declared <code>abstract</code> because it has the abstract method <code>rate()</code>. <code>new Pipe()</code> is forbidden.<br/><em>Fix (single-line edit to line 16):</em> instantiate a concrete subclass — <code>Pipe p = new Hose();</code>.</li>
      </ul>
      <p>After both fixes, the program compiles. <strong>Output:</strong></p>
      <div class="pyq-output">P#1
P#2
H.push
H.push
rate=20, count=2</div>`,
    explanationHtml: `
      <p><strong>Why the throws clause is contravariant in overriding</strong></p>
      <p>Callers of the superclass method are written against its checked-exception contract. They handle (or declare) only what <code>Pipe.push</code> admits — <code>IOException</code>. If a subclass could throw something broader (say <code>SQLException</code> via <code>Exception</code>), the caller would not have planned for it, yet dynamic dispatch could deliver it through the <code>Pipe</code> reference. That would break checked-exception safety, so the JLS disallows broadening.</p>
      <ul>
        <li><strong>Allowed:</strong> throw the same exception, a <em>subtype</em> of it, no exception at all, or any <em>unchecked</em> exception (unchecked is always allowed — it's not part of the checked-exception contract).</li>
        <li><strong>Forbidden:</strong> add a new checked type, or widen an existing one.</li>
      </ul>

      <p><strong>Why fix line 16 (and not line 7)</strong></p>
      <p>Line 7 is the declaration <em>making</em> <code>Pipe</code> abstract. Removing <code>abstract int rate();</code> would deflect the line-16 error — but it would also break line 19's <code>h.rate()</code> (wait: <code>Hose</code> declares <code>rate()</code> on line 12, so removing the abstract one in Pipe would still let <code>h.rate()</code> compile). Still, line 2's <code>abstract</code> modifier on the class body would remain, so <code>new Pipe()</code> would still fail. The single-line fix on line 16 is cleaner and directly targets the error.</p>

      <p><strong>Trace after the fix</strong></p>
      <ol>
        <li>Line 16: <code>new Hose()</code> runs <em>Pipe's</em> constructor first (implicit <code>super()</code>). <code>count</code> becomes 1; prints <em>P#1</em>. Then Hose's (default) constructor body, which is empty.</li>
        <li>Line 17: <code>new Hose()</code> again. <code>count</code> becomes 2; prints <em>P#2</em>.</li>
        <li>Line 18: <code>h.push()</code> — dispatches to <code>Hose.push</code>. Prints <em>H.push</em>. Then <code>p = h;</code> and <code>p.push()</code> — still dispatches to <code>Hose.push</code> dynamically. Prints <em>H.push</em> again.</li>
        <li>Line 19: <code>h.rate()</code> — <code>Hose.rate</code> reads <code>Hose.flow</code> (the shadowing field, value 2). Returns <code>20</code>. <code>Pipe.count</code> reads the static slot, value 2.</li>
      </ol>

      <p><strong>A subtle point about line 10 — field shadowing, not overriding</strong></p>
      <p><code>Hose</code>'s <code>int flow = 2;</code> does <em>not</em> override <code>Pipe.flow</code> — fields are never polymorphic. It introduces a second slot. A <code>Pipe</code> reference pointing at a <code>Hose</code> object would read <em>Pipe.flow</em> (value 1). But inside <code>Hose.rate()</code>, the unqualified <code>flow</code> resolves to <code>Hose.flow</code>, giving <code>2 * 10 = 20</code>.</p>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a> and <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ---------------- Q3 OR ---------------- */
  { n: "3-OR", marks: 10, topic: "Find compile errors — final method override + static-method hiding (OR)",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. class Shape {
02.     final int area()      { return 0; }
03.     static String kind()  { return "shape"; }
04.     String tag()          { return kind() + ":" + area(); }
05. }
06. class Square extends Shape {
07.     int side = 3;
08.     int area()            { return side * side; }
09.     static String kind()  { return "square"; }
10.     String tag()          { return kind() + ":" + area(); }
11. }
12. public class App3OR {
13.     public static void main(String[] args) {
14.         Square sq = new Square();
15.         System.out.println(sq.tag());
16.         Shape  s = sq;
17.         System.out.println(s.tag());
18.         System.out.println(s.kind());
19.     }
20. }</code></pre>`,
    solutionHtml: `
      <p><strong>One compile error</strong></p>
      <ul class="pyq-errors">
        <li><strong>Line 2</strong> — <code>error: area() in Square cannot override area() in Shape; overridden method is final</code>.<br/><code>Square</code> declares <code>int area()</code> on line 8 which attempts to override <code>Shape.area</code> — but <code>Shape.area</code> was declared <code>final</code>. The error surfaces at line 8's declaration, but the cause is line 2.<br/><em>Fix (single-line edit to line 2):</em> remove <code>final</code> → <code>int area() { return 0; }</code>.</li>
      </ul>
      <p>After the fix, the program compiles. <strong>Output:</strong></p>
      <div class="pyq-output">square:9
square:9
shape</div>`,
    explanationHtml: `
      <p><strong>Why line 9 is NOT a compile error</strong></p>
      <p>Line 9 declares <code>static String kind()</code> in <code>Square</code>. This is <strong>method hiding</strong>, not overriding — and hiding is allowed when both methods are static with compatible signatures. Contrast with line 8 (instance method) which is a true override and therefore collides with <code>final</code>.</p>

      <p><strong>The <code>s.tag()</code> / <code>s.kind()</code> twist — virtual vs static dispatch</strong></p>
      <ul>
        <li><code>sq.tag()</code> — instance method, dynamic dispatch → <code>Square.tag()</code>. Inside, <code>kind()</code> is an <em>unqualified</em> call to a static method; it resolves at compile time to <code>Square.kind()</code>. <code>area()</code> resolves to <code>Square.area()</code>. Prints <em>square:9</em>.</li>
        <li><code>s.tag()</code> — <code>s</code> is declared <code>Shape</code>, runtime is <code>Square</code>. Virtual dispatch finds <code>Square.tag()</code>. Same body as above → <em>square:9</em>.</li>
        <li><code>s.kind()</code> — static method call. Static methods are bound at <em>compile time</em> using the <strong>declared type</strong> of the receiver. <code>s</code>'s declared type is <code>Shape</code>, so the call binds to <code>Shape.kind()</code> → <em>shape</em>. The fact that <code>s</code> points at a <code>Square</code> is irrelevant.</li>
      </ul>

      <p><strong>The hidden-method hazard</strong></p>
      <p>Seeing <code>Square sq = new Square(); Shape s = sq;</code> and then two different outputs from <code>kind()</code> is unsettling until you internalize the rule. That's also why <code>javac</code> warns (or IDEs flag) any static method called through an instance reference — you are almost certainly confusing yourself. Best practice: always call static methods through the class name (<code>Shape.kind()</code>), never through an instance.</p>

      <p><strong>Why <code>final</code> on methods is interesting</strong></p>
      <ul>
        <li><strong>Prevents override.</strong> Subclasses cannot re-declare. Good for invariant-critical methods (<code>equals</code>/<code>hashCode</code> contracts, security checks).</li>
        <li><strong>Enables inlining.</strong> The JIT can safely inline calls to <code>final</code> instance methods because there's only one possible target.</li>
        <li><strong>Does NOT prevent hiding for statics.</strong> A <code>final static</code> method is still not overridable in any meaningful sense — staticness already blocks overriding — but <code>final</code> <em>does</em> also block subclass hiding. That's why <code>final static</code> on line 7 of <a href="../PYQ/pyq.html?y=practice-3#q3">Practice Set 3 · Q3</a> is what triggered that paper's second compile error.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a>.</p>`,
  },

  /* ---------------- Q4a ---------------- */
  { n: "4a", marks: 5, topic: "Static nested class vs inner class — enclosing reference",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. class Outer {
02.     private int x = 10;
03.     static  int y = 20;
04.     class Inner { int peek() { return x + y; } }
05.     static class Nested { int peek() { return y; } }
06. }
07. public class Test4a {
08.     public static void main(String[] args) {
09.         Outer o = new Outer();
10.         Outer.Inner  in = o.new Inner();
11.         Outer.Nested ne = new Outer.Nested();
12.         System.out.println(in.peek() + " / " + ne.peek());
13.     }
14. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">30 / 20</div>`,
    explanationHtml: `
      <p><strong>Inner class (non-static nested) vs static nested class</strong></p>
      <ul>
        <li><strong><code>Inner</code></strong> is a <em>non-static</em> member. Every <code>Inner</code> instance carries an implicit reference to its enclosing <code>Outer</code> instance (call it <code>Outer.this</code>). That's why <code>Inner.peek()</code> can read <code>x</code> — unqualified <code>x</code> means <code>Outer.this.x</code>. The syntax to create one is <code>o.new Inner()</code>; you cannot write <code>new Outer.Inner()</code> without an enclosing instance.</li>
        <li><strong><code>Nested</code></strong> is <em>static</em>. It has no enclosing-instance field, so it cannot read <code>x</code> (which is an instance field of <code>Outer</code>). It <em>can</em> read <code>y</code>, because <code>y</code> is static and not tied to any <code>Outer</code> instance. The syntax is <code>new Outer.Nested()</code> — no outer instance needed.</li>
      </ul>

      <p><strong>Trace</strong></p>
      <ol>
        <li>Line 9: <code>o</code> is an <code>Outer</code> with <code>x = 10</code>. The static <code>y</code> was initialized to 20 when <code>Outer</code> loaded.</li>
        <li>Line 10: <code>o.new Inner()</code> creates an inner linked to <code>o</code>. <code>in.peek()</code> = <code>o.x</code> + <code>y</code> = <code>10 + 20</code> = <code>30</code>.</li>
        <li>Line 11: <code>new Outer.Nested()</code> creates a free-standing nested. <code>ne.peek()</code> = <code>y</code> = <code>20</code>.</li>
      </ol>

      <p><strong>Four rules about nested types that every exam tests</strong></p>
      <ol>
        <li><strong>Inner classes cannot have static members.</strong> Except for <code>static final</code> compile-time constants. This is because each inner instance is bound to an outer instance, so "static" relative to the inner class is ambiguous. (Relaxed in Java 16+, by the way — inner classes can now declare static members.)</li>
        <li><strong>Static nested classes are effectively top-level classes scoped inside another.</strong> They have no outer-instance pointer. They can access <em>private static</em> members of the enclosing class; they cannot access <em>private instance</em> members without a reference.</li>
        <li><strong>Inner classes can be declared in any class scope.</strong> Inside another inner, inside a method (local class), or as an anonymous class. Local and anonymous classes capture <code>effectively final</code> locals.</li>
        <li><strong>Construction syntax differs.</strong> <code>outerInstance.new Inner()</code> vs <code>new Outer.Nested()</code>. Memorize it.</li>
      </ol>

      <p><strong>If <code>Inner</code> were made <code>static</code></strong></p>
      <p>Then <code>Inner.peek()</code>'s unqualified reference to <code>x</code> would fail to compile: <em>"non-static variable x cannot be referenced from a static context"</em>. You'd need to pass an <code>Outer</code> instance or make <code>x</code> static.</p>
      <p>See <a href="../lectures/lecture.html?n=7">Chapter 7 — A Closer Look at Methods and Classes</a>.</p>`,
  },

  /* ---------------- Q4b ---------------- */
  { n: "4b", marks: 5, topic: "Interface constants + class field name clash",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. interface Sizes { int LIMIT = 100; }
02. class Bin implements Sizes {
03.     int LIMIT = 50;
04.     int room() { return LIMIT - 10; }
05.     int headroom() { return Sizes.LIMIT - LIMIT; }
06. }
07. public class Test4b {
08.     public static void main(String[] args) {
09.         Bin b = new Bin();
10.         System.out.println(b.room() + " / " + b.headroom() + " / " + Sizes.LIMIT);
11.     }
12. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">40 / 50 / 100</div>`,
    explanationHtml: `
      <p><strong>Two fields named <code>LIMIT</code> — perfectly legal</strong></p>
      <p>Every variable declared in an interface is implicitly <code>public static final</code> — a constant. <code>Sizes.LIMIT</code> is a static constant <code>100</code>. <code>Bin</code> also declares an instance field named <code>LIMIT</code> (value 50). They are <em>different</em> slots — one on the interface (static), one on the Bin instance.</p>

      <p><strong>Name resolution rules</strong></p>
      <ul>
        <li><strong>Inside <code>Bin</code>, unqualified <code>LIMIT</code> resolves to the nearest enclosing declaration</strong> — which is Bin's instance field. So <code>room()</code> uses Bin's 50, returning 40.</li>
        <li><strong>To reach the interface constant, qualify it</strong> — <code>Sizes.LIMIT</code>. <code>headroom()</code> computes <code>100 - 50 = 50</code>.</li>
        <li><strong>From outside, <code>Sizes.LIMIT</code> is 100.</strong> Or equivalently <code>Bin.LIMIT</code> if Bin hadn't shadowed — here <code>Bin</code>'s own field wins for <code>b.LIMIT</code>.</li>
      </ul>

      <p><strong>The shadowing rules, condensed</strong></p>
      <ol>
        <li><strong>Lookup is static (compile-time) for fields.</strong> Unqualified <code>LIMIT</code> inside a Bin method resolves at compile time using lexical scope: Bin's field wins.</li>
        <li><strong>Inherited fields can be explicitly referenced via <code>super.field</code> or <code>InterfaceName.field</code></strong>. For classes, <code>super.LIMIT</code> reaches the parent field. For interfaces, you must use the interface name (you cannot use <code>super.LIMIT</code> for an interface constant, because <code>super</code> refers to the class super).</li>
        <li><strong>Interface constants never move.</strong> <code>Sizes.LIMIT</code> is the same 100 no matter which class implements <code>Sizes</code>.</li>
      </ol>

      <p><strong>Why this is an anti-pattern in real code</strong></p>
      <p>Declaring constants in interfaces — the "constant interface pattern" — is widely regarded as a mistake. Effective Java Item 22 recommends using a <code>final</code> utility class with a private constructor, or an <code>enum</code>, instead. The reason: interface constants are part of the interface's public API; any class that implements the interface also publicly "exports" them via its own namespace. That's rarely what you want. Here it creates the shadow trap above.</p>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  /* ---------------- Q5a ---------------- */
  { n: "5a", marks: 5, topic: "@Inherited annotation and subclass reflection",
    questionHtml: `
      <p>Consider the following class <strong>InhExam</strong> and its main method.</p>
<pre><code>01. class InhExam {
02.     public static void main(String[] args) {
03.         System.out.println("Parent annotations:");
04.         for (java.lang.annotation.Annotation a : Parent.class.getAnnotations())
05.             System.out.println("  " + a);
06.         System.out.println("Child annotations:");
07.         for (java.lang.annotation.Annotation a : Child.class.getAnnotations())
08.             System.out.println("  " + a);
09.         System.out.println("Child declared:");
10.         for (java.lang.annotation.Annotation a : Child.class.getDeclaredAnnotations())
11.             System.out.println("  " + a);
12.     }
13. }</code></pre>
      <p>Write the annotations <strong>Audit</strong> and <strong>Fast</strong> and the classes <strong>Parent</strong> and <strong>Child</strong> (where <code>Child extends Parent</code>) such that running <code>InhExam</code> gives:</p>
      <div class="pyq-output">Parent annotations:
  @Audit(author="root")
  @Fast(ns=10)
Child annotations:
  @Audit(author="root")
Child declared:</div>`,
    solutionHtml: `
<pre><code>import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Inherited
@interface Audit { String author(); }

@Retention(RetentionPolicy.RUNTIME)
@interface Fast { int ns(); }

@Audit(author = "root")
@Fast(ns = 10)
class Parent { }

class Child extends Parent { }</code></pre>`,
    explanationHtml: `
      <p><strong>The <code>@Inherited</code> meta-annotation</strong></p>
      <p><code>@Inherited</code> tells reflection: "when a subclass doesn't declare this annotation itself, treat the parent's copy as though the subclass had it". It works <em>only</em> on class-type annotations — fields, methods, constructors, parameters never inherit annotations. And it applies only to <code>@Target(ElementType.TYPE)</code> style annotations on classes; interface implementations don't inherit either.</p>

      <ul>
        <li><code>Parent.class.getAnnotations()</code> — Parent declares both <code>@Audit</code> and <code>@Fast</code> directly. Both print.</li>
        <li><code>Child.class.getAnnotations()</code> — <code>@Audit</code> is <code>@Inherited</code>, so it shows up on Child even though Child doesn't declare it. <code>@Fast</code> is not <code>@Inherited</code>, so it does NOT show up on Child.</li>
        <li><code>Child.class.getDeclaredAnnotations()</code> — returns only what Child <em>literally</em> declared. Child declares nothing → empty.</li>
      </ul>

      <p><strong>Five constraints the problem encodes</strong></p>
      <ol>
        <li><strong>Both annotations need <code>@Retention(RUNTIME)</code>.</strong> Reflection only sees RUNTIME-retained annotations.</li>
        <li><strong><code>Audit</code> needs <code>@Inherited</code>.</strong> Otherwise <code>Child.class.getAnnotations()</code> would be empty.</li>
        <li><strong><code>Fast</code> must NOT have <code>@Inherited</code>.</strong> Otherwise it would also appear on Child.</li>
        <li><strong>Element names <code>author</code> and <code>ns</code> match the <code>toString</code> output.</strong> <code>Annotation.toString()</code> uses declared element names.</li>
        <li><strong>Child declares nothing.</strong> The <code>Child declared:</code> line is empty.</li>
      </ol>

      <p><strong>The three Retention policies — fast review</strong></p>
      <ul>
        <li><strong>SOURCE</strong> — discarded after the compiler reads them. Example: <code>@Override</code>, <code>@SuppressWarnings</code>. Zero runtime footprint.</li>
        <li><strong>CLASS</strong> — default. Stored in the <code>.class</code> file but not loaded into the runtime. Example: instrumentation-time frameworks.</li>
        <li><strong>RUNTIME</strong> — available through reflection. Needed for frameworks like Spring, JUnit, Jackson.</li>
      </ul>

      <p><strong>Two common traps with <code>@Inherited</code></strong></p>
      <ul>
        <li><strong>Interfaces don't propagate.</strong> Even with <code>@Inherited</code>, if <code>Parent</code> is an <em>interface</em> and <code>Child</code> is a class implementing it, <code>Child</code> does NOT inherit the annotation. Only the <code>extends</code> chain participates.</li>
        <li><strong>Annotations can be "re-declared" to override.</strong> A child class can declare its own <code>@Audit(author = "override")</code>, and reflection will return the child's declaration — not the parent's.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, and Annotations</a>.</p>`,
  },

  /* ---------------- Q5b ---------------- */
  { n: "5b", marks: 5, topic: "Integer overflow + bit-shift traps",
    questionHtml: `
      <p>Check the following Java program carefully. Write the output for each <code>println</code>, and explain each result.</p>
<pre><code>01. class ShiftExam {
02.     public static void main(String[] args) {
03.         int  a = Integer.MAX_VALUE;
04.         System.out.println(a + 1);
05.         int b = 1;
06.         System.out.println(b &lt;&lt; 31);
07.         System.out.println(-1 &gt;&gt; 1);
08.         System.out.println(-1 &gt;&gt;&gt; 1);
09.         long c = 1L &lt;&lt; 40;
10.         System.out.println(c);
11.         System.out.println(1 &lt;&lt; 40);
12.     }
13. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output (six lines):</strong></p>
      <div class="pyq-output">-2147483648
-2147483648
-1
2147483647
1099511627776
256</div>`,
    explanationHtml: `
      <p><strong>Line 4: <code>Integer.MAX_VALUE + 1</code></strong></p>
      <p><code>Integer.MAX_VALUE</code> is <code>2<sup>31</sup> - 1</code> = 2 147 483 647. Adding 1 overflows silently — Java integer arithmetic is 2's-complement and wraps to <code>Integer.MIN_VALUE</code> = <code>-2 147 483 648</code>. No exception; no warning.</p>

      <p><strong>Line 6: <code>1 &lt;&lt; 31</code></strong></p>
      <p>Shifting <code>0x00000001</code> left by 31 puts the <code>1</code> in the sign bit, giving <code>0x80000000</code>. As a signed <code>int</code> that is <code>-2 147 483 648</code> (= <code>Integer.MIN_VALUE</code>).</p>

      <p><strong>Line 7: <code>-1 &gt;&gt; 1</code> (arithmetic right shift)</strong></p>
      <p><code>-1</code> is <code>0xFFFFFFFF</code> in binary. <code>&gt;&gt;</code> preserves the sign by replicating the high bit — every shifted-in bit is another <code>1</code>. After any amount of right-shift, <code>-1</code> stays <code>0xFFFFFFFF</code> = <code>-1</code>.</p>

      <p><strong>Line 8: <code>-1 &gt;&gt;&gt; 1</code> (unsigned / logical right shift)</strong></p>
      <p><code>&gt;&gt;&gt;</code> shifts in zeros regardless of sign. <code>0xFFFFFFFF &gt;&gt;&gt; 1</code> = <code>0x7FFFFFFF</code> = <code>Integer.MAX_VALUE</code> = <code>2 147 483 647</code>.</p>

      <p><strong>Line 10: <code>1L &lt;&lt; 40</code></strong></p>
      <p>The shifted operand is <code>long</code> (because of the <code>1L</code> literal), so the shift uses the <code>long</code> rules and the right operand is taken <em>mod 64</em>. <code>1L &lt;&lt; 40</code> = <code>2<sup>40</sup></code> = <code>1 099 511 627 776</code>.</p>

      <p><strong>Line 11: <code>1 &lt;&lt; 40</code> — the trap</strong></p>
      <p>The left operand is an <code>int</code>, so the shift uses <code>int</code> rules and the right operand is taken <em>mod 32</em>. <code>40 mod 32 = 8</code>. So this is actually <code>1 &lt;&lt; 8</code> = <code>256</code>, <strong>not</strong> 2<sup>40</sup>. Many students expect 0 or expect the same answer as line 10; both are wrong.</p>

      <p><strong>Three rules every shift question tests</strong></p>
      <ul>
        <li><strong>Shift count is masked.</strong> <code>int &lt;&lt; n</code> uses <code>n &amp; 31</code>; <code>long &lt;&lt; n</code> uses <code>n &amp; 63</code>. <code>&gt;&gt;</code> and <code>&gt;&gt;&gt;</code> follow the same rule. Shifting by 32 or 64 is a no-op (not a zero).</li>
        <li><strong><code>&gt;&gt;</code> vs <code>&gt;&gt;&gt;</code>.</strong> Arithmetic vs logical. Identical on non-negative values; different on negative ones.</li>
        <li><strong>Numeric promotion rules.</strong> Binary arithmetic promotes <code>byte</code>/<code>short</code>/<code>char</code> operands to <code>int</code>. Shifts do <em>not</em> promote the left operand by the right operand's type — the shift type is whichever of the two is wider (<code>long</code> or <code>int</code>).</li>
      </ul>

      <p><strong>Integer overflow — no safety net</strong></p>
      <p>Unlike Python (big integers) or C (undefined behavior), Java defines integer overflow to wrap silently. If you need overflow detection, use <code>Math.addExact</code>, <code>Math.multiplyExact</code>, etc. — they throw <code>ArithmeticException</code> instead of wrapping.</p>
      <p>See <a href="../lectures/lecture.html?n=4">Chapter 4 — Operators</a>.</p>`,
  },

  /* ---------------- Q6 ---------------- */
  { n: "6", marks: 10, topic: "Write class Vec2 — Comparable<Vec2> by magnitude",
    questionHtml: `
<pre><code>01. class Vec2 {   /* to be written */   }
02. class App6 {   static int line = 0;
03.     static void p(String m) { System.out.println(line++ + ": " + m); }
04.     public static void main(String[] args) {
05.         Vec2 a = new Vec2(3, 4);
06.         Vec2 b = new Vec2(6, 8);
07.         Vec2 c = new Vec2(1, 1);
08.         p(a.toString());
09.         p("|a| = " + a.magnitude());
10.         p("a &lt; b : " + (a.compareTo(b) &lt; 0));
11.         p("a &gt; c : " + (a.compareTo(c) &gt; 0));
12.         Vec2[] arr = { a, b, c };
13.         java.util.Arrays.sort(arr);
14.         p("min = " + arr[0]);
15.     }
16. }</code></pre>
      <p>Write the class <strong>Vec2</strong> (with only private instance variables, implementing <code>Comparable&lt;Vec2&gt;</code>) so that if we run <code>App6</code> it gives the following output:</p>
      <div class="pyq-output">0: (3.0, 4.0)
1: |a| = 5.0
2: a &lt; b : true
3: a &gt; c : true
4: min = (1.0, 1.0)</div>`,
    solutionHtml: `
<pre><code>class Vec2 implements Comparable&lt;Vec2&gt; {
    private double x, y;

    public Vec2(double x, double y) { this.x = x; this.y = y; }

    public double magnitude() { return Math.sqrt(x * x + y * y); }

    @Override
    public int compareTo(Vec2 other) {
        return Double.compare(this.magnitude(), other.magnitude());
    }

    @Override
    public String toString() { return "(" + x + ", " + y + ")"; }
}</code></pre>`,
    explanationHtml: `
      <p><strong>What the spec pins down — five required elements</strong></p>
      <ol>
        <li><strong>Constructor <code>Vec2(double, double)</code></strong> — lines 5–7 pass two integer literals that autowiden to <code>double</code>; the fields must be <code>double</code> to preserve the <code>5.0</code> format in the magnitude output.</li>
        <li><strong>Private instance fields <code>x</code> and <code>y</code></strong> — spec requires "only private instance variables".</li>
        <li><strong><code>magnitude()</code> returns <code>double</code></strong> — line 9 does string concatenation; a <code>double 5.0</code> prints as <code>5.0</code>, not <code>5</code>.</li>
        <li><strong><code>compareTo</code> based on magnitude</strong> — line 10 requires <code>a.compareTo(b) &lt; 0</code> because <code>|a| = 5</code>, <code>|b| = 10</code>. Line 11 requires <code>a.compareTo(c) &gt; 0</code> because <code>|a| = 5</code>, <code>|c| ≈ 1.414</code>. After sorting by magnitude ascending, <code>arr[0] = c = (1.0, 1.0)</code>.</li>
        <li><strong><code>toString()</code> format <code>(x, y)</code></strong> — matches <code>(3.0, 4.0)</code>.</li>
      </ol>

      <p><strong>Why <code>Double.compare</code> and not direct subtraction</strong></p>
      <p>Naïve <code>return (int)(this.magnitude() - other.magnitude());</code> fails in three ways: (1) truncates fractional differences (two values with magnitude difference 0.3 would compare equal), (2) overflows if the magnitudes are both very large with opposite signs, (3) botches NaN (any arithmetic with NaN gives NaN; casting NaN to int gives 0 — so NaN compares "equal" to everything, breaking the Comparable contract). <code>Double.compare</code> handles NaN, positive zero vs negative zero, and avoids overflow by comparing bit patterns.</p>

      <p><strong>Comparable contract — three invariants</strong></p>
      <ul>
        <li><strong>Reflexive:</strong> <code>x.compareTo(x) == 0</code>.</li>
        <li><strong>Antisymmetric:</strong> <code>sgn(x.compareTo(y)) == -sgn(y.compareTo(x))</code>.</li>
        <li><strong>Transitive:</strong> <code>x.compareTo(y) &gt; 0 &amp;&amp; y.compareTo(z) &gt; 0 ⟹ x.compareTo(z) &gt; 0</code>.</li>
      </ul>
      <p>Strongly recommended (but not required): <code>compareTo == 0</code> iff <code>equals</code>. Sorting-based collections (<code>TreeSet</code>, <code>TreeMap</code>) rely on this; a class where <code>compareTo</code> considers two objects equal but <code>equals</code> does not will produce a <code>TreeSet</code> that silently drops duplicates.</p>

      <p><strong>Why implement <code>Comparable&lt;Vec2&gt;</code> (generic) and not raw <code>Comparable</code></strong></p>
      <p>Generic <code>Comparable&lt;T&gt;</code> lets <code>compareTo</code> take a typed <code>Vec2</code> parameter directly. Raw <code>Comparable</code> would force the parameter to <code>Object</code>, requiring a cast inside <code>compareTo</code> — slower, uglier, and prone to <code>ClassCastException</code>.</p>
      <p>See <a href="../lectures/lecture.html?n=14">Chapter 14 — Generics</a> and <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a>.</p>`,
  },

  /* ---------------- Q6 OR ---------------- */
  { n: "6-OR", marks: 10, topic: "Functional interface + lambda target-typing (OR alternative)",
    questionHtml: `
      <p>Consider the following class <strong>App6OR</strong>, that uses a functional interface <code>Transformer&lt;T, R&gt;</code>. You cannot change the App6OR class.</p>
<pre><code>01. interface Transformer&lt;T, R&gt; {   /* to be written */   }
02. class App6OR {  static int line = 0;
03.     static void p(String m) { System.out.println(line++ + ": " + m); }
04.     public static void main(String[] args) {
05.         Transformer&lt;Integer, Integer&gt; sq = n -&gt; n * n;
06.         Transformer&lt;String, Integer&gt;  len = s -&gt; s.length();
07.         Transformer&lt;Integer, String&gt;  tag = i -&gt; "#" + i;
08.         p("sq(5)   = " + sq.apply(5));
09.         p("len(hi) = " + len.apply("hi"));
10.         p("tag(9)  = " + tag.apply(9));
11.         Transformer&lt;Integer, String&gt; sqThenTag = i -&gt; tag.apply(sq.apply(i));
12.         p("chain(4)= " + sqThenTag.apply(4));
13.     }
14. }</code></pre>
      <p>Write the Java interface <strong>Transformer</strong> so that if we run <code>App6OR</code> it gives the following output:</p>
      <div class="pyq-output">0: sq(5)   = 25
1: len(hi) = 2
2: tag(9)  = #9
3: chain(4)= #16</div>`,
    solutionHtml: `
<pre><code>@FunctionalInterface
interface Transformer&lt;T, R&gt; {
    R apply(T input);
}</code></pre>`,
    explanationHtml: `
      <p><strong>The one-abstract-method requirement</strong></p>
      <p>For a lambda to be assignable to an interface type, that interface must be a <em>functional interface</em>: exactly one abstract method. The lambda's parameter list and return type are matched (via target typing) to that single abstract method. The <code>@FunctionalInterface</code> annotation is optional for compilation but useful: it tells the compiler to enforce the one-abstract-method rule at the interface declaration site, catching mistakes early.</p>

      <p><strong>Matching the lambdas to <code>apply(T)</code></strong></p>
      <ul>
        <li>Line 5: <code>Transformer&lt;Integer, Integer&gt; sq = n -&gt; n * n</code>. Target type parameterizes <code>T=Integer</code>, <code>R=Integer</code>. The lambda parameter <code>n</code> is inferred as <code>Integer</code>; <code>n * n</code> autounboxes to <code>int</code> arithmetic then autoboxes back.</li>
        <li>Line 6: <code>T=String</code>, <code>R=Integer</code>. <code>s.length()</code> returns <code>int</code> → autoboxed to <code>Integer</code> for the return.</li>
        <li>Line 7: <code>T=Integer</code>, <code>R=String</code>. <code>"#" + i</code> is string concatenation.</li>
        <li>Line 11: target type <code>Transformer&lt;Integer, String&gt;</code>. The body calls <code>sq.apply(i)</code> (Integer → Integer) then <code>tag.apply(...)</code> (Integer → String). The chain is a lambda because the target is a <code>Transformer</code>.</li>
      </ul>

      <p><strong>Why the method name must be <code>apply</code></strong></p>
      <p>App6OR calls <code>sq.apply(5)</code>, <code>len.apply("hi")</code>, etc. The single abstract method in <code>Transformer</code> must be named <code>apply</code> with arity 1 and the correct return/parameter types (both governed by <code>T</code> and <code>R</code>). Any other name or arity fails the call sites.</p>

      <p><strong>Three things this problem tests about generics with lambdas</strong></p>
      <ol>
        <li><strong>Type inference from the target.</strong> <code>n -&gt; n * n</code> has no explicit <code>Integer</code> annotation; the compiler walks the left-hand-side declaration to find <code>T=Integer</code>, and infers <code>n</code>'s type from that.</li>
        <li><strong>Autoboxing bridges primitive math and generic types.</strong> <code>Integer * Integer</code> is not legal, but the compiler autounboxes, does <code>int * int</code>, autoboxes the result. No performance pitfall for single calls, but hot-loop numerics should use the specialized <code>IntFunction</code>/<code>ToIntFunction</code> interfaces from <code>java.util.function</code> to avoid repeated autoboxing.</li>
        <li><strong>Lambdas can reference other lambdas.</strong> Line 11's chain captures <code>sq</code> and <code>tag</code> — both are <em>effectively final</em> (never reassigned), which is exactly what lambda capture requires.</li>
      </ol>

      <p><strong>Standard-library equivalent</strong></p>
      <p><code>java.util.function.Function&lt;T, R&gt;</code> is the built-in name for this contract. Writing your own <code>Transformer</code> is pedagogically useful but in real code you'd just use <code>Function</code>. Sister interfaces cover other arities and primitive specializations:</p>
      <ul>
        <li><code>Function&lt;T, R&gt;</code> — <code>T → R</code>.</li>
        <li><code>BiFunction&lt;T, U, R&gt;</code> — <code>(T, U) → R</code>.</li>
        <li><code>Predicate&lt;T&gt;</code> — <code>T → boolean</code>.</li>
        <li><code>Consumer&lt;T&gt;</code> — <code>T → void</code>.</li>
        <li><code>Supplier&lt;T&gt;</code> — <code>() → T</code>.</li>
        <li><code>UnaryOperator&lt;T&gt;</code> / <code>BinaryOperator&lt;T&gt;</code> — specializations for same-type in/out.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=15">Chapter 15 — Lambda Expressions</a>.</p>`,
  },

  ],
};

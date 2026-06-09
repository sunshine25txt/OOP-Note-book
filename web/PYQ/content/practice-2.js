/* =============================================================
   Practice Set 2 — Mock paper in the style of 22.pdf
   Course: CSE 06132133 — Object Oriented Programming Language
   NOT a real past paper. Full 60-mark exam layout mirroring the
   Jun-2024 Final's Group A / Group B structure (with Q3 and Q6
   offering OR alternatives).

   Every question has a worked solution + "Why" panel.
   All scenarios are novel — nothing repeats 22.pdf or Practice Set 1.
   ============================================================= */

window.PYQ = {
  id:    "practice-2",
  year:  "2025",
  label: "Practice Set 2 · Style of 22.pdf",
  course:"CSE 06132133 · Mock practice — NOT a real past paper · 60 marks · 3 hours",
  marks: 60,
  durationHours: 3,
  sources: [],
  questions: [

  /* ---------------- Q1a ---------------- */
  { n: "1a", marks: 5, topic: "Validity of literals & identifiers",
    questionHtml: `
      <p>Write <strong>valid / invalid</strong> for the following literals and identifiers in Java.</p>
      <p><strong>Literals:</strong>
        i) <code>0xCAFE_BABEL</code>,
        ii) <code>1_000_000_000L</code>,
        iii) <code>0.5f_1</code>,
        iv) <code>'\\t'</code>,
        v) <code>0b1_0_1__0</code></p>
      <p><strong>Identifiers:</strong>
        vi) <code>assert</code>,
        vii) <code>native_</code>,
        viii) <code>Record</code>,
        ix) <code>3D</code>,
        x) <code>π</code></p>`,
    solutionHtml: `
      <p><strong>Literals</strong></p>
      <ul>
        <li>i) <code>0xCAFE_BABEL</code> — <strong>Valid</strong>. Hex long literal. Chars <code>CAFE</code>, <code>BABE</code> are hex digits; the underscore sits between two hex digits (<code>E</code> and <code>B</code>) which is legal; the trailing <code>L</code> is the long type suffix. Value = <code>0xCAFEBABE</code> as a <code>long</code> (= 3 405 691 582).</li>
        <li>ii) <code>1_000_000_000L</code> — <strong>Valid</strong>. Decimal long literal. All underscores sit strictly between digits. Value = one billion.</li>
        <li>iii) <code>0.5f_1</code> — <strong>Invalid</strong>. The <code>f</code> suffix ends the literal; the trailing <code>_1</code> is neither legal suffix continuation nor a new token the compiler can attach — JLS §3.10.2 forbids an underscore adjacent to the type suffix.</li>
        <li>iv) <code>'\\t'</code> — <strong>Valid</strong>. Character escape for U+0009 (horizontal tab).</li>
        <li>v) <code>0b1_0_1__0</code> — <strong>Valid</strong>. Binary integer literal. <em>Any number</em> of consecutive underscores between two digits is allowed — so <code>__</code> is fine. Value: <code>0b1010</code> = 10.</li>
      </ul>
      <p><strong>Identifiers</strong></p>
      <ul>
        <li>vi) <code>assert</code> — <strong>Invalid</strong>. Reserved keyword since Java 1.4.</li>
        <li>vii) <code>native_</code> — <strong>Valid</strong>. <code>native</code> alone is a reserved keyword, but <code>native_</code> is a distinct identifier (keywords are matched token-exact, not by prefix).</li>
        <li>viii) <code>Record</code> — <strong>Valid</strong>. Capital <em>R</em> means this is not Java's contextual keyword <code>record</code> (which itself is legal as an identifier anyway — it's contextual, not reserved).</li>
        <li>ix) <code>3D</code> — <strong>Invalid</strong>. Identifiers cannot start with a digit.</li>
        <li>x) <code>π</code> — <strong>Valid</strong>. Java identifiers accept any Unicode character for which <code>Character.isJavaIdentifierStart</code> returns <code>true</code>; Greek letter pi (U+03C0) qualifies.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Underscore rules (again)</strong></p>
      <ul>
        <li>Legal only <em>between</em> two digits of the same literal body.</li>
        <li>Illegal adjacent to: type suffix (<code>F/D/L</code>), prefix (<code>0x</code>/<code>0b</code>), decimal point, exponent marker (<code>e</code>/<code>p</code>) or its sign.</li>
        <li><strong>Multiple underscores in a row are allowed.</strong> <code>0b1__0</code>, <code>123__456</code>, <code>0xAB___CD</code> — all valid. Students often assume only one underscore per gap, which is wrong.</li>
      </ul>
      <p><strong>Reserved vs contextual keywords</strong></p>
      <ul>
        <li><strong>Reserved</strong> — always forbidden as identifier: <code>abstract, assert, boolean, break, byte, case, catch, char, class, const, continue, default, do, double, else, enum, extends, final, finally, float, for, goto, if, implements, import, instanceof, int, interface, long, native, new, package, private, protected, public, return, short, static, strictfp, super, switch, synchronized, this, throw, throws, transient, try, void, volatile, while</code>.</li>
        <li><strong>Contextual</strong> — legal identifiers outside their special grammatical slot: <code>var, yield, record, sealed, non-sealed, permits</code>.</li>
        <li><strong>Reserved literals</strong> — <code>true, false, null</code> are not keywords but are still forbidden as identifiers.</li>
        <li>Case matters: <code>for</code> is reserved, <code>For</code> is a valid identifier.</li>
      </ul>
      <p><strong>The Unicode-identifier surprise</strong> — <code>π</code>, <code>δ</code>, <code>日本語</code>, and even some math symbols pass <code>isJavaIdentifierStart</code>. Most tooling will handle them correctly, but many code-style guides forbid them for portability. Exam-wise, they are legal Java.</p>
      <p>See <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types, Variables, and Arrays</a>.</p>`,
  },

  /* ---------------- Q1b ---------------- */
  { n: "1b", marks: 5, topic: "Overload resolution: static parameter type",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. class Shape {
02.     void draw(Object o) { System.out.println("S.Object"); }
03. }
04. class Circle extends Shape {
05.     void draw(String s) { System.out.println("C.String"); }
06.     void draw(Object o) { System.out.println("C.Object"); }
07. }
08. public class Paint {
09.     public static void main(String[] args) {
10.         Shape s = new Circle();
11.         Object o = "Hello";
12.         s.draw(o);
13.         s.draw("Hello");
14.     }
15. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">C.Object
C.Object</div>`,
    explanationHtml: `
      <p>This question runs the <em>two-stage dispatch</em> rule twice:</p>
      <ol>
        <li><strong>Compile time — pick a signature by the <em>static</em> type of the receiver.</strong> Reference <code>s</code> has declared type <code>Shape</code>. <code>Shape</code> declares only one <code>draw(Object)</code> — so <em>both</em> calls bind to the signature <code>draw(Object)</code>. The overload <code>draw(String)</code> in <code>Circle</code> is invisible through a <code>Shape</code> reference.</li>
        <li><strong>Run time — dispatch to the most-derived implementation of that signature.</strong> The runtime object is a <code>Circle</code>, which overrides <code>draw(Object)</code>. Both calls therefore print <code>C.Object</code>.</li>
      </ol>
      <p><strong>The key distinction — overloading vs overriding</strong></p>
      <ul>
        <li><strong>Overloading</strong> chooses among same-name methods by parameter-type <em>at compile time</em>. It uses the static types of the arguments and of the receiver.</li>
        <li><strong>Overriding</strong> chooses among same-signature methods by runtime class <em>at dispatch time</em>.</li>
      </ul>
      <p><strong>Three small variations worth knowing</strong></p>
      <ul>
        <li>If the reference type were <code>Circle</code> instead of <code>Shape</code>, then <code>c.draw("Hello")</code> would bind to <code>draw(String)</code> and print <code>C.String</code> — because the <code>String</code> overload is now visible.</li>
        <li>If <code>Circle.draw(Object)</code> were missing and you kept <code>s.draw("Hello")</code>, the compile-time bind is still <code>Shape.draw(Object)</code> (no String overload on Shape). Runtime dispatch on a Circle would find no override and fall back to <code>Shape.draw(Object)</code> → <code>S.Object</code>.</li>
        <li>A call like <code>s.draw(null)</code> would also bind to <code>draw(Object)</code> — <code>null</code> matches any reference parameter, and <code>Shape</code> has only one.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a> (dynamic dispatch) and <a href="../lectures/lecture.html?n=7">Chapter 7 — Methods and Classes</a> (overloading).</p>`,
  },

  /* ---------------- Q2 ---------------- */
  { n: "2", marks: 10, topic: "Exception handling — four command-line traces",
    questionHtml: `
<pre><code>01. class DataErr extends Exception
02.     { DataErr() { super("Data Broken!"); } }
03. public class PracticeExc2 {
04.     public static int m(int k) {
05.         try { return 100 / k; }
06.         finally { System.out.println("Inside " + k); }
07.     }
08.     public static void m() throws DataErr { throw new DataErr(); }
09.     public static void main(String arg[]) { int e = arg.length;
10.         System.out.println("Args: " + e);
11.         try {
12.             if (e == 0)        { int r = m(0); }
13.             else if (e == 1)   { String s = null; s.length(); }
14.             else if (e == 2)   m();
15.             else               { int[] a = new int[1]; a[5] = 7; }
16.             System.out.println("Body done");
17.         } catch (NullPointerException ex) {
18.             System.out.println("Null found!");
19.         } catch (DataErr ex) {
20.             System.out.println("Data: " + ex.getMessage());
21.         } catch (Exception ex) {
22.             System.out.println("Other: " + ex.getClass().getSimpleName());
23.         } finally { System.out.println("OUT finally"); }
24.         System.out.println("END");
25.     }
26. }</code></pre>
      <p>Write the output for each command:</p>
      <p>i) <code>java PracticeExc2</code><br/>
         ii) <code>java PracticeExc2 A</code><br/>
         iii) <code>java PracticeExc2 A B</code><br/>
         iv) <code>java PracticeExc2 A B C</code></p>`,
    solutionHtml: `
      <p><strong>i) <code>java PracticeExc2</code> &nbsp;(e = 0)</strong></p>
      <div class="pyq-output">Args: 0
Inside 0
Other: ArithmeticException
OUT finally
END</div>
      <p><em>Why:</em> <code>m(0)</code> evaluates <code>100 / 0</code> — throws <code>ArithmeticException</code> before any <code>return</code> completes. The <code>finally</code> of <code>m(int)</code> still runs (<code>"Inside 0"</code>). Exception propagates up; outer try's <code>catch (NullPointerException)</code> no match, <code>DataErr</code> no match, <code>Exception</code> matches → prints <code>"Other: ArithmeticException"</code>. Outer finally runs.</p>

      <p><strong>ii) <code>java PracticeExc2 A</code> &nbsp;(e = 1)</strong></p>
      <div class="pyq-output">Args: 1
Null found!
OUT finally
END</div>
      <p><em>Why:</em> <code>s.length()</code> on a null reference throws <code>NullPointerException</code> — caught by the first catch. Note we printed <code>"Null found!"</code> (fixed message) so the output doesn't depend on the JDK's "helpful NPE" format, which varies.</p>

      <p><strong>iii) <code>java PracticeExc2 A B</code> &nbsp;(e = 2)</strong></p>
      <div class="pyq-output">Args: 2
Data: Data Broken!
OUT finally
END</div>
      <p><em>Why:</em> <code>m()</code> (no-arg overload) throws checked <code>DataErr</code>. NPE catch no match; <code>DataErr</code> catch matches. <code>getMessage()</code> returns the super message <code>"Data Broken!"</code>.</p>

      <p><strong>iv) <code>java PracticeExc2 A B C</code> &nbsp;(e = 3)</strong></p>
      <div class="pyq-output">Args: 3
Other: ArrayIndexOutOfBoundsException
OUT finally
END</div>
      <p><em>Why:</em> <code>a[5] = 7</code> on a length-1 array throws <code>ArrayIndexOutOfBoundsException</code>. Not NPE, not DataErr, caught by the generic <code>Exception</code> branch. We print <code>ex.getClass().getSimpleName()</code> to avoid the JDK-version-dependent index-bounds message.</p>`,
    explanationHtml: `
      <p><strong>Five things this question drills</strong></p>
      <ol>
        <li><strong><code>finally</code> runs even when <code>return</code> was planned.</strong> Case (i)'s <code>m(int)</code> tried to return the value of <code>100/k</code>, but the division blew up first. No return happened; finally still printed <code>"Inside 0"</code>. Had the division succeeded, finally would still run — on the way out through the return.</li>
        <li><strong>Method overload resolution on the call site.</strong> <code>m(0)</code> vs <code>m()</code> are different methods with different exception profiles — only the no-arg overload is <code>throws DataErr</code> (checked). The one-arg overload can throw <code>ArithmeticException</code> (unchecked) without any declaration.</li>
        <li><strong>Catch order = most-specific first.</strong> <code>NullPointerException</code> is a subtype of <code>RuntimeException</code> which is a subtype of <code>Exception</code>. Listing <code>NullPointerException</code> before <code>Exception</code> is required; the reverse would produce <em>"exception has already been caught"</em>.</li>
        <li><strong>Checked-exception compile rule.</strong> <code>m()</code> on line 14 throws checked <code>DataErr</code>. The <code>catch (DataErr)</code> later satisfies the compiler. If you removed that catch, you'd need to either add <code>throws DataErr</code> to <code>main</code> or wrap the call.</li>
        <li><strong>Exception message vs class name.</strong> Questions often ask <em>what is printed</em>, so notice which one each catch uses: <code>getMessage()</code> (case iii), <code>getClass().getSimpleName()</code> (cases i &amp; iv), or a literal string (case ii). Different JDK versions embellish messages differently — quoting the fixed literal or the simple name keeps the expected output stable.</li>
      </ol>
      <p><strong>One subtle trap</strong></p>
      <p>In case (i), the <code>"Body done"</code> line (line 16) never prints. Students sometimes expect it to — but line 12's assignment <code>int r = m(0)</code> throws inside the expression, so control jumps straight to the catch block without touching line 16. The same holds for cases ii–iv.</p>
      <p>See <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ---------------- Q3 ---------------- */
  { n: "3", marks: 10, topic: "Constructor delegation + field shadowing trace",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. class Bank {   static int line = 0;
02.     static void p(String m) { System.out.println(line++ + ": " + m); }
03.     int bal;
04.     Bank()              { this(100);        p("B()"); }
05.     Bank(int b)         { this(b, 0);       p("B(int) bal = " + bal); }
06.     Bank(int b, int f)  { bal = b - f;      p("B(int,int) bal = " + bal); }
07. }
08. class Saver extends Bank {
09.     int bal = 999;
10.     double rate;
11.     Saver(double r)          { this(r, 50); p("S(double)"); }
12.     Saver(double r, int b)   { super(b);    rate = r;
13.                                bal = b * 2; p("S(d,int) bal = " + bal); }
14. }
15. class App3 {
16.     public static void main(String[] args) {
17.         Bank b = new Saver(0.05);
18.         Bank.p("---");
19.         Bank.p("b.bal = " + b.bal);
20.         Saver s = (Saver) b;
21.         Bank.p("s.bal = " + s.bal);
22.         Bank.p("cast-back = " + ((Bank) s).bal);
23.     }
24. }</code></pre>`,
    solutionHtml: `
      <p><strong>No compile errors.</strong> Every step is legal:</p>
      <ul>
        <li>Overloaded constructors may delegate via <code>this(...)</code> as long as delegation is the first statement and no cycles exist.</li>
        <li>A constructor may use either <code>this(...)</code> <em>or</em> <code>super(...)</code> as its first statement, never both.</li>
        <li>Line 9's <code>int bal = 999</code> in <code>Saver</code> is a valid field — it <em>shadows</em> (hides) <code>Bank.bal</code>. Each <code>Saver</code> instance carries <strong>two</strong> <code>bal</code> slots.</li>
        <li>Line 22's cast-back to <code>Bank</code> retargets field access to the parent's <code>bal</code> slot.</li>
      </ul>
      <p><strong>Output:</strong></p>
      <div class="pyq-output">0: B(int,int) bal = 50
1: B(int) bal = 50
2: S(d,int) bal = 100
3: S(double)
4: ---
5: b.bal = 50
6: s.bal = 100
7: cast-back = 50</div>`,
    explanationHtml: `
      <p><strong>Construction trace for <code>new Saver(0.05)</code></strong></p>
      <ol>
        <li><code>Saver(0.05)</code> → <code>this(0.05, 50)</code> → <code>Saver(0.05, 50)</code>.</li>
        <li>Inside <code>Saver(0.05, 50)</code>: <code>super(50)</code> → <code>Bank(50)</code>.</li>
        <li><code>Bank(50)</code> → <code>this(50, 0)</code> → <code>Bank(50, 0)</code>.</li>
        <li><code>Bank(50, 0)</code>: <code>bal = 50 - 0 = 50</code> (this is Bank's <code>bal</code> field). Prints <strong>"0: B(int,int) bal = 50"</strong>.</li>
        <li>Control returns to <code>Bank(50)</code>'s body. Prints <strong>"1: B(int) bal = 50"</strong> (still Bank's <code>bal</code>).</li>
        <li>Control returns to <code>Saver(0.05, 50)</code>. Before body runs, <strong>Saver's instance initializers execute</strong>: <code>bal = 999</code> (Saver's own <code>bal</code>), <code>rate = 0.0</code> (default). Body: <code>rate = 0.05</code>, then <code>bal = 50 * 2 = 100</code>. Here unqualified <code>bal</code> is <strong>Saver's</strong> <code>bal</code>, so Saver's <code>bal</code> goes 999 → 100 (Bank's <code>bal</code> stays 50). Prints <strong>"2: S(d,int) bal = 100"</strong>.</li>
        <li>Control returns to <code>Saver(0.05)</code>'s body. Prints <strong>"3: S(double)"</strong>.</li>
      </ol>
      <p><strong>After construction</strong>, the instance holds: <code>Bank.bal = 50</code> and <code>Saver.bal = 100</code> (two independent slots).</p>

      <p><strong>Field access (lines 19 / 21 / 22)</strong></p>
      <ul>
        <li>Line 19: <code>b.bal</code> — reference type <code>Bank</code>. Fields are resolved statically by reference type → Bank's <code>bal</code> = 50.</li>
        <li>Line 21: <code>s.bal</code> — reference type <code>Saver</code> → Saver's <code>bal</code> = 100.</li>
        <li>Line 22: <code>((Bank) s).bal</code> — the cast changes the <em>static type</em> to <code>Bank</code>, which is all field resolution needs → Bank's <code>bal</code> = 50.</li>
      </ul>

      <p><strong>Three rules this question quietly enforces</strong></p>
      <ol>
        <li><strong>One first-statement choice.</strong> A constructor may start with <code>super(...)</code> OR <code>this(...)</code> — never both, and never anything else before them.</li>
        <li><strong>Instance initializers fire after <code>super(...)</code>, before the body.</strong> That's why Saver's <code>bal = 999</code> initializer overwrites whatever Bank set through its own construction chain, and why the body's <code>bal = b * 2</code> overwrites the <code>999</code>.</li>
        <li><strong>Fields are not polymorphic.</strong> Two fields with the same name in parent and child are two distinct slots in the same object; the reference's static type picks the slot.</li>
      </ol>

      <p><strong>One trap people fall into</strong></p>
      <p>When you see <code>bal = b * 2</code> on line 13, it's tempting to think you're setting the "one" <code>bal</code>. But because <code>Saver</code> redeclared <code>int bal = 999</code>, <em>Saver's</em> <code>bal</code> is the one hit. If you <em>wanted</em> to reach the parent's slot, you'd write <code>super.bal = …</code>.</p>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a> and <a href="../lectures/lecture.html?n=7">Chapter 7 — Methods and Classes</a>.</p>`,
  },

  /* ---------------- Q3 OR ---------------- */
  { n: "3-OR", marks: 10, topic: "Enum with abstract method per constant (OR alternative)",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. class EnumExam {
02.     static int line = 0;
03.     static void p(String m) { System.out.println(line++ + ": " + m); }
04.     enum Op {
05.         ADD { int run(int a, int b) { p("ADD"); return a + b; } },
06.         MUL { int run(int a, int b) { p("MUL"); return a * b; } },
07.         POW { int run(int a, int b) {
08.             int r = 1; for (int i = 0; i &lt; b; i++) r *= a;
09.             p("POW"); return r; } };
10.         abstract int run(int a, int b);
11.         static int count = 0;
12.         Op() { count++; p("ctor " + count); }
13.     }
14.     public static void main(String[] args) { p("start");
15.         Op o = Op.MUL; p("val = " + o.run(3, 4));
16.         p("count = " + Op.count);
17.         for (Op e : Op.values()) p(e.name() + " => " + e.run(2, 3));
18.     }
19. }</code></pre>`,
    solutionHtml: `
      <p><strong>No compile errors.</strong> Output:</p>
      <div class="pyq-output">0: start
1: ctor 1
2: ctor 2
3: ctor 3
4: MUL
5: val = 12
6: count = 3
7: ADD
8: ADD => 5
9: MUL
10: MUL => 6
11: POW
12: POW => 8</div>`,
    explanationHtml: `
      <p><strong>Class loading and enum-constant construction</strong></p>
      <p>An <code>enum</code> type is loaded on <em>first use</em> — exactly like a regular class. Here, the first use is <code>Op.MUL</code> on line 15, which fires after <code>main</code> prints <code>"start"</code>. At that point, the JVM:</p>
      <ol>
        <li>Loads and initializes <code>Op</code>.</li>
        <li>Runs the <code>static int count = 0</code> initializer.</li>
        <li>Constructs every enum constant <em>in declaration order</em>: <code>ADD</code>, then <code>MUL</code>, then <code>POW</code>. Each instance construction runs the enum's constructor <code>Op()</code> — which increments <code>count</code> and prints <code>"ctor 1"</code>, <code>"ctor 2"</code>, <code>"ctor 3"</code>.</li>
      </ol>
      <p>Only after this bootstrap is <code>Op.MUL</code> finally resolved — at which point <code>count</code> is already 3.</p>

      <p><strong>Per-constant method bodies</strong></p>
      <p>Each constant declares an anonymous subclass of <code>Op</code> that overrides the abstract <code>run(int, int)</code>. Calling <code>o.run(3, 4)</code> dispatches to <code>MUL</code>'s body: prints <code>"MUL"</code>, returns <code>12</code>. Likewise for <code>ADD.run(2, 3)</code> → prints <code>"ADD"</code>, returns 5; <code>POW.run(2, 3)</code> → loops three times (1→2→4→8), prints <code>"POW"</code>, returns 8.</p>

      <p><strong>Trace summary</strong></p>
      <ul>
        <li><code>"0: start"</code> — main begins.</li>
        <li><code>"1: ctor 1"</code>, <code>"2: ctor 2"</code>, <code>"3: ctor 3"</code> — enum-constant constructors, triggered by first touch of <code>Op</code>.</li>
        <li><code>"4: MUL"</code>, <code>"5: val = 12"</code> — <code>o.run(3,4)</code> then the surrounding print.</li>
        <li><code>"6: count = 3"</code> — static field after all three constructors finished.</li>
        <li><code>"7: ADD"</code> &rarr; <code>"8: ADD =&gt; 5"</code>, then MUL, then POW, each pair interleaved because <code>run()</code> prints before returning.</li>
      </ul>

      <p><strong>Three enum pitfalls students miss</strong></p>
      <ul>
        <li><strong>Enum ctor visibility.</strong> Enum constructors are implicitly <code>private</code> — you cannot mark them <code>public</code> or <code>protected</code>. Even without a modifier, they're invokable only internally.</li>
        <li><strong>Enum-constant anonymous bodies must override all abstract methods.</strong> The declared method <code>abstract int run(int, int)</code> forces each constant to supply a body — miss one and compilation fails.</li>
        <li><strong>Static fields of the enum are <em>not</em> visible to the constant bodies.</strong> Because the static fields are initialized <em>in</em> the same step as the constants, a body that reads a not-yet-initialized static would see its default (0/null). Here <code>count</code> is read only after construction, from <code>main</code>, so there is no hazard — but had the <code>Op()</code> ctor read some <code>static X = …</code> declared <em>below</em> the constants, it would see the default.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, and Annotations</a>.</p>`,
  },

  /* ---------------- Q4a ---------------- */
  { n: "4a", marks: 5, topic: "this(...) + super(...) constructor chain",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. class Node {
02.     Node()       { System.out.println("Node.default"); }
03.     Node(int v)  { System.out.println("Node.int:" + v); }
04. }
05. class Link extends Node {
06.     Link()                { this(0);        System.out.println("Link.default"); }
07.     Link(int v)           { this(v, "x");   System.out.println("Link.int:" + v); }
08.     Link(int v, String s) { super(v);       System.out.println("Link.pair:" + v + "," + s); }
09. }
10. public class TestChain {
11.     public static void main(String[] args) {
12.         new Link();
13.     }
14. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">Node.int:0
Link.pair:0,x
Link.int:0
Link.default</div>`,
    explanationHtml: `
      <p>The expression <code>new Link()</code> walks the chain bottom-up <em>by call</em>, then body code runs top-up <em>by return</em>.</p>
      <ol>
        <li><code>Link()</code> starts → <code>this(0)</code> delegates to <code>Link(int)</code>.</li>
        <li><code>Link(0)</code> starts → <code>this(0, "x")</code> delegates to <code>Link(int, String)</code>.</li>
        <li><code>Link(0, "x")</code> starts → <code>super(0)</code> calls <code>Node(int)</code>.</li>
        <li><code>Node(0)</code> runs — prints <strong>"Node.int:0"</strong>, returns.</li>
        <li>Back in <code>Link(0, "x")</code>'s body → prints <strong>"Link.pair:0,x"</strong>, returns.</li>
        <li>Back in <code>Link(0)</code>'s body → prints <strong>"Link.int:0"</strong>, returns.</li>
        <li>Back in <code>Link()</code>'s body → prints <strong>"Link.default"</strong>, returns.</li>
      </ol>

      <p><strong>Notice what does NOT print:</strong> <code>"Node.default"</code>. We never called <code>Node()</code>. The chain reached <code>Node(int)</code> via an explicit <code>super(int)</code> call, short-circuiting the implicit <code>super()</code>.</p>

      <p><strong>Two rules every constructor chain must follow</strong></p>
      <ul>
        <li><strong>First statement only.</strong> <code>super(...)</code> or <code>this(...)</code> — pick one, must be first. If absent, the compiler inserts implicit <code>super()</code>.</li>
        <li><strong>No cycles.</strong> <code>this(...)</code> delegation must terminate at a constructor that calls <code>super(...)</code> (explicit or implicit). A <code>this</code> loop is a compile error.</li>
      </ul>

      <p><strong>Variant to remember</strong></p>
      <p>If <code>Node</code> had <em>only</em> the <code>Node(int)</code> constructor and no no-arg one, the <em>implicit</em> <code>super()</code> that <code>Link(int, String)</code> tries to insert would fail to find a matching target — but here we replaced it with an explicit <code>super(v)</code>, so that isn't a problem. The rule: <em>having any explicit constructor removes the free implicit no-arg one</em>.</p>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a>.</p>`,
  },

  /* ---------------- Q4b ---------------- */
  { n: "4b", marks: 5, topic: "Covariant return types",
    questionHtml: `
      <p>Write the output of the following Java program.</p>
<pre><code>01. class Factory {
02.     public Number make() { return 10; }
03. }
04. class IntFactory extends Factory {
05.     @Override
06.     public Integer make() { return 42; }
07. }
08. public class Covariant {
09.     public static void main(String[] args) {
10.         Factory f = new IntFactory();
11.         Number n = f.make();
12.         System.out.print(n + " ");
13.         System.out.print(n instanceof Integer);
14.         System.out.print(" ");
15.         IntFactory g = new IntFactory();
16.         int val = g.make();
17.         System.out.print(val);
18.     }
19. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">42 true 42</div>
      <p>(All three <code>print</code> calls on one line. No newline at the end.)</p>`,
    explanationHtml: `
      <p><strong>The rule being tested: covariant return types (since Java 5).</strong></p>
      <p>An override may <em>narrow</em> the return type to any subtype of the parent's return type. <code>Integer</code> is a subtype of <code>Number</code>, so <code>IntFactory.make()</code> returning <code>Integer</code> is a legal override of <code>Factory.make()</code> returning <code>Number</code>. The <code>@Override</code> annotation confirms this — and if the compiler disagreed (e.g. signatures didn't match up), it would flag <code>@Override</code> as an error.</p>

      <p><strong>Trace</strong></p>
      <ol>
        <li><code>f.make()</code> — reference type <code>Factory</code>, runtime object <code>IntFactory</code>. Dynamic dispatch picks <code>IntFactory.make()</code>, which returns <code>Integer.valueOf(42)</code>.</li>
        <li><code>Number n = …</code> — the returned <code>Integer</code> widens (by reference) to <code>Number</code>. At runtime, <code>n</code> is still pointing to an <code>Integer</code> object.</li>
        <li><code>n + " "</code> — string concatenation calls <code>Integer.toString()</code> → <code>"42"</code>, then appends <code>" "</code> → prints <code>"42 "</code>.</li>
        <li><code>n instanceof Integer</code> — <code>true</code>. The static type of <code>n</code> is <code>Number</code>, but <code>instanceof</code> tests the <em>runtime</em> type.</li>
        <li><code>g.make()</code> returns <code>Integer</code>; assigning to <code>int val</code> unboxes automatically → 42.</li>
      </ol>

      <p><strong>Why this matters in real code</strong></p>
      <ul>
        <li>Clone patterns: <code>class Point { public Point clone() {…} }</code> / <code>class ColoredPoint extends Point { @Override public ColoredPoint clone() {…} }</code>. Callers with a <code>ColoredPoint</code> reference get back a <code>ColoredPoint</code>, no cast needed.</li>
        <li>Factory-style methods: subclasses can promise a more specific type.</li>
      </ul>

      <p><strong>Two gotchas to remember</strong></p>
      <ul>
        <li><strong>Parameter types do <em>not</em> narrow on override.</strong> If you change a parameter's type in a "subclass override", you've made a new overload, not an override. The compiler picks it up only when the argument matches the new signature.</li>
        <li><strong>Access can widen, not narrow.</strong> Override with a weaker modifier (e.g., <code>protected → public</code>) is legal; the reverse is a compile error.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a>.</p>`,
  },

  /* ---------------- Q5a ---------------- */
  { n: "5a", marks: 5, topic: "Annotations with String[] + enum elements",
    questionHtml: `
      <p>Consider the following class <strong>AnnoExam</strong>, and its main method.</p>
<pre><code>01. class AnnoExam {
02.     public static void main(String[] args) throws NoSuchMethodException {
03.         Annotation[] annos = Gamma.class.getAnnotations();
04.         System.out.println("All annotations for Gamma:");
05.         for (Annotation a : annos) System.out.println(a);
06.         annos = Gamma.class.getMethod("r").getAnnotations();
07.         System.out.println("All annotations for r:");
08.         for (Annotation a : annos) System.out.println(a);
09.     }
10. }</code></pre>
      <p>Now write a Java class named <strong>Gamma</strong>, an enum <strong>Level</strong>, and the two annotations <strong>G1</strong>, <strong>G2</strong> in such a way that if we run the <code>main</code> method in <code>AnnoExam</code> the output should look like this:</p>
      <div class="pyq-output">All annotations for Gamma:
@G1(tags={"alpha", "beta"}, level=HIGH)
@G2(name="Class Gamma")
All annotations for r:
@G1(tags={"one"}, level=LOW)
@G2(name="Gamma method R")</div>`,
    solutionHtml: `
      <p>(Also add <code>import java.lang.annotation.Annotation;</code> to <code>AnnoExam</code> — it uses the unqualified type.)</p>
<pre><code>import java.lang.annotation.*;

enum Level { LOW, MEDIUM, HIGH }

@Retention(RetentionPolicy.RUNTIME)
@interface G1 { String[] tags(); Level level(); }

@Retention(RetentionPolicy.RUNTIME)
@interface G2 { String name(); }

@G1(tags = {"alpha", "beta"}, level = Level.HIGH)
@G2(name = "Class Gamma")
class Gamma {
    @G1(tags = {"one"}, level = Level.LOW)
    @G2(name = "Gamma method R")
    public void r() { }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Five ingredients the output forces</strong></p>
      <ol>
        <li><strong><code>@Retention(RUNTIME)</code> on every annotation.</strong> Without it, retention defaults to <code>CLASS</code> — compiled into the <code>.class</code> file but discarded by the classloader. <code>getAnnotations()</code> would then return an empty array.</li>
        <li><strong>Elements match the output.</strong> <code>G1</code> declares <em>both</em> <code>String[] tags()</code> and <code>Level level()</code>. <code>G2</code> declares <code>String name()</code>. A missing or misspelled element would produce a different <code>toString()</code>.</li>
        <li><strong>Array element uses brace-initializer syntax.</strong> <code>tags = {"alpha", "beta"}</code> — curly braces for the array, comma-separated string literals inside. For a single-value array, <code>tags = {"one"}</code> (or, equivalently, <code>tags = "one"</code> — Java allows omitting the braces when there is exactly one element).</li>
        <li><strong>Enum constant name, not string.</strong> <code>level = Level.HIGH</code> (no quotes). The <code>toString()</code> for an enum-typed element prints just the constant name (<code>HIGH</code>), which matches the expected output.</li>
        <li><strong>Declaration order = output order.</strong> HotSpot returns annotations in declared source order. Place <code>@G1</code> above <code>@G2</code> on the class, and <code>@G1</code> above <code>@G2</code> on the method.</li>
      </ol>

      <p><strong>Array-output convention</strong></p>
      <p><code>Annotation.toString()</code> for an array-valued element prints <code>{"a", "b"}</code> (single space after the comma). For an empty array you'd see <code>{}</code>. Matching the exam output byte-for-byte requires the same spacing — which is exactly what the compiler-generated <code>toString()</code> produces, so you don't need to do anything special.</p>

      <p><strong>Three traps to avoid</strong></p>
      <ul>
        <li>Declaring <code>tags</code> as <code>String</code> (not <code>String[]</code>). Then <code>tags = {"alpha","beta"}</code> is a compile error, and even <code>tags = "one"</code> prints as <code>@G1(tags="one", …)</code> — no braces.</li>
        <li>Making <code>Level</code> a <code>class</code> (not <code>enum</code>). Annotation element types are restricted: primitives, <code>String</code>, <code>Class</code>, <code>enum</code>, another annotation type, or arrays of those. A regular class is illegal.</li>
        <li>Forgetting to import <code>java.lang.annotation.Annotation</code> in <code>AnnoExam</code> — or assuming it's in <code>java.lang</code>. It's not; it lives in <code>java.lang.annotation</code>.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, and Annotations</a>.</p>`,
  },

  /* ---------------- Q5b ---------------- */
  { n: "5b", marks: 5, topic: "Conversion errors — boxing, widening, casting",
    questionHtml: `
      <p>Check the following Java program carefully. Find what type of compilation error occurred in which line and specify the reasons/explanations.</p>
<pre><code>01. class ConvExam2 {
02.     public static void main(String[] args) {
03.         Integer i = 5;
04.         long L = i;
05.         Integer x = null;
06.         int y = x;
07.         Long lg = 100;
08.         byte bb = 127; bb = (byte)(bb + 1);
09.         int p = 3.14;
10.         Double d = 5;
11.         int z = (int) null;
12. } }</code></pre>`,
    solutionHtml: `
      <p><strong>Four compile errors</strong> — lines 7, 9, 10, 11.</p>
      <ul class="pyq-errors">
        <li><strong>Line 7</strong> — <code>error: incompatible types: int cannot be converted to Long</code>.<br/>Converting <code>int 100</code> to <code>Long</code> would need widening (<code>int → long</code>) <em>and</em> boxing (<code>long → Long</code>). JLS §5.2 permits at most <strong>one</strong> of widening and boxing in an assignment conversion.<br/><em>Fix:</em> <code>Long lg = 100L;</code> (the literal is now <code>long</code>, so only boxing is needed).</li>
        <li><strong>Line 9</strong> — <code>error: incompatible types: possible lossy conversion from double to int</code>.<br/><code>3.14</code> is a <code>double</code>. Narrowing to <code>int</code> requires an explicit cast.<br/><em>Fix:</em> <code>int p = (int) 3.14;</code></li>
        <li><strong>Line 10</strong> — <code>error: incompatible types: int cannot be converted to Double</code>.<br/>Same pattern as line 7 — would need widening (<code>int → double</code>) plus boxing (<code>double → Double</code>). Not allowed implicitly.<br/><em>Fix:</em> <code>Double d = 5.0;</code> or <code>Double d = (double) 5;</code></li>
        <li><strong>Line 11</strong> — <code>error: incompatible types: cannot convert null to int</code>.<br/>You cannot cast the <code>null</code> literal to a primitive. Casts between <code>null</code> and primitive types are never legal.<br/><em>Fix:</em> not meaningful — the statement has no valid primitive equivalent.</li>
      </ul>
      <p><strong>Lines that compile (lines 3, 4, 5, 6, 8) — note that line 6 compiles but throws NPE at runtime.</strong></p>`,
    explanationHtml: `
      <p><strong>Why lines 3–6 and 8 compile</strong></p>
      <ul>
        <li><strong>Line 3 — <code>Integer i = 5;</code></strong> <em>Boxing</em>: <code>int → Integer</code>. Always implicit since Java 5.</li>
        <li><strong>Line 4 — <code>long L = i;</code></strong> Unboxing (<code>Integer → int</code>) followed by widening (<code>int → long</code>). This combination is permitted: unboxing is JLS §5.1.8, widening §5.1.2, and assignment conversion allows <em>one unboxing plus one widening</em> (§5.2 bullet 4).</li>
        <li><strong>Line 5 — <code>Integer x = null;</code></strong> Legal — <code>null</code> is a valid value for any reference type, including <code>Integer</code>.</li>
        <li><strong>Line 6 — <code>int y = x;</code></strong> Compiles — <em>implicit unboxing</em>. <strong>Runtime:</strong> <code>x</code> is <code>null</code>, so the auto-generated <code>x.intValue()</code> throws <code>NullPointerException</code>.</li>
        <li><strong>Line 8 — <code>bb = (byte)(bb + 1);</code></strong> Compiles. <code>bb + 1</code> widens <code>byte → int</code>, producing 128 as an <code>int</code>; explicit cast narrows back to <code>byte</code>. Result is <code>-128</code> (two's-complement overflow). No compile error — the cast is explicit.</li>
      </ul>

      <p><strong>The "at most one widening + at most one boxing" rule</strong></p>
      <p>JLS §5.2 (assignment context) defines a fixed menu of allowed implicit conversions. For primitive ↔ wrapper ↔ wider-primitive combinations:</p>
      <ul>
        <li>✅ <code>int → Integer</code> (boxing only).</li>
        <li>✅ <code>int → long</code> (widening only).</li>
        <li>✅ <code>Integer → long</code> (unboxing + widening) — <em>one</em> of each.</li>
        <li>✅ <code>byte → int → Integer</code> (widening + boxing) — wait, is this allowed? Actually no: the rule is one widening OR one boxing, not both. <code>byte b = 1; Integer i = b;</code> is a <strong>compile error</strong>.</li>
        <li>❌ <code>int → Long</code> (widening + boxing) — disallowed.</li>
        <li>❌ <code>int → Double</code> (widening + boxing) — disallowed.</li>
      </ul>
      <p>The asymmetry of "unboxing + widening is allowed, widening + boxing is not" surprises many students. The JLS authors chose this to avoid ambiguous conversion sequences.</p>

      <p><strong>The null-cast rule</strong></p>
      <p><code>null</code> may be cast to any <em>reference</em> type — including weirdness like <code>(String) null</code> to disambiguate overloads. Casting to a <em>primitive</em> is never legal. The compiler error is a straight type-rule violation, not a runtime check.</p>
      <p>See <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types &amp; Conversions</a> and <a href="../lectures/lecture.html?n=12">Chapter 12 — Autoboxing</a>.</p>`,
  },

  /* ---------------- Q6 ---------------- */
  { n: "6", marks: 10, topic: "Write class Vehicle — interface with static + default method",
    questionHtml: `
<pre><code>01. interface Drivable {
02.     static String format(String who, int km)
03.     { return who + " drove " + km + " km"; }
04.     default String report()
05.     { return format(name(), distance()); }
06.     String name();
07.     int distance();
08. }
09. class App6 { static int line = 0;
10.     static void p(String m) { System.out.println(line++ + ": " + m); }
11.     public static void main(String[] args) {
12.         Vehicle v = new Vehicle("Tesla", 350);
13.         p(v.name()); p("km=" + v.distance()); p(v.report());
14.         Drivable d = v; p(d.report());
15.         p(Drivable.format("Guest", 42));
16.         Vehicle w = new Vehicle("Honda", 120);
17.         p(w.report()); p("name=" + w.name());
18.     }
19. }</code></pre>
      <p>Write a Java class named <strong>Vehicle</strong> which will have only private instance variables, so that if we run the <code>App6</code> class it gives the following output:</p>
      <div class="pyq-output">0: Tesla
1: km=350
2: Tesla drove 350 km
3: Tesla drove 350 km
4: Guest drove 42 km
5: Honda drove 120 km
6: name=Honda</div>`,
    solutionHtml: `
<pre><code>class Vehicle implements Drivable {
    private String name;
    private int distance;

    public Vehicle(String name, int distance) {
        this.name = name;
        this.distance = distance;
    }

    @Override public String name()    { return name; }
    @Override public int    distance(){ return distance; }
}</code></pre>`,
    explanationHtml: `
      <p><strong>What the spec forces on the class</strong></p>
      <ol>
        <li><strong>Constructor signature.</strong> Line 12 calls <code>new Vehicle("Tesla", 350)</code> — <code>Vehicle(String, int)</code> is required.</li>
        <li><strong>Implements <code>Drivable</code>.</strong> Line 14 does <code>Drivable d = v;</code> — <code>Vehicle</code> must be assignable to <code>Drivable</code>.</li>
        <li><strong>Abstract methods <code>name()</code> and <code>distance()</code> must be implemented.</strong> The interface leaves them abstract; the class supplies them as public getters.</li>
        <li><strong>Only private fields.</strong> The spec ("only private instance variables") forbids package-private or protected fields. Getters are therefore mandatory — which is also what the interface contract demands.</li>
        <li><strong>Do NOT override <code>report()</code>.</strong> The interface provides a <code>default</code> implementation that calls <code>format(name(), distance())</code>. Overriding it would work, but you don't need to — and the expected output shows the default's exact format (<code>"Tesla drove 350 km"</code>), so keeping the default is the path of least resistance.</li>
      </ol>

      <p><strong>Trace verification</strong></p>
      <ul>
        <li>Line 13: <code>v.name()</code> returns <code>"Tesla"</code> → <code>0: Tesla</code>. <code>v.distance()</code> returns 350 → <code>1: km=350</code>. <code>v.report()</code> calls the <em>default</em> — <code>format("Tesla", 350)</code> = <code>"Tesla drove 350 km"</code> → <code>2: …</code>.</li>
        <li>Line 14: <code>d.report()</code> — reference type <code>Drivable</code>, runtime <code>Vehicle</code>. Dynamic dispatch reaches the same default, same output. Line <code>3</code>.</li>
        <li>Line 15: <code>Drivable.format(...)</code> — static interface method, called by interface name. <strong>Not inherited by implementers</strong>, so you cannot write <code>v.format(...)</code>. Line <code>4</code>.</li>
        <li>Lines 16–17: same pattern with "Honda"/120.</li>
      </ul>

      <p><strong>Three interface rules this question tests</strong></p>
      <ul>
        <li><strong>Static interface methods are called via the interface name only.</strong> <code>Drivable.format(…)</code> works; <code>v.format(…)</code> would be a compile error (the static method is not inherited by implementers or sub-interfaces).</li>
        <li><strong>Default methods <em>are</em> inherited</strong> by implementing classes. The class can override, but doesn't have to.</li>
        <li><strong>Abstract methods in an interface must be public in the implementer.</strong> The interface's default visibility is <code>public abstract</code> — narrowing it (to package or protected) in the implementer is a compile error.</li>
      </ul>

      <p><strong>A tempting wrong answer</strong></p>
      <p>Making the fields <code>public</code> so the getters could simply read them with no encapsulation. The spec says <em>only private</em> — and even in practice, the interface requires these to be public methods, so hiding the fields behind them is idiomatic.</p>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a> (default + static methods).</p>`,
  },

  /* ---------------- Q6 OR ---------------- */
  { n: "6-OR", marks: 10, topic: "Diamond default-method conflict — write interface K",
    questionHtml: `
      <p>Consider the following class <strong>GreetExam</strong>, that uses interfaces M, N, and K. You cannot change the GreetExam class.</p>
<pre><code>01. interface M { default String greet() { return "M.greet"; } }
02. interface N { default String greet() { return "N.greet"; } }
03. class GreetExam {
04.     static int line = 0;
05.     static void p(String m) { System.out.println(line++ + ": " + m); }
06.     public static void main(String[] args) { p("Start");
07.         K k = new K() { };
08.         p(k.greet());
09.         M m = k; p(m.greet());
10.         N n = k; p(n.greet());
11.     }
12. }</code></pre>
      <p>Now write a Java interface named <strong>K</strong> so that if we run the <code>main</code> method in <code>GreetExam</code> class it gives the following output:</p>
      <div class="pyq-output">0: Start
1: K greets: M.greet | N.greet
2: K greets: M.greet | N.greet
3: K greets: M.greet | N.greet</div>`,
    solutionHtml: `
<pre><code>interface K extends M, N {
    @Override
    default String greet() {
        return "K greets: " + M.super.greet() + " | " + N.super.greet();
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Why <code>K</code> must override <code>greet()</code></strong></p>
      <p>If an interface (or class) inherits <em>two</em> default methods with the <em>same signature</em> from different parents, that's a "diamond default conflict" and the compiler demands that the heir supply its own <code>greet()</code>. Simply writing <code>interface K extends M, N { }</code> is a compile error: <em>"class K inherits unrelated defaults for greet() from types M and N"</em>.</p>
      <p>The fix is an explicit override that either redefines the behavior outright, or — as here — delegates explicitly to <em>one or both</em> of the parents using the <code>Parent.super.method()</code> syntax.</p>

      <p><strong>Why <code>new K() { }</code> (empty anonymous body) works</strong></p>
      <p>Once <code>K</code> provides a concrete <code>greet()</code> default, all its abstract obligations are satisfied (the parents' <code>greet()</code> is no longer "unresolved"). The anonymous subclass of <code>K</code> inherits that default and needs to add nothing.</p>

      <p><strong>Trace of the three calls</strong></p>
      <ul>
        <li><code>k.greet()</code> — static type <code>K</code>, runtime object is the anonymous subclass. Dispatches to <code>K.greet()</code>.</li>
        <li><code>m.greet()</code> — static type <code>M</code>. The compiler sees <code>M.greet()</code> exists; runtime dispatch walks up the class hierarchy of the actual object and finds <code>K.greet()</code> first. Dispatches to <code>K.greet()</code>.</li>
        <li><code>n.greet()</code> — same reasoning as <code>m</code>. Dispatches to <code>K.greet()</code>.</li>
      </ul>
      <p>All three print the same <code>"K greets: M.greet | N.greet"</code>.</p>

      <p><strong>How <code>K.greet()</code> builds its string</strong></p>
      <p><code>M.super.greet()</code> reaches <em>through</em> the inheritance chain and invokes <code>M</code>'s original default, returning <code>"M.greet"</code>. Likewise <code>N.super.greet()</code> returns <code>"N.greet"</code>. Concatenation gives <code>"K greets: M.greet | N.greet"</code>.</p>

      <p><strong>Four common traps in "diamond default" questions</strong></p>
      <ul>
        <li><strong>Forgetting the override.</strong> If you submit <code>interface K extends M, N { }</code> with no <code>greet()</code>, compilation fails. Students are sometimes confused because diamond inheritance of <em>abstract</em> methods is fine — it's only the <em>default</em>-vs-<em>default</em> ambiguity that forces an override.</li>
        <li><strong>Using <code>super.greet()</code> with no prefix.</strong> Inside an interface method, <code>super.greet()</code> has no enclosing class — the compiler demands <code>ParentType.super.greet()</code> to disambiguate.</li>
        <li><strong>Picking just one parent.</strong> <code>return M.super.greet();</code> is legal and compiles; but then the output would miss the <code>"| N.greet"</code> half. Match the expected output literally.</li>
        <li><strong>Class-beats-interface rule.</strong> If a default conflict arises because one parent is a <em>class</em> method and the other a default, the class method wins silently (no override required). The rule only triggers when both conflicting methods are interface defaults.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  ],
};

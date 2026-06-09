/* =============================================================
   Practice Set 3 — Mock paper in the style of 22.pdf
   Course: CSE 06132133 — Object Oriented Programming Language
   NOT a real past paper. Full 60-mark exam layout mirroring the
   Jun-2024 Final's Group A / Group B structure (with Q3 and Q6
   offering OR alternatives).

   Every question has a worked solution + "Why" panel.
   All scenarios are novel — nothing repeats 22.pdf, Practice Set 1,
   or Practice Set 2.
   ============================================================= */

window.PYQ = {
  id:    "practice-3",
  year:  "2025",
  label: "Practice Set 3 · Style of 22.pdf",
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
        i) <code>09_9</code>,
        ii) <code>0x1.8p+1</code>,
        iii) <code>'A'</code>,
        iv) <code>1.0e</code>,
        v) <code>'\\400'</code></p>
      <p><strong>Identifiers:</strong>
        vi) <code>strictfp</code>,
        vii) <code>enum</code>,
        viii) <code>_value</code>,
        ix) <code>String</code>,
        x) <code>break$</code></p>`,
    solutionHtml: `
      <p><strong>Literals</strong></p>
      <ul>
        <li>i) <code>09_9</code> — <strong>Invalid</strong>. A leading <code>0</code> with no <code>x</code>/<code>b</code>/<code>.</code>/<code>e</code> makes this an <em>octal</em> integer literal. Octals use digits 0–7 only — the <code>9</code>s are out of range.</li>
        <li>ii) <code>0x1.8p+1</code> — <strong>Valid</strong>. Hexadecimal floating-point literal. Mantissa <code>0x1.8</code> = 1 + 8/16 = 1.5; binary exponent <code>p+1</code> = 2<sup>1</sup> = 2. Value: 1.5 × 2 = 3.0.</li>
        <li>iii) <code>'A'</code> — <strong>Valid</strong>. Ordinary character literal (ASCII 65).</li>
        <li>iv) <code>1.0e</code> — <strong>Invalid</strong>. The <code>e</code> exponent marker must be followed by at least one digit (optionally preceded by <code>+</code>/<code>-</code>). Bare <code>e</code> with nothing after is malformed.</li>
        <li>v) <code>'\\400'</code> — <strong>Invalid</strong>. Octal escapes inside a <code>char</code>/<code>String</code> literal are restricted to the range <code>\\0</code>–<code>\\377</code> (i.e. one ASCII byte). <code>\\400</code> overflows that range — it's 256, outside the allowed interval.</li>
      </ul>
      <p><strong>Identifiers</strong></p>
      <ul>
        <li>vi) <code>strictfp</code> — <strong>Invalid</strong>. Reserved keyword (modifier for strict IEEE-754 floating-point, still reserved even though its language effect was removed in Java 17).</li>
        <li>vii) <code>enum</code> — <strong>Invalid</strong>. Reserved keyword since Java 5.</li>
        <li>viii) <code>_value</code> — <strong>Valid</strong>. Leading underscore is fine (the ban since Java 9 is only on the <em>standalone</em> <code>_</code> identifier).</li>
        <li>ix) <code>String</code> — <strong>Valid</strong>. It's a class in <code>java.lang</code>, but it is <em>not</em> a keyword. You can shadow it — <code>int String = 7;</code> compiles (though it's a terrible idea).</li>
        <li>x) <code>break$</code> — <strong>Valid</strong>. Starts with <code>b</code>, follows with letters/<code>$</code>. <code>break</code> alone is reserved; <code>break$</code> is a distinct token (not the keyword + <code>$</code>).</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Octal literal traps</strong></p>
      <p>A leading <code>0</code> (with no prefix letter, no decimal point, no exponent) means octal. <code>017</code> = 15 decimal. But <code>018</code> or <code>09</code> is <em>not</em> a valid octal — the <code>8</code>/<code>9</code> aren't octal digits, so the compiler rejects it. This is different from <code>0.18</code> or <code>09.0</code> — adding a decimal point turns the whole thing into a decimal <em>float</em>, not an integer, so the <code>9</code> is fine.</p>

      <p><strong>Octal character escapes</strong></p>
      <p>Inside <code>'…'</code> or <code>"…"</code>, an octal escape has the form <code>\\ddd</code> where each <code>d</code> is 0–7 and the total numeric value must fit in <code>[0, 255]</code>. So <code>\\0</code>, <code>\\77</code> (63), <code>\\377</code> (255) are OK; <code>\\400</code> (256) is rejected by JLS §3.10.6. If you need values up to 65 535, use the <code>\\u</code> unicode-escape form — <code>'\\u00FF'</code> — which accepts the full <code>char</code> range.</p>

      <p><strong>Hex-float syntax</strong></p>
      <p>Hex floats (<code>0x…p…</code>) exist for two reasons: bit-exact specification (no decimal-to-binary rounding), and a convenient way to write a <code>double</code> that exactly fits a hardware register. The <code>p</code>/<code>P</code> exponent is mandatory (the raw <code>0x1.8</code> without <code>p</code> is a parse error). The exponent is <em>base-2</em>, not base-10.</p>

      <p><strong>"Reserved" vs "contextual" keyword refresher</strong></p>
      <ul>
        <li><strong>Reserved (never valid as identifier)</strong> — including <code>strictfp</code>, <code>enum</code>, <code>goto</code>, <code>const</code>, <code>assert</code>.</li>
        <li><strong>Contextual (valid as identifier outside special slots)</strong> — <code>var</code>, <code>yield</code>, <code>record</code>, <code>sealed</code>, <code>permits</code>, <code>non-sealed</code>.</li>
        <li><strong>Reserved literals</strong> — <code>true</code>, <code>false</code>, <code>null</code> are forbidden as identifiers (they're "special null-like tokens" per JLS §3.9).</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types, Variables, and Arrays</a>.</p>`,
  },

  /* ---------------- Q1b ---------------- */
  { n: "1b", marks: 5, topic: "Field hiding vs method overriding",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. class A {
02.     int v = 1;
03.     public String who() { return "A"; }
04. }
05. class B extends A {
06.     int v = 2;
07.     public String who() { return "B"; }
08. }
09. public class Hide {
10.     public static void main(String[] args) {
11.         A ref = new B();
12.         System.out.println(ref.v + " " + ref.who());
13.     }
14. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">1 B</div>`,
    explanationHtml: `
      <p>Two different resolution rules in one <code>println</code> — and they go different ways.</p>
      <ol>
        <li><strong><code>ref.v</code> — <em>statically</em> bound.</strong> Fields are not polymorphic. The compiler looks at <code>ref</code>'s declared type (<code>A</code>) and picks <code>A.v</code>. The object's runtime class is irrelevant. Result: <code>1</code>.</li>
        <li><strong><code>ref.who()</code> — <em>dynamically</em> dispatched.</strong> Virtual methods are resolved at runtime by walking the object's actual class hierarchy. The object is a <code>B</code>, and <code>B.who()</code> overrides <code>A.who()</code>. Result: <code>"B"</code>.</li>
      </ol>

      <p><strong>Why the same object has two <code>v</code> slots</strong></p>
      <p>When <code>B</code> declares <code>int v = 2</code>, it does <em>not</em> overwrite <code>A</code>'s slot — it adds a <em>new</em> slot. Every <code>B</code> instance therefore carries both:</p>
      <ul>
        <li>An <code>A.v</code> slot (value 1, set by <code>A</code>'s initializer via the implicit <code>super()</code> chain)</li>
        <li>A <code>B.v</code> slot (value 2, set by <code>B</code>'s initializer)</li>
      </ul>
      <p>Which one is read depends on the <em>static</em> type of the reference being used. <code>A ref</code> → <code>A.v</code>. <code>B ref</code> → <code>B.v</code>. A cast changes that: <code>((B) ref).v</code> would give <code>2</code>.</p>

      <p><strong>Two variations worth knowing</strong></p>
      <ul>
        <li><strong>If <code>B.who()</code> were private</strong> — <em>private methods are not virtual</em>. But since <code>B.who()</code> is public and overrides <code>A.who()</code>, dynamic dispatch applies. Had <code>B</code> declared <code>private String who() {…}</code>, that would not be an override and <code>ref.who()</code> would still call <code>A.who()</code>, printing <code>"A"</code>.</li>
        <li><strong>If <code>B.who()</code> were <code>static</code></strong> — static methods are also statically bound. <code>ref.who()</code> would print <code>"A"</code> (matching the declared type), not <code>"B"</code>.</li>
      </ul>

      <p><strong>The mental model</strong></p>
      <p>Methods (non-private, non-static, non-final-via-hiding) → <em>runtime</em> type decides. Everything else — fields, static methods, private methods — → <em>compile-time</em> type decides.</p>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a>.</p>`,
  },

  /* ---------------- Q2 ---------------- */
  { n: "2", marks: 10, topic: "Exception handling — five command-line traces, multi-catch",
    questionHtml: `
<pre><code>01. class ReadErr extends java.io.IOException
02.     { ReadErr() { super("read bad"); } }
03. class WriteErr extends java.io.IOException
04.     { WriteErr() { super("write bad"); } }
05. public class MultiCatch {
06.     public static void go(int k) throws java.io.IOException {
07.         if (k == 1) throw new ReadErr();
08.         if (k == 2) throw new WriteErr();
09.         if (k == 3) throw new java.io.IOException("generic io");
10.         if (k == 4) throw new RuntimeException("rt");
11.     }
12.     public static void main(String arg[]) { int e = arg.length;
13.         System.out.println("Args: " + e);
14.         try { go(e); System.out.println("went"); }
15.         catch (ReadErr | WriteErr io) {
16.             System.out.println("RW: " + io.getMessage());
17.         } catch (java.io.IOException ex) {
18.             System.out.println("IO: " + ex.getMessage());
19.         } catch (Exception ex) {
20.             System.out.println("Exc: " + ex.getMessage());
21.         } finally { System.out.println("fin"); }
22.         System.out.println("END");
23.     }
24. }</code></pre>
      <p>Write the output for each command:</p>
      <p>i) <code>java MultiCatch</code><br/>
         ii) <code>java MultiCatch A</code><br/>
         iii) <code>java MultiCatch A B</code><br/>
         iv) <code>java MultiCatch A B C</code><br/>
         v) <code>java MultiCatch A B C D</code></p>`,
    solutionHtml: `
      <p><strong>i) <code>java MultiCatch</code> &nbsp;(e = 0)</strong></p>
      <div class="pyq-output">Args: 0
went
fin
END</div>
      <p><em>Why:</em> <code>go(0)</code> matches no branch — returns normally. The try's body prints <code>"went"</code>. Finally runs. <code>END</code>.</p>

      <p><strong>ii) <code>java MultiCatch A</code> &nbsp;(e = 1)</strong></p>
      <div class="pyq-output">Args: 1
RW: read bad
fin
END</div>
      <p><em>Why:</em> <code>go(1)</code> throws <code>ReadErr("read bad")</code>. First catch is the multi-catch <code>(ReadErr | WriteErr)</code> — matches. Prints the super-constructed message.</p>

      <p><strong>iii) <code>java MultiCatch A B</code> &nbsp;(e = 2)</strong></p>
      <div class="pyq-output">Args: 2
RW: write bad
fin
END</div>
      <p><em>Why:</em> <code>WriteErr</code> — caught by the same multi-catch clause.</p>

      <p><strong>iv) <code>java MultiCatch A B C</code> &nbsp;(e = 3)</strong></p>
      <div class="pyq-output">Args: 3
IO: generic io
fin
END</div>
      <p><em>Why:</em> A plain <code>IOException</code>. Not a <code>ReadErr</code> or <code>WriteErr</code>, so the multi-catch misses. The second catch (<code>IOException</code>) matches.</p>

      <p><strong>v) <code>java MultiCatch A B C D</code> &nbsp;(e = 4)</strong></p>
      <div class="pyq-output">Args: 4
Exc: rt
fin
END</div>
      <p><em>Why:</em> <code>RuntimeException("rt")</code> is unchecked and is NOT an <code>IOException</code>. First two catches miss; <code>Exception</code> catches. Prints message <code>"rt"</code>.</p>`,
    explanationHtml: `
      <p><strong>Four rules this question drills</strong></p>
      <ol>
        <li><strong>Multi-catch syntax (<code>A | B</code>).</strong> The caught variable <code>io</code> is typed as the <em>common supertype</em> of the listed exceptions — here, <code>IOException</code>. So <code>io.getMessage()</code> works, but <code>io</code>-specific methods from only <code>ReadErr</code> would not. You also cannot list an exception and one of its own ancestors in the same multi-catch (e.g. <code>IOException | ReadErr</code> is a compile error).</li>
        <li><strong>Catch order = most-specific first.</strong> <code>ReadErr | WriteErr</code> before <code>IOException</code> before <code>Exception</code> — each further catch is reachable only because an earlier catch didn't match. Reverse the order (<code>Exception</code> first) and you get <em>"exception has already been caught"</em> on the later catches.</li>
        <li><strong><code>finally</code> always runs.</strong> All five traces print <code>"fin"</code>, whether the try body completed normally (case i) or was interrupted (ii–v).</li>
        <li><strong>Checked vs unchecked in signatures.</strong> <code>go()</code> declares <code>throws IOException</code> because <code>ReadErr</code>, <code>WriteErr</code>, and raw <code>IOException</code> are all checked. <code>RuntimeException</code> is unchecked — <code>go()</code> doesn't need to declare it, and <code>main</code> doesn't need to catch it unless it wants to.</li>
      </ol>

      <p><strong>A small gotcha in multi-catch</strong></p>
      <p>Inside a multi-catch clause, the exception variable is implicitly <strong>final</strong> (you cannot reassign it). That's because the runtime might have thrown any of the listed types, and reassigning to a different runtime type would confuse the compiler. Plain single-type catches don't have this restriction.</p>

      <p><strong>One architectural hint</strong></p>
      <p>Multi-catch is how Java 7+ eliminates the classic <em>"catch two exceptions that need identical handling"</em> boilerplate. Before Java 7 you'd either write two nearly identical catches or collapse them behind <code>catch (Exception e)</code> at the cost of overly broad catching — neither good. <code>catch (A | B)</code> is the clean answer.</p>
      <p>See <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ---------------- Q3 ---------------- */
  { n: "3", marks: 10, topic: "Find compile errors — final field + final-method hiding",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. abstract class Base {   final int id = 100;
02.     static int tag = 5;
03.     Base(int id) {
04.         System.out.println("B:" + this.id);
05.         this.id = id;
06.     }
07.     static final void fix() { System.out.println("fix"); }
08.     abstract void run();
09. }
10. class Child extends Base {   int id = 50;
11.     Child(int i) { super(i); this.id = i; }
12.     static void fix() { System.out.println("cfix"); }
13.     void run() { id++; tag++;
14.                  System.out.println("R:" + id + "," + tag); }
15. }
16. class App3 {
17.     public static void main(String[] args) {
18.         Child c = new Child(10);
19.         c.fix(); c.run();
20.         Base b = c; b.fix(); b.run();
21.     }
22. }</code></pre>`,
    solutionHtml: `
      <p><strong>Two compile errors</strong>, both on <em>declarations</em> in <code>Base</code>:</p>
      <ul class="pyq-errors">
        <li><strong>Line 1</strong> — <code>error: cannot assign a value to final variable id</code>.<br/>The constructor on line 5 writes <code>this.id = id</code>, but <code>id</code> was declared <code>final</code> on line 1.<br/><em>Fix (single-line edit to line 1):</em> remove <code>final</code> → <code>abstract class Base {   int id = 100;</code>.</li>
        <li><strong>Line 7</strong> — <code>error: cannot override the final method from Base</code>.<br/>Line 12 declares <code>static void fix()</code> in <code>Child</code>, which attempts to hide <code>Base.fix()</code>. Hiding a static method that is also <code>final</code> is forbidden — just like overriding a final instance method.<br/><em>Fix (single-line edit to line 7):</em> remove <code>final</code> → <code>static void fix() { System.out.println("fix"); }</code>.</li>
      </ul>
      <p>After both edits, the program compiles. <strong>Output:</strong></p>
      <div class="pyq-output">B:100
cfix
R:11,6
fix
R:12,7</div>`,
    explanationHtml: `
      <p><strong>Why line 5 needs line 1 to change (not the other way)</strong></p>
      <p>The rules say <em>"correct using line number — you cannot insert or delete a statement"</em>. Fixing line 5 alone would require removing the assignment — that's a deletion, disallowed. The only permitted fix is a <em>modification</em> on line 1 (remove the <code>final</code> modifier). After that, line 5's assignment becomes legal.</p>

      <p><strong>Why line 12 (Child.fix) is the symptom, not the cause</strong></p>
      <p>The compile error surfaces at line 12's declaration, but the cause is that <code>Base.fix</code> was declared <code>final</code>. Analogously, the fix is a single-line modification on line 7 (remove <code>final</code>). Deleting line 12 would also fix the error — but that's a deletion, disallowed.</p>

      <p><strong>Trace after the fix</strong></p>
      <ol>
        <li><code>new Child(10)</code>:
          <ul>
            <li><code>super(10)</code> → <code>Base(10)</code>. Base's initializer sets <code>this.id = 100</code> (<em>Base's</em> <code>id</code>, for this object). Prints <strong>"B:100"</strong>. Then <code>this.id = 10</code> sets Base's <code>id</code> slot to 10.</li>
            <li>Back in <code>Child(int)</code>: Child's initializer sets <code>this.id = 50</code> (<em>Child's</em> <code>id</code>, a separate slot because of the shadowing on line 10). Then body: <code>this.id = 10</code> — Child's <code>id</code> slot is now 10.</li>
            <li>Post-construction: Base's <code>id</code> = 10, Child's <code>id</code> = 10.</li>
          </ul>
        </li>
        <li><code>c.fix()</code> — <code>Child.fix()</code> is a static method that <em>hides</em> <code>Base.fix()</code>. Called via reference type <code>Child</code>, binds at compile time to <code>Child.fix()</code>. Prints <strong>"cfix"</strong>.</li>
        <li><code>c.run()</code> — <code>Child.run()</code> is an override. <code>id++</code> increments Child's <code>id</code> (10 → 11). <code>tag++</code> increments Base's static <code>tag</code> (5 → 6). Prints <strong>"R:11,6"</strong>.</li>
        <li><code>Base b = c; b.fix();</code> — reference type <code>Base</code>, so the static method binds to <code>Base.fix()</code>. Prints <strong>"fix"</strong>.</li>
        <li><code>b.run()</code> — dynamic dispatch finds <code>Child.run()</code>. <code>id++</code> → Child.id 11→12; <code>tag++</code> → tag 6→7. Prints <strong>"R:12,7"</strong>.</li>
      </ol>

      <p><strong>Three rules every inheritance hierarchy must respect</strong></p>
      <ul>
        <li><strong>Static methods are hidden, not overridden.</strong> Call-site binding uses the reference type. Which is why <code>c.fix()</code> → <code>cfix</code> but <code>b.fix()</code> → <code>fix</code>, even though the object is identical.</li>
        <li><strong><code>final</code> works on everything.</strong> On a field → cannot reassign. On an instance method → cannot override. On a static method → cannot hide. On a class → cannot extend.</li>
        <li><strong>Fields are not polymorphic.</strong> Child's <code>id = 50</code> is a separate slot from Base's <code>id = 100</code>. <code>c.run()</code> uses Child's <code>id</code> (because <code>id</code> unqualified inside Child resolves to Child's own field).</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a>.</p>`,
  },

  /* ---------------- Q3 OR ---------------- */
  { n: "3-OR", marks: 10, topic: "Chained static initialization across three classes (OR alternative)",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. class StaticChain {
02.     static int line = 0;
03.     static void p(String m) { System.out.println(line++ + ": " + m); }
04.     static class A {
05.         static int a = B.b + 1;
06.         static { p("A.init a=" + a); }
07.     }
08.     static class B {
09.         static int b = C.c + 10;
10.         static { p("B.init b=" + b); }
11.     }
12.     static class C {
13.         static int c = 100;
14.         static { p("C.init c=" + c); }
15.     }
16.     public static void main(String[] args) { p("main start");
17.         p("A.a = " + A.a);
18.         p("B.b = " + B.b);
19.         p("C.c = " + C.c);
20.     }
21. }</code></pre>`,
    solutionHtml: `
      <p><strong>No compile errors.</strong> Output:</p>
      <div class="pyq-output">0: main start
1: C.init c=100
2: B.init b=110
3: A.init a=111
4: A.a = 111
5: B.b = 110
6: C.c = 100</div>`,
    explanationHtml: `
      <p><strong>Classloader-init transitive cascade</strong></p>
      <ol>
        <li><code>StaticChain</code> is loaded (main method lives here). Its <code>static int line = 0</code> runs — <code>line</code> is 0.</li>
        <li>
          <code>main</code> begins. Prints <strong>"0: main start"</strong>.
        </li>
        <li>
          Line 17 is the first reference to <code>A</code>. The JVM must initialize <code>A</code> before reading <code>A.a</code>. Initializing <code>A</code> runs its field initializer <code>static int a = B.b + 1</code> — but evaluating the right side first requires <code>B</code> to be initialized.
        </li>
        <li>
          Initializing <code>B</code> runs <code>static int b = C.c + 10</code>, which requires <code>C</code> first.
        </li>
        <li>
          Initializing <code>C</code>: <code>static int c = 100</code> → c = 100. Its static block runs: <strong>"1: C.init c=100"</strong>. <code>C</code> is now initialized.
        </li>
        <li>
          Back to <code>B</code>: <code>b = 100 + 10 = 110</code>. Its static block runs: <strong>"2: B.init b=110"</strong>. <code>B</code> is now initialized.
        </li>
        <li>
          Back to <code>A</code>: <code>a = 110 + 1 = 111</code>. Its static block runs: <strong>"3: A.init a=111"</strong>. <code>A</code> is now initialized.
        </li>
        <li>
          Control returns to line 17's surrounding expression: <code>"A.a = " + A.a</code> = <code>"A.a = 111"</code>. Prints <strong>"4: A.a = 111"</strong>.
        </li>
        <li>
          Lines 18 and 19 touch <code>B</code> and <code>C</code>, which are already initialized. No further static blocks run. Print <strong>"5: B.b = 110"</strong> and <strong>"6: C.c = 100"</strong>.
        </li>
      </ol>

      <p><strong>The three JVM-initialization guarantees</strong></p>
      <ul>
        <li><strong>A class is initialized <em>once</em> per classloader</strong> — the JVM marks it as <em>"initialization started"</em> on first touch, then <em>"initialization finished"</em> when all statics complete. Concurrent access waits.</li>
        <li><strong>Initialization is <em>lazy</em></strong> — triggered only by active use (reading a non-compile-time-constant static, creating an instance, invoking a static method, etc.). Just declaring a variable of that type or importing it does <em>not</em> trigger init.</li>
        <li><strong>Declaration order matters for same-class statics</strong>, not cross-class. Within <code>StaticChain</code>, <code>line</code> initializes before <code>A</code>/<code>B</code>/<code>C</code> (declaration order) — which is why <code>p</code> works when the static blocks run. Across classes, init order is driven by reference dependencies.</li>
      </ul>

      <p><strong>Common student mistakes on this pattern</strong></p>
      <ul>
        <li>Assuming <code>A</code>, <code>B</code>, <code>C</code> initialize in declaration order (A, B, C). They don't — cross-class init order is driven entirely by <em>references</em>, not source position.</li>
        <li>Expecting the static block to run multiple times. Static blocks run <em>exactly once</em> per class (unless the class is unloaded and reloaded by a different classloader — rare).</li>
        <li>Confusing "class <em>loading</em>" with "class <em>initialization</em>". Loading just reads the bytecode; initialization runs the static initializers. A class can be loaded long before it is initialized.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=7">Chapter 7 — A Closer Look at Methods and Classes</a>.</p>`,
  },

  /* ---------------- Q4a ---------------- */
  { n: "4a", marks: 5, topic: "Instance initializer + super(int) ordering",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. class X {
02.     X()       { System.out.println("X-default"); }
03.     X(int n)  { System.out.println("X-" + n); }
04. }
05. class Y extends X {
06.     { System.out.println("Y-instance-init"); }
07.     Y()        { System.out.println("Y-default"); }
08.     Y(int n)   { super(n); System.out.println("Y-" + n); }
09. }
10. public class Test4a {
11.     public static void main(String[] args) {
12.         new Y();
13.         new Y(7);
14.     }
15. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">X-default
Y-instance-init
Y-default
X-7
Y-instance-init
Y-7</div>`,
    explanationHtml: `
      <p>Two separate <code>new Y(...)</code> calls, each running the full "super → instance-init → body" sequence.</p>

      <p><strong>Call 1: <code>new Y()</code></strong></p>
      <ol>
        <li>No explicit <code>super(...)</code> in <code>Y()</code>, so compiler inserts implicit <code>super()</code> → calls <code>X()</code>. Prints <strong>"X-default"</strong>.</li>
        <li>Y's instance initializer runs (every time an instance is created, after super returns): prints <strong>"Y-instance-init"</strong>.</li>
        <li>Y()'s body: prints <strong>"Y-default"</strong>.</li>
      </ol>

      <p><strong>Call 2: <code>new Y(7)</code></strong></p>
      <ol>
        <li>Explicit <code>super(7)</code> → calls <code>X(int)</code>. Prints <strong>"X-7"</strong>.</li>
        <li>Y's instance initializer runs again: prints <strong>"Y-instance-init"</strong>.</li>
        <li>Y(7)'s body: prints <strong>"Y-7"</strong>.</li>
      </ol>

      <p><strong>Two invariants worth committing to memory</strong></p>
      <ul>
        <li><strong>Construction order — always the same skeleton:</strong>
          <ol>
            <li>First statement of the constructor: <code>super(...)</code> or <code>this(...)</code>. Default is implicit <code>super()</code>.</li>
            <li>Parent-chain construction completes.</li>
            <li>Instance-field initializers and instance-initializer blocks run <em>in source order</em>.</li>
            <li>Constructor body runs.</li>
          </ol>
        </li>
        <li><strong>Instance init runs every time,</strong> even when multiple constructors exist. The compiler inlines the instance-initializer code into every constructor, right after the super/this call. That's why we see <code>"Y-instance-init"</code> printed twice — once per <code>new Y(...)</code>.</li>
      </ul>

      <p><strong>Two variants to test your understanding</strong></p>
      <ul>
        <li>If <code>Y(int n)</code> had replaced <code>super(n)</code> with <code>this()</code>, then calling <code>new Y(7)</code> would print <code>"X-default"</code> / <code>"Y-instance-init"</code> / <code>"Y-default"</code> / <code>"Y-7"</code> — the chain <code>Y(7) → Y() → X()</code>, and instance init runs <em>once</em> (not per constructor hop), specifically when the <code>Y()</code> version finishes its super call.</li>
        <li>If <code>X</code> had only <code>X(int n)</code> and no no-arg constructor, then <code>Y()</code>'s implicit <code>super()</code> would fail to compile — you'd be forced to write an explicit <code>super(someInt)</code>.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a> and <a href="../lectures/lecture.html?n=7">Chapter 7 — Methods and Classes</a> (initializer blocks).</p>`,
  },

  /* ---------------- Q4b ---------------- */
  { n: "4b", marks: 5, topic: "Resolving default-method conflicts with Interface.super",
    questionHtml: `
      <p>Write the output of the following Java program.</p>
<pre><code>01. interface P { default String hi() { return "P.hi"; } }
02. interface Q { default String hi() { return "Q.hi"; } }
03. public class PQ implements P, Q {
04.     @Override
05.     public String hi() { return P.super.hi() + "-" + Q.super.hi(); }
06.     public static void main(String[] args) {
07.         PQ x = new PQ();
08.         System.out.println(x.hi());
09.         P p = x; System.out.println(p.hi());
10.         Q q = x; System.out.println(q.hi());
11.     }
12. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">P.hi-Q.hi
P.hi-Q.hi
P.hi-Q.hi</div>`,
    explanationHtml: `
      <p><strong>The "diamond default" rule</strong></p>
      <p>A class that implements two interfaces which each provide a <code>default</code> method with the same signature <em>must</em> resolve the conflict by providing its own override. Without line 5's <code>hi()</code>, the compiler would reject <code>class PQ</code> with <em>"class PQ inherits unrelated defaults for hi() from types P and Q"</em>.</p>

      <p><strong><code>Interface.super.method()</code> syntax</strong></p>
      <p>Inside a concrete override, you can still reach the specific parent defaults via <code>InterfaceName.super.method()</code>. This lets <code>PQ.hi()</code> combine both:</p>
      <pre><code>return P.super.hi() + "-" + Q.super.hi();
       // "P.hi"        "-"    "Q.hi"
       // → "P.hi-Q.hi"</code></pre>

      <p><strong>All three calls reach <code>PQ.hi()</code></strong></p>
      <ul>
        <li><code>x.hi()</code> — reference type <code>PQ</code>, runtime <code>PQ</code>. Dispatches to <code>PQ.hi()</code>.</li>
        <li><code>p.hi()</code> — reference type <code>P</code>, runtime <code>PQ</code>. Dynamic dispatch climbs the class hierarchy of the actual object and finds <code>PQ.hi()</code>, which shadows the <code>P</code> default.</li>
        <li><code>q.hi()</code> — same pattern as <code>p</code>.</li>
      </ul>
      <p>Identical output three times.</p>

      <p><strong>Four rules default-methods introduce</strong></p>
      <ul>
        <li><strong>Default methods are inherited.</strong> A class that implements an interface with a default automatically has that default — unless it overrides.</li>
        <li><strong>Class wins over interface.</strong> If a class inherits a method from its <em>superclass</em> and a default from an <em>interface</em>, the superclass method wins — no ambiguity.</li>
        <li><strong>Two interfaces with the same signature is the only "wedge" case.</strong> The implementing class must override to resolve. <code>Interface.super.method()</code> lets you delegate to one or both parents.</li>
        <li><strong>Override-only-abstract-ify is also allowed.</strong> <code>class PQ implements P, Q { @Override public abstract String hi(); }</code> would leave <code>hi()</code> abstract, forcing <code>PQ</code> to be <code>abstract</code> too. Sometimes that's the cleanest answer.</li>
      </ul>

      <p><strong>A tempting wrong answer</strong></p>
      <p>Writing <code>public String hi() { return super.hi(); }</code> inside <code>PQ</code>. There is no unqualified <code>super.hi()</code> that means "one of the parent interfaces" — <code>super</code> alone refers to the <em>class</em> super, which is <code>Object</code>, and <code>Object</code> has no <code>hi()</code>. Compile error.</p>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  /* ---------------- Q5a ---------------- */
  { n: "5a", marks: 5, topic: "Repeatable annotations",
    questionHtml: `
      <p>Consider the following class <strong>RepExam</strong>, and its main method.</p>
<pre><code>01. class RepExam {
02.     public static void main(String[] args) throws NoSuchMethodException {
03.         Tag[] tags = Delta.class.getAnnotationsByType(Tag.class);
04.         System.out.println("All Tags on Delta:");
05.         for (Tag t : tags) System.out.println(t);
06.         tags = Delta.class.getMethod("m").getAnnotationsByType(Tag.class);
07.         System.out.println("All Tags on m:");
08.         for (Tag t : tags) System.out.println(t);
09.     }
10. }</code></pre>
      <p>Now write the annotations <strong>Tag</strong> and <strong>Tags</strong> and the class <strong>Delta</strong> (with method <code>m</code>) in such a way that if we run <code>main</code> in <code>RepExam</code> the output should look like this:</p>
      <div class="pyq-output">All Tags on Delta:
@Tag(name="class", value=10)
@Tag(name="info", value=20)
All Tags on m:
@Tag(name="method", value=30)</div>`,
    solutionHtml: `
<pre><code>import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Repeatable(Tags.class)
@interface Tag { String name(); int value(); }

@Retention(RetentionPolicy.RUNTIME)
@interface Tags { Tag[] value(); }

@Tag(name = "class", value = 10)
@Tag(name = "info",  value = 20)
class Delta {
    @Tag(name = "method", value = 30)
    public void m() { }
}</code></pre>`,
    explanationHtml: `
      <p><strong>How the <code>@Repeatable</code> mechanism works</strong></p>
      <p>Before Java 8, you could not apply the same annotation twice to a target. The <code>@Repeatable</code> meta-annotation fixes that by introducing a <em>container annotation</em>:</p>
      <ol>
        <li>Declare a normal annotation <code>Tag</code> and mark it <code>@Repeatable(Tags.class)</code>.</li>
        <li>Declare a container annotation <code>Tags</code> whose <em>only</em> element is <code>Tag[] value()</code>. The element name <strong>must</strong> be <code>value</code> (the machinery is hard-coded to that name).</li>
        <li>Apply <code>@Tag(…)</code> multiple times at the use site. The compiler silently wraps them into a single <code>@Tags({…})</code>.</li>
        <li>At runtime, call <code>getAnnotationsByType(Tag.class)</code> — the JDK unwraps the container and returns the individual <code>Tag</code> instances in source order. <code>getAnnotations()</code>, by contrast, would return the single <code>Tags</code> container.</li>
      </ol>

      <p><strong>Five mandatory constraints</strong></p>
      <ul>
        <li><strong>Both annotations have <code>@Retention(RUNTIME)</code>.</strong> Otherwise they're discarded and the output would be empty.</li>
        <li><strong><code>@Repeatable(Tags.class)</code> on <code>Tag</code>.</strong> Without it, the compiler rejects two <code>@Tag</code>s on the same element with <em>"Duplicate annotation of non-repeatable type Tag"</em>.</li>
        <li><strong><code>Tags</code> has exactly one element named <code>value</code> of type <code>Tag[]</code>.</strong> The containing-annotation contract is rigid: other element names fail.</li>
        <li><strong>Element names <code>name</code> and <code>value</code> match the output.</strong> <code>Annotation.toString()</code> prints each element using its declared name.</li>
        <li><strong>Declaration order preserved.</strong> The two <code>@Tag</code>s on <code>Delta</code> must be declared in the same order as the expected output (class, then info).</li>
      </ul>

      <p><strong>The <code>getAnnotationsByType</code> vs <code>getAnnotations</code> distinction</strong></p>
      <ul>
        <li><code>getAnnotations()</code> returns the annotations <em>as declared in bytecode</em> — for a repeatable-wrapped element, that's one <code>Tags</code>.</li>
        <li><code>getAnnotationsByType(Tag.class)</code> <em>unwraps</em> the container and returns individual <code>Tag</code>s.</li>
        <li>Also worth knowing: <code>getDeclaredAnnotations()</code> is the same as <code>getAnnotations()</code> but excludes inherited ones (no effect here because classes don't inherit annotations unless <code>@Inherited</code>).</li>
      </ul>

      <p><strong>Three traps on repeatable-annotation questions</strong></p>
      <ul>
        <li><strong>Naming the container element something other than <code>value</code>.</strong> JLS §9.6.3 requires exactly this name. The compile error is obscure: <em>"containing annotation type must declare an element named value of type Tag[]"</em>.</li>
        <li><strong>Forgetting <code>@Retention(RUNTIME)</code> on the container.</strong> Both the repeatable and its container need matching retention. If the container is <code>CLASS</code>-retention, the array is discarded at runtime.</li>
        <li><strong>Expecting <code>getAnnotations()</code> to return an array of <code>Tag</code>s directly.</strong> It returns <code>Tags</code> instead. Always use <code>getAnnotationsByType</code> for repeatables.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, and Annotations</a>.</p>`,
  },

  /* ---------------- Q5b ---------------- */
  { n: "5b", marks: 5, topic: "String concatenation + char arithmetic",
    questionHtml: `
      <p>Check the following Java program carefully. Write the output for each <code>println</code>, and explain each result.</p>
<pre><code>01. class StrExam {
02.     public static void main(String[] args) {
03.         System.out.println(1 + 2 + "x" + 3 + 4);
04.         System.out.println("x" + 1 + 2);
05.         System.out.println('a' + 1);
06.         System.out.println('a' + "");
07.         System.out.println("val=" + 1 + 2 * 3);
08.         System.out.println(1 + 2 + "+" + (3 + 4));
09.     }
10. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output (six lines):</strong></p>
      <div class="pyq-output">3x34
x12
98
a
val=16
3+7</div>`,
    explanationHtml: `
      <p>Every <code>+</code> with at least one <code>String</code> operand becomes <em>string concatenation</em>. The <code>+</code> operator is left-associative, so expressions evaluate strictly left-to-right. <code>*</code> binds tighter than <code>+</code>, which matters on line 7.</p>

      <p><strong>Line 3: <code>1 + 2 + "x" + 3 + 4</code></strong></p>
      <ol>
        <li><code>1 + 2</code> — both <code>int</code>, arithmetic → <code>3</code>.</li>
        <li><code>3 + "x"</code> — now a <code>String</code> is involved, so concatenation → <code>"3x"</code>.</li>
        <li><code>"3x" + 3</code> → <code>"3x3"</code>.</li>
        <li><code>"3x3" + 4</code> → <code>"3x34"</code>.</li>
      </ol>

      <p><strong>Line 4: <code>"x" + 1 + 2</code></strong> — string from the start, so <code>"x" + 1 = "x1"</code>, then <code>"x1" + 2 = "x12"</code>.</p>

      <p><strong>Line 5: <code>'a' + 1</code></strong> — no <code>String</code> operand, so numeric addition. <code>char</code> is widened to <code>int</code>: <code>'a'</code> = 97. 97 + 1 = 98. Prints <strong>98</strong>, not <strong>"a1"</strong>. This is a favourite exam trap.</p>

      <p><strong>Line 6: <code>'a' + ""</code></strong> — empty string forces string concatenation, so <code>'a'</code> is converted to the one-character string <code>"a"</code>. Prints <strong>a</strong>.</p>

      <p><strong>Line 7: <code>"val=" + 1 + 2 * 3</code></strong> — precedence: <code>*</code> evaluates first, so <code>2 * 3 = 6</code>. Then left-to-right: <code>"val=" + 1 = "val=1"</code>, then <code>"val=1" + 6 = "val=16"</code>. Prints <strong>val=16</strong>.</p>

      <p><strong>Line 8: <code>1 + 2 + "+" + (3 + 4)</code></strong> — parentheses force <code>(3 + 4)</code> to evaluate as <code>7</code> first. Then left-to-right: <code>1 + 2 = 3</code>; <code>3 + "+" = "3+"</code>; <code>"3+" + 7 = "3+7"</code>. Prints <strong>3+7</strong>.</p>

      <p><strong>Three rules to remember</strong></p>
      <ul>
        <li><strong>Left-to-right evaluation for <code>+</code></strong> — a single <code>String</code> operand flips everything to the right of it into concatenation, but anything to the <em>left</em> of the first <code>String</code> is still arithmetic.</li>
        <li><strong><code>char + int</code> is arithmetic, not string.</strong> <code>char</code> widens to <code>int</code>. Use <code>"" + ch</code> or <code>Character.toString(ch)</code> or <code>String.valueOf(ch)</code> to coerce into a one-character string.</li>
        <li><strong>Parentheses change evaluation order, not precedence rules.</strong> <code>(3 + 4)</code> on line 8 evaluates as integer-add because both operands are <code>int</code>; the result 7 is then concatenated because of the outer <code>String</code>.</li>
      </ul>

      <p><strong>One bonus trap</strong></p>
      <p><code>System.out.println(2 + 3 + "=" + 2 + 3)</code> prints <code>"5=23"</code> — not <code>"5=5"</code>. Students frequently expect the second <code>2 + 3</code> to be added as numbers, but once the string has appeared, every subsequent <code>+</code> concatenates.</p>
      <p>See <a href="../lectures/lecture.html?n=4">Chapter 4 — Operators</a> and <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types</a>.</p>`,
  },

  /* ---------------- Q6 ---------------- */
  { n: "6", marks: 10, topic: "Write abstract class Shape — polymorphic describe()",
    questionHtml: `
<pre><code>01. abstract class Shape {   /* to be written */   }
02. class Triangle extends Shape {
03.     private double base, height;
04.     public Triangle(double b, double h)
05.     { super("Triangle"); this.base = b; this.height = h; }
06.     public double area() { return 0.5 * base * height; }
07. }
08. class App6 {   static int line = 0;
09.     static void p(String m) { System.out.println(line++ + ": " + m); }
10.     public static void main(String[] args) {
11.         Triangle t = new Triangle(4, 6);
12.         p(t.describe());
13.         p("area = " + t.area());
14.         Shape s = t; p(s.describe());
15.         p("name = " + s.getName());
16.     }
17. }</code></pre>
      <p>Write the abstract class <strong>Shape</strong> (with only private instance variables) so that if we run <code>App6</code> it gives the following output:</p>
      <div class="pyq-output">0: A Triangle with area 12.0
1: area = 12.0
2: A Triangle with area 12.0
3: name = Triangle</div>`,
    solutionHtml: `
<pre><code>abstract class Shape {
    private String name;

    public Shape(String name) { this.name = name; }

    public String getName()          { return name; }
    public abstract double area();
    public String describe()
    { return "A " + name + " with area " + area(); }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Five ingredients the spec forces</strong></p>
      <ol>
        <li><strong>Abstract class</strong> — required because <code>Shape</code> itself should not be instantiable, and because <code>area()</code> has no concrete implementation at the Shape level.</li>
        <li><strong>Constructor <code>Shape(String name)</code></strong> — <code>Triangle</code> (line 5) calls <code>super("Triangle")</code>, which only works if <code>Shape</code> provides this constructor.</li>
        <li><strong>Private name field + public getter</strong> — spec demands "only private instance variables". <code>getName()</code> is public because line 15 calls <code>s.getName()</code>.</li>
        <li><strong>Abstract <code>double area()</code></strong> — Triangle declares <code>public double area()</code>, which means its parent declares (at minimum) an abstract version with the same signature.</li>
        <li><strong>Concrete <code>describe()</code> that calls <code>area()</code></strong> — the output "A Triangle with area 12.0" can only come from a Shape-level string-assembly method. Since it runs the same way for every subclass, it belongs in <code>Shape</code>, and it invokes the abstract <code>area()</code> which dispatches polymorphically to <code>Triangle.area()</code>.</li>
      </ol>

      <p><strong>Trace verification</strong></p>
      <ul>
        <li>Line 11: <code>new Triangle(4, 6)</code> → <code>super("Triangle")</code> sets <code>name</code>; instance fields <code>base = 4, height = 6</code>.</li>
        <li>Line 12: <code>t.describe()</code> → <code>"A " + "Triangle" + " with area " + t.area()</code>. <code>t.area()</code> = 0.5 × 4 × 6 = 12.0 → <code>"A Triangle with area 12.0"</code> → <code>0: …</code>.</li>
        <li>Line 13: <code>t.area()</code> = 12.0 → <code>1: area = 12.0</code>.</li>
        <li>Line 14: <code>Shape s = t; s.describe()</code> — dynamic dispatch reaches the same <code>Shape.describe()</code>, which in turn dispatches <code>area()</code> to <code>Triangle.area()</code>. Identical output, line <code>2</code>.</li>
        <li>Line 15: <code>s.getName()</code> = <code>"Triangle"</code> → <code>3: name = Triangle</code>.</li>
      </ul>

      <p><strong>Why an abstract class works here and an interface alone would not</strong></p>
      <p>Interfaces can hold a concrete <code>describe()</code> as a <em>default method</em> — but they cannot hold <em>state</em> (the <code>name</code> field). The spec requires a private instance variable storing the shape's name, which forces an abstract class. If <code>Shape</code> had been an interface, Triangle would need to store its own <code>name</code> and return it from an interface-mandated <code>getName()</code> method — more boilerplate for each subclass.</p>

      <p><strong>Two tempting wrong answers</strong></p>
      <ul>
        <li>Making <code>describe()</code> abstract too. Legal, but then Triangle would have to implement it — and since the spec says only Triangle has <code>area()</code> added to it, there is no Triangle-level <code>describe()</code>.</li>
        <li>Protecting the <code>name</code> field so Triangle can read it directly. Forbidden — spec says <em>only private</em>. A public getter is the contract.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a> (abstract classes).</p>`,
  },

  /* ---------------- Q6 OR ---------------- */
  { n: "6-OR", marks: 10, topic: "Generic interface Box<T> + bounded NumBox<T extends Number>",
    questionHtml: `
      <p>Consider the following class <strong>App6OR</strong>, that uses a generic interface <code>Box&lt;T&gt;</code> and a bounded class <code>NumBox&lt;T extends Number&gt;</code>. You cannot change the App6OR class.</p>
<pre><code>01. interface Box&lt;T&gt; {   /* to be written */   }
02. class NumBox&lt;T extends Number&gt; implements Box&lt;T&gt; {
03.     private T val;
04.     public NumBox(T v) { this.val = v; }
05.     public T get() { return val; }
06.     public double asDouble() { return val.doubleValue(); }
07. }
08. class App6OR { static int line = 0;
09.     static void p(String m) { System.out.println(line++ + ": " + m); }
10.     public static void main(String[] args) {
11.         NumBox&lt;Integer&gt; bi = new NumBox&lt;&gt;(42);
12.         p("int: " + bi.get());
13.         NumBox&lt;Double&gt; bd = new NumBox&lt;&gt;(3.5);
14.         p("dbl: " + bd.asDouble());
15.         Box&lt;Integer&gt; b = bi;
16.         p("box: " + b.get());
17.         p("sum: " + (bi.get() + bd.get()));
18.     }
19. }</code></pre>
      <p>Now write the Java interface <strong>Box</strong> so that if we run <code>App6OR</code> it gives the following output:</p>
      <div class="pyq-output">0: int: 42
1: dbl: 3.5
2: box: 42
3: sum: 45.5</div>`,
    solutionHtml: `
<pre><code>interface Box&lt;T&gt; {
    T get();
}</code></pre>`,
    explanationHtml: `
      <p><strong>The minimum contract <code>Box&lt;T&gt;</code> must expose</strong></p>
      <p>Line 15 of <code>App6OR</code> does <code>Box&lt;Integer&gt; b = bi;</code> and line 16 calls <code>b.get()</code>. That is the only method called through the <code>Box</code> reference. So <code>Box</code> only needs to declare <code>T get()</code>. <code>NumBox</code>'s <code>asDouble()</code> is called via a <code>NumBox</code> reference (line 14), not a <code>Box</code> reference, so it stays on <code>NumBox</code>.</p>

      <p><strong>Why the bounded type parameter on <code>NumBox</code> matters</strong></p>
      <p><code>NumBox</code>'s <code>asDouble()</code> invokes <code>val.doubleValue()</code>. That method only exists on <code>Number</code> and its subtypes. The declaration <code>class NumBox&lt;T extends Number&gt;</code> constrains <code>T</code> so the compiler knows <code>val</code> always has <code>doubleValue()</code>. If the bound were missing, you'd need an explicit cast inside <code>asDouble()</code>, defeating the point of the generic type.</p>

      <p><strong>Trace verification</strong></p>
      <ul>
        <li>Line 11–12: <code>bi</code> holds <code>Integer 42</code>. <code>bi.get()</code> returns the <code>Integer</code>; string concat calls <code>Integer.toString()</code> → <code>"42"</code> → <code>0: int: 42</code>.</li>
        <li>Line 13–14: <code>bd</code> holds <code>Double 3.5</code>. <code>bd.asDouble()</code> → 3.5 → <code>1: dbl: 3.5</code>.</li>
        <li>Line 15–16: <code>Box&lt;Integer&gt; b = bi</code> is a valid subtype assignment because <code>NumBox&lt;Integer&gt;</code> implements <code>Box&lt;Integer&gt;</code>. <code>b.get()</code> returns the same <code>Integer 42</code> → <code>2: box: 42</code>.</li>
        <li>Line 17: <code>bi.get() + bd.get()</code>. <code>bi.get()</code> = <code>Integer 42</code>, <code>bd.get()</code> = <code>Double 3.5</code>. For the <code>+</code> operator, both operands are unboxed → <code>int 42</code> and <code>double 3.5</code>. Binary numeric promotion widens <code>int → double</code> → <code>42.0 + 3.5 = 45.5</code>. Concatenation formats → <code>3: sum: 45.5</code>.</li>
      </ul>

      <p><strong>Four rules this question tests in passing</strong></p>
      <ul>
        <li><strong>Generic types are invariant.</strong> <code>Box&lt;Integer&gt;</code> is NOT a subtype of <code>Box&lt;Number&gt;</code> even though <code>Integer</code> is a subtype of <code>Number</code>. Use bounded wildcards (<code>Box&lt;? extends Number&gt;</code>) if you want read-covariance.</li>
        <li><strong>Type erasure.</strong> At runtime, <code>Box&lt;Integer&gt;</code> and <code>Box&lt;Double&gt;</code> are the same raw type <code>Box</code>. You can't do <code>new T()</code> or <code>new T[size]</code> because the type parameter is erased.</li>
        <li><strong>The diamond <code>&lt;&gt;</code> (since Java 7)</strong> — <code>new NumBox&lt;&gt;(42)</code> works because the compiler infers <code>Integer</code> from the <code>NumBox&lt;Integer&gt;</code> on the left side.</li>
        <li><strong>Wrapper arithmetic triggers autounboxing.</strong> <code>Integer + Double</code> unboxes both, then widens before adding — never concatenates, because neither is a <code>String</code>.</li>
      </ul>

      <p><strong>Three things NOT to put in Box</strong></p>
      <ul>
        <li>A method that returns <code>double</code> (e.g. <code>double asDouble()</code>). <code>App6OR</code> never calls <code>b.asDouble()</code> — the call goes through a <code>NumBox</code> reference on line 14.</li>
        <li>An abstract class instead of an interface. Works semantically, but then <code>NumBox</code>'s <code>extends</code> clause breaks (<code>NumBox extends Box</code> + <code>NumBox</code> already must be free to extend <code>Number</code>-based bound for <code>T</code> — still OK for Box alone, but interfaces are more idiomatic for single-method contracts).</li>
        <li>A bound on <code>Box</code>'s <code>T</code>. The interface wants to be usable with any type; <code>NumBox</code> is the one that restricts <code>T extends Number</code>. Adding that bound to <code>Box</code> too would be redundant and over-constraining.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=14">Chapter 14 — Generics</a>.</p>`,
  },

  ],
};

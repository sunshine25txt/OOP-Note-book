/* =============================================================
   Practice Set 1 — Mock paper in the style of 22.pdf
   Course: CSE 06132133 — Object Oriented Programming Language
   NOT a real past paper. Full 60-mark exam layout mirroring the
   Jun-2024 Final's Group A / Group B structure (with Q3 and Q6
   offering OR alternatives).

   Every question now has a worked solution + "Why" panel.
   ============================================================= */

window.PYQ = {
  id:    "practice-1",
  year:  "2025",
  label: "Practice Set 1 · Style of 22.pdf",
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
        i) <code>0b10_1_01</code>,
        ii) <code>05e-2</code>,
        iii) <code>99.99_D</code>,
        iv) <code>'\\u00C1'</code>,
        v) <code>0x0.ap-3_2</code></p>
      <p><strong>Identifiers:</strong>
        vi) <code>$amount</code>,
        vii) <code>for</code>,
        viii) <code>2sum</code>,
        ix) <code>_</code>,
        x) <code>do_it</code></p>`,
    solutionHtml: `
      <p><strong>Literals</strong></p>
      <ul>
        <li>i) <code>0b10_1_01</code> — <strong>Valid</strong>. Binary integer literal. The <code>0b</code> prefix allows digits 0 and 1 only, and underscores are legal <em>between</em> digits. Value: <code>0b1010101</code> = 85.</li>
        <li>ii) <code>05e-2</code> — <strong>Valid</strong>. Decimal floating-point literal (the <code>e-2</code> exponent marks it as a <code>double</code>). The leading <code>0</code> is just a digit — <em>octal applies to integer literals only</em>. Value: 5 × 10⁻² = 0.05.</li>
        <li>iii) <code>99.99_D</code> — <strong>Invalid</strong>. JLS §3.10.2 forbids an underscore adjacent to a type suffix (<code>F</code>, <code>D</code>, <code>L</code>). The underscore must sit strictly between two digits.</li>
        <li>iv) <code>'\\u00C1'</code> — <strong>Valid</strong>. Unicode escape inside a <code>char</code> literal. <code>U+00C1</code> is "Á" (Latin Capital A with acute). All four hex digits present — valid <code>\\uXXXX</code> form.</li>
        <li>v) <code>0x0.ap-3_2</code> — <strong>Valid</strong>. Hexadecimal floating-point literal. Mantissa <code>0x0.a</code> (= 10/16 = 0.625), binary exponent <code>p-32</code>. The underscore sits between two exponent digits (<code>3</code> and <code>2</code>) — allowed.</li>
      </ul>
      <p><strong>Identifiers</strong></p>
      <ul>
        <li>vi) <code>$amount</code> — <strong>Valid</strong>. <code>$</code> is a legal starting character (alongside letters and <code>_</code>).</li>
        <li>vii) <code>for</code> — <strong>Invalid</strong>. Reserved keyword (the loop header).</li>
        <li>viii) <code>2sum</code> — <strong>Invalid</strong>. Identifiers cannot begin with a digit.</li>
        <li>ix) <code>_</code> — <strong>Invalid</strong>. A bare single underscore has been a reserved identifier since Java 9 (reserved for future use). <code>_x</code> or <code>_</code>-containing names remain legal.</li>
        <li>x) <code>do_it</code> — <strong>Valid</strong>. Letter start, rest is letters/digits/underscores. Not a keyword (<code>do</code> is, but <code>do_it</code> is one identifier, not the keyword followed by <code>_it</code>).</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Watch-outs students miss on this question</strong></p>
      <ul>
        <li><strong>Underscore rules.</strong> Legal only <em>between two digits</em>. Illegal: before/after the literal, adjacent to <code>.</code>, adjacent to type suffix (<code>F/D/L</code>), adjacent to prefix (<code>0x</code>/<code>0b</code>), adjacent to the <code>e</code>/<code>p</code> exponent marker (adjacent to the sign is likewise illegal).</li>
        <li><strong>Hex float literals.</strong> A hex float <em>requires</em> the binary exponent <code>p</code>/<code>P</code>. Without it, <code>0x0.a</code> alone would be a syntax error. The exponent is in binary (powers of 2), not decimal.</li>
        <li><strong>Octal vs leading-zero.</strong> <code>05</code> alone = octal integer 5. <code>05e-2</code> = <em>decimal</em> float (any <code>e</code>/<code>.</code> forces floating-point parsing). Students often misread the leading 0.</li>
        <li><strong>The lone <code>_</code> trap.</strong> Since Java 9, <code>_</code> by itself is reserved and produces a compile error — but <code>_i</code>, <code>_</code> embedded in longer names, and multi-underscore names still work. Only the standalone underscore is banned.</li>
        <li><strong>Reserved vs contextual keywords.</strong> True reserved keywords (<code>for</code>, <code>catch</code>, <code>class</code>, …) are always forbidden as identifiers. Contextual keywords (<code>var</code>, <code>yield</code>, <code>record</code>, <code>sealed</code>, <code>permits</code>) <em>are</em> legal identifiers outside their special grammar slots.</li>
        <li><strong>Keyword case-sensitivity.</strong> <code>for</code> (lowercase) is reserved; <code>For</code> (capital) would be a valid identifier. Java keyword matching is case-sensitive.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types, Variables, and Arrays</a>.</p>`,
  },

  /* ---------------- Q1b ---------------- */
  { n: "1b", marks: 5, topic: "Mixed static + instance dispatch",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. class P {
02.     public void hi()         { System.out.println("P.hi"); }
03.     public static void bye() { System.out.println("P.bye"); }
04. }
05. class Q extends P {
06.     public void hi()         { System.out.println("Q.hi"); }
07.     public static void bye() { System.out.println("Q.bye"); }
08. }
09. public class Run {
10.     public static void main(String[] args) {
11.         P r = new Q();
12.         r.hi();
13.         r.bye();
14.     }
15. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">Q.hi
P.bye</div>`,
    explanationHtml: `
      <p>Two different dispatch rules run back-to-back on the same reference, giving the telltale mismatch.</p>
      <ol>
        <li><strong><code>r.hi()</code> — instance method → <em>dynamic</em> dispatch.</strong> <code>hi()</code> is virtual; the JVM looks at the runtime object (a <code>Q</code>) and calls <code>Q.hi()</code>. The declared reference type (<code>P</code>) is irrelevant. Prints <code>Q.hi</code>.</li>
        <li><strong><code>r.bye()</code> — static method → <em>static binding by reference type</em>.</strong> <code>bye()</code> is <code>static</code>. The compiler resolves the call at compile time using the <em>declared</em> type of <code>r</code> (which is <code>P</code>), not the runtime object. Prints <code>P.bye</code>.</li>
      </ol>
      <p><strong>Method hiding ≠ method overriding.</strong> <code>Q.bye()</code> <em>hides</em> <code>P.bye()</code> — it does not override it. You prove this by asking: "does polymorphism apply?" For <code>hi()</code> yes, for <code>bye()</code> no. Modern compilers emit a warning on <code>r.bye()</code>: <em>"The static method bye() from type P should be accessed in a static way"</em> — i.e. write <code>P.bye()</code> instead of <code>r.bye()</code>.</p>

      <p><strong>Two closely-related exam traps</strong></p>
      <ul>
        <li>If you tried to make <code>Q.bye()</code> <em>instance</em> (dropping <code>static</code>) while <code>P.bye()</code> stayed static — <strong>compile error</strong>. An instance method in a subclass cannot override (or hide) a static method in the parent; the modifiers must match.</li>
        <li>Removing <code>static</code> from both would make the output <code>Q.hi / Q.bye</code> (both dynamic-dispatched).</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a>.</p>`,
  },

  /* ---------------- Q2 ---------------- */
  { n: "2", marks: 10, topic: "Exception handling — four command-line traces",
    questionHtml: `
<pre><code>01. class FileGone extends Exception
02.     { FileGone() { super("File Missing!"); } }
03. public class PracticeExc {
04.     public static void run() throws FileGone { throw new FileGone(); }
05.     public static void run(int k) {
06.         try { System.out.println("k = " + k); return; }
07.         finally { System.out.println("Cleanup"); }
08.     }
09.     public static void main(String arg[]) { int e = arg.length;
10.         System.out.println("Args: " + e);
11.         if (e == 0) e = 50 / e;
12.         try { if (e == 1) run(e);
13.             try { if (e == 2) { int x[] = new int[2]; x[5] = 7; }
14.                 else if (e == 3) run(); else e = e + 0;
15.             } catch (NullPointerException ex) {
16.                 System.out.println("Null found!");
17.             } finally { System.out.println("Inner done"); }
18.         } catch (ArithmeticException ex) {
19.             System.out.println("Math problem");
20.         } catch (Exception ex) { System.out.println("Outer: " + ex); }
21.         finally { System.out.println("Outer done"); }
22.         System.out.println("END");
23.     }
24. }</code></pre>
      <p>Write the output for each command:</p>
      <p>i) <code>java PracticeExc</code><br/>
         ii) <code>java PracticeExc A</code><br/>
         iii) <code>java PracticeExc A B</code><br/>
         iv) <code>java PracticeExc A B C</code></p>`,
    solutionHtml: `
      <p><strong>i) <code>java PracticeExc</code> &nbsp;(e = 0)</strong></p>
      <div class="pyq-output">Args: 0
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at PracticeExc.main(PracticeExc.java:11)</div>
      <p><em>Why:</em> <code>50 / 0</code> runs on line 11, <strong>before</strong> the outer try begins. Nothing catches it. Neither the inner nor the outer <code>finally</code> belongs to a try that had started, so neither runs. <code>"END"</code> never prints.</p>

      <p><strong>ii) <code>java PracticeExc A</code> &nbsp;(e = 1)</strong></p>
      <div class="pyq-output">Args: 1
k = 1
Cleanup
Inner done
Outer done
END</div>
      <p><em>Why:</em> Outer try starts. <code>if (e == 1) run(e)</code> calls <code>run(int)</code>: prints <code>"k = 1"</code>, schedules <code>return</code>, then the inner <code>finally</code> of <code>run(int)</code> prints <code>"Cleanup"</code> — <strong>finally always runs, even on <code>return</code></strong>. Back in <code>main</code>, inner try runs the <code>else e = e + 0</code> branch (harmless), inner finally prints <code>"Inner done"</code>, outer finally prints <code>"Outer done"</code>, then <code>"END"</code>.</p>

      <p><strong>iii) <code>java PracticeExc A B</code> &nbsp;(e = 2)</strong></p>
      <div class="pyq-output">Args: 2
Inner done
Outer: java.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 2
Outer done
END</div>
      <p><em>Why:</em> <code>x[5] = 7</code> on an array of length 2 throws <code>ArrayIndexOutOfBoundsException</code>. Inner catch is <code>NullPointerException</code> — no match. Inner <code>finally</code> still runs (<code>"Inner done"</code>). Propagates: outer <code>catch (ArithmeticException)</code> no match; outer <code>catch (Exception)</code> matches. <code>ex.toString()</code> is <code>"java.lang.ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 2"</code>, prepended with <code>"Outer: "</code>.</p>

      <p><strong>iv) <code>java PracticeExc A B C</code> &nbsp;(e = 3)</strong></p>
      <div class="pyq-output">Args: 3
Inner done
Outer: FileGone: File Missing!
Outer done
END</div>
      <p><em>Why:</em> <code>run()</code> (no-arg overload) throws checked <code>FileGone</code>. Inner <code>catch (NullPointerException)</code> no match. Inner <code>finally</code> runs. Propagates: outer <code>ArithmeticException</code> no match; outer <code>Exception</code> matches. <code>new FileGone().toString()</code> = <code>"FileGone: File Missing!"</code> (default-package class, so no package prefix).</p>`,
    explanationHtml: `
      <p><strong>Four things this question is testing</strong></p>
      <ol>
        <li><strong>Where the exception originates.</strong> Case (i)'s <code>50/0</code> sits <em>outside</em> every try, so no <code>finally</code> in <code>main</code> runs. Contrast with case (iii) where the out-of-bounds is inside the inner try — inner finally runs before the exception propagates.</li>
        <li><strong><code>finally</code> always runs</strong> when its <code>try</code> started — even on <code>return</code> (case ii inside <code>run(int)</code>), and even while an exception is propagating through (cases iii and iv, both inner finally prints).</li>
        <li><strong>Method overload resolution.</strong> <code>run()</code> and <code>run(int)</code> are distinct methods. Case (ii) calls <code>run(int)</code>; case (iv) calls <code>run()</code>. Only the no-arg overload throws a checked exception — so <code>main</code> compiles because outer <code>catch (Exception)</code> handles any <code>FileGone</code> escaping from the inner try.</li>
        <li><strong><code>Throwable.toString()</code></strong> = <code>fullClassName + ": " + message</code>. Built-in exceptions print with their <code>java.lang.*</code> prefix; a default-package custom exception (<code>FileGone</code>) has no prefix.</li>
      </ol>
      <p><strong>Two extra traps worth knowing</strong></p>
      <ul>
        <li><strong>Catch order = first match wins.</strong> In case (iv) the outer <code>ArithmeticException</code> catch is declared before <code>Exception</code>, which is fine (unrelated hierarchy). Reversing them — <code>catch (Exception)</code> first — would be a compile error ("exception has already been caught"), because the later <code>ArithmeticException</code> catch would be unreachable.</li>
        <li><strong>Checked exception compile rule.</strong> <code>run()</code> at line 14 throws checked <code>FileGone</code>. The <em>inner</em> catch (NPE) does not handle it, but the <em>outer</em> <code>catch (Exception)</code> does — that's enough for the compiler. Any enclosing catch that matches satisfies the "handle or declare" rule.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ---------------- Q3 ---------------- */
  { n: "3", marks: 10, topic: "RingExam — find compile errors then trace",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. abstract class Shape {   int x = 70;
02.     Shape(int x) {
03.         System.out.println("Shape: x = " + this.x);
04.         this.x = x;
05.     }
06.     void sx() { System.out.println("SX: " + x); }
07.     abstract void z();
08. }
09. class Ring extends Shape {   int y = 20;
10.     Ring(int x, int y) {   super(x); this.y = y;
11.         System.out.println("Ring: y = " + y+++ " " + x);
12.     }
13.     void z() { x++; System.out.println("RZ: " + x + " " + y); }
14.     class Dot extends Shape {   int x = 10, z = 5;
15.         Dot(int x, int z) {   super(x); this.z = z;
16.             System.out.println("Dot: y = " + y + " " + z);
17.         }
18.         void z() { x--; System.out.println("DZ: " + x + " " + ++z); }
19. }}
20. class RingExam {
21.     public static void main(String args[]) {
22.         Ring r = new Ring(8, 3);  r.x = 40; r.z();
23.         Ring.Dot d = r.new Dot(6, 2); d.sx(); d.z();
24.         Shape s = d;  s.z(); s.sx(); s.x = 99; d.z();
25.     }
26. }</code></pre>`,
    solutionHtml: `
      <p><strong>No compile errors.</strong> Every line is legal Java:</p>
      <ul>
        <li>Abstract class <code>Shape</code> may declare a constructor.</li>
        <li><code>Dot</code> is a non-static inner class inside <code>Ring</code>, and separately extends <code>Shape</code>. That dual role is allowed.</li>
        <li><code>r.new Dot(6, 2)</code> is the correct syntax for instantiating a non-static inner class bound to outer instance <code>r</code>.</li>
        <li>On line 16, the unqualified <code>y</code> resolves to the enclosing <code>Ring</code> instance's field — legal because <code>Dot</code> is non-static.</li>
        <li>On line 11, <code>"+y+++"</code> parses (maximal munch) as <code>"+ (y++) + "</code>; the local <code>y</code> parameter is post-incremented.</li>
        <li><code>Ring</code> and <code>Dot</code> each supply their own <code>z()</code>, satisfying <code>Shape</code>'s abstract method.</li>
        <li>In <code>Dot</code>, the field <code>z</code> and the method <code>z()</code> share a name but occupy <em>different namespaces</em> — no clash.</li>
      </ul>
      <p><strong>Output:</strong></p>
      <div class="pyq-output">Shape: x = 70
Ring: y = 3 8
RZ: 41 3
Shape: x = 70
Dot: y = 3 2
SX: 6
DZ: 9 3
DZ: 8 4
SX: 6
DZ: 7 5</div>`,
    explanationHtml: `
      <p><strong>Trace, line by line</strong></p>

      <p><strong>Line 22 — <code>Ring r = new Ring(8, 3)</code></strong></p>
      <ol>
        <li><code>super(8)</code> runs <code>Shape(8)</code>:
          <ul>
            <li><code>Shape</code>'s field initializer sets <code>r</code>'s Shape.x = 70.</li>
            <li>Body prints <strong>"Shape: x = 70"</strong> (<code>this.x</code> = 70, <em>before</em> the assignment).</li>
            <li><code>this.x = 8</code> → r's Shape.x = 8.</li>
          </ul>
        </li>
        <li>Back in <code>Ring</code>: instance initializer sets <code>r.y = 20</code>, then body sets <code>this.y = y</code> (param 3) → <code>r.y = 3</code>.</li>
        <li>Println: <code>"Ring: y = " + y++ + " " + x</code>. Here <code>y</code> is the <em>parameter</em> (shadows the field), value 3. Post-increment makes the <em>local</em> 4 (field <code>r.y</code> stays 3). <code>x</code> is the parameter, 8.<br/>Prints <strong>"Ring: y = 3 8"</strong>.</li>
      </ol>

      <p><strong>Line 22 (cont) — <code>r.x = 40; r.z();</code></strong></p>
      <ul>
        <li><code>r.x = 40</code> sets Shape's field <code>x</code> in <code>r</code> to 40 (<code>Ring</code> does not shadow <code>x</code>).</li>
        <li><code>r.z()</code> runs <code>Ring.z()</code>: <code>x++</code> → <code>r.Shape.x</code> = 41; prints <strong>"RZ: 41 3"</strong> (<code>y</code> is the field = 3).</li>
      </ul>

      <p><strong>Line 23 — <code>Ring.Dot d = r.new Dot(6, 2)</code></strong></p>
      <ol>
        <li><code>super(6)</code> runs <code>Shape(6)</code>:
          <ul>
            <li>Shape's initializer sets <code>d</code>'s Shape.x = 70.</li>
            <li>Prints <strong>"Shape: x = 70"</strong>.</li>
            <li><code>this.x = 6</code> → Shape's <code>x</code> in <code>d</code> = 6.</li>
          </ul>
        </li>
        <li>Dot's field initializers: <strong><code>d</code>'s Dot.x = 10</strong> (Dot declares its own <code>x</code>, shadowing Shape's), <code>d.z = 5</code>.</li>
        <li>Body sets <code>this.z = z</code> (param 2) → <code>d.z = 2</code>.</li>
        <li>Println: <code>"Dot: y = " + y + " " + z</code>. Unqualified <code>y</code> resolves to enclosing <code>r.y</code> = 3; <code>z</code> = <code>d.z</code> = 2. Prints <strong>"Dot: y = 3 2"</strong>.</li>
      </ol>

      <p><strong>Line 23 (cont) — <code>d.sx(); d.z();</code></strong></p>
      <ul>
        <li><code>d.sx()</code> runs <code>Shape.sx()</code>: <code>x</code> resolves to Shape's <code>x</code> in <code>d</code> = 6. Prints <strong>"SX: 6"</strong>.</li>
        <li><code>d.z()</code> runs <code>Dot.z()</code>: <code>x--</code> on <strong>Dot's own x</strong> (10→9); <code>++z</code> on <code>d.z</code> (2→3). Prints <strong>"DZ: 9 3"</strong>.</li>
      </ul>

      <p><strong>Line 24 — <code>Shape s = d; s.z(); s.sx(); s.x = 99; d.z();</code></strong></p>
      <ul>
        <li><code>s.z()</code> — dynamic dispatch — runs <code>Dot.z()</code>. Dot.x: 9→8; d.z: 3→4. Prints <strong>"DZ: 8 4"</strong>.</li>
        <li><code>s.sx()</code> runs <code>Shape.sx()</code>: Shape's <code>x</code> in <code>d</code> is still 6 (<code>Dot.z()</code> decrements Dot's <code>x</code>, not Shape's). Prints <strong>"SX: 6"</strong>.</li>
        <li><code>s.x = 99</code> — <strong>field access is statically bound</strong>; the reference type is <code>Shape</code>, so Shape's <code>x</code> in <code>d</code> is set to 99. Dot's <code>x</code> is untouched.</li>
        <li><code>d.z()</code> runs Dot.z(): Dot.x 8→7; d.z 4→5. Prints <strong>"DZ: 7 5"</strong>.</li>
      </ul>

      <p><strong>The four traps to remember</strong></p>
      <ol>
        <li><strong>Constructor-body println before <code>this.x = x</code>.</strong> Inside <code>Shape</code>'s constructor, <code>this.x</code> is still 70 (the initializer value) when printed.</li>
        <li><strong>Parameter shadows field.</strong> Line 11's <code>y++</code> mutates the parameter only; the field <code>this.y</code> (= 3) is unaffected, which is why <code>r.z()</code> later prints <code>y = 3</code>.</li>
        <li><strong>Field shadowing in Dot.</strong> Dot declares <code>int x = 10</code>, so inside Dot the unqualified <code>x</code> refers to Dot's <code>x</code>. Shape's <code>x</code> in the same instance is an independent slot.</li>
        <li><strong>Static binding for fields.</strong> <code>s.x = 99</code> on a reference of type <code>Shape</code> targets Shape's field, not Dot's — fields are not polymorphic.</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a> and <a href="../lectures/lecture.html?n=7">Chapter 7 — Methods and Classes</a> (inner classes).</p>`,
  },

  /* ---------------- Q3 OR ---------------- */
  { n: "3-OR", marks: 10, topic: "PhaseExam — initializer order (OR alternative)",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. class PhaseExam {
02.     { System.out.println("P1: t = " + t); }
03.     int u = 21; static int t = 32;
04.     PhaseExam(int u) { this.u = u;
05.         System.out.println("P2: u = " + u + ",t = " + t); }
06.     { u = 23; t = 24; }
07.     { System.out.println("P3: u = " + u + ",t = " + t); }
08.     { t += 15; }
09.     static { System.out.print("P4: t = " + t); }
10.     public static void main(String args[]) {
11.         System.out.println("Main: PhaseExam Go!");
12.         new PhaseExam(26); new PhaseExam(27);
13.     }
14.     { System.out.println("P5: u = " + u + ",t = " + t); t++;}
15.     static { System.out.print("P6: t = " + t); }}</code></pre>`,
    solutionHtml: `
      <p><strong>No compile errors.</strong> Output:</p>
      <div class="pyq-output">P4: t = 32P6: t = 32Main: PhaseExam Go!
P1: t = 32
P3: u = 23,t = 24
P5: u = 23,t = 39
P2: u = 26,t = 40
P1: t = 40
P3: u = 23,t = 24
P5: u = 23,t = 39
P2: u = 27,t = 40</div>`,
    explanationHtml: `
      <p><strong>The two initialization order rules you must remember</strong></p>
      <ul>
        <li><strong>Static</strong> field initializers and <strong>static</strong> blocks run <em>once</em>, in source order, when the class is first loaded (<em>before</em> <code>main</code>).</li>
        <li><strong>Instance</strong> field initializers and <strong>instance</strong> initializer blocks run <em>every time</em> a new instance is created, in source order, <em>before</em> the constructor body.</li>
      </ul>

      <p><strong>Phase 1 — class loading (one-time, before <code>main</code>)</strong></p>
      <ol>
        <li>Line 3: <code>static int t = 32</code> → <code>t = 32</code>.</li>
        <li>Line 9 (P4 static block): <code>System.out.print("P4: t = 32")</code> — note <code>print</code>, no newline.</li>
        <li>Line 15 (P6 static block): <code>System.out.print("P6: t = 32")</code> — also <code>print</code>, no newline.</li>
      </ol>
      <p>So before <code>main</code> runs, the console already reads <code>P4: t = 32P6: t = 32</code>, all on one line.</p>

      <p><strong>Phase 2 — <code>main</code> starts</strong> prints <code>"Main: PhaseExam Go!"</code> with <code>println</code>. The combined first printed line is therefore:</p>
      <div class="pyq-output">P4: t = 32P6: t = 32Main: PhaseExam Go!</div>

      <p><strong>Phase 3 — <code>new PhaseExam(26)</code></strong> (t = 32 going in):</p>
      <ol>
        <li>Instance initializers in source order:
          <ul>
            <li>Line 2 (P1): prints <code>"P1: t = 32"</code>.</li>
            <li>Line 3: <code>u = 21</code>.</li>
            <li>Line 6: <code>u = 23</code>, <code>t = 24</code>.</li>
            <li>Line 7 (P3): prints <code>"P3: u = 23,t = 24"</code>.</li>
            <li>Line 8: <code>t += 15</code> → t = 39.</li>
            <li>Line 14 (P5): prints <code>"P5: u = 23,t = 39"</code>, then <code>t++</code> → t = 40.</li>
          </ul>
        </li>
        <li>Constructor body: <code>this.u = 26</code>; prints <code>"P2: u = 26,t = 40"</code> (the <code>u</code> in the println is the <em>parameter</em> = 26, not the field — but either way, both are 26 at this point).</li>
      </ol>

      <p><strong>Phase 4 — <code>new PhaseExam(27)</code></strong> (t carries over = 40):</p>
      <ol>
        <li>P1: prints <code>"P1: t = 40"</code>.</li>
        <li><code>u = 21</code>; <code>u = 23, t = 24</code>.</li>
        <li>P3: prints <code>"P3: u = 23,t = 24"</code>.</li>
        <li>Line 8: <code>t += 15</code> → 39.</li>
        <li>P5: prints <code>"P5: u = 23,t = 39"</code>, <code>t++</code> → 40.</li>
        <li>Constructor: <code>u = 27</code>; prints <code>"P2: u = 27,t = 40"</code>.</li>
      </ol>

      <p><strong>Four traps exam-students miss</strong></p>
      <ul>
        <li><strong>Source order, not "appearance" order.</strong> The P5 instance block (line 14) runs <em>after</em> the P3 block (line 7) because line 14 appears later in the source file — even though textually it sits <em>below</em> the constructor body.</li>
        <li><strong>Static <code>t</code> persists across instances.</strong> The second <code>new PhaseExam(...)</code> sees <code>t = 40</code>, not <code>32</code>. Instance fields (<code>u</code>) reset per instance; static fields do not.</li>
        <li><strong><code>print</code> vs <code>println</code>.</strong> The two static blocks and the P4 block use <code>print</code> (no newline), which is why all the bootstrap text runs together on the first output line.</li>
        <li><strong>Forward reference rule.</strong> Line 2's instance block reads static <code>t</code> declared on line 3. That is <em>allowed</em> — forward-reference restrictions only apply within the <em>same</em> initialization phase (static-to-static or instance-to-instance). Static initialization is always complete before instance initialization begins, so instance blocks may read any static, regardless of declaration order.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=7">Chapter 7 — A Closer Look at Methods and Classes</a> (initializer blocks).</p>`,
  },

  /* ---------------- Q4a ---------------- */
  { n: "4a", marks: 5, topic: "Constructor chaining through three levels",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. class L1 {
02.     public L1() { System.out.println(" one "); }
03. }
04. class L2 extends L1 {
05.     public L2() { System.out.println(" two "); }
06. }
07. class L3 extends L2 {
08.     public L3() { System.out.println(" three "); }
09. }
10. public class Test {
11.     public static void main(String[] args) {
12.         L2 x = new L3();
13.     }
14. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output"> one
 two
 three </div>
      <p>(Each line has the literal leading and trailing space from the string literals.)</p>`,
    explanationHtml: `
      <p>Every constructor begins with an implicit <code>super()</code> call (unless you wrote an explicit <code>super(...)</code> or <code>this(...)</code>). The chain therefore executes <strong>top-down, from the root</strong>:</p>
      <ol>
        <li><code>new L3()</code> calls implicit <code>super()</code> →</li>
        <li><code>L2()</code> calls implicit <code>super()</code> →</li>
        <li><code>L1()</code> runs first — prints <strong><code>one</code></strong>.</li>
        <li>Control returns to <code>L2()</code>'s body — prints <strong><code>two</code></strong>.</li>
        <li>Control returns to <code>L3()</code>'s body — prints <strong><code>three</code></strong>.</li>
      </ol>

      <p><strong>Two common confusions this question clears up</strong></p>
      <ul>
        <li><strong>The reference type is irrelevant.</strong> <code>L2 x = new L3()</code> — the compiler only uses the reference type for method/field resolution later; constructor choice is driven entirely by the runtime class in <code>new</code>. So the full <code>L3</code> chain runs.</li>
        <li><strong>"Top-down" means from the root.</strong> The parent constructor finishes before the child constructor body begins — that is why <code>one</code> prints first and <code>three</code> last. This is the opposite of destruction order in languages with destructors (C++), but Java has no equivalent at the language level.</li>
      </ul>

      <p><strong>Subtle point worth knowing for the exam</strong></p>
      <p>If <code>L1</code> had declared <em>only</em> a parameterized constructor (e.g. <code>public L1(int)</code>), then <code>L2</code>'s implicit <code>super()</code> would fail to compile — the compiler would demand you write <code>super(someInt)</code> explicitly. Having any user-defined constructor removes the free no-arg one.</p>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a>.</p>`,
  },

  /* ---------------- Q4b ---------------- */
  { n: "4b", marks: 5, topic: "Override + access widening + private hiding",
    questionHtml: `
      <p>Write the output of the following Java program.</p>
<pre><code>01. class Device {
02.     private String power() { return "[plug]"; }
03. }
04. class Phone extends Device {
05.     protected String power() { return "[battery]"; }
06. }
07. public class Smartphone extends Phone {
08.     @Override
09.     public final String power() { return "[fast-charge]"; }
10.
11.     public static void main(String[] args) {
12.         final Phone p = new Smartphone();
13.         System.out.print(p.power());
14.     }
15. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">[fast-charge]</div>
      <p>(No newline — <code>print</code>, not <code>println</code>.)</p>`,
    explanationHtml: `
      <p><strong>Five rules being tested at once</strong></p>
      <ul>
        <li><strong><code>private</code> methods are not inherited and cannot be overridden.</strong> <code>Device.power()</code> is invisible to <code>Phone</code> and <code>Smartphone</code>. It's as if <code>Device</code> has no <code>power()</code> method at all from the outside.</li>
        <li><strong><code>Phone.power()</code> is therefore a <em>new</em> method, not an override</strong> — even though the signatures match. This is why placing <code>@Override</code> on <code>Phone.power()</code> would be a compile error (nothing to override).</li>
        <li><strong>Access can widen on override, never narrow.</strong> <code>Phone.power()</code> is <code>protected</code>; <code>Smartphone.power()</code> is <code>public</code> — widening is legal. The reverse (going <code>public → protected</code>, or anything → <code>private</code>) would not compile.</li>
        <li><strong><code>final</code> on a method</strong> just forbids further override in subclasses. No effect on this output.</li>
        <li><strong>Dynamic dispatch.</strong> <code>p.power()</code>: reference type is <code>Phone</code>, runtime object is <code>Smartphone</code>. Compile-time check asks "does <code>Phone</code> have <code>power()</code>?" — yes (<code>protected</code>). Runtime dispatch then picks the most-derived implementation: <code>Smartphone.power()</code> → <code>[fast-charge]</code>.</li>
      </ul>

      <p><strong>Three small but exam-critical notes</strong></p>
      <ul>
        <li>The <code>final</code> on the local <code>p</code> (line 12) only prevents reassigning the reference; it has nothing to do with method dispatch.</li>
        <li>If you changed <code>Device.power()</code> from <code>private</code> to <code>protected</code>, the chain <em>would</em> become an override chain, and the existing <code>@Override</code> on <code>Smartphone</code> would still hold — but then removing <code>@Override</code> from <code>Phone.power()</code> would merely be a missed annotation (a warning, not an error).</li>
        <li>Had <code>Phone.power()</code> been declared <code>private</code> instead of <code>protected</code>, <code>Smartphone.power()</code> would again be a new method (not an override), <code>@Override</code> would fail to compile, and <code>p.power()</code> (reference type Phone, method private in Phone) would be inaccessible from outside the package — but here we're inside <code>Smartphone</code> which is outside <code>Phone</code>'s private scope, so it would be a compile error at line 13.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a> and <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a> (access control).</p>`,
  },

  /* ---------------- Q5a ---------------- */
  { n: "5a", marks: 5, topic: "Annotations — write class Beta to match expected output",
    questionHtml: `
      <p>Consider the following class <strong>AnnotationDemo</strong>, and its main method.</p>
<pre><code>01. class AnnotationDemo {
02.     public static void main(String[] args) throws NoSuchMethodException {
03.         Annotation[] annos = Beta.class.getAnnotations();
04.         System.out.println("All annotations for Beta:");
05.         for (Annotation a : annos) System.out.println(a);
06.         annos = Beta.class.getMethod("n").getAnnotations();
07.         System.out.println("All annotations for n:");
08.         for (Annotation a : annos) System.out.println(a);
09.     }
10. }</code></pre>
      <p>Now write a Java class named <strong>Beta</strong> and its <code>n</code> method with all the annotations in such a way that if we run the <code>main</code> method in <code>AnnotationDemo</code> the output should look like this:</p>
      <div class="pyq-output">All annotations for Beta:
@B2(s2="Class Beta")
@B1(s1="Beta B1", n1=77)
All annotations for n:
@B2(s2="Beta method N")
@B1(s1="Beta N B1", n1=88)
@B3()</div>`,
    solutionHtml: `
      <p><strong>Define three annotations and the <code>Beta</code> class (add <code>import java.lang.annotation.Annotation;</code> to <code>AnnotationDemo</code> too — it uses the unqualified type):</strong></p>
<pre><code>import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@interface B1 { String s1(); int n1(); }

@Retention(RetentionPolicy.RUNTIME)
@interface B2 { String s2(); }

@Retention(RetentionPolicy.RUNTIME)
@interface B3 { }

@B2(s2 = "Class Beta")
@B1(s1 = "Beta B1", n1 = 77)
class Beta {
    @B2(s2 = "Beta method N")
    @B1(s1 = "Beta N B1", n1 = 88)
    @B3
    public void n() { }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Five mandatory ingredients</strong></p>
      <ol>
        <li><strong><code>@Retention(RUNTIME)</code> on every annotation.</strong> Without it, the default retention is <code>CLASS</code> — the annotation is kept in the <code>.class</code> file but discarded by the classloader, so reflective <code>getAnnotations()</code> returns an empty array. The output would be just the two header lines with no annotation entries.</li>
        <li><strong>Element types match the output.</strong> <code>B1</code> declares both <code>String s1()</code> <em>and</em> <code>int n1()</code>; <code>B2</code> declares <code>String s2()</code>; <code>B3</code> declares nothing.</li>
        <li><strong>Declaration order matches print order.</strong> Modern HotSpot returns <code>getAnnotations()</code> in textual declaration order. The expected output lists <code>@B2</code> before <code>@B1</code>, so in the source place <code>@B2</code> above <code>@B1</code>. The same applies on the method: <code>@B2</code>, <code>@B1</code>, <code>@B3</code>.</li>
        <li><strong>Element assignment syntax.</strong> Use <code>=</code>: <code>@B2(s2 = "Class Beta")</code>. Quoted string values exactly as required — <code>"Class Beta"</code>, <code>"Beta B1"</code>, etc.</li>
        <li><strong><code>@B3</code> vs <code>@B3()</code> at the use site.</strong> Both are equivalent — no elements. <code>Annotation.toString()</code> always prints the parentheses, even empty ones — which is why the last line of the expected output is <code>@B3()</code>.</li>
      </ol>

      <p><strong>Why <code>s1</code>/<code>n1</code>/<code>s2</code> must be named exactly these</strong></p>
      <p>The output shows <code>@B1(s1="...", n1=...)</code> and <code>@B2(s2="...")</code>. <code>Annotation.toString()</code> prints each element with its declared name — so if you declared <code>B1</code> with a different element name (say <code>value</code>), the output would read <code>@B1(value="...", n1=...)</code> instead. Element names in the annotation declaration must match the names printed in the expected output <em>verbatim</em>.</p>

      <p><strong>Two traps</strong></p>
      <ul>
        <li><strong>Parameterless annotations write the parens on toString.</strong> <code>@B3</code> with no elements still prints as <code>@B3()</code>. Students sometimes declare an empty <code>@interface</code> but expect the output without parens — the library adds them.</li>
        <li><strong>Ordering is compiler-dependent in theory</strong>, though HotSpot is stable. If your output showed <code>@B1</code> before <code>@B2</code>, swap the order in source.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, and Annotations</a>.</p>`,
  },

  /* ---------------- Q5b ---------------- */
  { n: "5b", marks: 5, topic: "Conversion errors — find every illegal assignment",
    questionHtml: `
      <p>Check the following Java program carefully. Find what type of compilation error occurred in which line and specify the reasons/explanations.</p>
<pre><code>01. class ConvDemo {
02.     public static void main(String[] args) {
03.         short sh = (short) 0.0002;
04.         sh *= 2;
05.         sh = sh + 1;
06.         char c = 65;
07.         c = c + 1;
08.         double d = 99;
09.         d = 99.5f;
10.         long lg = d;
11.         byte bt = 200;   } }</code></pre>`,
    solutionHtml: `
      <p><strong>Four compile errors</strong> — lines 5, 7, 10, 11. Lines 3, 4, 6, 8, 9 compile.</p>
      <ul class="pyq-errors">
        <li><strong>Line 5</strong> — <code>error: incompatible types: possible lossy conversion from int to short</code>.<br/><code>sh + 1</code> binary-promotes both operands to <code>int</code>. Assigning an <code>int</code> back to <code>short</code> requires an explicit cast.<br/><em>Fix:</em> <code>sh = (short)(sh + 1);</code></li>
        <li><strong>Line 7</strong> — <code>error: incompatible types: possible lossy conversion from int to char</code>.<br/><code>c + 1</code> binary-promotes <code>char</code> to <code>int</code>. Assigning <code>int</code> back to <code>char</code> requires an explicit cast.<br/><em>Fix:</em> <code>c = (char)(c + 1);</code></li>
        <li><strong>Line 10</strong> — <code>error: incompatible types: possible lossy conversion from double to long</code>.<br/><code>double → long</code> is a <em>narrowing</em> primitive conversion (both are 64-bit, but the mantissa/exponent representation can lose integer precision). Needs an explicit cast.<br/><em>Fix:</em> <code>long lg = (long) d;</code></li>
        <li><strong>Line 11</strong> — <code>error: incompatible types: possible lossy conversion from int to byte</code>.<br/><code>200</code> is an <code>int</code> literal. <code>byte</code>'s range is −128…127; 200 does not fit. Even with an explicit cast you'd get <code>-56</code> (two's-complement wrap), but <em>without</em> the cast the compile error is the "lossy conversion" one.<br/><em>Fix (if you accept wrap):</em> <code>byte bt = (byte) 200;</code></li>
      </ul>`,
    explanationHtml: `
      <p><strong>Why lines 3, 4, 6, 8, 9 compile</strong></p>
      <ul>
        <li><strong>Line 3 — <code>short sh = (short) 0.0002;</code></strong> The explicit cast authorises the narrowing. Result: 0.</li>
        <li><strong>Line 4 — <code>sh *= 2;</code></strong> Compound-assignment operators silently include a narrowing cast — JLS §15.26.2 makes <code>sh *= 2</code> exactly equivalent to <code>sh = (short)(sh * 2)</code>. This is the asymmetry students miss: <code>sh *= 2</code> compiles, but <code>sh = sh * 2</code> does not.</li>
        <li><strong>Line 6 — <code>char c = 65;</code></strong> Narrowing from <code>int</code> to <code>char</code> is normally forbidden, but there's an exception for <em>compile-time constant expressions</em> whose value fits the target type. 65 fits in <code>char</code>'s range (0…65535), so no cast is required. <code>c</code> receives the code point for <code>'A'</code>.</li>
        <li><strong>Line 8 — <code>double d = 99;</code></strong> <code>int → double</code> is a <em>widening</em> conversion. Always implicit, no cast needed.</li>
        <li><strong>Line 9 — <code>d = 99.5f;</code></strong> <code>float → double</code> is also widening. Implicit.</li>
      </ul>

      <p><strong>The mental model</strong></p>
      <p>Java primitive conversions split into three categories:</p>
      <ol>
        <li><strong>Widening:</strong> automatic, no cast. <code>byte → short → int → long → float → double</code> (and <code>char → int</code>).</li>
        <li><strong>Narrowing:</strong> requires an explicit cast. Exception: a <em>compile-time constant expression</em> whose value fits the target type may narrow without a cast (explains line 6).</li>
        <li><strong>Boolean:</strong> does not participate in <em>any</em> numeric conversion. No cast between <code>boolean</code> and any numeric type is ever legal — use a comparison expression instead.</li>
      </ol>

      <p><strong>Two easy-to-confuse edge cases</strong></p>
      <ul>
        <li><strong>Compound assignment hides the cast.</strong> <code>sh += 1</code> is fine; <code>sh = sh + 1</code> is not. Same for <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code>, <code>&amp;=</code>, <code>|=</code>, <code>^=</code>, <code>&lt;&lt;=</code>, <code>&gt;&gt;=</code>, <code>&gt;&gt;&gt;=</code>.</li>
        <li><strong>Char ↔ byte asymmetry.</strong> Both live in ≤ 16 bits, but <code>char</code> is unsigned 0…65535 and <code>byte</code> is signed −128…127 — the signedness mismatch makes each direction a narrowing conversion that requires a cast (even when the value fits).</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types &amp; Conversions</a>.</p>`,
  },

  /* ---------------- Q6 ---------------- */
  { n: "6", marks: 10, topic: "Write class Instrument so MainApp produces given output",
    questionHtml: `
<pre><code>01. interface Playable { String play(); }
02. class Guitar extends Instrument {
03.     public Guitar(double weight, String sound)
04.     { super(weight, sound); }
05.     public double getPrice(double perHour)
06.     { return getWeight() * perHour; }
07. }
08. class MainApp { static int line = 0;
09.     static void p(String msg) { System.out.println(line++ + ": " + msg); }
10.     public static void main(String[] args) {
11.         Guitar gt = new Guitar(4.5, "Strumming"); p(gt.tune("D"));
12.         p(gt.store(60)); p("Guitar price: " + gt.getPrice(150));
13.         Playable action = gt; p(action.play());
14.         var drum = new Instrument(7.0, "Booming"); p(drum.tune("A"));
15.         p(drum.store(90)); p("Drum weight: " + drum.getWeight());
16.         action = drum; p(action.play());
17.     }
18. }</code></pre>
      <p>Write a Java class named <strong>Instrument</strong> which will have only private instance variables, so that if we run the <code>MainApp</code> class it gives the following output:</p>
      <div class="pyq-output">0: Tuning to D...
1: Stored for 60 min...
2: Guitar price: 675.0
3: Strumming
4: Tuning to A...
5: Stored for 90 min...
6: Drum weight: 7.0
7: Booming</div>`,
    solutionHtml: `
<pre><code>class Instrument implements Playable {
    private double weight;
    private String sound;

    public Instrument(double weight, String sound) {
        this.weight = weight;
        this.sound = sound;
    }

    public String tune(String note)  { return "Tuning to " + note + "..."; }
    public String store(int min)     { return "Stored for " + min + " min..."; }
    public double getWeight()        { return weight; }

    @Override
    public String play()             { return sound; }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Five things the spec forces on the class</strong></p>
      <ol>
        <li><strong>Constructor signature.</strong> <code>Guitar</code>'s constructor (line 4) calls <code>super(weight, sound)</code> → <code>Instrument</code> must provide <code>Instrument(double, String)</code>.</li>
        <li><strong><code>implements Playable</code>.</strong> Line 13 does <code>Playable action = gt;</code> and line 16 does <code>action = drum;</code> — <strong>both</strong> <code>Guitar</code> and raw <code>Instrument</code> must be assignable to <code>Playable</code>. The only way to satisfy both is to implement <code>Playable</code> on <code>Instrument</code>; <code>Guitar</code> inherits the contract.</li>
        <li><strong><code>play()</code> returns the stored sound.</strong> For <code>gt</code> it must print <code>Strumming</code>, for <code>drum</code> it must print <code>Booming</code>. Both values came from the constructor's second argument, so <code>play()</code> returns that stored field.</li>
        <li><strong><code>getWeight()</code> must be public.</strong> <code>Guitar.getPrice</code> (line 6) calls it, and <code>MainApp</code> (line 15) calls <code>drum.getWeight()</code>. Since the backing field is private, a public getter is mandatory.</li>
        <li><strong>String formatting.</strong> Match exactly: <code>"Tuning to " + note + "..."</code> (three dots) and <code>"Stored for " + min + " min..."</code>. The <code>line++</code> prefix and <code>": "</code> separator come from <code>MainApp.p()</code>, not your class.</li>
      </ol>

      <p><strong>Verification trace</strong></p>
      <ul>
        <li>Line 11: <code>gt.tune("D")</code> → <code>"Tuning to D..."</code> → <code>0: Tuning to D...</code> ✓</li>
        <li>Line 12: <code>gt.store(60)</code> → <code>"Stored for 60 min..."</code> → <code>1: …</code> ✓; <code>gt.getPrice(150)</code> = 4.5 × 150 = 675.0 → <code>2: Guitar price: 675.0</code> ✓</li>
        <li>Line 13: <code>action.play()</code> → <code>"Strumming"</code> → <code>3: Strumming</code> ✓</li>
        <li>Line 14: <code>var drum = new Instrument(7.0, "Booming")</code> — <code>var</code> infers <code>Instrument</code>; <code>drum.tune("A")</code> → <code>4: Tuning to A...</code> ✓</li>
        <li>Lines 15–16: <code>5: Stored for 90 min...</code>, <code>6: Drum weight: 7.0</code>, <code>7: Booming</code> ✓</li>
      </ul>

      <p><strong>Two tempting wrong answers</strong></p>
      <ul>
        <li>Putting <code>implements Playable</code> on <code>Guitar</code> instead of <code>Instrument</code>. Fixes line 13 but breaks line 16 — <code>drum</code> is type <code>Instrument</code>, which wouldn't implement <code>Playable</code>.</li>
        <li>Making <code>weight</code> or <code>sound</code> <code>protected</code> so <code>Guitar</code> can "see" them directly. Forbidden — the spec says <em>only private</em> instance variables. The getter route is the whole point.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  /* ---------------- Q6 OR ---------------- */
  { n: "6-OR", marks: 10, topic: "Write interfaces X, Y, Z for InterfaceDemo (OR alternative)",
    questionHtml: `
      <p>Consider the following class <strong>InterfaceDemo</strong>, that uses interfaces X, Y, and Z. You cannot change the InterfaceDemo class.</p>
<pre><code>01. class InterfaceDemo implements Y, Z {   int m = 60;
02.     static int line = 0;
03.     static void p(String msg) { System.out.println(line++ + ": " + msg); }
04.     public static void main(String args[]) { p("Begin");
05.         InterfaceDemo t = new InterfaceDemo(); t.xm(1); t.ym();
06.         p(t.zm()); Y y = t; Y.Z z = t;
07.         X x = y; p(X.ym());
08.         x.xm(2);         y.xm(3);         y.ym(); z.ym();
09.         p(z.zm());
10.         p(X.m + " " + Y.m + " " + Y.n + " " + Y.o + " " + Z.m);
11.     }
12.     public void xm(int i) { p("XM: = " + o); }
13.     public void ym()       { p("YM: = " + m); }
14. }</code></pre>
      <p>Now write Java Interfaces named "X", "Y", and "Z", so that if we run the <code>main</code> method in <code>InterfaceDemo</code> class it gives the following output:</p>
      <div class="pyq-output">0: Begin
1: XM: = 40
2: YM: = 60
3: Z.zm = 50
4: X.ym = 20
5: XM: = 40
6: XM: = 40
7: YM: = 60
8: YM: = 60
9: Z.zm = 50
10: 20 20 30 40 50</div>`,
    solutionHtml: `
<pre><code>interface X {
    int m = 20;
    void xm(int i);
    static String ym() { return "X.ym = 20"; }
}

interface Y extends X {
    int m = 20, n = 30, o = 40;
    void ym();                              // instance ym — coexists with X's static ym

    interface Z {                           // nested Y.Z
        void ym();
        default String zm() { return "Z.zm = 50"; }
    }
}

interface Z extends Y.Z {                   // top-level Z, extends nested Y.Z
    int m = 50;
}</code></pre>`,
    explanationHtml: `
      <p><strong>Constraints decoded from the code + expected output</strong></p>
      <ol>
        <li><strong><code>implements Y, Z</code>.</strong> <code>InterfaceDemo</code> must satisfy top-level <code>Y</code> and top-level <code>Z</code>.</li>
        <li><strong><code>Y.Z z = t;</code> (line 6).</strong> There is also a <em>nested</em> interface <code>Z</code> inside <code>Y</code>, distinct from top-level <code>Z</code>, and <code>InterfaceDemo</code> must be assignable to it. The fix: make top-level <code>Z extends Y.Z</code>. Then <code>implements Z</code> automatically pulls in <code>Y.Z</code>.</li>
        <li><strong><code>X x = y;</code> (line 7).</strong> <code>Y</code> must extend <code>X</code> so any <code>Y</code> is-a <code>X</code>.</li>
        <li><strong><code>X.ym()</code> static</strong> (line 7's output <code>4: X.ym = 20</code>). Static interface methods are <em>not</em> inherited, so <code>X.ym()</code> and <code>Y.ym()</code> (instance) coexist without conflict.</li>
        <li><strong>Field constants from line 10's output <code>20 20 30 40 50</code>:</strong>
          <ul>
            <li><code>X.m</code> = 20</li>
            <li><code>Y.m</code> = 20 (<code>Y</code> redeclares <code>m</code>, shadowing <code>X.m</code> — both happen to hold 20)</li>
            <li><code>Y.n</code> = 30</li>
            <li><code>Y.o</code> = 40</li>
            <li><code>Z.m</code> = 50 (top-level <code>Z</code>)</li>
          </ul>
        </li>
        <li><strong>Where does <code>o</code> come from in <code>xm()</code>?</strong> Line 12 prints <code>"XM: = " + o</code>. <code>InterfaceDemo</code> does not declare <code>o</code>. It inherits constants from <code>Y</code> (<code>n = 30, o = 40</code>) and from top-level <code>Z</code> (<code>m = 50</code>). Unqualified <code>o</code> resolves to <code>Y.o = 40</code>. Prints <code>"XM: = 40"</code> ✓</li>
        <li><strong>Where does <code>m</code> come from in <code>ym()</code>?</strong> Line 13 prints <code>"YM: = " + m</code>. <code>InterfaceDemo</code> declares its own <code>int m = 60</code> (line 1) — that shadows every inherited <code>m</code> constant. Prints <code>"YM: = 60"</code> ✓</li>
      </ol>

      <p><strong>Trace verification</strong></p>
      <ol>
        <li><code>p("Begin")</code> → <code>0: Begin</code> ✓</li>
        <li><code>t.xm(1)</code> → <code>InterfaceDemo.xm()</code> → <code>1: XM: = 40</code> ✓</li>
        <li><code>t.ym()</code> → <code>InterfaceDemo.ym()</code> → <code>2: YM: = 60</code> ✓</li>
        <li><code>t.zm()</code> → inherited from <code>Y.Z</code>'s default → <code>3: Z.zm = 50</code> ✓</li>
        <li><code>X.ym()</code> static → <code>4: X.ym = 20</code> ✓</li>
        <li><code>x.xm(2)</code>, <code>y.xm(3)</code> — both dynamically dispatch to <code>InterfaceDemo.xm()</code> → lines 5 and 6, both <code>XM: = 40</code> ✓</li>
        <li><code>y.ym()</code>, <code>z.ym()</code> — both dispatch to <code>InterfaceDemo.ym()</code> → lines 7 and 8, both <code>YM: = 60</code> ✓</li>
        <li><code>z.zm()</code> → <code>Y.Z</code> default → <code>9: Z.zm = 50</code> ✓</li>
        <li>Line 10 constants → <code>10: 20 20 30 40 50</code> ✓</li>
      </ol>

      <p><strong>Three Java rules this question quietly tests</strong></p>
      <ul>
        <li><strong>A subinterface may shadow a superinterface's field</strong> by redeclaring it. <code>Y.m</code> and <code>X.m</code> are independent constants, even when both hold the same value.</li>
        <li><strong>Static interface methods are not inherited</strong> by sub-interfaces or implementers. That is what lets <code>X.ym()</code> (static) and <code>Y.ym()</code> (instance) coexist with the same name — neither is reachable via the other's type.</li>
        <li><strong>Nested interfaces are independent types.</strong> <code>Y.Z</code> ≠ top-level <code>Z</code> until you explicitly extend. <code>InterfaceDemo</code>'s single <code>ym()</code> override satisfies both <code>Y.ym()</code> and <code>Y.Z.ym()</code> because they share the same signature.</li>
      </ul>

      <p><strong>Common traps to avoid</strong></p>
      <ul>
        <li>Declaring <code>ym()</code> only in <code>Y</code> and forgetting that <code>Y.Z</code> also needs it — then <code>z.ym()</code> would not compile.</li>
        <li>Making top-level <code>Z</code> independent of <code>Y.Z</code> — then <code>Y.Z z = t;</code> (line 6) would be a type error.</li>
        <li>Dropping <code>extends X</code> from <code>Y</code> — then <code>X x = y;</code> (line 7) fails. Without it, there is no way to reach <code>X.m</code> via <code>Y</code> either.</li>
        <li>Writing <code>default String ym() { … }</code> in <code>Y</code>. That would conflict with abstract <code>Y.Z.ym()</code> when <code>InterfaceDemo</code> implements both — you'd have to override explicitly anyway, and the default value would be overridden and never used.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  ],
};

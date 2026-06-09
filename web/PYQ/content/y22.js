/* =============================================================
   PYQ — Final Exam, Session 2022-23 (held Jun 2024)
   Course: CSE 06132133 — Object Oriented Programming Language
   Total: 60 marks · 3 hours
   Source: PYQ/22.pdf (4 pages)
   ============================================================= */

window.PYQ = {
  id:    "22",
  year:  "2024",
  label: "Final Exam · Session 2022-23",
  course:"CSE 06132133 — Object Oriented Programming Language · SUST",
  marks: 60,
  durationHours: 3,
  sources: [
    { kind: "pdf", src: "22.pdf", label: "Original paper (4 pages)" },
  ],
  questions: [

  /* ---------------- Q1a ---------------- */
  { n: "1a", marks: 5, topic: "Validity of literals & identifiers",
    questionHtml: `
      <p><strong>Literals:</strong>
        i) <code>0b4aBc</code>,
        ii) <code>0454.3</code>,
        iii) <code>123.45_F</code>,
        iv) <code>'\\123'</code>,
        v) <code>0x12.fep2_2</code></p>
      <p><strong>Identifiers:</strong>
        vi) <code>_i</code>,
        vii) <code>Class</code>,
        viii) <code>catch</code>,
        ix) <code>100$</code>,
        x) <code>permit</code></p>`,
    solutionHtml: `
      <p><strong>Literals</strong></p>
      <ul>
        <li>i) <code>0b4aBc</code> — <strong>Invalid</strong>. Binary literal prefix <code>0b</code> only allows digits 0/1; <code>4,a,B,c</code> are not.</li>
        <li>ii) <code>0454.3</code> — <strong>Valid</strong>. Decimal floating-point literal (the leading <code>0</code> is just a digit, not an octal indicator — octal applies to integer literals only).</li>
        <li>iii) <code>123.45_F</code> — <strong>Invalid</strong>. JLS §3.10.2 forbids an underscore adjacent to an <code>F</code>/<code>L</code> suffix. The underscore must sit between two digits.</li>
        <li>iv) <code>'\\123'</code> — <strong>Valid</strong>. Octal escape inside a char literal. <code>\\123</code><sub>8</sub> = 83 = <code>'S'</code> (max allowed is <code>\\377</code> = 255).</li>
        <li>v) <code>0x12.fep2_2</code> — <strong>Valid</strong>. Hexadecimal floating-point literal. Mantissa <code>0x12.fe</code>, binary exponent <code>p22</code> (the underscore sits between two exponent digits, which is permitted).</li>
      </ul>
      <p><strong>Identifiers</strong></p>
      <ul>
        <li>vi) <code>_i</code> — <strong>Valid</strong>. Underscore is a valid first character. (A single bare <code>_</code> alone is reserved since Java 9, but <code>_i</code> is fine.)</li>
        <li>vii) <code>Class</code> — <strong>Valid</strong>. The keyword is lowercase <code>class</code>; <code>Class</code> with capital C is just an identifier (though it shadows <code>java.lang.Class</code> — bad style).</li>
        <li>viii) <code>catch</code> — <strong>Invalid</strong>. Reserved keyword.</li>
        <li>ix) <code>100$</code> — <strong>Invalid</strong>. Identifiers cannot begin with a digit (only letter, <code>_</code>, or <code>$</code>).</li>
        <li>x) <code>permit</code> — <strong>Valid</strong>. <code>permits</code> (and <code>sealed</code>, <code>record</code>, <code>yield</code>, etc.) are <em>contextual</em> keywords — usable as ordinary identifiers outside their special grammar slots. Plain <code>permit</code> isn't even contextual.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Watch-outs students miss on this question</strong></p>
      <ul>
        <li><code>0454.3</code> — many think the leading 0 makes it octal. <em>Octal applies to integer literals only.</em> Floating-point literals just treat 0 as a digit.</li>
        <li><code>123.45_F</code> — the <code>_</code> rule is "between two digits". <code>F</code> is not a digit, so adjacent placement is illegal.</li>
        <li>Hex floating-point literals (<code>0x…p…</code>) <em>require</em> the binary exponent <code>p</code>. Without <code>p</code>, <code>0x12.fe</code> alone would be a compile error.</li>
        <li><code>Class</code> vs <code>class</code> — keyword comparison is case-sensitive. Capital-C <code>Class</code> compiles.</li>
        <li><code>permit</code>, <code>sealed</code>, <code>record</code>, <code>yield</code>, <code>var</code> — contextual keywords. Reserved-looking but legal as identifiers.</li>
      </ul>`,
  },

  /* ---------------- Q1b ---------------- */
  { n: "1b", marks: 5, topic: "Static methods are not polymorphic",
    questionHtml: `
<pre><code>class One {
    public static void print() { System.out.println("1"); }
}
class Two extends One {
    public static void print() { System.out.println("2"); }
}
public class Test {
    public static void main(String args[]) {
        One one = new Two();
        one.print();
    }
}</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">1</div>`,
    explanationHtml: `
      <p>Static methods are bound at <strong>compile time</strong> by the <em>declared</em> type of the reference, not the runtime type of the object. Reference <code>one</code> is declared as <code>One</code>, so the compiler resolves <code>one.print()</code> to <code>One.print()</code>.</p>
      <p>This is <strong>method hiding</strong>, not overriding. <code>Two.print()</code> hides <code>One.print()</code> but does not override it — there is no dynamic dispatch for <code>static</code>.</p>
      <p>If <code>print()</code> were instance methods, the output would be <code>2</code>.</p>
      <p>Modern compilers also warn: "The static method print() from the type One should be accessed in a static way" — i.e. <code>One.print()</code> rather than <code>one.print()</code>.</p>`,
  },

  /* ---------------- Q2 ---------------- */
  { n: "2", marks: 10, topic: "Exception handling — five command-line traces",
    questionHtml: `
<pre><code>class E extends ClassNotFoundException
    { E() { super("Class Not Found!"); } }
public class ExceptionExam {
    public static void m() throws E { throw new E(); }
    public static void m(int e) {
        try { System.out.println("e = " + e); return; }
        finally { System.out.println("Not Executed!"); }
    }
    public static void main(String exc[]) { int e = exc.length;
        System.out.println("Total Arguments: " + e);
        if (e == 0) e = 100 / e;
        try { if (e == 1) e = e / (e - e);
            try { if (e == 2) { int a[] = {1}; a[1] = 100; }
                else if (e == 3) m(); else m(e);
            } catch (ArrayIndexOutOfBoundsException ex) {
                System.out.println("Class Found!");
            } finally { System.out.println("Un-reachable code"); }
        } catch (ArithmeticException ex) {
            System.out.println("Array index not found");
        } catch (Exception ex) { System.out.println("Exception:" + ex); }
        finally { System.out.println("Finally Done"); }
        System.out.println("Exception Ended");
    }
}</code></pre>
      <p>Output for each command:</p>
      <p>i) <code>java ExceptionExam</code><br/>
         ii) <code>java ExceptionExam E1</code><br/>
         iii) <code>java ExceptionExam E1 E2</code><br/>
         iv) <code>java ExceptionExam E1 E2 E3</code><br/>
         v) <code>java ExceptionExam E1 E2 E3 E4</code></p>`,
    solutionHtml: `
      <p><strong>i) <code>java ExceptionExam</code> &nbsp;(e = 0)</strong></p>
      <div class="pyq-output">Total Arguments: 0
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at ExceptionExam.main(ExceptionExam.java:11)</div>
      <p><em>Why:</em> <code>100 / 0</code> happens <strong>before</strong> the outer <code>try</code> begins. The exception is uncaught, so neither inner nor outer <code>finally</code> runs and <code>"Exception Ended"</code> never prints.</p>

      <p><strong>ii) <code>java ExceptionExam E1</code> &nbsp;(e = 1)</strong></p>
      <div class="pyq-output">Total Arguments: 1
Array index not found
Finally Done
Exception Ended</div>
      <p><em>Why:</em> <code>e/(e-e)</code> = 1/0 throws <code>ArithmeticException</code> <em>before</em> entering the inner try, so the inner <code>finally</code> does <strong>not</strong> run. Outer <code>catch (ArithmeticException)</code> handles it (note the misleading message "Array index not found" — it really catches the divide-by-zero).</p>

      <p><strong>iii) <code>java ExceptionExam E1 E2</code> &nbsp;(e = 2)</strong></p>
      <div class="pyq-output">Total Arguments: 2
Class Found!
Un-reachable code
Finally Done
Exception Ended</div>
      <p><em>Why:</em> <code>a[1] = 100</code> on an array of length 1 throws <code>ArrayIndexOutOfBoundsException</code>. Inner catch prints <code>"Class Found!"</code> (again misleadingly named), then inner <code>finally</code> runs.</p>

      <p><strong>iv) <code>java ExceptionExam E1 E2 E3</code> &nbsp;(e = 3)</strong></p>
      <div class="pyq-output">Total Arguments: 3
Un-reachable code
Exception:E: Class Not Found!
Finally Done
Exception Ended</div>
      <p><em>Why:</em> <code>m()</code> throws checked <code>E</code> (extends <code>ClassNotFoundException</code>). Inner catch only handles <code>ArrayIndexOutOfBoundsException</code> — does not match. Inner <code>finally</code> still runs. <code>E</code> propagates: outer <code>catch (ArithmeticException)</code> doesn't match either; outer <code>catch (Exception)</code> catches. <code>ex.toString()</code> = <code>"E: Class Not Found!"</code>, prepended with <code>"Exception:"</code>.</p>

      <p><strong>v) <code>java ExceptionExam E1 E2 E3 E4</code> &nbsp;(e = 4)</strong></p>
      <div class="pyq-output">Total Arguments: 4
e = 4
Not Executed!
Un-reachable code
Finally Done
Exception Ended</div>
      <p><em>Why:</em> Falls through to <code>m(e)</code> (the int overload). Inside <code>m(int)</code>: prints <code>"e = 4"</code>, schedules a <code>return</code>, then <code>finally</code> still runs and prints <code>"Not Executed!"</code> — the name is a red herring; finally <em>always</em> runs even with <code>return</code>. Then inner finally, outer finally, last println.</p>`,
    explanationHtml: `
      <p><strong>Five things this question is testing</strong></p>
      <ol>
        <li><strong>Where the exception originates matters.</strong> <code>100/e</code> in case (i) sits <em>outside</em> any try block in the method — so no <code>finally</code> in <code>main</code> runs. Compare against case (ii) where the divide-by-zero is inside the outer try.</li>
        <li><strong>A <code>finally</code> always runs</strong> when its <code>try</code> body executed at all — even on <code>return</code> (case v) and even on a propagating exception (case iv inner finally).</li>
        <li><strong>Method overload resolution.</strong> <code>m()</code> vs <code>m(int)</code> are different methods. Case iv calls <code>m()</code>; cases ii, iii (after the divide), and v call <code>m(int)</code>. Note that <code>m()</code> throws checked <code>E</code> while <code>m(int)</code> doesn't.</li>
        <li><strong>Catch order = first match wins.</strong> In case iv, <code>ArithmeticException</code> doesn't match <code>E</code>, but <code>Exception</code> does. The order matters because <code>catch(Exception)</code> placed first would shadow <code>catch(ArithmeticException)</code> — which would actually be a compile error (unreachable catch).</li>
        <li><strong>Default <code>Throwable.toString()</code></strong> = <code>fullClassName + ": " + message</code>. So <code>new E()</code> prints as <code>E: Class Not Found!</code>.</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ---------------- Q3 (variant A: InheritExam) ---------------- */
  { n: "3", marks: 10, topic: "InheritExam — find compile errors then trace",
    questionHtml: `
<pre><code>01. abstract class A {  int a = 55;
02.    A(int a) {
03.       System.out.println("Const: A = "+this.a);
04.       this.a = a;
05.    }
06.    void am() { System.out.println("AM : "+a); }
07.    abstract void d();
08. }
09. class B extends A {  int b = 45;
10.    B(int a, int b) { super(a); this.b = b;
11.       System.out.println("Const: B = "+b+++" "+a);
12.    }
13.    void d() { a++; System.out.println("BD : "+a+" "+b); }
14.    class C extends A {  int a = 35, c = 25;
15.       C(int a, int c) { super(a); this.c = c;
16.          System.out.println("Const: C = "+b+" "+c);
17.       }
18.       void d() { a--; System.out.println("CD : "+a+" "+ ++c); }
19. }}
20. class InheritExam {
21.    public static void main(String args[]) {
22.       B q = new B(44,33); q.a = 99; q.d();
23.       B.C r = q.new C(22,11); r.am(); r.d();
24.       A a = r; a.d(); a.am(); a.a = 200; r.d();
25.    }
26. }</code></pre>`,
    solutionHtml: `
      <p><strong>No compile errors.</strong> Every line is legal Java:</p>
      <ul>
        <li>Abstract class <code>A</code> may have a constructor.</li>
        <li>Inner class <code>C</code> sits inside <code>B</code>, extends <code>A</code>, and is instantiated via <code>q.new C(22,11)</code> — correct syntax for an inner-class instance bound to outer instance <code>q</code>.</li>
        <li>Inside <code>C</code>, the unqualified <code>b</code> on line 16 refers to the enclosing <code>B</code> instance's field <code>b</code> — legal because <code>C</code> is a non-static inner class.</li>
        <li>On line 11, <code>"+b+++"</code> parses as <code>"+ (b++) + "</code>; the local parameter <code>b</code> is post-incremented.</li>
        <li>Each concrete subclass (<code>B</code> and <code>C</code>) supplies its own <code>d()</code>, satisfying <code>A</code>'s abstract method.</li>
      </ul>
      <p><strong>Output:</strong></p>
      <div class="pyq-output">Const: A = 55
Const: B = 33 44
BD : 100 33
Const: A = 55
Const: C = 33 11
AM : 22
CD : 34 12
CD : 33 13
AM : 22
CD : 32 14</div>`,
    explanationHtml: `
      <p><strong>Trace, line by line</strong></p>

      <p><strong>Line 22 — <code>B q = new B(44, 33)</code></strong></p>
      <ol>
        <li><code>super(44)</code> runs <code>A(44)</code>:
          <ul>
            <li><code>A</code>'s instance initializer sets <code>q.a = 55</code>.</li>
            <li>Body prints <strong>"Const: A = 55"</strong> (using <code>this.a</code> = 55, the value <em>before</em> assignment).</li>
            <li><code>this.a = 44</code> → <code>q.a</code> (A's field) = 44.</li>
          </ul>
        </li>
        <li>Back in B: instance initializer sets <code>q.b = 45</code>, then body sets <code>this.b = b</code> (param 33) → <code>q.b = 33</code>.</li>
        <li>Println: <code>"Const: B = " + b++ + " " + a</code>. Here <code>b</code> is the <em>parameter</em> (shadows the field), value 33. Post-increment makes the <em>local</em> parameter 34 (field stays 33). <code>a</code> is the parameter, 44.<br/>Prints <strong>"Const: B = 33 44"</strong>.</li>
      </ol>

      <p><strong>Line 22 (cont) — <code>q.a = 99; q.d();</code></strong></p>
      <ul>
        <li><code>q.a = 99</code> sets <code>A</code>'s field to 99 (B doesn't shadow <code>a</code>).</li>
        <li><code>q.d()</code> runs <code>B.d()</code>: <code>a++</code> → <code>q.a</code> = 100; prints <strong>"BD : 100 33"</strong> (b is field = 33).</li>
      </ul>

      <p><strong>Line 23 — <code>B.C r = q.new C(22, 11)</code></strong></p>
      <ol>
        <li><code>super(22)</code> runs <code>A(22)</code>:
          <ul>
            <li>A's initializer sets <code>r</code>'s A.a to 55.</li>
            <li>Prints <strong>"Const: A = 55"</strong>.</li>
            <li><code>this.a = 22</code> → A's field in <code>r</code> = 22.</li>
          </ul>
        </li>
        <li>C's initializer: <strong><code>r</code>'s C.a = 35</strong> (C declares its own <code>a</code>, shadowing A's), <code>r.c = 25</code>.</li>
        <li>Body sets <code>this.c = c</code> (param 11) → <code>r.c = 11</code>.</li>
        <li>Println: <code>"Const: C = " + b + " " + c</code>. <code>b</code> resolves to enclosing <code>q.b</code> = 33; <code>c</code> = 11. Prints <strong>"Const: C = 33 11"</strong>.</li>
      </ol>

      <p><strong>Line 23 (cont) — <code>r.am(); r.d();</code></strong></p>
      <ul>
        <li><code>r.am()</code> runs <code>A.am()</code>: <code>a</code> resolves to A's field in <code>r</code> = 22. Prints <strong>"AM : 22"</strong>.</li>
        <li><code>r.d()</code> runs <code>C.d()</code>: <code>a--</code> on <strong>C's own a</strong> (35→34); <code>++c</code> on <code>r.c</code> (11→12). Prints <strong>"CD : 34 12"</strong>.</li>
      </ul>

      <p><strong>Line 24 — <code>A a = r; a.d(); a.am(); a.a = 200; r.d();</code></strong></p>
      <ul>
        <li><code>a.d()</code> — dynamic dispatch — runs <code>C.d()</code>. C's a: 34→33; <code>r.c</code>: 12→13. Prints <strong>"CD : 33 13"</strong>.</li>
        <li><code>a.am()</code> runs <code>A.am()</code>: A's <code>a</code> in <code>r</code> still = 22 (C.d() decrements C's a, not A's). Prints <strong>"AM : 22"</strong>.</li>
        <li><code>a.a = 200</code> — <strong>fields are not polymorphic</strong>; resolved by reference type (A). Sets A's a in <code>r</code> = 200. Does <em>not</em> touch C's a.</li>
        <li><code>r.d()</code> runs C.d(): C's a 33→32; r.c 13→14. Prints <strong>"CD : 32 14"</strong>.</li>
      </ul>

      <p><strong>The four traps to remember</strong></p>
      <ol>
        <li><strong>Constructor-body println before <code>this.a = a</code>.</strong> Inside <code>A</code>'s constructor, <code>this.a</code> is still 55 when printed.</li>
        <li><strong>Parameter shadows field.</strong> Line 11's <code>b++</code> mutates the parameter, leaving <code>this.b</code> alone — that's why later prints still see <code>b = 33</code>.</li>
        <li><strong>Field shadowing in C.</strong> C declares <code>int a = 35</code>, so inside C the unqualified <code>a</code> refers to C's a. A's <code>a</code> in the same instance is independent.</li>
        <li><strong>Static binding for fields.</strong> <code>a.a = 200</code> on a reference of type A targets A's field, never C's.</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a> and <a href="../lectures/lecture.html?n=7">Chapter 7 — Methods and Classes</a> (inner classes).</p>`,
  },

  /* ---------------- Q3 (variant B: BlockExam — OR option) ---------------- */
  { n: "3-OR", marks: 10, topic: "BlockExam — initializer order (OR alternative)",
    questionHtml: `
<pre><code>01. class BlockExam {
02.     { System.out.println("B1: s = "+s); }
03.     int a = 11; static int s = 12;
04.     BlockExam(int a) { this.a = a;
05.         System.out.println("B2: a = "+a+",s = "+s); }
06.     { a = 13; s = 14; }
07.     { System.out.println("B3: a = "+a+",s = "+s); }
08.     { s += 15; }
09.     static { System.out.print("B4: s = "+s); }
10.     public static void main(String args[]) {
11.         System.out.println("Main: BlockExam Started!");
12.         new BlockExam(16); new BlockExam(17);
13.     }
14.     { System.out.println("B5: a = "+a+",s = "+s); s++;}
15.     static { System.out.print("B6: s = "+s); }}</code></pre>`,
    solutionHtml: `
      <p><strong>No compile errors.</strong> Output:</p>
      <div class="pyq-output">B4: s = 12B6: s = 12Main: BlockExam Started!
B1: s = 12
B3: a = 13,s = 14
B5: a = 13,s = 29
B2: a = 16,s = 30
B1: s = 30
B3: a = 13,s = 14
B5: a = 13,s = 29
B2: a = 17,s = 30</div>`,
    explanationHtml: `
      <p><strong>Initialization order recap</strong></p>
      <ul>
        <li><strong>Static</strong> field initializers and <strong>static</strong> blocks run <em>once</em>, in source order, when the class is first loaded.</li>
        <li><strong>Instance</strong> field initializers and <strong>instance</strong> initializer blocks run <em>each time</em> a new instance is created, in source order, <em>before</em> the constructor body.</li>
      </ul>

      <p><strong>Phase 1 — class loading (runs once before <code>main</code>):</strong></p>
      <ol>
        <li>Line 3: <code>static int s = 12</code> → <code>s = 12</code>.</li>
        <li>Line 9 (B4 static block): <code>System.out.print("B4: s = 12")</code> — note <code>print</code>, no newline.</li>
        <li>Line 15 (B6 static block): <code>System.out.print("B6: s = 12")</code> — also <code>print</code>.</li>
      </ol>
      <p>So before <code>main</code> ever runs, the console reads: <code>B4: s = 12B6: s = 12</code> — all on one line, no breaks.</p>

      <p><strong>Phase 2 — <code>main</code> starts:</strong> prints <code>"Main: BlockExam Started!"</code> with <code>println</code> (newline). Combined first line is therefore:</p>
      <div class="pyq-output">B4: s = 12B6: s = 12Main: BlockExam Started!</div>

      <p><strong>Phase 3 — <code>new BlockExam(16)</code></strong> (s = 12 going in):</p>
      <ol>
        <li>Instance init runs in source order:
          <ul>
            <li>Line 2 (B1): prints <code>"B1: s = 12"</code>.</li>
            <li>Line 3: <code>a = 11</code>.</li>
            <li>Line 6: <code>a = 13</code>, <code>s = 14</code>.</li>
            <li>Line 7 (B3): prints <code>"B3: a = 13,s = 14"</code>.</li>
            <li>Line 8: <code>s += 15</code> → s = 29.</li>
            <li>Line 14 (B5): prints <code>"B5: a = 13,s = 29"</code>, then <code>s++</code> → s = 30.</li>
          </ul>
        </li>
        <li>Constructor body: <code>this.a = 16</code>; prints <code>"B2: a = 16,s = 30"</code>.</li>
      </ol>

      <p><strong>Phase 4 — <code>new BlockExam(17)</code></strong> (s carries over = 30):</p>
      <ol>
        <li>B1: prints <code>"B1: s = 30"</code>.</li>
        <li><code>a = 11</code>; <code>a = 13</code>, <code>s = 14</code>.</li>
        <li>B3: prints <code>"B3: a = 13,s = 14"</code>.</li>
        <li><code>s += 15</code> → 29.</li>
        <li>B5: prints <code>"B5: a = 13,s = 29"</code>, <code>s++</code> → 30.</li>
        <li>Constructor: <code>a = 17</code>; prints <code>"B2: a = 17,s = 30"</code>.</li>
      </ol>

      <p><strong>Three traps</strong></p>
      <ul>
        <li><strong>Source order, not appearance order.</strong> The B5 instance block (line 14) runs <em>after</em> the B3 block (line 7) because line 14 appears later — even though it's textually <em>below</em> the constructor.</li>
        <li><strong>Static <code>s</code> persists between instances.</strong> The second <code>new</code> sees s = 30, not 12.</li>
        <li><strong><code>print</code> vs <code>println</code>.</strong> Static blocks use <code>print</code> — no newline — so all the bootstrap output runs together on the first line.</li>
      </ul>`,
  },

  /* ---------------- Q4a ---------------- */
  { n: "4a", marks: 5, topic: "Constructor chaining through three levels",
    questionHtml: `
<pre><code>class Base {
    public Base() { System.out.println(" Base "); }
}
class Derived extends Base {
    public Derived() { System.out.println(" Derived "); }
}
class DeriDerived extends Derived {
    public DeriDerived() { System.out.println(" DeriDerived "); }
}
public class Test {
    public static void main(String[] args) {
        Derived b = new DeriDerived();
    }
}</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output"> Base
 Derived
 DeriDerived </div>
      <p>(Each line has the literal leading and trailing space from the string literals.)</p>`,
    explanationHtml: `
      <p>Every constructor begins with an implicit <code>super()</code> call (unless you write an explicit <code>super(...)</code> or <code>this(...)</code>). The chain runs <strong>top-down</strong>:</p>
      <ol>
        <li><code>new DeriDerived()</code> calls <code>super()</code> →</li>
        <li><code>Derived()</code> calls <code>super()</code> →</li>
        <li><code>Base()</code> runs first — prints <strong>" Base "</strong>.</li>
        <li>Control returns to <code>Derived()</code>'s body — prints <strong>" Derived "</strong>.</li>
        <li>Control returns to <code>DeriDerived()</code>'s body — prints <strong>" DeriDerived "</strong>.</li>
      </ol>
      <p>The reference type (<code>Derived b</code>) is irrelevant — the runtime object is <code>DeriDerived</code>, so its full chain runs. See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a>.</p>`,
  },

  /* ---------------- Q4b ---------------- */
  { n: "4b", marks: 5, topic: "Override + visibility widening + private hiding",
    questionHtml: `
<pre><code>class Automobile {
    private String drive() { return " Driving _ vehicle "; }
}
class Car extends Automobile {
    protected String drive() { return " Driving _car "; }
}
public class ElectricCar extends Car {
    @Override
    public final String drive() { return " Driving _an_ electric _car "; }

    public static void main(String[] wheels) {
        final Car car = new ElectricCar();
        System.out.print(car.drive());
    }
}</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output"> Driving _an_ electric _car </div>
      <p>(No newline — <code>print</code>, not <code>println</code>. The <code>_</code> characters are literal as written in the source.)</p>`,
    explanationHtml: `
      <p><strong>What's actually being tested</strong></p>
      <ul>
        <li><strong><code>private</code> methods are not inherited and cannot be overridden.</strong> <code>Automobile.drive()</code> is invisible to <code>Car</code> and <code>ElectricCar</code>. <code>Car.drive()</code> is therefore a <em>new</em> method, not an override.</li>
        <li><strong>Access can widen on override, never narrow.</strong> <code>Car.drive()</code> is <code>protected</code>; <code>ElectricCar.drive()</code> is <code>public</code> — legal. Going the other direction (<code>protected</code> → package-private, or any → <code>private</code>) would be a compile error.</li>
        <li><strong><code>@Override</code> validity.</strong> <code>ElectricCar.drive()</code> overrides <code>Car.drive()</code> ✓ — annotation compiles. Adding <code>@Override</code> to <code>Car.drive()</code> would <em>fail</em> because Automobile's drive is private.</li>
        <li><strong><code>final</code> on a method</strong> means no further override allowed in subclasses. Doesn't affect this output.</li>
        <li><strong>Dynamic dispatch.</strong> <code>car.drive()</code>: reference is <code>Car</code>, runtime object is <code>ElectricCar</code>. Compile-time check: does <code>Car</code> have <code>drive()</code>? Yes. Runtime: dispatches to <code>ElectricCar.drive()</code>.</li>
        <li>The <code>final</code> on the local <code>car</code> variable just prevents reassignment of the reference — irrelevant to dispatch.</li>
      </ul>
      <p><strong>Edge case to remember.</strong> If you change <code>Automobile.drive()</code> from <code>private</code> to <code>protected</code>, the chain <em>does</em> become an override chain — but <code>Car.drive()</code>'s return type and signature would now have to comply with overriding rules.</p>`,
  },

  /* ---------------- Q5a ---------------- */
  { n: "5a", marks: 5, topic: "Annotations — write class Alpha to match expected output",
    questionHtml: `
<pre><code>class AnnotationExam {
    public static void main(String[] args) throws NoSuchMethodException {
        Annotation[] annos = Alpha.class.getAnnotations();
        System.out.println("All annotations for Alpha:");
        for (Annotation a : annos) System.out.println(a);
        annos = Alpha.class.getMethod("m").getAnnotations();
        System.out.println("All annotations for m:");
        for (Annotation a : annos) System.out.println(a);
    }
}</code></pre>
      <p>Required output:</p>
      <div class="pyq-output">All annotations for Alpha:
@A2(s2="Class Alpha")
@A1(s1="Alpha A1", n1=55)
All annotations for m:
@A2(s2="Alpha method M")
@A1(s1="Alpha M A1", n1=45)
@A3()</div>`,
    solutionHtml: `
      <p><strong>Define three annotations and the <code>Alpha</code> class:</strong></p>
<pre><code>import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@interface A1 { String s1(); int n1(); }

@Retention(RetentionPolicy.RUNTIME)
@interface A2 { String s2(); }

@Retention(RetentionPolicy.RUNTIME)
@interface A3 { }

@A2(s2 = "Class Alpha")
@A1(s1 = "Alpha A1", n1 = 55)
class Alpha {
    @A2(s2 = "Alpha method M")
    @A1(s1 = "Alpha M A1", n1 = 45)
    @A3
    public void m() { }
}</code></pre>
      <p>(Add <code>import java.lang.annotation.Annotation;</code> to <code>AnnotationExam</code> as well — the snippet uses the type without qualifying it.)</p>`,
    explanationHtml: `
      <p><strong>Five mandatory ingredients</strong></p>
      <ol>
        <li><strong><code>@Retention(RUNTIME)</code> on every annotation.</strong> Without it the default is <code>CLASS</code> — the annotations are kept in the .class file but discarded by the classloader, so reflective <code>getAnnotations()</code> returns an empty array.</li>
        <li><strong>Element types match.</strong> A1 needs both <code>String s1()</code> and <code>int n1()</code>; A2 needs <code>String s2()</code>; A3 has none.</li>
        <li><strong>Declaration order matches print order.</strong> Modern HotSpot returns <code>getAnnotations()</code> in textual declaration order. The expected output lists <code>@A2</code> before <code>@A1</code> — so place <code>@A2</code> above <code>@A1</code> in the source.</li>
        <li><strong>String values use <code>=</code> assignment</strong>: <code>@A2(s2 = "Class Alpha")</code>. Quoted exactly as required.</li>
        <li><strong>For methods, declare in order: <code>@A2</code>, <code>@A1</code>, <code>@A3</code></strong> — matching the three-line method-annotation block in the expected output.</li>
      </ol>
      <p><strong>Why <code>@A3()</code> with empty parens in the output?</strong> <code>Annotation.toString()</code> always includes parentheses, even when the annotation has no elements. Writing <code>@A3</code> (no parens) at the use site is identical to <code>@A3()</code>; both serialize as <code>@A3()</code>.</p>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, and Annotations</a>.</p>`,
  },

  /* ---------------- Q5b ---------------- */
  { n: "5b", marks: 5, topic: "Conversion errors — find every illegal assignment",
    questionHtml: `
<pre><code>01. class ConversionExam {
02.     public static void main(String[] args) {
03.         byte bt = (byte) 0.0001;
04.         bt += 1;
05.         bt = bt - 1;
06.         boolean bl = (boolean) false;
07.         bl = (boolean) bt;
08.         float f = 172.53;
09.         f = f + 4.3;
10.         char c = bt;   } }</code></pre>`,
    solutionHtml: `
      <p><strong>Five compile errors</strong> (lines 5, 7, 8, 9, 10). Lines 3, 4, 6 compile.</p>
      <ul class="pyq-errors">
        <li><strong>Line 5</strong> — <code>error: incompatible types: possible lossy conversion from int to byte</code>.<br/><code>bt - 1</code> binary-promotes both operands to <code>int</code>. Assigning <code>int</code> to <code>byte</code> needs an explicit cast.<br/><em>Fix:</em> <code>bt = (byte)(bt - 1);</code></li>
        <li><strong>Line 7</strong> — <code>error: inconvertible types; cannot cast byte to boolean</code>.<br/><code>boolean</code> is <em>not</em> a numeric type — no cast (implicit or explicit) exists between numeric primitives and <code>boolean</code>.<br/><em>Fix:</em> there isn't one in cast form. Use a comparison: <code>bl = (bt != 0);</code></li>
        <li><strong>Line 8</strong> — <code>error: incompatible types: possible lossy conversion from double to float</code>.<br/><code>172.53</code> is a <code>double</code> literal. Assigning <code>double</code> to <code>float</code> needs a cast or the <code>f</code> suffix.<br/><em>Fix:</em> <code>float f = 172.53f;</code></li>
        <li><strong>Line 9</strong> — <code>error: incompatible types: possible lossy conversion from double to float</code>.<br/><code>f + 4.3</code> binary-promotes to <code>double</code> (because <code>4.3</code> is a <code>double</code> literal). Result can't go back into <code>float</code> implicitly.<br/><em>Fix:</em> <code>f = (float)(f + 4.3);</code> or <code>f = f + 4.3f;</code></li>
        <li><strong>Line 10</strong> — <code>error: incompatible types: possible lossy conversion from byte to char</code>.<br/><code>byte</code> is signed 8-bit; <code>char</code> is unsigned 16-bit. Java treats this as narrowing (the sign-extension to 16-bit then reinterpret could lose information).<br/><em>Fix:</em> <code>char c = (char) bt;</code></li>
      </ul>`,
    explanationHtml: `
      <p><strong>Why lines 3, 4, 6 are fine</strong></p>
      <ul>
        <li><strong>Line 3 — <code>byte bt = (byte) 0.0001;</code></strong> The explicit cast tells the compiler "I accept the loss." Result: 0.</li>
        <li><strong>Line 4 — <code>bt += 1;</code></strong> Compound assignment <code>+=</code> includes a built-in implicit narrowing cast — JLS §15.26.2 makes <code>bt += 1</code> equivalent to <code>bt = (byte)(bt + 1)</code>. This is the asymmetry students miss: <code>bt += 1</code> compiles, but <code>bt = bt + 1</code> does not.</li>
        <li><strong>Line 6 — <code>boolean bl = (boolean) false;</code></strong> Casting boolean→boolean is a redundant identity cast. Allowed (just useless).</li>
      </ul>

      <p><strong>The mental model</strong></p>
      <p>Java has two conversion categories:</p>
      <ol>
        <li><strong>Numeric ↔ numeric:</strong> widening is automatic (<code>byte → int → long → float → double</code>); narrowing always needs an explicit cast.</li>
        <li><strong>Numeric ↔ boolean:</strong> <em>no</em> conversion in either direction, ever. Even an explicit cast fails. Use a comparison expression.</li>
      </ol>
      <p>The trickiest case is <strong>byte ↔ char</strong>: both fit in 16 bits or fewer, but the signed/unsigned mismatch makes it a narrowing conversion, requiring a cast.</p>
      <p>See <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types & Conversions</a>.</p>`,
  },

  /* ---------------- Q6 (variant A: Animal class) ---------------- */
  { n: "6", marks: 10, topic: "Write class Animal so MainApp produces given output",
    questionHtml: `
<pre><code>01. interface Action { String move(); }
02. class Fish extends Animal {
03.     public Fish(double weight, String movementType)
04.     { super(weight, movementType); }
05.     public double getPrice(double pricePerKg)
06.     { return getWeight()*pricePerKg; }
07. }
08. class MainApp { static int line = 0;
09.     static void p(String msg) {System.out.println(line++ +": "+ msg);}
10.     public static void main(String[] args) {
11.         Fish shark = new Fish(350.0, "Swimming"); p(shark.eat("Tuna"));
12.         p(shark.sleep(120)); p("Shark's price: "+shark.getPrice(200));
13.         Action action = shark; p(action.move());
14.         var lion = new Animal(250.0, "Running"); p(lion.eat("Deer"));
15.         p(lion.sleep(240)); p("Lion's weight: "+lion.getWeight());
16.         action = lion; p(action.move());
17.     }
18. }</code></pre>
      <p>Required output:</p>
      <div class="pyq-output">0: Eating Tuna...
1: Sleeping for 120 min...
2: Shark's price: 70000.0
3: Swimming
4: Eating Deer...
5: Sleeping for 240 min...
6: Lion's weight: 250.0
7: Running</div>
      <p>Constraint: <strong>only private instance variables</strong>.</p>`,
    solutionHtml: `
<pre><code>class Animal implements Action {
    private double weight;
    private String movementType;

    public Animal(double weight, String movementType) {
        this.weight = weight;
        this.movementType = movementType;
    }

    public String eat(String food)  { return "Eating " + food + "..."; }
    public String sleep(int min)    { return "Sleeping for " + min + " min..."; }
    public double getWeight()       { return weight; }

    @Override
    public String move()            { return movementType; }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Five things the spec forces on the class</strong></p>
      <ol>
        <li><strong>Constructor signature.</strong> <code>Fish</code>'s constructor calls <code>super(weight, movementType)</code> → Animal must have <code>Animal(double, String)</code>.</li>
        <li><strong><code>implements Action</code>.</strong> Line 13 does <code>Action action = shark;</code> — Fish must be assignable to <code>Action</code>. Easiest path: Animal implements Action, Fish inherits.</li>
        <li><strong><code>move()</code> returns <code>movementType</code>.</strong> For shark it must print <code>Swimming</code>; for lion <code>Running</code>. Both values came from the constructor's second argument — so <code>move()</code> just returns the stored field.</li>
        <li><strong><code>getWeight()</code> public.</strong> Fish.getPrice() (line 6) calls it directly, and MainApp (line 15) calls <code>lion.getWeight()</code>. Since field is private, the public getter is the only way out.</li>
        <li><strong>String formatting.</strong> Pay attention to the exact suffix: <code>"Eating " + food + "..."</code> (three dots) and <code>"Sleeping for " + min + " min..."</code>. The <code>line++</code> prefix and <code>": "</code> separator come from <code>MainApp.p()</code>.</li>
      </ol>

      <p><strong>Verification trace</strong></p>
      <ul>
        <li>Line 11: <code>shark.eat("Tuna")</code> → <code>"Eating Tuna..."</code> → printed as <code>0: Eating Tuna...</code> ✓</li>
        <li>Line 12: <code>shark.sleep(120)</code> → <code>"Sleeping for 120 min..."</code> → <code>1: ...</code> ✓; <code>shark.getPrice(200)</code> = 350.0 × 200 = 70000.0 → <code>2: Shark's price: 70000.0</code> ✓</li>
        <li>Line 13: <code>action.move()</code> → <code>"Swimming"</code> → <code>3: Swimming</code> ✓</li>
        <li>Line 14: <code>var lion = new Animal(...)</code> — <code>var</code> infers <code>Animal</code>; <code>lion.eat("Deer")</code> → <code>4: Eating Deer...</code> ✓</li>
        <li>Line 15–16: <code>5: Sleeping for 240 min...</code>, <code>6: Lion's weight: 250.0</code>, <code>7: Running</code> ✓</li>
      </ul>

      <p><strong>Two common wrong answers</strong></p>
      <ul>
        <li>Making <code>Fish</code> implement <code>Action</code> instead of Animal. Works for line 13 (<code>Action action = shark</code>) but breaks line 16 (<code>action = lion</code>) — <code>lion</code> is type Animal, and Animal wouldn't implement Action.</li>
        <li>Storing <code>movementType</code> as <code>protected</code> or package-private to "make it accessible." Forbidden — spec says <em>only private</em> instance variables.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  /* ---------------- Q6 (variant B: InterfaceExam — OR option) ---------------- */
  { n: "6-OR", marks: 10, topic: "Write interfaces A, B, C for InterfaceExam (OR alternative)",
    questionHtml: `
<pre><code>01. class InterfaceExam implements B,C { int a = 50;
02.     static int line = 0;
03.     static void p(String msg) {System.out.println(line++ +": "+ msg);}
04.     public static void main(String args[]) { p("Start");
05.         InterfaceExam t = new InterfaceExam(); t.am(1); t.bm();
06.         p(t.cm()); B b = t; B.C c = t;
07.         A a = b; p(A.bm());
08.         a.am(2);  b.am(3);   b.bm(); c.bm();
09.         p(c.cm());
10.         p(A.a+" "+B.a+" "+B.b+" "+B.c+" "+C.a);
11.     }
12.     public void am(int i) { p("AM: = "+c); }
13.     public void bm() { p("BM: = "+a); }
14. }</code></pre>
      <p>Required output:</p>
      <div class="pyq-output">0: Start
1: AM: = 30
2: BM: = 50
3: C.cm = 40
4: A.bm = 10
5: AM: = 30
6: AM: = 30
7: BM: = 50
8: BM: = 50
9: C.cm = 40
10: 10 10 20 30 40</div>`,
    solutionHtml: `
<pre><code>interface A {
    int a = 10;
    void am(int i);
    static String bm() { return "A.bm = 10"; }
}

interface B extends A {
    int a = 10, b = 20, c = 30;
    void bm();                                    // instance bm — different from A.bm (static)

    interface C {                                 // nested B.C
        void bm();
        default String cm() { return "C.cm = 40"; }
    }
}

interface C extends B.C {                         // top-level C, extends nested B.C
    int a = 40;
}</code></pre>`,
    explanationHtml: `
      <p><strong>Constraints decoded from the code + expected output</strong></p>
      <ol>
        <li><strong><code>implements B, C</code></strong> — InterfaceExam must satisfy top-level B and top-level C.</li>
        <li><strong><code>B.C c = t;</code></strong> — there is also a <em>nested</em> interface <code>C</code> inside <code>B</code>, distinct from the top-level <code>C</code>, and <code>InterfaceExam</code> must be assignable to it. The fix: make top-level <code>C extends B.C</code>. Then <code>implements C</code> automatically pulls in <code>B.C</code>.</li>
        <li><strong>Inheritance chain <code>A ← B ← B.C</code>?</strong> Not needed. We only need <code>c.bm()</code> and <code>c.cm()</code> to resolve. So <code>B.C</code> declares its own abstract <code>bm()</code> and a default <code>cm()</code>. <code>InterfaceExam</code>'s single <code>bm()</code> override satisfies both <code>B.bm()</code> and <code>B.C.bm()</code> (same signature).</li>
        <li><strong><code>A.bm()</code> static</strong> returns <code>"A.bm = 10"</code> (line 7's output: <code>4: A.bm = 10</code>). Static interface methods are not inherited, so <code>A.bm()</code> and the instance <code>B.bm()</code> coexist without conflict.</li>
        <li><strong>Field constants from line 10's output <code>10 10 20 30 40</code>:</strong>
          <ul>
            <li><code>A.a</code> = 10</li>
            <li><code>B.a</code> = 10 (B redeclares <code>a</code>, shadowing A.a — both happen to be 10)</li>
            <li><code>B.b</code> = 20</li>
            <li><code>B.c</code> = 30</li>
            <li><code>C.a</code> = 40 (top-level C)</li>
          </ul>
        </li>
        <li><strong>Where does <code>c</code> in <code>am()</code> come from?</strong> Inside <code>InterfaceExam.am()</code>, <code>p("AM: = "+c)</code> — unqualified <code>c</code>. InterfaceExam doesn't declare <code>c</code>. It inherits constants from B (b=20, c=30) and from top-level C (a=40). The unqualified <code>c</code> resolves to <code>B.c = 30</code>. Output: <code>AM: = 30</code> ✓</li>
        <li><strong>Where does <code>a</code> in <code>bm()</code> come from?</strong> InterfaceExam declares <code>int a = 50;</code> (line 1) — its <em>own field</em>, shadowing all inherited <code>a</code> constants. Output: <code>BM: = 50</code> ✓</li>
      </ol>

      <p><strong>Trace verification</strong></p>
      <ol>
        <li><code>p("Start")</code> → <code>0: Start</code> ✓</li>
        <li><code>t.am(1)</code> → <code>InterfaceExam.am()</code> prints <code>"AM: = "+c</code> = <code>"AM: = 30"</code> → <code>1: AM: = 30</code> ✓</li>
        <li><code>t.bm()</code> → <code>InterfaceExam.bm()</code> prints <code>"BM: = "+a</code> = <code>"BM: = 50"</code> → <code>2: BM: = 50</code> ✓</li>
        <li><code>t.cm()</code> → inherited from <code>B.C</code>'s default → <code>"C.cm = 40"</code> → <code>3: C.cm = 40</code> ✓</li>
        <li><code>A.bm()</code> static → <code>"A.bm = 10"</code> → <code>4: A.bm = 10</code> ✓</li>
        <li><code>a.am(2)</code>, <code>b.am(3)</code> — both dispatch dynamically to <code>InterfaceExam.am()</code> → both print <code>AM: = 30</code> → lines 5 and 6 ✓</li>
        <li><code>b.bm()</code>, <code>c.bm()</code> — both dispatch to <code>InterfaceExam.bm()</code> → both print <code>BM: = 50</code> → lines 7 and 8 ✓</li>
        <li><code>c.cm()</code> → <code>B.C</code> default → <code>9: C.cm = 40</code> ✓</li>
        <li>Line 10 builds the constants string → <code>10: 10 10 20 30 40</code> ✓</li>
      </ol>

      <p><strong>Three Java rules this question quietly tests</strong></p>
      <ul>
        <li><strong>A subinterface may shadow a superinterface's field</strong> by redeclaring it. <code>B.a</code> and <code>A.a</code> are independent constants, even with the same name and value.</li>
        <li><strong>Static interface methods are not inherited</strong> by subinterfaces or implementers. So <code>A.bm()</code> (static) does not collide with <code>B.bm()</code> (instance), and neither is reachable as <code>B.bm()</code> via static call.</li>
        <li><strong>Nested interfaces are independent types.</strong> <code>B.C</code> ≠ top-level <code>C</code>. They only become related when you explicitly extend.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  ],
};

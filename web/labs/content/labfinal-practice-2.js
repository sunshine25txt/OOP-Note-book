/* Lab Final · Practice Set 2 — content (window.LABPYQ).
   MOCK paper (not a real past paper). Same three archetypes as the 2021 finals.
   Solutions verified by compiling + running with JDK 25 against the exact target output. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  /* ---------- Q1 : reverse-engineer class C (overload vs override) ---------- */
  const PROV1 = `
// PQ1.java  (provided — you cannot change it)
abstract class A {
    int i; A(int i) { this.i = i; }
    int m(int j) { return i + j; }
    abstract int m2(int j, int k);
}
class B extends A {
    B(int i) { super(i); }
    int m2(int x, int y) { return x + y; }
}
public class PQ1 {
    public static void main(String[] args) {
        C c = new C(10); B b = new B(3);
        System.out.println("Start");
        System.out.println("1:" + c.m2(6, 6));
        System.out.println("2:" + c.m2(7));
        System.out.println("3:" + c.m(5));
        A a = c;
        System.out.println("4:" + a.m2(6, 6));
        System.out.println("5:" + a.m(5));
        a = b;
        System.out.println("6:" + a.m(5));
        System.out.println("7:" + a.m2(2, 4));
        new C(20);
    }
}`;
  const OUT1 = `
C loaded
built i=10
Start
1:36
2:107
3:30
4:36
5:30
6:8
7:6
built i=20`;
  const SOL1 = `
// C.java
class C extends A {
    static { System.out.println("C loaded"); }
    { System.out.println("built i=" + i); }    // runs after super() has set i
    C(int v) { super(v); }
    int m2(int j, int k) { return j * k; }      // OVERRIDE (two-arg, matches abstract)
    int m2(int j)        { return j + 100; }    // OVERLOAD (one-arg, brand-new signature)
    int m(int j) { return super.m(j) * 2; }     // override that calls super.m
}`;

  /* ---------- Q2 : packages + interface constant + default inheritance ---------- */
  const PROV2 = `
// PQ2.java  (provided — package ex2)
package ex2;
class S implements ex2.p3.PC.IPC2 {}
public class PQ2 {
    public static void main(String[] args) {
        System.out.println("Start");
        ex2.p1.PA pa = new ex2.p1.PA();
        System.out.println(pa.tag("hi"));
        System.out.println(pa.m4(5));
        ex2.p3.PC.IPC ipc = pa;
        System.out.println(ipc.m4(8));
        ex2.p1.p2.PB pb = new ex2.p1.p2.PB();
        System.out.println(pb.m(9, 4));
        System.out.println(pb.scaled(4));
        ex2.p3.PC pc = pb;
        System.out.println(pc.scaled(2));
        System.out.println(ex2.p3.PC.m3("v="));
        S s = new S();
        System.out.println(s.m2(5));
        System.out.println("K=" + ex2.p3.PC.K);
    }
}`;
  const OUT2 = `
Start
<hi>
15
24
5
40
20
v=10
15
K=10`;
  const PC2 = `
// ex2/p3/PC.java
package ex2.p3;
public interface PC {
    int K = 10;                                   // implicitly public static final
    int m(int a, int b);
    default int scaled(int x) { return x * K; }   // default reads the constant
    static String m3(String s) { return s + K; }  // static reads the constant
    interface IPC {
        int FACTOR = 3;
        default int m4(int x) { return x * FACTOR; }
    }
    interface IPC2 {
        default int m2(int x) { return x + K; }    // nested interface reads outer K by simple name
    }
}`;
  const PA2 = `
// ex2/p1/PA.java
package ex2.p1;
public class PA implements ex2.p3.PC.IPC {
    public String tag(String s) { return "<" + s + ">"; }
    // m4 is INHERITED as a default from IPC
}`;
  const PB2 = `
// ex2/p1/p2/PB.java
package ex2.p1.p2;
public class PB implements ex2.p3.PC {
    public int m(int a, int b) { return a - b; }
    // scaled is INHERITED as a default from PC
}`;

  /* ---------- Q3 : rethrow with wrapping (cause) + multi-catch ---------- */
  const PROV3 = `
// PQ3.java  (provided)
public class PQ3 {
    public static void main(String[] args) {
        for (int n = 0; n < 4; n++) {
            System.out.println("Case: " + n);
            try {
                if (n == 0) Exc.a();
                else if (n == 1) Exc.b();
                else if (n == 2) Exc.c();
                else System.out.println("no-op");
            } catch (NewExc ex) {
                System.out.println("Caught " + ex);
                System.out.println("  cause: " + ex.getCause());
            } catch (RuntimeException ex) {
                System.out.println("Runtime: " + ex.getMessage());
            }
        }
        System.out.println("Exam Ended");
    }
}`;
  const OUT3 = `
Case: 0
Caught NewExc(math failed)
  cause: java.lang.ArithmeticException: / by zero
Case: 1
Caught NewExc(parse failed)
  cause: java.lang.NumberFormatException: For input string: "12x"
Case: 2
Runtime: bad state
Case: 3
no-op
Exam Ended`;
  const NEWEXC3 = `
// NewExc.java
class NewExc extends Exception {                            // checked
    NewExc(String msg, Throwable cause) { super(msg, cause); }  // forwards the cause
    public String toString() { return "NewExc(" + getMessage() + ")"; }
}`;
  const EXC3 = `
// Exc.java
class Exc {
    static void a() throws NewExc {
        try { int x = 5 / 0; }
        catch (ArithmeticException e) { throw new NewExc("math failed", e); }
    }
    static void b() throws NewExc {
        try { int v = Integer.parseInt("12x"); }
        catch (NumberFormatException e) { throw new NewExc("parse failed", e); }
    }
    static void c() { throw new IllegalStateException("bad state"); }
}`;

  window.LABPYQ = {
    id: "labfinal-practice-2",
    year: "Practice",
    label: "Practice Set 2",
    course: "CSE 234 — OOP Lab · SUST · MOCK practice paper (not a real past paper) · 60 marks · 1 hr 20 min",
    marks: 60,
    sources: [],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class C (overload vs override + super.m)",
        questionHtml:
          `<p>Write <code>C.java</code> so that running <code>main</code> in the provided <code>PQ1</code> produces the target output. You cannot change the provided file.</p>` +
          code(PROV1) +
          `<p><b>Target output:</b></p>` + code(OUT1),
        solutionHtml: code(SOL1),
        explanationHtml:
          `<ul>` +
          `<li>Static block <b>"C loaded"</b> runs once; the instance block <b>"built i=.."</b> runs on every construction. Because instance initializers run right after <code>super()</code> returns, <code>i</code> is already set → "built i=10", then "built i=20".</li>` +
          `<li><b>Overload vs override:</b> <code>c.m2(6,6)</code> picks the two-arg <em>override</em> (=36); <code>c.m2(7)</code> picks the one-arg <em>overload</em> (=107). Overloads are chosen at compile time from the static type — <code>a.m2(7)</code> would <i>not</i> compile because <code>A</code> declares only <code>m2(int,int)</code>, which is why the driver calls <code>c.m2(7)</code> through the <code>C</code> reference.</li>` +
          `<li><code>C.m</code> calls <code>super.m(5)=i+5=15</code>, then doubles → 30. Through the <code>A</code> reference, <code>a.m(5)</code> still dispatches to <code>C.m</code> (=30); for <code>b</code> (no override) it is <code>A.m=3+5=8</code>.</li>` +
          `<li><code>a.m2(6,6)</code> via the <code>A</code> reference dispatches dynamically to <code>C.m2(int,int)=36</code>; for <code>b</code> → <code>B.m2=x+y=6</code>.</li>` +
          `</ul>`,
      },
      {
        n: "2", marks: 20, topic: "Packages & nested interfaces — interface constant + inherited defaults",
        questionHtml:
          `<p>Create <code>PA</code> (pkg <code>ex2.p1</code>), <code>PB</code> (pkg <code>ex2.p1.p2</code>) and interface <code>PC</code> (pkg <code>ex2.p3</code>) so the provided <code>PQ2</code> prints the target output.</p>` +
          code(PROV2) +
          `<p><b>Target output:</b></p>` + code(OUT2),
        solutionHtml:
          `<p><b>PC.java</b> — interface constant <code>K</code>, a static method, and two nested interfaces:</p>` + code(PC2) +
          `<p><b>PA.java</b> — implements <code>PC.IPC</code> (inherits <code>m4</code>):</p>` + code(PA2) +
          `<p><b>PB.java</b> — implements <code>PC</code> (inherits <code>scaled</code>):</p>` + code(PB2),
        explanationHtml:
          `<ul>` +
          `<li><code>K</code> is an interface field, so it is implicitly <code>public static final</code> = 10. It is read by the default <code>scaled</code> (<code>x*K</code>), the static <code>m3</code> (<code>s+K</code> → "v=10"), and even by the nested <code>IPC2.m2</code> (<code>x+K</code>) using the simple name <code>K</code> — nested types see the enclosing interface's members.</li>` +
          `<li><b>Default-method inheritance:</b> <code>PA</code> declares no <code>m4</code> — it inherits <code>IPC</code>'s default (<code>x*3</code> → 15, 24). <code>PB</code> declares no <code>scaled</code> — it inherits <code>PC</code>'s default (<code>x*K</code> → 40, 20), callable on both the <code>PB</code> and <code>PC</code> references.</li>` +
          `<li>Empty <code>S implements PC.IPC2</code> uses the default <code>m2</code> (<code>x+K=15</code>); <code>PA.tag = "&lt;"+s+"&gt;"</code> → "&lt;hi&gt;"; <code>PB.m = a−b = 5</code>.</li>` +
          `</ul>`,
      },
      {
        n: "3", marks: 20, topic: "Custom checked exception — rethrow with cause",
        questionHtml:
          `<p>Write <code>Exc</code> (static <code>a/b/c</code>) and <code>NewExc</code> so the provided <code>PQ3</code> prints the target output.</p>` +
          code(PROV3) +
          `<p><b>Target output:</b></p>` + code(OUT3),
        solutionHtml:
          `<p><b>NewExc.java</b> — a checked exception with a <code>(message, cause)</code> constructor:</p>` + code(NEWEXC3) +
          `<p><b>Exc.java</b>:</p>` + code(EXC3),
        explanationHtml:
          `<ul>` +
          `<li><b>Rethrow with wrapping:</b> <code>a()</code> and <code>b()</code> each catch a low-level exception and re-throw it wrapped as <code>new NewExc(msg, cause)</code>. <code>super(msg, cause)</code> preserves the original, so the driver's <code>ex.getCause()</code> prints the underlying <code>ArithmeticException</code> / <code>NumberFormatException</code>.</li>` +
          `<li><b>Multi-catch ordering:</b> <code>NewExc</code> (checked) is caught by the first <code>catch</code>; the <code>IllegalStateException</code> from <code>c()</code> is unchecked and falls through to <code>catch (RuntimeException)</code>, which prints only its message.</li>` +
          `<li><code>toString()</code> drives the "Caught NewExc(...)" line; <code>getCause()</code> drives the "  cause: ..." line. <code>n=3</code> throws nothing → "no-op".</li>` +
          `</ul>`,
      },
    ],
  };
})();

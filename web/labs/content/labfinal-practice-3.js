/* Lab Final · Practice Set 3 — content (window.LABPYQ).
   MOCK paper (not a real past paper). Same three archetypes as the 2021 finals.
   Solutions verified by compiling + running with JDK 25 against the exact target output. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  /* ---------- Q1 : reverse-engineer class C (interleaved builds, two overrides) ---------- */
  const PROV1 = `
// PQ1.java  (provided — you cannot change it)
abstract class A {
    int i; A(int i) { this.i = i; }
    int m(int j) { return 2 * i + j; }
    abstract int m2(int j, int k);
    void show() { System.out.println("A.i=" + i); }
}
class B extends A {
    B(int i) { super(i + 1); }
    int m2(int x, int y) { return x + y; }
}
public class PQ1 {
    public static void main(String[] args) {
        C c1 = new C(3);
        System.out.println("---");
        C c2 = new C(5);
        B b = new B(4);
        System.out.println("Start");
        System.out.println("1:" + c1.m2(6, 6));
        System.out.println("2:" + b.m2(6, 6));
        A a = c1;
        System.out.println("3:" + a.m(10));
        a.show();
        System.out.println("4:" + a.i);
        a = b;
        System.out.println("5:" + a.m(10));
        a.show();
        c1.i += 100;
        System.out.println("6:" + a.i);
        System.out.println("7:" + c1.i);
    }
}`;
  const OUT1 = `
== C ready ==
ctor tag=7
---
ctor tag=11
Start
1:35
2:12
3:22
C.i=6,tag=7
4:6
5:20
A.i=5
6:5
7:106`;
  const SOL1 = `
// C.java
class C extends A {
    static { System.out.println("== C ready =="); }
    int tag;
    { tag = i + 1; System.out.println("ctor tag=" + tag); }   // i already set by super()
    C(int v) { super(v * 2); }                  // i = v*2  (3 -> 6, 5 -> 10)
    int m2(int j, int k) { return j * k - 1; }  // 6*6-1 = 35
    void show() { System.out.println("C.i=" + i + ",tag=" + tag); }   // override
}`;

  /* ---------- Q2 : packages + interface-extends-interface + overridden default ---------- */
  const PROV2 = `
// PQ2.java  (provided — package ex3)
package ex3;
public class PQ2 {
    public static void main(String[] args) {
        System.out.println("Start");
        ex3.p1.PA pa = new ex3.p1.PA();
        System.out.println(pa.hello(5));
        System.out.println(pa.world(5));
        System.out.println(pa.combo(5));
        ex3.p3.PC.Base base = pa;
        System.out.println(base.hello(2));
        System.out.println(base.world(2));
        ex3.p3.PC.IPC2 ipc2 = pa;
        System.out.println(ipc2.combo(3));
        ex3.p1.p2.PB pb = new ex3.p1.p2.PB();
        System.out.println(pb.m(4, 5));
        System.out.println(ex3.p3.PC.m3("Hi"));
    }
}`;
  const OUT2 = `
Start
50
7
57
20
4
35
14
HiHi`;
  const PC2 = `
// ex3/p3/PC.java
package ex3.p3;
public interface PC {
    int m(int a, int b);
    static String m3(String s) { return s + s; }
    interface Base {
        default int hello(int x) { return x + 1; }
        default int world(int x) { return x + 2; }
    }
    interface IPC2 extends Base {                 // interface extends interface
        default int combo(int x) { return hello(x) + world(x); }
    }
}`;
  const PA2 = `
// ex3/p1/PA.java
package ex3.p1;
public class PA implements ex3.p3.PC.IPC2 {
    public int hello(int x) { return x * 10; }    // OVERRIDES the inherited default
    // world and combo are inherited as defaults
}`;
  const PB2 = `
// ex3/p1/p2/PB.java
package ex3.p1.p2;
public class PB implements ex3.p3.PC {
    public int m(int a, int b) { return a + b * 2; }
}`;

  /* ---------- Q3 : nested try / finally ordering + two-level cause chain ---------- */
  const PROV3 = `
// PQ3.java  (provided)
public class PQ3 {
    static void risky(int n) {
        try {
            System.out.println("try " + n);
            if (n == 1) throw new RuntimeException("boom");
            System.out.println("after " + n);
        } finally {
            System.out.println("inner finally " + n);
        }
    }
    public static void main(String[] args) {
        for (int n = 0; n < 2; n++) {
            try {
                risky(n);
            } catch (RuntimeException e) {
                System.out.println("outer catch: " + e.getMessage());
            }
        }
        System.out.println("--- chain ---");
        try {
            Exc.deep();
        } catch (NewExc ex) {
            System.out.println(ex);
            System.out.println("cause1: " + ex.getCause());
            System.out.println("cause2: " + ex.getCause().getCause());
        }
        System.out.println("Exam Ended");
    }
}`;
  const OUT3 = `
try 0
after 0
inner finally 0
try 1
inner finally 1
outer catch: boom
--- chain ---
NewExc:level1
cause1: java.lang.IllegalStateException: level2
cause2: java.lang.ArithmeticException: level3
Exam Ended`;
  const NEWEXC3 = `
// NewExc.java
class NewExc extends Exception {
    NewExc(String m, Throwable c) { super(m, c); }
    public String toString() { return "NewExc:" + getMessage(); }
}`;
  const EXC3 = `
// Exc.java
class Exc {
    static void deep() throws NewExc {
        try {
            try {
                throw new ArithmeticException("level3");
            } catch (ArithmeticException e) {
                throw new IllegalStateException("level2", e);   // wraps level3
            }
        } catch (IllegalStateException e) {
            throw new NewExc("level1", e);                      // wraps level2
        }
    }
}`;

  window.LABPYQ = {
    id: "labfinal-practice-3",
    year: "Practice",
    label: "Practice Set 3",
    course: "CSE 234 — OOP Lab · SUST · MOCK practice paper (not a real past paper) · 60 marks · 1 hr 20 min",
    marks: 60,
    sources: [],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class C (interleaved builds, two overrides)",
        questionHtml:
          `<p>Write <code>C.java</code> so that running <code>main</code> in the provided <code>PQ1</code> produces the target output. You cannot change the provided file.</p>` +
          code(PROV1) +
          `<p><b>Target output:</b></p>` + code(OUT1),
        solutionHtml: code(SOL1),
        explanationHtml:
          `<ul>` +
          `<li>The <code>static</code> block runs once at the <em>first</em> construction → <b>"== C ready =="</b> before "ctor tag=7". The <code>"---"</code> printed between the two builds proves it does <i>not</i> run again for <code>new C(5)</code> — only the instance block does ("ctor tag=11").</li>` +
          `<li><code>C(v)</code> calls <code>super(v*2)</code>: <code>c1</code> → <code>i=6</code>, <code>c2</code> → <code>i=10</code>. The instance-init block runs after <code>super()</code> returns, so it reads the already-set <code>i</code> and computes <code>tag = i+1</code> (7, then 11).</li>` +
          `<li><code>A.m = 2*i+j</code>. Via <code>a=c1</code>: <code>a.m(10)=2*6+10=22</code>; <code>a.show()</code> dispatches to the overridden <code>C.show</code> → "C.i=6,tag=7". For <code>b</code> (<code>B</code>: <code>super(4+1)=5</code>): <code>a.m(10)=2*5+10=20</code>, and <code>a.show()</code> falls back to <code>A.show</code> → "A.i=5".</li>` +
          `<li><code>m2</code> override = <code>j*k−1 = 35</code>; <code>B.m2 = x+y = 12</code>.</li>` +
          `<li><b>Aliasing:</b> <code>c1.i += 100</code> changes only <code>c1</code> (→ 106). <code>a</code> still points at <code>b</code>, so <code>a.i=5</code> (line 6) while <code>c1.i=106</code> (line 7).</li>` +
          `</ul>`,
      },
      {
        n: "2", marks: 20, topic: "Packages & nested interfaces — interface extends interface + overridden default",
        questionHtml:
          `<p>Create <code>PA</code> (pkg <code>ex3.p1</code>), <code>PB</code> (pkg <code>ex3.p1.p2</code>) and interface <code>PC</code> (pkg <code>ex3.p3</code>) so the provided <code>PQ2</code> prints the target output.</p>` +
          code(PROV2) +
          `<p><b>Target output:</b></p>` + code(OUT2),
        solutionHtml:
          `<p><b>PC.java</b> — a static method plus a nested <code>Base</code> and an <code>IPC2 extends Base</code>:</p>` + code(PC2) +
          `<p><b>PA.java</b> — implements <code>IPC2</code>, overrides only <code>hello</code>:</p>` + code(PA2) +
          `<p><b>PB.java</b> — implements <code>PC</code>:</p>` + code(PB2),
        explanationHtml:
          `<ul>` +
          `<li><code>IPC2 extends Base</code>, so a class implementing <code>IPC2</code> inherits <code>hello</code>, <code>world</code> <em>and</em> <code>combo</code> as defaults.</li>` +
          `<li><code>PA</code> overrides only <code>hello</code> (<code>x*10</code>) and inherits the rest: <code>pa.hello(5)=50</code>, <code>pa.world(5)=7</code>.</li>` +
          `<li><b>Key trick:</b> <code>combo</code> calls <code>hello(x)+world(x)</code>; because method calls inside a default are virtual, <code>combo</code> uses <code>PA</code>'s <em>overridden</em> <code>hello</code> → <code>pa.combo(5)=50+7=57</code>, <code>ipc2.combo(3)=30+5=35</code>.</li>` +
          `<li>Through the <code>Base</code> reference, <code>base.hello(2)</code> still dispatches to the override (20); <code>base.world(2)=4</code>.</li>` +
          `<li><code>PB.m = a + b*2 = 14</code>; static <code>PC.m3 = s+s = "HiHi"</code>.</li>` +
          `</ul>`,
      },
      {
        n: "3", marks: 20, topic: "Nested try/finally ordering + two-level cause chain",
        questionHtml:
          `<p>Write <code>Exc</code> (static <code>deep()</code>) and <code>NewExc</code> so the provided <code>PQ3</code> prints the target output. Note the order of the <code>finally</code> lines relative to the outer <code>catch</code>.</p>` +
          code(PROV3) +
          `<p><b>Target output:</b></p>` + code(OUT3),
        solutionHtml:
          `<p><b>NewExc.java</b> — a checked exception that carries a cause:</p>` + code(NEWEXC3) +
          `<p><b>Exc.java</b> — builds a two-level cause chain:</p>` + code(EXC3),
        explanationHtml:
          `<ul>` +
          `<li><b>finally ordering:</b> when <code>n=1</code>, <code>risky</code> throws inside its <code>try</code>; the <code>finally</code> runs <em>first</em> ("inner finally 1") and only then does the exception propagate to the caller's <code>catch</code> ("outer catch: boom"). When <code>n=0</code> there is no exception, but the <code>finally</code> still runs ("inner finally 0") after "after 0".</li>` +
          `<li><b>Cause chain:</b> <code>deep()</code> throws <code>ArithmeticException("level3")</code>, catches and wraps it in <code>IllegalStateException("level2", cause)</code>, then catches and wraps that in <code>NewExc("level1", cause)</code>.</li>` +
          `<li>The driver peels the chain: <code>println(ex)</code> → <code>toString()</code> → "NewExc:level1"; <code>getCause()</code> → the <code>IllegalStateException</code> ("level2"); <code>getCause().getCause()</code> → the <code>ArithmeticException</code> ("level3").</li>` +
          `</ul>`,
      },
    ],
  };
})();

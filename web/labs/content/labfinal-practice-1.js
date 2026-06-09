/* Lab Final · Practice Set 1 — content (window.LABPYQ).
   MOCK paper (not a real past paper). Same three archetypes as the 2021 finals.
   Solutions verified by compiling + running with JDK 25 against the exact target output. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  /* ---------- Q1 : reverse-engineer class C ---------- */
  const PROV1 = `
// PQ1.java  (provided — you cannot change it)
abstract class A {
    int i; A(int i) { this.i = i; }
    int m(int j) { return i + j; }
    abstract int m2(int j, int k);
    void m4() {}
}
class B extends A {
    B(int i) { super(i); }
    int m2(int x, int y) { return x - y; }
}
public class PQ1 {
    public static void main(String[] args) {
        C c = new C(4, 7); B b = new B(5);
        System.out.println("Main Start");
        c.m3("OOP");
        System.out.println("1:" + c.m2(6, 6));
        System.out.println("2:" + b.m2(6, 6));
        A a = b;
        System.out.println("3:" + a.m(15));
        System.out.println("4:" + a.i);
        a = c;
        System.out.println("5:" + a.m(15));
        System.out.println("6:" + a.i);
        a.m4(); a.m4(); a.m4();
        new C(100, 200);
    }
}`;
  const OUT1 = `
Class C Ready
Object 1 Built
Main Start
>> OOP
1:37
2:0
3:20
4:5
5:26
6:11
16
21
26
Object 2 Built`;
  const SOL1 = `
// C.java
class C extends A {
    static int built = 0;
    static { System.out.println("Class C Ready"); }              // once, when C is first loaded
    { built++; System.out.println("Object " + built + " Built"); } // every construction
    C(int a, int b) { super(a + b); }                            // i = a+b  (11, then 300)
    void m3(String s) { System.out.println(">> " + s); }
    int m2(int j, int k) { return j * k + 1; }                   // 6*6+1 = 37
    void m4() { i += 5; System.out.println(i); }                 // MUTATES i: 11 -> 16,21,26
}`;

  /* ---------- Q2 : packages + nested interfaces (template default) ---------- */
  const PROV2 = `
// PQ2.java  (provided — package ex1)
package ex1;
class S implements ex1.p3.PC.IPC2 {}
public class PQ2 {
    public static void main(String[] args) {
        System.out.println("Start");
        ex1.p1.PA pa = new ex1.p1.PA();
        System.out.println(pa.m("ABC"));
        System.out.println(pa.m4(5));
        ex1.p3.PC.IPC ipc = pa;
        System.out.println(ipc.m4(20));
        ex1.p1.p2.PB pb = new ex1.p1.p2.PB();
        System.out.println(pb.m(4, 3));
        ex1.p3.PC pc = pb;
        System.out.println(pc.m(7, 2));
        System.out.println(ex1.p3.PC.m3("XY"));
        S s = new S();
        System.out.println(s.m2(6));
        ex1.p3.PC.IPC2 ipc2 = s;
        System.out.println(ipc2.m2(9));
    }
}`;
  const OUT2 = `
Start
ABC-ABC
55
70
12
14
[XY]
36
81`;
  const PC2 = `
// ex1/p3/PC.java
package ex1.p3;
public interface PC {
    int m(int a, int b);                              // PB -> a*b
    static String m3(String s) { return "[" + s + "]"; }
    interface IPC {
        int base();                                   // abstract — PA supplies it
        default int m4(int x) { return base() + x; }  // template: default calls the abstract
    }
    interface IPC2 {
        default int m2(int x) { return x * x; }       // self-contained -> empty S works
    }
}`;
  const PA2 = `
// ex1/p1/PA.java
package ex1.p1;
public class PA implements ex1.p3.PC.IPC {
    public String m(String s) { return s + "-" + s; } // "ABC" -> "ABC-ABC"
    public int base() { return 50; }                  // so m4(x) = 50 + x
}`;
  const PB2 = `
// ex1/p1/p2/PB.java
package ex1.p1.p2;
public class PB implements ex1.p3.PC {
    public int m(int a, int b) { return a * b; }      // 4*3=12, 7*2=14
}`;

  /* ---------- Q3 : custom UNCHECKED exception + finally ---------- */
  const PROV3 = `
// PQ3.java  (provided)
public class PQ3 {
    public static void main(String[] args) {
        for (int n = 0; n < 5; n++) {
            System.out.println("Case: " + n);
            try {
                if (n == 0) { Exc.a(); }
                else if (n == 1) { Exc.b(); }
                else if (n == 2) { Exc.c(); }
                else { throw new NewExc(n); }
            } catch (ArithmeticException | NullPointerException ex) {
                System.out.println("Math/Null: " + ex);
                if (ex.getCause() != null) System.out.println("Cause: " + ex.getCause());
            } catch (NewExc ex) {
                System.out.println(ex);
            } finally {
                System.out.println("Done: " + n);
            }
        }
        System.out.println("Exam Ended");
    }
}`;
  const OUT3 = `
Case: 0
Math/Null: java.lang.ArithmeticException: / by zero
Done: 0
Case: 1
Math/Null: java.lang.NullPointerException: null!
Cause: java.lang.ArithmeticException: root
Done: 1
Case: 2
Oops Oops 99
Done: 2
Case: 3
Oops Oops 3
Done: 3
Case: 4
Oops Oops 4
Done: 4
Exam Ended`;
  const NEWEXC3 = `
// NewExc.java
class NewExc extends RuntimeException {                  // UNCHECKED -> no throws clauses needed
    NewExc(int n) { super("Oops " + n); }
    public String toString() { return "Oops " + getMessage(); }  // doubles the label
}`;
  const EXC3 = `
// Exc.java
class Exc {
    static void a() { throw new ArithmeticException("/ by zero"); }   // n=0
    static void b() {                                                 // n=1: NPE caused by Arithmetic
        NullPointerException e = new NullPointerException("null!");
        e.initCause(new ArithmeticException("root"));
        throw e;
    }
    static void c() { throw new NewExc(99); }                         // n=2
}`;

  window.LABPYQ = {
    id: "labfinal-practice-1",
    year: "Practice",
    label: "Practice Set 1",
    course: "CSE 234 — OOP Lab · SUST · MOCK practice paper (not a real past paper) · 60 marks · 1 hr 20 min",
    marks: 60,
    sources: [],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class C (initializers + mutating m4)",
        questionHtml:
          `<p>Write <code>C.java</code> so that running <code>main</code> in the provided <code>PQ1</code> produces the target output. You cannot change the provided file.</p>` +
          code(PROV1) +
          `<p><b>Target output:</b></p>` + code(OUT1),
        solutionHtml: code(SOL1),
        explanationHtml:
          `<ul>` +
          `<li><b>"Class C Ready"</b> is a <code>static</code> initializer — it runs <em>once</em>, when <code>C</code> is first loaded (at <code>new C(4,7)</code>), and <i>not</i> again for <code>new C(100,200)</code>.</li>` +
          `<li><b>"Object N Built"</b> is an instance-initializer block over a <code>static</code> counter, so it prints for <em>every</em> construction — "Object 1 Built" now and "Object 2 Built" on the final <code>new C(100,200)</code>.</li>` +
          `<li><code>C(a,b)</code> calls <code>super(a+b)</code> → <code>i = 11</code>. So <code>a.m(15)=i+15=26</code> and <code>a.i=11</code> (lines 5 &amp; 6); for <code>b</code> (<code>i=5</code>) they are 20 and 5.</li>` +
          `<li><code>m2</code> overrides the abstract method: <code>j*k+1 = 37</code>; <code>B.m2 = x−y = 0</code>.</li>` +
          `<li><b>Twist vs the 2021 paper:</b> <code>m4()</code> here <em>mutates</em> <code>i</code> (<code>i += 5</code>) before printing, so the three calls print 16, 21, 26 instead of a constant.</li>` +
          `</ul>`,
      },
      {
        n: "2", marks: 20, topic: "Packages & nested interfaces — template default method",
        questionHtml:
          `<p>Create <code>PA</code> (pkg <code>ex1.p1</code>), <code>PB</code> (pkg <code>ex1.p1.p2</code>) and interface <code>PC</code> (pkg <code>ex1.p3</code>) so the provided <code>PQ2</code> prints the target output.</p>` +
          code(PROV2) +
          `<p><b>Target output:</b></p>` + code(OUT2),
        solutionHtml:
          `<p><b>PC.java</b> — interface with a static method + two nested interfaces:</p>` + code(PC2) +
          `<p><b>PA.java</b> — implements <code>PC.IPC</code> and supplies <code>base()</code>:</p>` + code(PA2) +
          `<p><b>PB.java</b> — implements <code>PC</code>:</p>` + code(PB2),
        explanationHtml:
          `<ul>` +
          `<li>All three types are <code>public</code> so the cross-package references from <code>ex1</code> resolve.</li>` +
          `<li><b>Template default:</b> <code>IPC.m4</code> is a <code>default</code> method that delegates to the <em>abstract</em> <code>base()</code>. <code>PA</code> supplies <code>base()=50</code>, so <code>m4(x)=50+x</code> (55, 70) whether called via <code>pa</code> or the <code>IPC</code> reference.</li>` +
          `<li><code>IPC2.m2</code> is self-contained (<code>x*x</code>) — that is why the empty <code>class S implements PC.IPC2 {}</code> still answers <code>s.m2(6)=36</code> and <code>ipc2.m2(9)=81</code>.</li>` +
          `<li>Static <code>PC.m3 = "["+s+"]"</code>; <code>PB.m = a*b</code> (12, 14); <code>PA.m = s+"-"+s</code>.</li>` +
          `</ul>`,
      },
      {
        n: "3", marks: 20, topic: "Custom unchecked exception + finally + cause",
        questionHtml:
          `<p>Write <code>Exc</code> (static <code>a/b/c</code>) and <code>NewExc</code> so the provided <code>PQ3</code> prints the target output.</p>` +
          code(PROV3) +
          `<p><b>Target output:</b></p>` + code(OUT3),
        solutionHtml:
          `<p><b>NewExc.java</b> — the doubled <code>"Oops"</code> prefix comes from overriding <code>toString()</code> to prepend the label to <code>getMessage()</code> (which already starts with it):</p>` + code(NEWEXC3) +
          `<p><b>Exc.java</b>:</p>` + code(EXC3),
        explanationHtml:
          `<ul>` +
          `<li><b>Twist vs the 2021 paper:</b> <code>NewExc extends RuntimeException</code> (unchecked), so neither <code>a/b/c</code> nor the driver's <code>throw</code> need a <code>throws</code> clause.</li>` +
          `<li>The <code>finally</code> prints <code>"Done: n"</code> on <em>every</em> iteration — it runs after the matching <code>catch</code>.</li>` +
          `<li><code>n=0</code> → <code>a()</code> throws a bare <code>ArithmeticException</code> → multi-catch, no cause.</li>` +
          `<li><code>n=1</code> → <code>b()</code> throws a <code>NullPointerException</code> whose <em>cause</em> is an <code>ArithmeticException</code> (via <code>initCause</code>) → the extra <code>Cause:</code> line.</li>` +
          `<li><code>n=2</code> → <code>c()</code> throws <code>new NewExc(99)</code>; <code>n=3,4</code> → the driver throws <code>new NewExc(n)</code>. <code>println(ex)</code> uses <code>toString()</code> → "Oops Oops <i>n</i>".</li>` +
          `</ul>`,
      },
    ],
  };
})();

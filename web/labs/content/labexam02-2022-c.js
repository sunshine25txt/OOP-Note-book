/* Lab Exam 02 · 2022 · Set C — content (window.LABPYQ).
   Solution verified: javac TestC.java C.java && java TestC → all 10 "Passed".
   NOTE: the repo's original C.java fails Test #10 (ClassCastException). The
   solution below is the corrected version that passes all ten. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const DRIVER = `
// TestC.java  (provided — you cannot change it)
abstract class A {
    int i;
    A(int i) { this.i = i; }
    abstract int m1(int i, int j);
}

class B extends C {
    int j;
    B(int i, int j) { super(i, "ABCDE"); this.j = j; }
    String m2(String s) { return s + super.s; }
    class D {
        int k;
        D(int k) { this.k = k; }
    }
}

public class TestC {
    static int testCounter = 1;
    static void tester(boolean b) {
        String status = "Failed";
        if (b) status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }
    public static void main(String[] args) {
        B b = new B(5, 10);
        tester((b.i + b.j) == 15 && b.s == "ABCDE");
        tester(b.m1(20, 30) == 85 && b.m1(10, 20) == 55);
        tester(b.m2("123").equals("123ABCDE") && b.m2("Start").equals("StartABCDE"));
        tester(b.m2(30).k == 30 && b.m2(50).k == 50);
        A a = new C(15, "WXY");
        tester(a.i == 15 && a.m1(10, 20) == 65);
        C c = (C) a;
        tester(c.s == "WXY" && c.m1(10, 15) == 55);
        tester(c.m1("Ok").equals("**WXY||Ok") && c.m1("789").equals("**WXY||789"));
        tester(c.m3(1.1, 2.3) == 1.7 && c.m3(12.4, 23.6, 12.6) == 16.2);
        tester(c.m3(1.2, 2.3, 3.4, 4.5) == 2.85 && c.m3(2.1) == 2.1);
        tester(c.m2(25).k == 25 && c.m2(72).k == 72);
    }
}`;

  const SOL = `
// C.java
class C extends A {
    String s;
    C(int i, String s) { super(i); this.s = s; }

    int m1(int i, int j) { return this.i + i + 2 * j; }      // abstract in A; this.i + i + 2j
    String m1(String s)  { return "**" + this.s + "||" + s; } // overload on String

    // Returns B's inner class B.D. A plain C is NOT a B, so ((B) this).new D(k)
    // would throw ClassCastException (Test #10). Build a fresh B as the enclosing
    // instance instead — it works for both a real B and a plain C.
    B.D m2(int k) { return new B(this.i, 0).new D(k); }

    double m3(double... a) {                                 // average of the varargs
        double sum = 0;
        for (double x : a) sum += x;
        return sum / a.length;
    }
}`;

  window.LABPYQ = {
    id: "labexam02-2022-c",
    year: "2022",
    label: "Lab Exam 02 · Set C",
    course: "CSE 06132134 — OOP Lab · SUST · Lab Final Exam 02 · Session 2021-22 · 20 marks · 20 min",
    marks: 20,
    sources: [
      { kind: "pdf", src: "papers/2022/labexam02-c.pdf", label: "Original paper · Set C" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class C (abstract base, inner class, varargs)",
        questionHtml:
          `<p>Write <code>C.java</code> so that running <code>main</code> in the provided <code>TestC</code> prints <b>Test #01 … #10 Passed.</b> You cannot change the provided file, and every provided name must stay the same (case-sensitive).</p>` +
          code(DRIVER),
        solutionHtml: code(SOL),
        explanationHtml:
          `<ul>` +
          `<li>The hierarchy is <code>A</code> (abstract) → <code>C</code> → <code>B</code>. <code>C</code> sits in the middle: it <code>extends A</code> (so it must implement the abstract <code>m1(int,int)</code>) and holds the shared <code>String s</code> that <code>B</code> inherits.</li>` +
          `<li><b>Test 1:</b> <code>new B(5,10)</code> calls <code>super(5,"ABCDE")</code> → <code>C(5,"ABCDE")</code> → <code>super(5)</code> sets <code>A.i</code>, then <code>s="ABCDE"</code>. So <code>b.i=5</code>, <code>b.j=10</code>, <code>b.s="ABCDE"</code>.</li>` +
          `<li><b>m1(int,int):</b> <code>this.i + i + 2*j</code> (5+20+60=85, 5+10+40=55, 15+10+40=65 …).</li>` +
          `<li><b>m1(String):</b> overload returning <code>"**" + this.s + "||" + s</code>.</li>` +
          `<li><b>m3(double...):</b> the average of the varargs (<code>sum / length</code>).</li>` +
          `<li><b>The trap (Test #10).</b> <code>m2(int)</code> must return a <code>B.D</code> — a <em>non-static inner class</em> of <code>B</code>, which needs an enclosing <code>B</code> instance. The obvious <code>((B) this).new D(k)</code> works only when <code>this</code> really is a <code>B</code> (Test #4). At Test #10, <code>c</code> is a plain <code>C</code> (<code>new C(15,"WXY")</code>), so the cast throws <code>ClassCastException</code>. The fix constructs a fresh <code>B</code> and uses it as the enclosing instance: <code>new B(this.i, 0).new D(k)</code>.</li>` +
          `</ul>`,
      },
    ],
  };
})();

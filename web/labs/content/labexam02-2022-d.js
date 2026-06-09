/* Lab Exam 02 · 2022 · Set D — content (window.LABPYQ).
   Solution verified: javac TestD.java D.java && java TestD → all 10 "Passed".
   NOTE: the repo's original D.java fails Test #02 (wrong m1 formula) and Test #10
   (ClassCastException). The solution below is corrected and passes all ten. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const DRIVER = `
// TestD.java  (provided — you cannot change it)
abstract class B {
    int i;
    B(int i) { this.i = i; }
    abstract int m1(int i, int j);
}

class A extends D {
    int j;
    A(int i, int j) { super(i, "ABCDE"); this.j = j; }
    String m2(String s) { return s + super.s; }
    class C {
        int k;
        C(int k) { this.k = k; }
    }
}

public class TestD {
    static int testCounter = 1;
    static void tester(boolean b) {
        String status = "Failed";
        if (b) status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }
    public static void main(String[] args) {
        A a = new A(5, 10);
        tester((a.i + a.j) == 15 && a.s == "ABCDE");
        tester(a.m1(20, 30) == 45 && a.m1(10, 20) == 25);
        tester(a.m2("341").equals("341ABCDE") && a.m2("END").equals("ENDABCDE"));
        tester(a.m2(30).k == 30 && a.m2(50).k == 50);
        B b = new D(15, "RST");
        tester(b.i == 15 && b.m1(10, 20) == 35);
        D d = (D) b;
        tester(d.s == "RST" && d.m1(10, 15) == 30);
        tester(d.m1("YV").equals("**RST||YV") && d.m1("789").equals("**RST||789"));
        tester(d.m3(1.1, 2.3) == 1.7 && d.m3(12.4, 23.6, 12.6) == 16.2);
        tester(d.m3(1.2, 2.3, 3.4, 4.5) == 2.85 && d.m3(2.1) == 2.1);
        tester(d.m2(25).k == 25 && d.m2(72).k == 72);
    }
}`;

  const SOL = `
// D.java
public class D extends B {
    String s;
    D(int i, String s) { super(i); this.s = s; }

    int m1(int x, int y) { return this.i + x + y - 10; }    // abstract in B; this.i + x + y - 10
    String m1(String s)  { return "**" + this.s + "||" + s; } // overload on String

    // Returns A's inner class A.C. A plain D is NOT an A, so ((A) this).new C(k)
    // would throw ClassCastException (Test #10). Build a fresh A as the enclosing
    // instance instead — it works for both a real A and a plain D.
    A.C m2(int k) { return new A(this.i, 0).new C(k); }

    double m3(double... a) {                                 // average of the varargs
        double sum = 0;
        for (double x : a) sum += x;
        return sum / a.length;
    }
}`;

  window.LABPYQ = {
    id: "labexam02-2022-d",
    year: "2022",
    label: "Lab Exam 02 · Set D",
    course: "CSE 06132134 — OOP Lab · SUST · Lab Final Exam 02 · Session 2021-22 · 20 marks · 20 min",
    marks: 20,
    sources: [
      { kind: "pdf", src: "papers/2022/labexam02-d.pdf", label: "Original paper · Set D" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class D (abstract base, inner class, varargs)",
        questionHtml:
          `<p>Write <code>D.java</code> so that running <code>main</code> in the provided <code>TestD</code> prints <b>Test #01 … #10 Passed.</b> You cannot change the provided file, and every provided name must stay the same (case-sensitive).</p>` +
          code(DRIVER),
        solutionHtml: code(SOL),
        explanationHtml:
          `<ul>` +
          `<li>Same shape as Set C with the names rotated: hierarchy <code>B</code> (abstract) → <code>D</code> → <code>A</code>. <code>D</code> implements the abstract <code>m1(int,int)</code> and owns the shared <code>String s</code>.</li>` +
          `<li><b>Test 1:</b> <code>new A(5,10)</code> → <code>super(5,"ABCDE")</code> → <code>D(5,"ABCDE")</code> → <code>super(5)</code> sets <code>B.i</code>, then <code>s</code>. So <code>a.i=5</code>, <code>a.j=10</code>, <code>a.s="ABCDE"</code>.</li>` +
          `<li><b>m1(int,int):</b> <code>this.i + x + y - 10</code> — note the <code>-10</code> (5+20+30-10=45, 5+10+20-10=25, 15+10+20-10=35 …). The repo's original returned <code>this.i + y</code> and failed Test #2.</li>` +
          `<li><b>m1(String):</b> overload returning <code>"**" + this.s + "||" + s</code>. <b>m3(double...):</b> the varargs average.</li>` +
          `<li><b>The trap (Test #10):</b> <code>m2(int)</code> returns <code>A.C</code>, a non-static inner class of <code>A</code>. <code>((A) this).new C(k)</code> throws <code>ClassCastException</code> when <code>this</code> is a plain <code>D</code>; build a fresh <code>A</code> as the enclosing instance: <code>new A(this.i, 0).new C(k)</code>.</li>` +
          `</ul>`,
      },
    ],
  };
})();

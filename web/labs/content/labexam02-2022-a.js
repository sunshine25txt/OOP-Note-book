/* Lab Exam 02 · 2022 · Set A — content (window.LABPYQ).
   Solution verified: javac TestA.java A.java && java TestA → all 10 "Passed". */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const DRIVER = `
// TestA.java  (provided — you cannot change it)
interface B {
    int i = 10;
    int m1(int i);
    default String m2(String s) { return s.replace('a', 'b'); }
    interface C {
        int i = 20;
        int m3(int i);
    }
}

public class TestA {
    static int testCounter = 1;
    static void tester(boolean b) {
        String status = "Failed";
        if (b) status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }
    public static void main(String[] args) {
        A a = new A(5);
        tester((a.i + B.i + B.C.i) == 35);
        B b = a;
        tester(b.m1(15) == 30 && b.m1(5) == 20);
        a.i += 10;
        tester(b.m1(15) == 40 && b.m1(5) == 30);
        tester(b.m2("abaabd").equals("dbddbd"));
        tester(b.m2("baddabaa").equals("bddddbdd"));
        B.C c = (B.C) b;
        tester(c.m3(5) == 40 && c.m3(15) == 50);
        tester(a.m3(5, 10) == 50 && a.m3(15, 10) == 60);
        a.i += 10;
        tester(c.m3(15) == 60);
        tester(a.m3(15, 10) == 70);
        tester(new A(B.i).m3(10, 10) == 50);
    }
}`;

  const SOL = `
// A.java
class A implements B, B.C {
    int i;                                            // instance field — distinct from B.i / B.C.i
    A(int i) { this.i = i; }
    public int m1(int i)        { return this.i + B.i + i; }       // this.i + 10 + arg
    public String m2(String s)  { return s.replace('a', 'd'); }    // OVERRIDES the 'a'->'b' default
    public int m3(int i)        { return this.i + B.C.i + i; }     // this.i + 20 + arg
    public int m3(int i, int j) { return this.i + B.C.i + i + j; } // overload: + 20 + i + j
}`;

  window.LABPYQ = {
    id: "labexam02-2022-a",
    year: "2022",
    label: "Lab Exam 02 · Set A",
    course: "CSE 06132134 — OOP Lab · SUST · Lab Final Exam 02 · Session 2021-22 · 20 marks · 20 min",
    marks: 20,
    sources: [
      { kind: "pdf", src: "papers/2022/labexam02-a.pdf", label: "Original paper · Set A" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class A (interfaces + nested interface)",
        questionHtml:
          `<p>Write <code>A.java</code> so that running <code>main</code> in the provided <code>TestA</code> prints <b>Test #01 … #10 Passed.</b> You cannot change the provided file, and every provided name must stay the same (case-sensitive).</p>` +
          code(DRIVER),
        solutionHtml: code(SOL),
        explanationHtml:
          `<ul>` +
          `<li><code>A</code> must implement <em>both</em> interface <code>B</code> and the nested interface <code>B.C</code> — that is the only way <code>(B.C) b</code> succeeds and <code>m3</code> is callable.</li>` +
          `<li><b>Test 1:</b> <code>a.i + B.i + B.C.i == 5 + 10 + 20 == 35</code>. <code>a.i</code> is <code>A</code>'s own instance field; <code>B.i</code>/<code>B.C.i</code> are the interface constants. So <code>A</code> needs its own <code>int i</code> set by the constructor.</li>` +
          `<li><b>m1:</b> <code>this.i + B.i + arg</code>. With <code>i=5</code>: 15→30, 5→20; after <code>a.i+=10</code> (15): 15→40, 5→30.</li>` +
          `<li><b>m2:</b> the interface default does <code>'a'→'b'</code>, but the targets ("dbddbd"…) need <code>'a'→'d'</code>, so <code>A</code> must <em>override</em> it.</li>` +
          `<li><b>m3(int):</b> <code>this.i + B.C.i + arg</code> = <code>i + 20 + arg</code>. <b>m3(int,int)</b> is an overload adding both args.</li>` +
          `<li>Every <code>m1/m2/m3</code> override must be <code>public</code> — interface methods are implicitly public.</li>` +
          `</ul>`,
      },
    ],
  };
})();

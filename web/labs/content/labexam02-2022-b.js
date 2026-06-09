/* Lab Exam 02 · 2022 · Set B — content (window.LABPYQ).
   Solution verified: javac TestB.java B.java && java TestB → all 10 "Passed". */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const DRIVER = `
// TestB.java  (provided — you cannot change it)
interface A {
    interface D {
        int j = 20;
        int m1(int j);
    }
    int j = 10;
    default String m2(String s) { return s.replace('a', 'd'); }
    int m3(int j);
}

public class TestB {
    static int testCounter = 1;
    static void tester(boolean b) {
        String status = "Failed";
        if (b) status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }
    public static void main(String[] args) {
        B b = new B(5);
        tester((b.j + A.j + A.D.j) == 35);
        A.D d = b;
        tester(d.m1(15) == 40 && d.m1(5) == 30);
        b.j += 10;
        tester(b.m1(15) == 50 && b.m1(5) == 40);
        A a = b;
        tester(a.m2("abaabd").equals("bbbbbd"));
        tester(a.m2("dabcddaa").equals("dbbcddbb"));
        tester(a.m3(5) == 30 && a.m3(15) == 40);
        tester(b.m3(5, 10) == 50 && b.m3(15, 10) == 60);
        b.j += 10;
        tester(a.m3(15) == 50);
        tester(b.m3(15, 10) == 70);
        tester(new B(A.j).m3(10, 10) == 50);
    }
}`;

  const SOL = `
// B.java
public class B implements A, A.D {
    int j;                                            // instance field — distinct from A.j / A.D.j
    public B(int j) { this.j = j; }
    public int m1(int x)        { return this.j + D.j + x; }       // D == A.D here -> this.j + 20 + x
    public String m2(String s)  { return s.replace('a', 'b'); }    // OVERRIDES the 'a'->'d' default
    public int m3(int x)        { return this.j + A.j + x; }       // this.j + 10 + x
    public int m3(int x, int y) { return this.j + A.j + x + y + 10; } // overload: + 10 + x + y + 10
}`;

  window.LABPYQ = {
    id: "labexam02-2022-b",
    year: "2022",
    label: "Lab Exam 02 · Set B",
    course: "CSE 06132134 — OOP Lab · SUST · Lab Final Exam 02 · Session 2021-22 · 20 marks · 20 min",
    marks: 20,
    sources: [
      { kind: "pdf", src: "papers/2022/labexam02-b.pdf", label: "Original paper · Set B" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class B (interfaces + nested interface)",
        questionHtml:
          `<p>Write <code>B.java</code> so that running <code>main</code> in the provided <code>TestB</code> prints <b>Test #01 … #10 Passed.</b> You cannot change the provided file, and every provided name must stay the same (case-sensitive).</p>` +
          code(DRIVER),
        solutionHtml: code(SOL),
        explanationHtml:
          `<ul>` +
          `<li>Mirror of Set A with the names swapped: <code>B</code> implements interface <code>A</code> <em>and</em> its nested interface <code>A.D</code>, so <code>A.D d = b</code> works and <code>m1</code> is reachable.</li>` +
          `<li><b>Test 1:</b> <code>b.j + A.j + A.D.j == 5 + 10 + 20 == 35</code> — <code>b.j</code> is the instance field, the other two are interface constants.</li>` +
          `<li><b>m1</b> (from <code>A.D</code>): <code>this.j + D.j + x</code> where <code>D</code> resolves to <code>A.D</code> (constant 20). With <code>j=5</code>: 15→40, 5→30; after <code>b.j+=10</code> (15): 15→50, 5→40.</li>` +
          `<li><b>m2:</b> the default does <code>'a'→'d'</code>; targets need <code>'a'→'b'</code>, so override it (the opposite of Set A).</li>` +
          `<li><b>m3(int):</b> <code>this.j + A.j + x</code>. <b>m3(int,int):</b> the overload adds a constant <code>+10</code> on top of both args — that is the trap (15+10+5+10+<b>10</b>=50).</li>` +
          `</ul>`,
      },
    ],
  };
})();

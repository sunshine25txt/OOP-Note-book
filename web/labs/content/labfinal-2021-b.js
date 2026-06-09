/* Lab Final 2021 · Set B — content (window.LABPYQ).
   Solutions verified by compiling + running with JDK against the exact target output. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const BQ1 = `
// BQ1.java  (provided — you cannot change it)
abstract class A { int i; A(int i) {this.i = i;}
    int m(int j) { return 2*i+j; } abstract int m2(int j, int k); void m4(){}}
class B extends A { B(int i) { super(3*i);}
    int m2(int x, int y) { return x*y; }
}
public class BQ1 {
    public static void main(String[] args) {
        C c = new C(10, 20); B b = new B(5); System.out.println("Main B Start");
        c.m3("Java"); System.out.println("1:"+c.m2(6,6));
        System.out.println("2:"+b.m2(6,6));
        A a = b; System.out.println("3:"+a.m(15)); System.out.println("4:"+a.i);
        a = c; System.out.println("5:"+a.m(15)); System.out.println("6:"+a.i);
        a.m4(); c.i+=115; a.m4(); a.i+=210; a.m4(); new C(100,200);
    }
}`;
  const OUT1 = `
Exam B Started
Data B Loaded
Main B Start
Java<>Java
1:24
2:36
3:45
4:15
5:35
6:10
20
135
345
Data B Loaded`;
  const C1 = `
// C.java
class C extends A {
    static { System.out.println("Exam B Started"); }
    { System.out.println("Data B Loaded"); }
    C(int a, int b) { super(a); }                      // i = 10, then 100
    void m3(String s) { System.out.println(s + "<>" + s); }   // "Java<>Java"
    int m2(int j, int k) { return (j + k) * 2; }       // (6+6)*2 = 24
    void m4() { System.out.println(i + 10); }          // i=10,125,335 -> 20,135,345
}`;

  const BQ2 = `
// BQ2.java  (provided — package pkB)
package pkB;
class S implements pkB.p3.PC.IPC2 {}
public class BQ2 {
    public static void main(String[] args) { System.out.println("Start");
        pkB.p1.PA pa = new pkB.p1.PA(); System.out.println(pa.m("MNR"));
        System.out.println(pa.m4(8)); System.out.println(pa.m4(3));
        pkB.p3.PC.IPC ipc = pa; System.out.println(ipc.m4(15));
        System.out.println(pkB.p1.p2.PB.m2("ABCD"));
        pkB.p1.p2.PB pb = new pkB.p1.p2.PB(); System.out.println(pb.m(4,2));
        System.out.println(pb.m(10,20));
        pkB.p3.PC pc = pb; System.out.println(pc.m(4,6));
        System.out.println(pkB.p3.PC.m3("TBD"));
        S s = new S(); System.out.println(s.m2(9));
        pkB.p3.PC.IPC2 ipc2 = s; System.out.println(ipc2.m2(20));
    }
}`;
  const OUT2 = `
Start
(MNR)
48
18
90
ABCDABCDABCD
24
600
72
TBD***TBD
90
200`;
  const PC2 = `
// pkB/p3/PC.java
package pkB.p3;
public interface PC {
    int m(int a, int b);                                  // PB -> a*b*3
    static String m3(String s) { return s + "***" + s; }  // "TBD" -> "TBD***TBD"
    interface IPC  { int m4(int x); }                     // PA -> x*6
    interface IPC2 { default int m2(int x) { return x * 10; } } // empty S uses this default
}`;
  const PA2 = `
// pkB/p1/PA.java
package pkB.p1;
public class PA implements pkB.p3.PC.IPC {
    public String m(String s) { return "(" + s + ")"; }   // "MNR" -> "(MNR)"
    public int m4(int x) { return x * 6; }                // 8->48, 3->18, 15->90
}`;
  const PB2 = `
// pkB/p1/p2/PB.java
package pkB.p1.p2;
public class PB implements pkB.p3.PC {
    public static String m2(String s) { return s + s + s; } // "ABCD" -> "ABCDABCDABCD"
    public int m(int a, int b) { return a * b * 3; }      // 4*2*3=24, 10*20*3=600, 4*6*3=72
}`;

  const BQ3 = `
// BQ3.java  (provided)
public class BQ3 {
    public static void main(String[] args) {
        for (int n=5;n>-1;n--) {
            System.out.println("Exceptions Case: " + n);
            try {
                if (n == 0) { System.out.println("Starting: "+n); Exc.a(); System.out.println("Ending: "+n); }
                if (n == 1) { System.out.println("Starting: "+n); Exc.b(); System.out.println("Ending: "+n); }
                try { if (n == 2) { System.out.println("Starting: "+n); Exc.c(); System.out.println("Ending: "+n); }
                    else if (n == 3) { System.out.println("Starting: "+n); Exc.d(); System.out.println("Ending: "+n); }
                    else { System.out.println("Starting: "+n); throw new NewExc(n); }
                } catch (ArrayIndexOutOfBoundsException ex) {
                    System.out.println("Exception is "+ex);
                    if(ex.getCause()!=null) System.out.println("Cause: "+ ex.getCause());
                }
            } catch (ArithmeticException | NullPointerException ex) {
                System.out.println("Exception = "+ex);
                if(ex.getCause()!=null) System.out.println("Cause: "+ ex.getCause());
            } catch (NewExc ex) {
                System.out.println(ex);
                if(ex.getCause()!=null) System.out.println("Cause: "+ ex.getCause());
            } catch (Exception ex) {
                System.out.println("Any Exception");
                if(ex.getCause()!=null) System.out.println("Cause: "+ ex.getCause());
            }
        }
        System.out.println("Exam Ended");
    }
}`;
  const OUT3 = `
Exceptions Case: 5
Starting: 5
New B Exception: New B Exception: 5
Exceptions Case: 4
Starting: 4
New B Exception: New B Exception: 4
Exceptions Case: 3
Starting: 3
New B Exception: New B Exception: 0
Exceptions Case: 2
Starting: 2
Exception is java.lang.ArrayIndexOutOfBoundsException
Cause: java.lang.NullPointerException
Exceptions Case: 1
Starting: 1
Exception = java.lang.NullPointerException: No Data!
Exceptions Case: 0
Starting: 0
Exception = java.lang.ArithmeticException
Exam Ended`;
  const NEWEXC3 = `
// NewExc.java
class NewExc extends Exception {
    NewExc(int n) { super("New B Exception: " + n); }
    public String toString() { return "New B Exception: " + getMessage(); }
}`;
  const EXC3 = `
// Exc.java
class Exc {
    static void a() { throw new ArithmeticException(); }                 // n=0
    static void b() { throw new NullPointerException("No Data!"); }      // n=1
    static void c() {                                                    // n=2: AIOOBE caused by NPE
        ArrayIndexOutOfBoundsException e = new ArrayIndexOutOfBoundsException();
        e.initCause(new NullPointerException());
        throw e;
    }
    static void d() throws NewExc { throw new NewExc(0); }               // n=3 -> "...: 0"
}`;

  window.LABPYQ = {
    id: "labfinal-2021-b",
    year: "2021",
    label: "Lab Final · Set B",
    course: "CSE 234 — Object Oriented Programming Language Lab · SUST · Session 2021-22 · 60 marks · 1 hr 20 min",
    marks: 60,
    sources: [
      { kind: "pdf", src: "papers/2021/2021_CSE234_LabFinalExam_B.pdf", label: "Original paper · Set B" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class C",
        questionHtml:
          `<p>Write <code>C.java</code> so that running <code>main</code> in the provided <code>BQ1</code> produces the target output.</p>` +
          code(BQ1) +
          `<p><b>Target output:</b></p>` + code(OUT1),
        solutionHtml: code(C1),
        explanationHtml:
          `<ul>` +
          `<li>Static block → <b>"Exam B Started"</b> (once); instance-init block → <b>"Data B Loaded"</b> (every construction, so again on <code>new C(100,200)</code>).</li>` +
          `<li><code>super(a)</code> sets <code>i=10</code>. Note <code>A.m(j)=2*i+j</code> here, so <code>a.m(15)=2*10+15=35</code>.</li>` +
          `<li><code>m2</code> = (j+k)*2 = 24; <code>m3(s)</code> = s+"&lt;&gt;"+s → "Java&lt;&gt;Java".</li>` +
          `<li><code>m4()</code> prints <code>i+10</code>; with <code>i</code> = 10, 125, 335 (after <code>+=115</code> and <code>+=210</code>) it prints 20, 135, 345.</li>` +
          `</ul>`,
      },
      {
        n: "2", marks: 20, topic: "Packages & nested interfaces (PA / PB / PC)",
        questionHtml:
          `<p>Create <code>PA</code> (<code>pkB.p1</code>), <code>PB</code> (<code>pkB.p1.p2</code>) and interface <code>PC</code> (<code>pkB.p3</code>) so the provided <code>BQ2</code> prints the target output.</p>` +
          code(BQ2) +
          `<p><b>Target output:</b></p>` + code(OUT2),
        solutionHtml:
          `<p><b>PC.java</b>:</p>` + code(PC2) +
          `<p><b>PA.java</b>:</p>` + code(PA2) +
          `<p><b>PB.java</b>:</p>` + code(PB2),
        explanationHtml:
          `<ul>` +
          `<li>Same package shape as Set A; only the formulas differ.</li>` +
          `<li><code>PA.m4</code> = x*6 (8→48, 3→18, 15→90); <code>PB.m</code> = a*b*3 (4·2·3=24, 10·20·3=600, 4·6·3=72); static <code>PB.m2</code> = s+s+s; static <code>PC.m3</code> = s+"***"+s; default <code>IPC2.m2</code> = x*10 (used by empty <code>S</code>).</li>` +
          `</ul>`,
      },
      {
        n: "3", marks: 20, topic: "Custom checked exception + chaining (Exc / NewExc)",
        questionHtml:
          `<p>Write <code>Exc</code> and <code>NewExc</code> so the provided <code>BQ3</code> prints the target output. (Set B's loop runs <code>n = 5 → 0</code>.)</p>` +
          code(BQ3) +
          `<p><b>Target output:</b></p>` + code(OUT3),
        solutionHtml:
          `<p><b>NewExc.java</b>:</p>` + code(NEWEXC3) +
          `<p><b>Exc.java</b>:</p>` + code(EXC3),
        explanationHtml:
          `<ul>` +
          `<li><code>n=5,4</code> → driver throws <code>new NewExc(n)</code>; <code>n=3</code> → <code>d()</code> throws <code>new NewExc(0)</code> → "New B Exception: New B Exception: <i>k</i>".</li>` +
          `<li><code>n=2</code> → <code>c()</code> throws a bare <code>ArrayIndexOutOfBoundsException</code> whose cause is a <code>NullPointerException</code> → inner catch prints the <code>Cause:</code> line.</li>` +
          `<li><code>n=1</code> → <code>b()</code> throws <code>NullPointerException("No Data!")</code>; <code>n=0</code> → <code>a()</code> throws a bare <code>ArithmeticException</code>.</li>` +
          `</ul>`,
      },
    ],
  };
})();

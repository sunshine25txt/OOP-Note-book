/* Lab Final 2021 · Set C — content (window.LABPYQ).
   Solutions verified by compiling + running with JDK against the exact target output. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const CQ1 = `
// CQ1.java  (provided — you cannot change it)
abstract class A { int i; A(int i) {this.i = i;}
    int m(int j) { return 2*i+j; } abstract int m2(int j, int k); void m4(){}}
class B extends A { B(int i) { super(i*i-2);}
    int m2(int x, int y) { return x*y; }
}
public class CQ1 {
    public static void main(String[] args) {
        C c = new C(10, 20); B b = new B(5); System.out.println("Main C Start");
        c.m3("Java"); System.out.println("1:"+c.m2(6,6));
        System.out.println("2:"+b.m2(6,6));
        A a = b; System.out.println("3:"+a.m(15)); System.out.println("4:"+a.i);
        a = c; System.out.println("5:"+a.m(15)); System.out.println("6:"+a.i);
        a.m4(); c.i+=15; a.m4(); a.i+=21; a.m4(); new C(100,200);
    }
}`;
  const OUT1 = `
Exam C Started
Data C Loaded
Main C Start
Java=**=Java
1:60
2:36
3:61
4:23
5:35
6:10
20
35
56
Data C Loaded`;
  const C1 = `
// C.java
class C extends A {
    static { System.out.println("Exam C Started"); }
    { System.out.println("Data C Loaded"); }
    C(int a, int b) { super(a); }                      // i = 10, then 100
    void m3(String s) { System.out.println(s + "=**=" + s); } // "Java=**=Java"
    int m2(int j, int k) { return (j + k) * 5; }       // (6+6)*5 = 60
    void m4() { System.out.println(i + 10); }          // i=10,25,46 -> 20,35,56
}`;

  const CQ2 = `
// CQ2.java  (provided — package pkC)
package pkC;
class S implements pkC.p3.PC.IPC2 {}
public class CQ2 {
    public static void main(String[] args) { System.out.println("Start C");
        pkC.p1.PA pa = new pkC.p1.PA(); System.out.println(pa.m("MNR"));
        System.out.println(pa.m4(8)); System.out.println(pa.m4(3));
        pkC.p3.PC.IPC ipc = pa; System.out.println(ipc.m4(15));
        System.out.println(pkC.p1.p2.PB.m2("QRBS"));
        pkC.p1.p2.PB pb = new pkC.p1.p2.PB(); System.out.println(pb.m(4,2));
        System.out.println(pb.m(10,20));
        pkC.p3.PC pc = pb; System.out.println(pc.m(4,6));
        System.out.println(pkC.p3.PC.m3("TBD"));
        S s = new S(); System.out.println(s.m2(9));
        pkC.p3.PC.IPC2 ipc2 = s; System.out.println(ipc2.m2(20));
    }
}`;
  const OUT2 = `
Start C
<MNR>
24
9
45
QRBS-End
3
195
19
TBD++TBD
36
80`;
  const PC2 = `
// pkC/p3/PC.java
package pkC.p3;
public interface PC {
    int m(int a, int b);                                  // PB -> a*b-5
    static String m3(String s) { return s + "++" + s; }   // "TBD" -> "TBD++TBD"
    interface IPC  { int m4(int x); }                     // PA -> x*3
    interface IPC2 { default int m2(int x) { return x * 4; } } // empty S uses this default
}`;
  const PA2 = `
// pkC/p1/PA.java
package pkC.p1;
public class PA implements pkC.p3.PC.IPC {
    public String m(String s) { return "<" + s + ">"; }   // "MNR" -> "<MNR>"
    public int m4(int x) { return x * 3; }                // 8->24, 3->9, 15->45
}`;
  const PB2 = `
// pkC/p1/p2/PB.java
package pkC.p1.p2;
public class PB implements pkC.p3.PC {
    public static String m2(String s) { return s + "-End"; } // "QRBS" -> "QRBS-End"
    public int m(int a, int b) { return a * b - 5; }      // 4*2-5=3, 10*20-5=195, 4*6-5=19
}`;

  const CQ3 = `
// CQ3.java  (provided)
public class CQ3 {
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
New C Exception: New C Exception: 5
Exceptions Case: 4
Starting: 4
New C Exception: New C Exception: 4
Exceptions Case: 3
Starting: 3
New C Exception: New C Exception: 100
Cause: java.lang.IllegalAccessException: No Access!
Exceptions Case: 2
Starting: 2
Exception is java.lang.ArrayIndexOutOfBoundsException
Exceptions Case: 1
Starting: 1
Exception = java.lang.NullPointerException
Exceptions Case: 0
Starting: 0
Exception = java.lang.ArithmeticException: Zero Data!
Exam Ended`;
  const NEWEXC3 = `
// NewExc.java
class NewExc extends Exception {
    NewExc(int n) { super("New C Exception: " + n); }
    public String toString() { return "New C Exception: " + getMessage(); }
}`;
  const EXC3 = `
// Exc.java
class Exc {
    static void a() { throw new ArithmeticException("Zero Data!"); }     // n=0
    static void b() { throw new NullPointerException(); }                // n=1
    static void c() { throw new ArrayIndexOutOfBoundsException(); }       // n=2
    static void d() throws NewExc {                                      // n=3: NewExc(100) caused by IllegalAccessException
        NewExc e = new NewExc(100);
        e.initCause(new IllegalAccessException("No Access!"));
        throw e;
    }
}`;

  window.LABPYQ = {
    id: "labfinal-2021-c",
    year: "2021",
    label: "Lab Final · Set C",
    course: "CSE 234 — Object Oriented Programming Language Lab · SUST · Session 2021-22 · 60 marks · 1 hr 20 min",
    marks: 60,
    sources: [
      { kind: "pdf", src: "papers/2021/2021_CSE234_LabFinalExam_C.pdf", label: "Original paper · Set C" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class C",
        questionHtml:
          `<p>Write <code>C.java</code> so that running <code>main</code> in the provided <code>CQ1</code> produces the target output.</p>` +
          code(CQ1) +
          `<p><b>Target output:</b></p>` + code(OUT1),
        solutionHtml: code(C1),
        explanationHtml:
          `<ul>` +
          `<li>Static block → <b>"Exam C Started"</b> (once); instance-init block → <b>"Data C Loaded"</b> (every construction).</li>` +
          `<li><code>super(a)</code> → <code>i=10</code>; with <code>A.m(j)=2*i+j</code>, <code>a.m(15)=35</code>.</li>` +
          `<li><code>m2</code> = (j+k)*5 = 60; <code>m3(s)</code> = s+"=**="+s → "Java=**=Java".</li>` +
          `<li><code>m4()</code> prints <code>i+10</code>; with <code>i</code> = 10, 25, 46 (after <code>+=15</code> and <code>+=21</code>) it prints 20, 35, 56.</li>` +
          `</ul>`,
      },
      {
        n: "2", marks: 20, topic: "Packages & nested interfaces (PA / PB / PC)",
        questionHtml:
          `<p>Create <code>PA</code> (<code>pkC.p1</code>), <code>PB</code> (<code>pkC.p1.p2</code>) and interface <code>PC</code> (<code>pkC.p3</code>) so the provided <code>CQ2</code> prints the target output.</p>` +
          code(CQ2) +
          `<p><b>Target output:</b></p>` + code(OUT2),
        solutionHtml:
          `<p><b>PC.java</b>:</p>` + code(PC2) +
          `<p><b>PA.java</b>:</p>` + code(PA2) +
          `<p><b>PB.java</b>:</p>` + code(PB2),
        explanationHtml:
          `<ul>` +
          `<li><code>PA.m</code> = "&lt;"+s+"&gt;" → "&lt;MNR&gt;"; <code>PA.m4</code> = x*3 (8→24, 3→9, 15→45).</li>` +
          `<li><code>PB.m</code> = a*b−5 (4·2−5=3, 10·20−5=195, 4·6−5=19); static <code>PB.m2</code> = s+"-End"; static <code>PC.m3</code> = s+"++"+s; default <code>IPC2.m2</code> = x*4 (used by empty <code>S</code>).</li>` +
          `</ul>`,
      },
      {
        n: "3", marks: 20, topic: "Custom checked exception + chaining (Exc / NewExc)",
        questionHtml:
          `<p>Write <code>Exc</code> and <code>NewExc</code> so the provided <code>CQ3</code> prints the target output. (Set C's loop runs <code>n = 5 → 0</code>.)</p>` +
          code(CQ3) +
          `<p><b>Target output:</b></p>` + code(OUT3),
        solutionHtml:
          `<p><b>NewExc.java</b>:</p>` + code(NEWEXC3) +
          `<p><b>Exc.java</b>:</p>` + code(EXC3),
        explanationHtml:
          `<ul>` +
          `<li><code>n=3</code> → <code>d()</code> throws <code>new NewExc(100)</code> whose cause is an <code>IllegalAccessException("No Access!")</code> → prints both the doubled message and the <code>Cause:</code> line.</li>` +
          `<li><code>n=2</code> → bare <code>ArrayIndexOutOfBoundsException</code> (no cause line); <code>n=1</code> → bare <code>NullPointerException</code>.</li>` +
          `<li><code>n=0</code> → <code>a()</code> throws <code>ArithmeticException("Zero Data!")</code> → the message shows after the class name.</li>` +
          `</ul>`,
      },
    ],
  };
})();

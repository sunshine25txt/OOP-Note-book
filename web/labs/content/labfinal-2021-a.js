/* Lab Final 2021 · Set A — content (window.LABPYQ).
   Solutions verified by compiling + running with JDK against the exact target output. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const AQ1 = `
// AQ1.java  (provided — you cannot change it)
abstract class A { int i; A(int i) {this.i = i;}
    int m(int j) { return i+j; } abstract int m2(int j, int k); void m4(){}}
class B extends A { B(int i) { super(i);}
    int m2(int x, int y) { return x+y; }
}
public class AQ1 {
    public static void main(String[] args) {
        C c = new C(10, 20); B b = new B(5); System.out.println("Main Start");
        c.m3("Java"); System.out.println("1:"+c.m2(6,6));
        System.out.println("2:"+b.m2(6,6));
        A a = b; System.out.println("3:"+a.m(15)); System.out.println("4:"+a.i);
        a = c; System.out.println("5:"+a.m(15)); System.out.println("6:"+a.i);
        a.m4(); c.i+=10; a.m4(); a.i+=10; a.m4(); new C(100,200);
    }
}`;
  const OUT1 = `
Exam Started
Data Loaded
Main Start
Hello Java
1:72
2:12
3:20
4:5
5:25
6:10
20
30
40
Data Loaded`;
  const C1 = `
// C.java
class C extends A {
    static { System.out.println("Exam Started"); }   // runs once when C is loaded
    { System.out.println("Data Loaded"); }            // instance init -> every new C(...)
    C(int a, int b) { super(a); }                      // i = first arg (10, then 100)
    void m3(String s) { System.out.println("Hello " + s); }
    int m2(int j, int k) { return j * k * 2; }         // 6*6*2 = 72
    void m4() { System.out.println(i + 10); }          // prints i+10, does not mutate i
}`;

  const AQ2 = `
// AQ2.java  (provided — package pkA)
package pkA;
class S implements pkA.p3.PC.IPC2 {}
public class AQ2 {
    public static void main(String[] args) { System.out.println("Start");
        pkA.p1.PA pa = new pkA.p1.PA(); System.out.println(pa.m("ABC"));
        System.out.println(pa.m4(5)); System.out.println(pa.m4(10));
        pkA.p3.PC.IPC ipc = pa; System.out.println(ipc.m4(20));
        System.out.println(pkA.p1.p2.PB.m2("Java"));
        pkA.p1.p2.PB pb = new pkA.p1.p2.PB(); System.out.println(pb.m(4,2));
        System.out.println(pb.m(9,3));
        pkA.p3.PC pc = pb; System.out.println(pc.m(7,1));
        System.out.println(pkA.p3.PC.m3("XYZ"));
        S s = new S(); System.out.println(s.m2(5));
        pkA.p3.PC.IPC2 ipc2 = s; System.out.println(ipc2.m2(10));
    }
}`;
  const OUT2 = `
Start
ABC==ABC
10
15
25
Welcome Java
2
6
6
XYZXYZ
25
50`;
  const PC2 = `
// pkA/p3/PC.java
package pkA.p3;
public interface PC {
    int m(int a, int b);                                  // PB -> a-b
    static String m3(String s) { return s + s; }          // "XYZ" -> "XYZXYZ"
    interface IPC  { int m4(int x); }                     // PA -> x+5
    interface IPC2 { default int m2(int x) { return x * 5; } } // empty S uses this default
}`;
  const PA2 = `
// pkA/p1/PA.java
package pkA.p1;
public class PA implements pkA.p3.PC.IPC {
    public String m(String s) { return s + "==" + s; }    // "ABC" -> "ABC==ABC"
    public int m4(int x) { return x + 5; }                // 5->10, 10->15, 20->25
}`;
  const PB2 = `
// pkA/p1/p2/PB.java
package pkA.p1.p2;
public class PB implements pkA.p3.PC {
    public static String m2(String s) { return "Welcome " + s; } // "Java" -> "Welcome Java"
    public int m(int a, int b) { return a - b; }          // 4-2=2, 9-3=6, 7-1=6
}`;

  const AQ3 = `
// AQ3.java  (provided)
public class AQ3 {
    public static void main(String[] args) {
        for (int n=0;n<6;n++) {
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
Exceptions Case: 0
Starting: 0
Exception = java.lang.ArithmeticException
Exceptions Case: 1
Starting: 1
Exception = java.lang.NullPointerException
Cause: java.lang.ArithmeticException
Exceptions Case: 2
Starting: 2
Exception is java.lang.ArrayIndexOutOfBoundsException: Index Out!
Exceptions Case: 3
Starting: 3
New Exception: New Exception: 0
Exceptions Case: 4
Starting: 4
New Exception: New Exception: 4
Exceptions Case: 5
Starting: 5
New Exception: New Exception: 5
Exam Ended`;
  const NEWEXC3 = `
// NewExc.java
class NewExc extends Exception {
    NewExc(int n) { super("New Exception: " + n); }
    public String toString() { return "New Exception: " + getMessage(); }
}`;
  const EXC3 = `
// Exc.java
class Exc {
    static void a() { throw new ArithmeticException(); }                 // n=0
    static void b() {                                                    // n=1: NPE caused by ArithmeticException
        NullPointerException e = new NullPointerException();
        e.initCause(new ArithmeticException());
        throw e;
    }
    static void c() { throw new ArrayIndexOutOfBoundsException("Index Out!"); } // n=2
    static void d() throws NewExc { throw new NewExc(0); }               // n=3 -> "...: 0"
}`;

  window.LABPYQ = {
    id: "labfinal-2021-a",
    year: "2021",
    label: "Lab Final · Set A",
    course: "CSE 234 — Object Oriented Programming Language Lab · SUST · Session 2021-22 · 60 marks · 1 hr 20 min",
    marks: 60,
    sources: [
      { kind: "pdf", src: "papers/2021/2021_CSE234_LabFinalExam_A.pdf", label: "Original paper · Set A" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Reverse-engineer class C",
        questionHtml:
          `<p>Write <code>C.java</code> so that running <code>main</code> in the provided <code>AQ1</code> produces the target output. You cannot change the provided file.</p>` +
          code(AQ1) +
          `<p><b>Target output:</b></p>` + code(OUT1),
        solutionHtml: code(C1),
        explanationHtml:
          `<ul>` +
          `<li><b>"Exam Started"</b> is printed by a <code>static</code> initializer — it runs once, when class <code>C</code> is first loaded (at <code>new C(10,20)</code>), and <i>not</i> again for <code>new C(100,200)</code>.</li>` +
          `<li><b>"Data Loaded"</b> is an instance-initializer block, so it prints for <em>every</em> construction — hence again on the final <code>new C(100,200)</code>.</li>` +
          `<li><code>C(int a,int b)</code> calls <code>super(a)</code>, so <code>i = 10</code>. That makes <code>a.m(15)=i+15=25</code> and <code>a.i=10</code> (lines 5 &amp; 6).</li>` +
          `<li><code>m2</code> implements the abstract method: <code>j*k*2 = 72</code> (called once as <code>c.m2(6,6)</code>).</li>` +
          `<li><code>m4()</code> prints <code>i+10</code> without changing <code>i</code>; with <code>i</code> = 10, 20, 30 it prints 20, 30, 40.</li>` +
          `</ul>`,
      },
      {
        n: "2", marks: 20, topic: "Packages & nested interfaces (PA / PB / PC)",
        questionHtml:
          `<p>Create <code>PA</code> (pkg <code>pkA.p1</code>), <code>PB</code> (pkg <code>pkA.p1.p2</code>) and interface <code>PC</code> (pkg <code>pkA.p3</code>) so the provided <code>AQ2</code> prints the target output.</p>` +
          code(AQ2) +
          `<p><b>Target output:</b></p>` + code(OUT2),
        solutionHtml:
          `<p><b>PC.java</b> — interface with two nested interfaces + a static method:</p>` + code(PC2) +
          `<p><b>PA.java</b> — implements <code>PC.IPC</code>:</p>` + code(PA2) +
          `<p><b>PB.java</b> — implements <code>PC</code>, plus a static <code>m2</code>:</p>` + code(PB2),
        explanationHtml:
          `<ul>` +
          `<li>All three types are <code>public</code> so <code>AQ2</code> (in <code>pkA</code>) and the cross-package references resolve.</li>` +
          `<li><code>PC.IPC2.m2</code> is a <code>default</code> method — that is why the empty <code>class S implements PC.IPC2 {}</code> still answers <code>s.m2(5)=25</code> and <code>ipc2.m2(10)=50</code>.</li>` +
          `<li><code>PA.m4</code> = x+5 (5→10, 10→15, 20→25); <code>PB.m</code> = a−b (4−2=2, 9−3=6, 7−1=6); static <code>PB.m2</code> = "Welcome "+s; static <code>PC.m3</code> = s+s.</li>` +
          `</ul>`,
      },
      {
        n: "3", marks: 20, topic: "Custom checked exception + chaining (Exc / NewExc)",
        questionHtml:
          `<p>Write <code>Exc</code> (static <code>a/b/c/d</code>) and <code>NewExc</code> so the provided <code>AQ3</code> prints the target output.</p>` +
          code(AQ3) +
          `<p><b>Target output:</b></p>` + code(OUT3),
        solutionHtml:
          `<p><b>NewExc.java</b> — the doubled <code>"New Exception:"</code> prefix comes from overriding <code>toString()</code> to prepend the label to <code>getMessage()</code> (which already starts with the label):</p>` + code(NEWEXC3) +
          `<p><b>Exc.java</b>:</p>` + code(EXC3),
        explanationHtml:
          `<ul>` +
          `<li><code>n=0</code> → <code>a()</code> throws a bare <code>ArithmeticException</code> (no message) → caught by the multi-catch.</li>` +
          `<li><code>n=1</code> → <code>b()</code> throws a <code>NullPointerException</code> whose <em>cause</em> is an <code>ArithmeticException</code> (via <code>initCause</code>) → prints the extra <code>Cause:</code> line.</li>` +
          `<li><code>n=2</code> → <code>c()</code> throws <code>ArrayIndexOutOfBoundsException("Index Out!")</code> → caught by the <em>inner</em> try.</li>` +
          `<li><code>n=3</code> → <code>d()</code> throws <code>new NewExc(0)</code>; <code>n=4,5</code> → the driver itself throws <code>new NewExc(n)</code>. <code>println(ex)</code> uses <code>toString()</code> → "New Exception: New Exception: <i>n</i>".</li>` +
          `</ul>`,
      },
    ],
  };
})();

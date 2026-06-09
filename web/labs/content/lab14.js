window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[14] = {
  n: 14,
  title: "Finally & Custom Exceptions",
  subtitle: "Lab 14 · pairs with Chapter 10",
  pairsWith: 10,
  topicSummary: "<p>Lab 14 covers the unconditional execution of <code>finally</code> (runs even after <code>return</code> or <code>throw</code>), the only escape hatch (<code>System.exit(0)</code>), defining custom exception classes (extending <code>Exception</code> for checked or <code>RuntimeException</code> for unchecked), and exception chaining with <code>initCause()</code> / <code>getCause()</code> or the <code>(msg, cause)</code> constructor.</p>",

  files: [
    {
      id: "file-Lab14",
      filename: "Lab14.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab14/Lab14.java",
      language: "java",
      source: `public class Lab14 {
    static void m() {
        if (true) return;
        try {
            int i = 1/0;
            IO.println("NeverPrint");
        }
        catch (ArithmeticException e) {
            IO.println(e); int j = 1/0;
            // return;
        }
        finally {
            IO.println("Finally:F1");
        }
        IO.println("End.m()");
    }
    public static void main(String[] args) {
        IO.println("main start");
        m();
        IO.println("main end");
    }
}`,
      whatItDoes: "<code>finally</code> always runs once try is entered. Early return BEFORE try means try is never entered, so finally is also skipped. Throwing inside catch does NOT skip finally — finally runs, then the exception propagates.",
      whyItMatters: "Mental model: 'try entered → finally runs' (with one exception, <code>System.exit</code>). Skipping the try entirely skips finally too.",
      walkthrough: "<p>As written: <code>if (true) return</code> short-circuits before try → finally never runs. With that line removed: <code>1/0</code> throws → catch matches, prints, then itself throws 1/0 → finally runs ('Finally:F1') → new exception propagates up. <code>End.m()</code> never prints.</p>",
      expectedOutput: "main start\nmain end"
    },
    {
      id: "file-Lab14-part2",
      filename: "Lab14_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab14/Lab14_part2.java",
      language: "java",
      source: `class A extends Exception { int i; A(int i) {super("DetailA"+i); this.i = i;}
public String toString() {return "Detail A: "+i+"("+super.toString()+")";} }
class B extends ArithmeticException {}
class Z {} //
public class Lab14_part2 {
    public static void main(String[] args) throws A {
        // throw new Z(); //incompatible types: Z cannot be converted to Throwable
        // throw new A(); // requires int arg
        // throw new B(); // unchecked, allowed
        try {throw new A(40);}
        catch( A a) {IO.println(a);}
    }
}`,
      whatItDoes: "Custom exceptions: <code>A extends Exception</code> (checked, requires <code>throws</code> or catch), <code>B extends ArithmeticException</code> (unchecked). <code>Z</code> doesn't extend <code>Throwable</code> — cannot be thrown.",
      whyItMatters: "Only <code>Throwable</code> subclasses are throwable. Custom exceptions inherit checked/unchecked status from their parent.",
      walkthrough: "<p>A extends Exception (checked). Constructor takes an int, calls <code>super(\"DetailA\"+i)</code> to set the inherited message. Custom <code>toString</code> shows both. <code>throw new Z()</code> fails at compile (not Throwable). <code>throw new A()</code> fails (no no-arg ctor). <code>throw new A(40)</code> compiles; caught and printed.</p>",
      expectedOutput: "Detail A: 40(Lab14_part2$A: DetailA40)"
    },
    {
      id: "file-Lab14-part3",
      filename: "Lab14_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab14/Lab14_part3.java",
      language: "java",
      source: `public class Lab14_part3 {
    public static void main(String[] args) throws Exception {
        try {
            NullPointerException n = new NullPointerException();
            ArithmeticException a = new ArithmeticException();
            a.initCause(n);
            // a.initCause(n); // IllegalStateException: Can't overwrite cause
            Exception e = new Exception("MSG", a);
            throw e;
        } catch (Exception e) {
            IO.println(e);
            var c = e.getCause();
            while (c != null) {
                IO.println(c);
                c = c.getCause();
            }
        }
    }
}`,
      whatItDoes: "Exception chaining via <code>initCause()</code> and the <code>(msg, cause)</code> constructor. Walks the cause chain with <code>getCause()</code>.",
      whyItMatters: "Wrapping low-level exceptions in higher-level ones preserves debugging context. <code>initCause</code> may be called only once.",
      walkthrough: "<p>Build a chain: NPE → ArithmeticException → Exception('MSG'). The constructor <code>new Exception(msg, cause)</code> is the modern form; <code>initCause</code> is the legacy one. Calling <code>initCause</code> twice throws <code>IllegalStateException</code>. Loop walks <code>getCause()</code> until <code>null</code>.</p>",
      expectedOutput: "java.lang.Exception: MSG\njava.lang.ArithmeticException\njava.lang.NullPointerException"
    },
    {
      id: "file-Lab13-stray",
      filename: "Lab13.java (misplaced in Lab14 folder)",
      diskPath: "d:/Versity/OOP/LAB codes/Lab14/Lab13.java",
      language: "java",
      source: `package Lab13;
interface A {void m();}
interface B {
    // static void m(); //error: missing method body, or declare abstract
    static void m() {IO.println("B.m()");
        psm();
        // pm(); // error: non-static method from static context
    }
    // private void pm(); //error: missing method body, or declare abstract
    default void dm() {pm();}
    private void pm() {IO.println("B.pm()"); }
    private static void psm() {IO.println("B.psm()"); }
}
interface D{ void md();}
interface C extends B,D {}
class X implements B {
    void m2() { //pm(); //error: cannot find symbol
    }
}
class Y implements C {
    public void md() {IO.println("Y.md()");}
}
public class Lab13 {
    public static void main(String[] args) {
        A a;
        a = new A() {
            public void m() {IO.println("Anno.m()");}
        };
        a.m();
        B.m();
        // C.m(); // error: static methods not inherited
        // B.pm(); // error: pm() has private access
        B b = new Y();
        // b.md(); // error: cannot find symbol (md not on B)
        D d = (D)b;
        d.md();
    }
}`,
      whatItDoes: "Stray file misplaced from Lab13. Demonstrates the four interface method types: abstract, static (with body), default, private (Java 9+). Static methods are NOT inherited across interface chains; private helpers are only callable inside the same interface.",
      whyItMatters: "Interface evolution from Java 8 (default + static) and Java 9 (private) covered here. Reference narrowing via cast across sibling interfaces.",
      walkthrough: "<p>Interface B has static <code>m()</code> (with body), default <code>dm()</code>, private instance <code>pm()</code>, private static <code>psm()</code>. C extends B and D — gets B's defaults but NOT B's static methods. Y implements C, must implement <code>md()</code>. Cast <code>B b = new Y();</code> then <code>(D)b</code> succeeds because Y implements both B and D.</p>",
      expectedOutput: "Anno.m()\nB.m()\nB.psm()\nY.md()"
    }
  ],

  edgeCases: [
    { fact: "<code>finally</code> runs after <code>return</code> in try.", explain: "<p>Finally executes before the actual return is delivered to the caller.</p>", link: "file-Lab14" },
    { fact: "<code>finally</code> runs after <code>throw</code> in try or catch.", explain: "<p>Finally always runs once try is entered, even when catch itself throws.</p>", link: "file-Lab14" },
    { fact: "Early return BEFORE try means finally never runs.", explain: "<p>Skipping the try-block entirely also skips finally — there's nothing to clean up.</p>", link: "file-Lab14" },
    { fact: "<code>System.exit(0)</code> bypasses finally.", explain: "<p>JVM kill — no graceful unwind. Finally is skipped.</p>", link: "file-Lab14" },
    { fact: "<code>try-finally</code> without catch is legal.", explain: "<p>Finally runs, exception propagates after.</p>", link: "file-Lab14" },
    { fact: "<code>return</code> in finally overrides the try's return.", explain: "<p>Anti-pattern; can swallow exceptions silently. Often penalized.</p>", link: "file-Lab14" },
    { fact: "Throw in finally replaces a pending exception.", explain: "<p>The original exception is lost (unless reflected in a chained cause).</p>", link: "file-Lab14" },
    { fact: "Custom exceptions must extend <code>Throwable</code>.", explain: "<p>A plain class can't be thrown — compile error.</p>", link: "file-Lab14-part2" },
    { fact: "Custom exception constructor signature must match callers.", explain: "<p>If you only define <code>A(int)</code>, then <code>throw new A()</code> fails — no no-arg ctor.</p>", link: "file-Lab14-part2" },
    { fact: "<code>initCause()</code> may be called only once per exception.", explain: "<p>Second call throws <code>IllegalStateException: Can't overwrite cause</code>.</p>", link: "file-Lab14-part3" },
    { fact: "<code>Exception(msg, cause)</code> is the modern chaining form.", explain: "<p>Concise; equivalent to <code>new Exception(msg).initCause(cause)</code>.</p>", link: "file-Lab14-part3" },
    { fact: "<code>try-with-resources</code> auto-closes; secondary exceptions are <em>suppressed</em>.", explain: "<p>Access via <code>e.getSuppressed()</code>; not the same as cause chaining.</p>", link: "file-Lab14" }
  ],

  commonMistakes: [
    { wrong: "<code>return</code> in finally", correct: "Cleanup logic only — never return from finally", why: "<p>Discards any pending exception; common linter warning.</p>" },
    { wrong: "Calling <code>initCause()</code> twice", correct: "Use <code>new Exception(msg, cause)</code> if you know the cause upfront", why: "<p>Causes are write-once.</p>" },
    { wrong: "Custom exception missing <code>super(msg)</code>", correct: "<code>super(\"detail\"+arg)</code> in ctor", why: "<p>Without it, <code>getMessage()</code> returns null.</p>" },
    { wrong: "Assuming <code>System.exit()</code> in catch lets finally run", correct: "Cleanup BEFORE calling <code>System.exit()</code>", why: "<p><code>System.exit</code> bypasses finally.</p>" },
    { wrong: "Catching <code>Exception</code> when only one specific type is expected", correct: "Catch the specific type", why: "<p>Broad catches mask unrelated bugs.</p>" },
    { wrong: "Adding <code>throws</code> for unchecked exceptions", correct: "Optional but pointless — RuntimeException doesn't need it", why: "<p>Doesn't hurt, but adds noise.</p>" },
    { wrong: "Ignoring <code>getSuppressed()</code> in try-with-resources", correct: "Inspect suppressed exceptions for full debugging", why: "<p>Close-time errors are recorded as suppressed, not chained.</p>" }
  ]
};

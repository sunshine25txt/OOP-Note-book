window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[13] = {
  n: 13,
  title: "Exception Basics",
  subtitle: "Lab 13 · pairs with Chapter 10",
  pairsWith: 10,
  topicSummary: "<p>Lab 13 covers exception fundamentals: <code>try</code>/<code>catch</code> blocks, multiple catches with specific-before-general ordering, nested try/catch with outward propagation, throwing exceptions with custom messages, and rethrow. Hierarchy: <code>Throwable</code> → <code>Error</code> + <code>Exception</code> → <code>RuntimeException</code> (unchecked) and the rest (checked).</p>",

  files: [
    {
      id: "file-Lab13-part2",
      filename: "Lab13_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab13/Lab13_part2.java",
      language: "java",
      source: `package Lab13;
class A {
    public String toString() {return "ABC";}
}
public class Lab13_part2 {
    static void m() {int i = 1/0;}
    public static void main(String[] args) {
        IO.println("Main Start");
        A a = new A(); IO.println(a);
        try {
            if (args.length==0) m();
            int c[] = {1}; c[10] = 10;
        }
        // catch(Exception e){ // error: ArithmeticException already caught (when below)
        //     IO.println(e);
        // }
        catch(ArithmeticException e){
            IO.println(e);
        }
        catch(ArrayIndexOutOfBoundsException e){
            IO.println(e);
        }
        catch(Exception e){
            IO.println(e);
        }

        IO.println("Main End");
    }
}`,
      whatItDoes: "Multiple catch ordering — specific exception types must precede their parent. Attempting <code>catch(Exception)</code> before specific ones makes the specific catches unreachable.",
      whyItMatters: "Catch ordering is enforced at compile time. Knowing the hierarchy = knowing the order.",
      walkthrough: "<p>With no args, <code>m()</code> runs and throws <code>ArithmeticException</code> (1/0). Caught by first matching catch. With any arg, <code>m()</code> is skipped and array out-of-bounds throws.</p>",
      expectedOutput: "(no args)\nMain Start\nABC\njava.lang.ArithmeticException: / by zero\nMain End"
    },
    {
      id: "file-Lab13-part3",
      filename: "Lab13_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab13/Lab13_part3.java",
      language: "java",
      source: `package Lab13;
public class Lab13_part3 {
    static void m() {
        try {
            try {
                int j = 1/0;
            }
            catch(ArrayIndexOutOfBoundsException e)
            {IO.println("NestedTry");}
        } catch (ArrayIndexOutOfBoundsException e)
            {IO.println("OuterTry");}
            catch(ArithmeticException e)
            {IO.println("OuterTry"); int k = 1/0;}
    }
    public static void main(String[] args) {
        IO.println("MainStart");
        try {m();} catch (ArithmeticException e)
        {IO.println("MainCatch()"); int i = 1/0;}
        IO.println("MainEnd");
    }
}`,
      whatItDoes: "Nested try/catch — inner catches first, exception bubbles outward when inner catch doesn't match. Throwing inside a catch creates a NEW exception event.",
      whyItMatters: "Exception in catch is not caught by sibling catches at the same level — it propagates up.",
      walkthrough: "<p>Inner try throws ArithmeticException. Inner catch expects ArrayIndexOutOfBoundsException — no match, bubbles out. Outer arithmetic catch matches, prints 'OuterTry', then itself throws 1/0 (new exception). Main's catch handles that, prints 'MainCatch()', and ALSO throws — uncaught, JVM terminates. <code>MainEnd</code> never prints.</p>",
      expectedOutput: "MainStart\nOuterTry\nMainCatch()\n(JVM terminates with uncaught ArithmeticException)"
    },
    {
      id: "file-Lab13-part4",
      filename: "Lab13_part4.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab13/Lab13_part4.java",
      language: "java",
      source: `package Lab13;
public class Lab13_part4 {
    public static void main(String[] args) {
        IO.println("Main Start");
        // throw new ArithmeticException(); // error: unreachable code after this
        try {
            if (true)
                throw new ArrayIndexOutOfBoundsException("Index");
        }
        catch (ArithmeticException e)
        { IO.println(e); }
        catch (ArrayIndexOutOfBoundsException e)
        { IO.println(e);
            throw e; // Re-throw
        }
        IO.println("Main End");
    }
}`,
      whatItDoes: "Manual throw with custom message, unreachable-statement detection after unconditional throw, and rethrow propagating to JVM.",
      whyItMatters: "Unconditional throw at statement level makes following code unreachable (compile error). Inside try, the compiler can't prove unreachability, so subsequent code is allowed.",
      walkthrough: "<p>Throws <code>ArrayIndexOutOfBoundsException(\"Index\")</code>. ArithmeticException catch doesn't match. ArrayIndex catch matches, prints, then rethrows — no surrounding handler, propagates to JVM.</p>",
      expectedOutput: "Main Start\njava.lang.ArrayIndexOutOfBoundsException: Index\n(JVM terminates with same exception)"
    }
  ],

  edgeCases: [
    { fact: "Hierarchy: <code>Throwable</code> → <code>Error</code> + <code>Exception</code> → <code>RuntimeException</code>.", explain: "<p>Errors = JVM-level (don't catch). Checked = compile enforcement. RuntimeException = unchecked.</p>", link: "file-Lab13-part2" },
    { fact: "Checked exceptions need <code>catch</code> or <code>throws</code>.", explain: "<p>Compiler-enforced. Unchecked have no such requirement.</p>", link: "file-Lab13-part2" },
    { fact: "Catch order: specific before general.", explain: "<p>Putting <code>catch(Exception)</code> before <code>catch(ArithmeticException)</code> makes the second unreachable — compile error.</p>", link: "file-Lab13-part2" },
    { fact: "Sibling exceptions order is free.", explain: "<p>Two unrelated subclasses (<code>ArithmeticException</code>, <code>ArrayIndexOutOfBoundsException</code>) can appear in any order.</p>", link: "file-Lab13-part2" },
    { fact: "Multi-catch (Java 7+): <code>catch (A | B e)</code>.", explain: "<p>Parameter is implicitly final. Useful for unrelated types with same handling.</p>", link: "file-Lab13-part2" },
    { fact: "Nested try: inner catches first; unmatched bubbles outward.", explain: "<p>An exception is caught by exactly one catch clause.</p>", link: "file-Lab13-part3" },
    { fact: "Throw inside a catch creates a new propagation event.", explain: "<p>Sibling catches don't see it; propagates up the call stack.</p>", link: "file-Lab13-part3" },
    { fact: "Code after uncaught throw never runs.", explain: "<p>JVM unwinds the stack and terminates.</p>", link: "file-Lab13-part4" },
    { fact: "Unconditional throw at statement level → unreachable code error.", explain: "<p>Inside try, compiler can't prove unreachability, so subsequent code is fine.</p>", link: "file-Lab13-part4" },
    { fact: "<code>1/0</code> on ints throws; <code>1.0/0.0</code> returns Infinity (no exception).", explain: "<p>IEEE 754 floats handle div-by-zero with NaN/Infinity; integer arithmetic does not.</p>", link: "file-Lab13-part2" },
    { fact: "Common runtime exceptions: <code>NullPointerException</code>, <code>ArrayIndexOutOfBoundsException</code>, <code>ClassCastException</code>, <code>NumberFormatException</code>, <code>ArithmeticException</code>.", explain: "<p>All RuntimeException — no compile-time enforcement.</p>", link: "file-Lab13-part2" },
    { fact: "Exception API: <code>getMessage</code>, <code>getCause</code>, <code>getStackTrace</code>, <code>printStackTrace</code>.", explain: "<p>Used to inspect and report.</p>", link: "file-Lab13-part4" }
  ],

  commonMistakes: [
    { wrong: "<code>catch(Exception)</code> before specific catches", correct: "Specific first, general last", why: "<p>Otherwise specific catches are unreachable — compile error.</p>" },
    { wrong: "Forgetting <code>throws</code> on a method that propagates a checked exception", correct: "Add <code>throws IOException</code> (etc.)", why: "<p>Compiler enforces it.</p>" },
    { wrong: "<code>try { ... }</code> with neither catch nor finally", correct: "Add at least one <code>catch</code> or <code>finally</code>", why: "<p>Bare try is incomplete; compile error.</p>" },
    { wrong: "Empty catch blocks", correct: "Always log/handle/rethrow", why: "<p>Silent swallowing hides bugs. Even <code>e.printStackTrace()</code> is better than nothing.</p>" },
    { wrong: "Assuming <code>0.0/0.0</code> throws", correct: "It returns NaN; only <code>0/0</code> on ints throws", why: "<p>Different rules for int vs floating-point arithmetic.</p>" },
    { wrong: "Code after unconditional <code>throw</code>", correct: "Remove or restructure", why: "<p>Compiler flags as unreachable.</p>" },
    { wrong: "Expecting sibling catches to handle a re-thrown exception", correct: "Wrap in another try or let it propagate", why: "<p>Throw in catch goes up, not sideways.</p>" }
  ]
};

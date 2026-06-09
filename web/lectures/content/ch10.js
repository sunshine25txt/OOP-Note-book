/* =============================================================
   Chapter 10 — Exception Handling
   Source: L10_CH10 slides (Md. Eamin Rahman, SUST) + Schildt Ch.10.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[10] = {
  n: 10,
  title: "Exception Handling",
  subtitle: "Chapter 10 · Lecture 10",
  pdfPath: "../assets/pdfs/L10_CH10_Exception_Handling.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Define an <b>exception</b> as a Java <b>object</b> that represents an abnormal condition at run time, and contrast this with manual <b>error-code</b> handling in languages without exceptions.",
    "Name the five exception-handling keywords — <code>try</code>, <code>catch</code>, <code>throw</code>, <code>throws</code>, <code>finally</code> — and state the role of each.",
    "Reproduce the general form of a <code>try / catch / finally</code> block and explain the restriction that a <code>try</code> must be followed by at least one <code>catch</code> or <code>finally</code>.",
    "Draw the built-in exception hierarchy: <code>Throwable</code> → <code>Exception</code> / <code>Error</code>, with <code>RuntimeException</code> beneath <code>Exception</code>.",
    "Distinguish <b>Exception</b> (user programs should catch) from <b>Error</b> (catastrophic JVM failures — do not catch).",
    "Explain what happens to an <b>uncaught</b> exception: Java's default handler prints the type, message, and <b>stack trace</b>, then terminates the program.",
    "Read a stack trace and identify the class, method, file, and line number for each frame.",
    "Use <code>try</code> + <code>catch</code> to recover from a run-time error and continue execution; understand that once a <code>catch</code> runs, execution resumes <b>after</b> the try/catch structure, not at the failure point.",
    "Use multiple <code>catch</code> clauses and state the <b>subclass-before-superclass</b> rule — catching the superclass first makes subsequent subclass catches <b>unreachable</b> (compile-time error).",
    "Use <b>nested</b> <code>try</code> blocks and explain how uncaught inner exceptions unwind the stack until the outer <code>try</code>'s catches are checked.",
    "Use the <code>throw</code> statement to raise an exception manually; state that only objects of type <code>Throwable</code> (or its subclasses) may be thrown.",
    "Use the <code>throws</code> clause to declare <b>checked</b> exceptions a method may propagate; explain when <code>throws</code> is required vs optional.",
    "Use <code>finally</code> for cleanup code that must run regardless of whether an exception was thrown — even through a <code>return</code> from within the <code>try</code> or <code>catch</code>.",
    "Distinguish <b>checked</b> exceptions (not <code>RuntimeException</code>, must be handled or declared) from <b>unchecked</b> exceptions (subclasses of <code>RuntimeException</code> or <code>Error</code>, no declaration needed).",
    "Name at least five built-in unchecked exceptions (e.g., <code>ArithmeticException</code>, <code>NullPointerException</code>, <code>ArrayIndexOutOfBoundsException</code>, <code>ClassCastException</code>, <code>NumberFormatException</code>) and two checked ones (e.g., <code>ClassNotFoundException</code>, <code>IllegalAccessException</code>).",
    "Create a <b>custom exception</b> by subclassing <code>Exception</code>; override <code>toString()</code> to provide a tailored message.",
    "Use <b>chained exceptions</b> (<code>initCause</code>, <code>getCause</code>, chaining constructors) to record an underlying cause.",
    "Name the three JDK 7 additions — <b>try-with-resources</b>, <b>multi-catch</b>, <b>more precise rethrow</b> — and state the purpose of each.",
  ],

  /* ---------- 2. Pre-quiz ---------- */
  preQuiz: [],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "what-is-exception",
      title: "What Is an Exception?",
      body: `
        <p>An <b>exception</b> is an <i>abnormal condition</i> that occurs while a program is running. It represents a <b>run-time error</b> — something the code could not predict at compile time, such as dividing by zero, indexing past the end of an array, or dereferencing a <code>null</code> reference.</p>

        <ul>
          <li>Languages without exception support (like classic C) rely on <b>manual error checking</b>: each call returns an error code, and every caller has to remember to check it. Forget one check and the failure propagates silently.</li>
          <li>Java handles run-time errors in a <b>clean, object-oriented</b> way — the failure is an <b>object</b> with type, message, and stack trace, and the language forces the programmer to either handle it or explicitly pass it along.</li>
        </ul>

        <h5>Exception-handling fundamentals</h5>
        <ul>
          <li>A Java exception is an <b>object</b> describing an abnormal condition.</li>
          <li>When an error occurs, an exception object is <b>created</b> and <b>thrown</b>.</li>
          <li>The exception may be handled locally or <b>propagated</b> to another method up the call stack.</li>
          <li>Eventually, the exception is <b>caught</b> and processed — or, if no handler exists, Java's default handler terminates the program.</li>
        </ul>

        <h5>Sources of exceptions</h5>
        <ul>
          <li><b>System-generated</b>: thrown by the Java run-time system when a language rule or environment contract is violated (e.g., divide by zero, out-of-bounds index).</li>
          <li><b>Manual</b>: thrown explicitly by user code using the <code>throw</code> statement, typically to report application-specific errors to a caller.</li>
        </ul>
      `,
      why: "The definition — 'exception = object representing a run-time error' — is the single most-asked short-answer opener in this chapter.",
    },

    {
      id: "keywords-and-form",
      title: "The Five Keywords and the General Form",
      body: `
        <p>Java exception handling is built out of exactly five keywords that work together to <b>detect</b>, <b>propagate</b>, and <b>handle</b> exceptions:</p>

        <ul>
          <li><code>try</code> — wraps code that may cause an exception.</li>
          <li><code>catch</code> — handles a specific exception type thrown by the preceding <code>try</code>.</li>
          <li><code>throw</code> — manually raises an exception.</li>
          <li><code>throws</code> — declares on a method signature the checked exceptions it may propagate to its caller.</li>
          <li><code>finally</code> — runs cleanup code that must execute whether or not an exception occurred.</li>
        </ul>

        <h5>General form</h5>
        <pre><code>try {
    // code to monitor for exceptions
}
catch (ExceptionType1 exOb) {
    // handler for ExceptionType1
}
catch (ExceptionType2 exOb) {
    // handler for ExceptionType2
}
finally {
    // code that always executes
}</code></pre>

        <p>Every <code>try</code> must be paired with <b>at least one</b> <code>catch</code> <i>or</i> a <code>finally</code> — a bare <code>try { ... }</code> by itself is illegal. Multiple catches and a final <code>finally</code> may all appear together.</p>

        <blockquote>The body of <code>try</code> must be enclosed in <b>curly braces</b> — you cannot use a <code>try</code> with a single unbraced statement the way you can with <code>if</code>.</blockquote>
      `,
      why: "The exact syntax block is the skeleton for every exception question. Memorise it verbatim.",
    },

    {
      id: "hierarchy",
      title: "The Exception Class Hierarchy",
      body: `
        <p>Every exception type in Java is a subclass of the built-in class <code>Throwable</code>. <code>Throwable</code> sits at the top and has <b>two main branches</b>:</p>

        <pre><code>                 Throwable
                /         \\
          Exception        Error
             |
       RuntimeException</code></pre>

        <h5><code>Exception</code></h5>
        <ul>
          <li>Represents conditions that <b>user programs are expected to catch</b>.</li>
          <li>You create your own exception types by subclassing <code>Exception</code> (or one of its subclasses).</li>
          <li>Its key subclass is <b><code>RuntimeException</code></b>, used for common programming errors (divide by zero, array out of bounds, null dereference, bad cast). These are thrown automatically by the JVM.</li>
        </ul>

        <h5><code>Error</code></h5>
        <ul>
          <li>Represents <b>serious problems</b> related to the run-time environment — e.g., <code>StackOverflowError</code>, <code>OutOfMemoryError</code>.</li>
          <li>User programs are <b>not expected to catch</b> these. They typically signal catastrophic failure.</li>
          <li>Outside the focus of this chapter.</li>
        </ul>

        <p>The <code>Exception</code> / <code>RuntimeException</code> split is also the basis of the <b>checked vs unchecked</b> distinction, which we pick up in detail once <code>throws</code> is introduced.</p>
      `,
      why: "You will be asked to draw this diagram — or to classify a given exception name — on almost every exam.",
    },

    {
      id: "uncaught",
      title: "Uncaught Exceptions and the Default Handler",
      body: `
        <p>If your code throws an exception and does <b>not</b> provide a handler, Java's <b>default exception handler</b> takes over. It:</p>

        <ul>
          <li>Displays the exception's <b>type</b> and <b>message</b>.</li>
          <li>Prints a full <b>stack trace</b> — the sequence of method calls that led to the error.</li>
          <li><b>Terminates</b> the program.</li>
        </ul>

        <pre><code>class Exc0 {
    public static void main(String[] args) {
        int d = 0;
        int a = 42 / d;          // ArithmeticException — no handler
    }
}</code></pre>

        <p>Output:</p>
        <pre><code>java.lang.ArithmeticException: / by zero
    at Exc0.main(Exc0.java:4)</code></pre>

        <h5>Reading a stack trace</h5>
        <p>Each frame identifies the <b>class</b>, <b>method</b>, <b>file name</b>, and <b>line number</b> where a call was made. Frames are printed <i>innermost-first</i> — the line that actually threw is at the top, and each line below is the caller of the one above.</p>

        <pre><code>class Exc1 {
    static void subroutine() {
        int d = 0;
        int a = 10 / d;
    }
    public static void main(String[] args) {
        Exc1.subroutine();
    }
}
// java.lang.ArithmeticException: / by zero
//     at Exc1.subroutine(Exc1.java:4)
//     at Exc1.main(Exc1.java:7)</code></pre>

        <h5>Why write your own handler?</h5>
        <ul>
          <li>Handle the error in a way that makes sense for your program, not just a JVM dump.</li>
          <li>Prevent the program from terminating automatically.</li>
          <li>Allow execution to continue after the failure.</li>
          <li>Provide a <b>more informative</b> message to the end user.</li>
        </ul>
      `,
      why: "'What does the default handler print?' and 'read this stack trace' are two of the most reliable marks on any Ch.10 paper.",
    },

    {
      id: "try-catch",
      title: "<code>try</code> and <code>catch</code> — Catching an Exception",
      body: `
        <p>To <i>guard</i> code against a run-time error, enclose the risky statements in a <code>try</code> block, then immediately follow it with one or more <code>catch</code> clauses. The <code>try</code> and its catches form a <b>single unit</b>.</p>

        <pre><code>class Exc2 {
    public static void main(String[] args) {
        int d, a;
        try {
            d = 0;
            a = 42 / d;
            System.out.println("This will not be printed.");
        }
        catch (ArithmeticException e) {
            System.out.println("Division by zero is not allowed.");
        }
        System.out.println("After catch block.");
    }
}
// Division by zero is not allowed.
// After catch block.</code></pre>

        <h5>Scope rules</h5>
        <ul>
          <li>A <code>catch</code> is bound to the <b>immediately preceding</b> <code>try</code> — it cannot catch exceptions thrown by some other <code>try</code> block (except via nesting).</li>
          <li>When an exception fires inside <code>try</code>, the <b>remaining statements</b> of the <code>try</code> are <b>skipped</b> — execution jumps straight to the matching <code>catch</code>, runs the handler, and then continues <i>after</i> the whole <code>try / catch</code> unit (not back at the failure point).</li>
          <li>The body of a <code>try</code> must always be enclosed in <code>{ ... }</code>.</li>
        </ul>

        <h5>Surviving inside a loop</h5>
        <pre><code>for (int i = 0; i &lt; 32000; i++) {
    try {
        b = r.nextInt();
        c = r.nextInt();
        a = 12345 / (b / c);
    } catch (ArithmeticException e) {
        System.out.println("Division by zero.");
        a = 0;                // recover and continue
    }
    System.out.println("a: " + a);
}</code></pre>

        <p>Putting the <code>try / catch</code> <i>inside</i> the loop body lets the program recover from a bad iteration and carry on.</p>

        <h5>Displaying the exception</h5>
        <p><code>Throwable</code> overrides <code>toString()</code> — it returns <code>ClassName: message</code>. Printing the exception object through <code>println</code> therefore gives a useful, one-line description:</p>

        <pre><code>catch (ArithmeticException e) {
    System.out.println("Exception: " + e);   // Exception: java.lang.ArithmeticException: / by zero
}</code></pre>
      `,
      why: "Every exam has at least one 'predict the output' question on a try/catch. Trace it line by line.",
    },

    {
      id: "multiple-catch",
      title: "Multiple <code>catch</code> Clauses",
      body: `
        <p>A single <code>try</code> block can generate <b>more than one</b> kind of exception. To handle each differently, stack multiple <code>catch</code> clauses after the <code>try</code> — one per exception type.</p>

        <h5>Execution flow</h5>
        <ul>
          <li>When an exception is thrown, the catches are checked <b>in the order written</b>.</li>
          <li>The <b>first matching</b> catch runs.</li>
          <li>All remaining catches are <b>skipped</b>.</li>
          <li>Execution resumes <b>after</b> the try/catch structure.</li>
        </ul>

        <pre><code>class MultipleCatches {
    public static void main(String[] args) {
        try {
            int b = 42 / args.length;            // divide by 0 if no args
            int[] c = { 1 };
            c[42] = 99;                          // out of bounds if args present
        } catch (ArithmeticException e) {
            System.out.println("Divide by 0: " + e);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Array index oob: " + e);
        }
        System.out.println("After try/catch blocks.");
    }
}
// java MultipleCatches           → Divide by 0: java.lang.ArithmeticException: / by zero
// java MultipleCatches One       → Array index oob: ...Index 42 out of bounds for length 1</code></pre>

        <h5>Order matters — subclass before superclass</h5>
        <p>A <code>catch</code> for a superclass will catch <b>all</b> its subclasses too. So if you put a superclass handler <i>first</i>, any later catch for one of its subclasses becomes <b>unreachable code</b> — which is a <b>compile-time error</b>.</p>

        <pre><code>try {
    int a = 0;
    int b = 42 / a;
} catch (Exception e) {                           // Exception is the SUPERclass
    System.out.println("Generic Exception catch.");
}
catch (ArithmeticException e) {                   // ❌ UNREACHABLE — already caught
    System.out.println("This is never reached.");
}
// compile error: exception ArithmeticException has already been caught</code></pre>

        <p>Rule: <b>most specific exception first</b>, <b>most general last</b>.</p>
      `,
      why: "The 'which catch runs?' and 'why does this not compile?' questions live here. Specific-before-general is the one line to remember.",
    },

    {
      id: "nested-try",
      title: "Nested <code>try</code> Statements",
      body: `
        <p>A <code>try</code> can be <b>nested inside another</b> <code>try</code>. Each <code>try</code> pushes a new <b>exception context</b> onto the stack. The nesting can be <i>syntactic</i> (one <code>try</code> literally inside another) or <i>dynamic</i> (a method with its own <code>try</code> is called from inside another <code>try</code>).</p>

        <h5>Propagation</h5>
        <ul>
          <li>If the <b>inner</b> <code>try</code> has a matching <code>catch</code>, it handles the exception; control resumes after the inner try/catch.</li>
          <li>If the inner <code>try</code> <b>does not</b> match, the stack is <b>unwound</b> and the <b>outer</b> <code>try</code>'s catches are checked next.</li>
          <li>This walks outward until a match is found or all nested trys are exhausted — at which point the default handler terminates the program.</li>
        </ul>

        <h5>Example — two levels, three args patterns</h5>
        <pre><code>class NestTry {
    public static void main(String[] args) {
        try {
            int a = args.length;
            int b = 42 / a;                       // fails if no args → caught below
            System.out.println("a = " + a);

            try {
                if (a == 1) a = a / (a - a);                 // divide by 0
                if (a == 2) { int[] c = { 1 }; c[42] = 99; } // out of bounds
            } catch (ArrayIndexOutOfBoundsException e) {
                System.out.println("Array index out-of-bounds: " + e);
            }
        } catch (ArithmeticException e) {
            System.out.println("Divide by 0: " + e);
        }
    }
}
// java NestTry          → Divide by 0: / by zero            (outer caught)
// java NestTry One      → a = 1 ; Divide by 0: / by zero    (inner had no AE catch → outer)
// java NestTry One Two  → a = 2 ; Array index out-of-bounds (inner match)</code></pre>

        <h5>Nesting through method calls</h5>
        <p>Nesting also happens <b>implicitly</b>: if <code>main</code>'s <code>try</code> calls a helper, and that helper has its own <code>try</code>, the helper's <code>try</code> is nested inside <code>main</code>'s at run time.</p>

        <pre><code>static void nesttry(int a) {
    try {
        if (a == 1) a = a / (a - a);
        if (a == 2) { int[] c = { 1 }; c[42] = 99; }
    } catch (ArrayIndexOutOfBoundsException e) {
        System.out.println("Array index out-of-bounds: " + e);
    }
}
public static void main(String[] args) {
    try {
        int a = args.length;
        int b = 42 / a;
        nesttry(a);                               // inner try lives in nesttry()
    } catch (ArithmeticException e) {
        System.out.println("Divide by 0: " + e);
    }
}</code></pre>
      `,
      why: "Trace-the-output questions on nested try are classic and well-worth the marks.",
    },

    {
      id: "throw",
      title: "The <code>throw</code> Statement",
      body: `
        <p>You can <b>explicitly</b> raise an exception with:</p>

        <pre><code>throw ThrowableInstance;</code></pre>

        <p>Where <code>ThrowableInstance</code> is a reference to an object of type <code>Throwable</code> or any subclass. <b>Primitives</b> (<code>int</code>, <code>char</code>, …) and non-<code>Throwable</code> objects (e.g., <code>String</code>) <b>cannot be thrown</b> — the compiler rejects it.</p>

        <h5>Two ways to obtain the object</h5>
        <ul>
          <li>Reuse a parameter from a <code>catch</code> (common when <b>rethrowing</b>).</li>
          <li>Create a new one with <code>new</code>: <code>throw new ArithmeticException("Divide by zero");</code></li>
        </ul>

        <h5>What happens next</h5>
        <ol>
          <li>Execution stops immediately after the <code>throw</code> — no statement in the current <code>try</code> after it runs.</li>
          <li>The <b>nearest enclosing</b> <code>try</code> block is checked for a matching <code>catch</code>.</li>
          <li>If none matches, the search moves <b>outward</b> — up the enclosing <code>try</code> blocks and then up the call stack.</li>
          <li>If no handler is ever found, the default handler prints the stack trace and terminates the program.</li>
        </ol>

        <h5>Example — throw and rethrow</h5>
        <pre><code>class ThrowDemo {
    static void demoproc() {
        try {
            throw new NullPointerException("demo");
        } catch (NullPointerException e) {
            System.out.println("Caught inside demoproc.");
            throw e;                     // rethrow to caller
        }
    }
    public static void main(String[] args) {
        try {
            demoproc();
        } catch (NullPointerException e) {
            System.out.println("Recaught: " + e);
        }
    }
}
// Caught inside demoproc.
// Recaught: java.lang.NullPointerException: demo</code></pre>

        <p>Catching an exception, doing some local work (logging, cleanup, enrichment), and then <b>rethrowing</b> it to the caller is a common pattern.</p>
      `,
      why: "'Which types can be thrown?' and 'what does <code>throw e;</code> inside a catch do?' are both single-sentence answers you should have ready.",
    },

    {
      id: "throws",
      title: "The <code>throws</code> Clause",
      body: `
        <p>A <code>throws</code> clause on a method declares which <b>checked</b> exceptions the method may propagate to its caller. The compiler then requires every caller to either catch those exceptions or re-declare them.</p>

        <pre><code>returnType methodName(parameterList) throws exception-list {
    // method body
}</code></pre>

        <ul>
          <li><code>exception-list</code> is a comma-separated list of exception types.</li>
          <li>A <code>throws</code> declaration is <b>required</b> for every exception a method can throw <b>except</b> subclasses of <code>Error</code> and <code>RuntimeException</code> — those are <i>unchecked</i>, and declaring them is optional (and silently ignored at compile time).</li>
          <li>Failing to declare a required checked exception is a <b>compile-time error</b>.</li>
        </ul>

        <h5>Checked exception — without <code>throws</code></h5>
        <pre><code>class ThrowsDemo {
    static void throwOne() {
        System.out.println("Inside throwOne.");
        throw new IllegalAccessException("demo");     // checked
    }
    public static void main(String[] args) {
        throwOne();
    }
}
// ERROR: unreported exception IllegalAccessException;
//        must be caught or declared to be thrown</code></pre>

        <h5>Checked exception — with <code>throws</code>, caught in <code>main</code></h5>
        <pre><code>static void throwOne() throws IllegalAccessException {
    System.out.println("Inside throwOne.");
    throw new IllegalAccessException("demo");
}
public static void main(String[] args) {
    try {
        throwOne();
    } catch (IllegalAccessException e) {
        System.out.println("Caught: " + e);
    }
}
// Inside throwOne.
// Caught: java.lang.IllegalAccessException: demo</code></pre>

        <h5>Checked exception — declared all the way out to the JVM</h5>
        <pre><code>static void throwOne() throws IllegalAccessException { ... }
public static void main(String[] args) throws IllegalAccessException {
    throwOne();                                   // not caught — JVM handles it
}
// Exception in thread "main" java.lang.IllegalAccessException: demo
//     at ThrowsDemo.throwOne(...)
//     at ThrowsDemo.main(...)</code></pre>

        <h5>Declared but not thrown</h5>
        <p>Declaring an exception you don't actually throw is legal — it just means callers must still be prepared for it. It is not a compile error, just over-declaration.</p>

        <h5>Unchecked exceptions are special</h5>
        <p>Declaring <code>throws ArithmeticException</code> (or any <code>RuntimeException</code> subclass) compiles, but it <b>does not force callers to catch or declare</b> — the compiler ignores unchecked exceptions for that purpose. If one is thrown and uncaught, it simply propagates until caught or until the JVM terminates the program.</p>
      `,
      why: "'When is <code>throws</code> required?' answer: only for checked exceptions (non-<code>RuntimeException</code>, non-<code>Error</code>).",
    },

    {
      id: "finally",
      title: "The <code>finally</code> Block",
      body: `
        <p><code>finally</code> defines a block that runs <b>after</b> the <code>try</code> (and any matching <code>catch</code>) and <b>before</b> the code that follows the try/catch unit. Its defining property: it <b>always executes</b>, whether or not an exception was thrown, and whether or not a <code>catch</code> matched.</p>

        <h5>When exactly does <code>finally</code> run?</h5>
        <ul>
          <li>After the <code>try</code> completes normally.</li>
          <li>After a <code>catch</code> completes.</li>
          <li>After an <b>uncaught</b> exception — just before the exception propagates to the caller.</li>
          <li>Even if a <code>return</code> is executed inside the <code>try</code> or <code>catch</code> — <code>finally</code> runs just before the method actually returns to the caller.</li>
        </ul>

        <h5>Syntax requirement</h5>
        <p>Each <code>try</code> must be followed by <b>at least one</b> <code>catch</code> <i>or</i> one <code>finally</code>. A lone <code>try { ... }</code> with neither is illegal.</p>

        <h5>Why use it?</h5>
        <p>Cleanup — closing file handles, releasing network connections, freeing locks or allocated resources. Anything that <b>must</b> happen before leaving the method, no matter how the method leaves.</p>

        <h5>Example — three behaviours</h5>
        <pre><code>class FinallyDemo {
    // (A) exception thrown out of procA — finally still runs
    static void procA() {
        try {
            System.out.println("inside procA");
            throw new RuntimeException("demo");
        } finally {
            System.out.println("procA's finally");
        }
    }

    // (B) return from inside try — finally still runs
    static void procB() {
        try {
            System.out.println("inside procB");
            return;
        } finally {
            System.out.println("procB's finally");
        }
    }

    // (C) normal completion — finally still runs
    static void procC() {
        try {
            System.out.println("inside procC");
        } finally {
            System.out.println("procC's finally");
        }
    }

    public static void main(String[] args) {
        try { procA(); }
        catch (Exception e) { System.out.println("Exception caught"); }
        procB();
        procC();
    }
}
// inside procA
// procA's finally
// Exception caught
// inside procB
// procB's finally
// inside procC
// procC's finally</code></pre>

        <p>The trace shows all three: finally runs on throw, on return, and on normal exit.</p>
      `,
      why: "The 'finally runs even on return' trap is a favourite. Expect at least one output-prediction question that hinges on it.",
    },

    {
      id: "builtin",
      title: "Java's Built-in Exceptions — Checked vs Unchecked",
      body: `
        <p>Java's standard library defines a large number of exception classes in the <code>java.lang</code> package. Because <code>java.lang</code> is imported automatically, these are available to every program without any <code>import</code> statement.</p>

        <p>They fall into two categories, distinguished by how the compiler treats them:</p>

        <h5>Unchecked exceptions</h5>
        <ul>
          <li>Subclasses of <code>RuntimeException</code> (or <code>Error</code>).</li>
          <li>Do <b>not</b> need to be declared in a <code>throws</code> clause.</li>
          <li>Compiler does <b>not</b> check that they are handled.</li>
          <li>Typically indicate <b>programming bugs</b> — fix the code, don't catch the exception.</li>
        </ul>

        <h5>Checked exceptions</h5>
        <ul>
          <li>Subclasses of <code>Exception</code> that are <b>not</b> <code>RuntimeException</code>.</li>
          <li><b>Must</b> be either handled with <code>try/catch</code> <i>or</i> declared in the method's <code>throws</code> clause.</li>
          <li>Compiler enforces this — forgetting is a compile-time error.</li>
          <li>Typically indicate <b>recoverable, environment-level</b> conditions (class not found, I/O failure, interrupt).</li>
        </ul>

        <h5>Common unchecked exceptions (memorise)</h5>
        <ul>
          <li><code>ArithmeticException</code> — e.g., divide by zero.</li>
          <li><code>ArrayIndexOutOfBoundsException</code> — array index out of range.</li>
          <li><code>ArrayStoreException</code> — wrong type assigned to array element.</li>
          <li><code>ClassCastException</code> — invalid cast.</li>
          <li><code>NullPointerException</code> — dereferencing <code>null</code>.</li>
          <li><code>NumberFormatException</code> — <code>Integer.parseInt("abc")</code>.</li>
          <li><code>NegativeArraySizeException</code>, <code>IllegalArgumentException</code>, <code>IllegalStateException</code>, <code>IndexOutOfBoundsException</code>, <code>StringIndexOutOfBoundsException</code>, <code>UnsupportedOperationException</code>, <code>SecurityException</code>, <code>TypeNotPresentException</code>, <code>EnumConstantNotPresentException</code>, <code>IllegalMonitorStateException</code>, <code>IllegalThreadStateException</code>.</li>
        </ul>

        <h5>Common checked exceptions</h5>
        <ul>
          <li><code>ClassNotFoundException</code> — class not found at run time.</li>
          <li><code>CloneNotSupportedException</code> — cloning a non-<code>Cloneable</code> object.</li>
          <li><code>IllegalAccessException</code> — access to a class denied.</li>
          <li><code>InstantiationException</code> — trying to <code>new</code> an abstract class or interface via reflection.</li>
          <li><code>InterruptedException</code> — a thread is interrupted.</li>
          <li><code>NoSuchFieldException</code>, <code>NoSuchMethodException</code>, <code>ReflectiveOperationException</code>.</li>
        </ul>

        <p>Full reference tables are included in the <b>Compare tables</b> section below.</p>
      `,
      why: "'Which of these is checked?' MCQs are guaranteed. Know the short list cold.",
    },

    {
      id: "custom-exception",
      title: "Creating Your Own Exception Subclasses",
      body: `
        <p>Java's built-in exceptions handle most common run-time errors, but real applications also throw errors with <i>domain-specific</i> meaning ("order total exceeds credit limit", "inventory depleted", etc.). For these you define your own exception type.</p>

        <h5>Declaring a custom exception</h5>
        <ul>
          <li>Subclass <code>Exception</code> (or one of its subclasses).</li>
          <li>Your class <b>does not need to define anything</b> — its mere existence in the type system makes it usable.</li>
          <li>Because <code>Exception</code> defines no methods of its own (they all come from <code>Throwable</code>), every custom exception automatically has access to <code>getMessage</code>, <code>toString</code>, <code>printStackTrace</code>, <code>getCause</code>, and the rest.</li>
          <li>You may override any of these methods — <code>toString()</code> is the most common.</li>
        </ul>

        <h5><code>Exception</code>'s constructors</h5>
        <p><code>Exception</code> defines four public constructors. Two of them support <b>chained</b> exceptions (next section). The other two are:</p>
        <ul>
          <li><code>Exception()</code> — no description.</li>
          <li><code>Exception(String msg)</code> — description attached, retrievable via <code>getMessage()</code>.</li>
        </ul>

        <h5>Minimal custom exception</h5>
        <pre><code>class MyException extends Exception { }

class ExceptionDemo {
    static void compute(int a) throws MyException {
        System.out.println("Called compute(" + a + ")");
        if (a &gt; 10) throw new MyException();
        System.out.println("Normal exit");
    }
    public static void main(String[] args) {
        try {
            compute(1);
            compute(20);
        } catch (MyException e) {
            System.out.println("Caught " + e);
        }
    }
}
// Called compute(1)
// Normal exit
// Called compute(20)
// Caught MyException</code></pre>

        <h5>Overriding <code>toString()</code></h5>
        <p><code>Throwable</code>'s <code>toString()</code> prints <code>ClassName: message</code>. Overriding it lets you produce a cleaner message and attach payload state (such as the offending value).</p>

        <pre><code>class MyException extends Exception {
    private int detail;
    MyException(int a) { detail = a; }

    @Override
    public String toString() {
        return "Exception for value [" + detail + "]";
    }
}

// Somewhere: throw new MyException(a);
// When caught and printed:
// Caught Exception for value [20]</code></pre>

        <p>Note that overriding <code>toString()</code> in this way <b>suppresses</b> the default "<code>MyException:</code>" prefix — the whole description now comes from your method.</p>
      `,
      why: "Custom exception + overridden <code>toString</code> is a classic long-answer code-writing question.",
    },

    {
      id: "chained-exceptions",
      title: "Chained Exceptions",
      body: `
        <p><b>Chained exceptions</b> let you associate one exception with another — the second describing the <i>underlying cause</i> of the first. Added in JDK 1.4, they are essential when one layer of code translates a low-level failure into a higher-level abstraction but wants to preserve the original.</p>

        <h5>Motivating example</h5>
        <p>A method's contract may say it throws <code>ArithmeticException</code>, but the real underlying cause is an I/O failure. You still need to throw <code>ArithmeticException</code> (to honour the contract), but you also want the caller to know the I/O error was behind it.</p>

        <h5>Chaining constructors — added to <code>Throwable</code></h5>
        <ul>
          <li><code>Throwable(Throwable causeExc)</code></li>
          <li><code>Throwable(String msg, Throwable causeExc)</code></li>
        </ul>
        <p><code>causeExc</code> is the underlying reason. The second form also accepts a description.</p>

        <h5>Chaining methods — added to <code>Throwable</code></h5>
        <ul>
          <li><code>Throwable getCause()</code> — returns the cause, or <code>null</code> if none.</li>
          <li><code>Throwable initCause(Throwable causeExc)</code> — sets the cause after construction; returns a reference to <code>this</code>.</li>
        </ul>

        <h5>Rules about <code>initCause()</code></h5>
        <ul>
          <li>The cause can be set <b>only once</b> — calling <code>initCause</code> twice throws <code>IllegalStateException</code>.</li>
          <li>If a chaining <i>constructor</i> already set the cause, <code>initCause</code> cannot override it.</li>
          <li><code>initCause</code> is mainly useful for <b>legacy</b> exception classes that predate the chaining constructors.</li>
        </ul>

        <h5>Example</h5>
        <pre><code>class ChainedExcDemo {
    static void demoproc() {
        NullPointerException e = new NullPointerException("top layer");
        e.initCause(new ArithmeticException("cause"));
        throw e;
    }
    public static void main(String[] args) {
        try {
            demoproc();
        } catch (NullPointerException e) {
            System.out.println("Caught: " + e);
            System.out.println("Original cause: " + e.getCause());
        }
    }
}
// Caught: java.lang.NullPointerException: top layer
// Original cause: java.lang.ArithmeticException: cause</code></pre>

        <p>Any exception class can be chained — <code>initCause</code> is inherited from <code>Throwable</code>, so <code>NullPointerException.initCause(...)</code> works even though <code>NullPointerException</code> does not itself define chaining constructors.</p>
      `,
      why: "'Explain chained exceptions' is a standalone short-answer question. Memorise the two constructors + two methods.",
    },

    {
      id: "jdk7-features",
      title: "Three JDK 7 Additions",
      body: `
        <p>JDK 7 added three refinements to Java's exception-handling story:</p>

        <ol>
          <li><b>Try-with-resources</b> — automates resource cleanup.</li>
          <li><b>Multi-catch</b> — one <code>catch</code> handles several exception types.</li>
          <li><b>More precise rethrow</b> — the compiler tracks what a <code>catch</code> can actually rethrow.</li>
        </ol>

        <h5>1. Try-with-resources</h5>
        <p>A special form of <code>try</code> that automatically closes resources (files, streams, connections) when the block exits, whether normally or through an exception. Built on the <code>AutoCloseable</code> interface. Described in detail in the file-I/O chapter; conceptually:</p>
        <pre><code>try (FileInputStream in = new FileInputStream("data.txt")) {
    // use in
}                           // in.close() runs automatically</code></pre>

        <h5>2. Multi-catch</h5>
        <p>Lets a single <code>catch</code> clause handle <b>two or more</b> exception types, separated by the <code>|</code> operator — useful when the handler body is identical for each.</p>
        <pre><code>catch (NullPointerException | ArithmeticException ex) {
    // handler code — same for either exception
}</code></pre>

        <ul>
          <li>The exception types are separated by the OR operator <code>|</code>.</li>
          <li>The parameter <code>ex</code> is <b>implicitly <code>final</code></b> — you cannot reassign it inside the handler.</li>
          <li>Avoids duplicated <code>catch</code> bodies and the maintenance cost that comes with them.</li>
        </ul>

        <h5>3. More precise rethrow (also called "final rethrow")</h5>
        <p>Before JDK 7, rethrowing in a <code>catch (Exception e)</code> meant the enclosing method had to declare <code>throws Exception</code> — the compiler assumed <code>e</code> was as general as its declared type.</p>

        <p>From JDK 7, if the <code>catch</code> parameter is <b>effectively final</b> (or explicitly <code>final</code>) and is rethrown without modification, the compiler instead uses the set of exceptions that the associated <code>try</code> block <b>actually throws</b>. The method can then declare just those specific checked exceptions rather than the catch-parameter type.</p>

        <pre><code>// Before JDK 7 — main had to declare throws Exception
class OpenException  extends Exception { }
class CloseException extends Exception { }

public static void main(String[] args) throws Exception {
    try {
        if (flag) throw new OpenException();
        else      throw new CloseException();
    } catch (Exception e) {
        System.out.println(e);
        throw e;                                   // rethrow type = Exception
    }
}

// JDK 7+ — more precise rethrow lets main list only the actual checked types:
public static void main(String[] args) throws OpenException, CloseException {
    try {
        if (flag) throw new OpenException();
        else      throw new CloseException();
    } catch (Exception e) {
        System.out.println(e);
        throw e;                                   // rethrow type = Open/CloseException
    }
}</code></pre>

        <h5>What is "rethrow"?</h5>
        <p>"Rethrow" means throwing an exception <b>again from inside a <code>catch</code> block</b>, after doing some local work (e.g., logging). The exception propagates to the caller as if the current method had not caught it — except that the code inside the <code>catch</code> did get to run.</p>
      `,
      why: "One JDK 7 feature per paper is common. 'Multi-catch syntax' and 'why more precise rethrow?' are the usual prompts.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-keywords",
      title: "The five exception-handling keywords",
      headers: ["Keyword", "Role"],
      rows: [
        ["<code>try</code>",     "Wraps code that may throw an exception"],
        ["<code>catch</code>",   "Handles a specific exception type thrown in the preceding <code>try</code>"],
        ["<code>throw</code>",   "Manually raises an exception (<code>throw new FooException(...)</code>)"],
        ["<code>throws</code>",  "Declares, on a method signature, the <b>checked</b> exceptions it may propagate"],
        ["<code>finally</code>", "Always-executing cleanup block attached to a try/catch"],
      ],
    },
    {
      id: "table-hierarchy",
      title: "<code>Throwable</code> hierarchy at a glance",
      headers: ["Class", "Purpose", "Checked?"],
      rows: [
        ["<code>Throwable</code>",        "Root of all exception types",                                        "—"],
        ["<code>Error</code>",            "Serious JVM-level failures (OutOfMemory, StackOverflow)",            "Unchecked — should not be caught"],
        ["<code>Exception</code>",        "Conditions user programs should catch",                              "<b>Checked</b>"],
        ["<code>RuntimeException</code>", "Common programming bugs (null, divide-by-zero, bad cast, bad index)", "Unchecked"],
      ],
    },
    {
      id: "table-checked-vs-unchecked",
      title: "Checked vs unchecked — rules",
      headers: ["Aspect", "Checked", "Unchecked"],
      rows: [
        ["Superclass",                           "<code>Exception</code> (but NOT <code>RuntimeException</code>)", "<code>RuntimeException</code> or <code>Error</code>"],
        ["Must be caught or declared?",          "<b>Yes</b> — compile error otherwise",                             "No — optional"],
        ["Declared in <code>throws</code>?",      "Required if not caught",                                            "Optional; compiler ignores it"],
        ["Typical cause",                         "Environmental / recoverable (I/O, interrupt, missing class)",      "Programming bug"],
        ["Examples",                              "<code>IOException</code>, <code>ClassNotFoundException</code>, <code>IllegalAccessException</code>, <code>InterruptedException</code>", "<code>ArithmeticException</code>, <code>NullPointerException</code>, <code>ArrayIndexOutOfBoundsException</code>, <code>ClassCastException</code>, <code>NumberFormatException</code>"],
      ],
    },
    {
      id: "table-unchecked-list",
      title: "Built-in <b>unchecked</b> exceptions (defined in <code>java.lang</code>)",
      headers: ["Exception", "Meaning"],
      rows: [
        ["<code>ArithmeticException</code>",                  "Arithmetic error, such as divide-by-zero"],
        ["<code>ArrayIndexOutOfBoundsException</code>",       "Array index is out of bounds"],
        ["<code>ArrayStoreException</code>",                  "Assignment to an array element of an incompatible type"],
        ["<code>ClassCastException</code>",                    "Invalid cast"],
        ["<code>EnumConstantNotPresentException</code>",       "Attempt to use an undefined enumeration value"],
        ["<code>IllegalArgumentException</code>",              "Illegal argument used to invoke a method"],
        ["<code>IllegalCallerException</code>",                "A method cannot be legally executed by the calling code"],
        ["<code>IllegalMonitorStateException</code>",          "Illegal monitor operation (e.g., wait on an unlocked thread)"],
        ["<code>IllegalStateException</code>",                  "Environment / application in an incorrect state"],
        ["<code>IllegalThreadStateException</code>",            "Operation incompatible with current thread state"],
        ["<code>IndexOutOfBoundsException</code>",              "Some kind of index out of bounds (superclass of array and string variants)"],
        ["<code>LayerInstantiationException</code>",            "A module layer cannot be created"],
        ["<code>NegativeArraySizeException</code>",              "Array created with a negative size"],
        ["<code>NullPointerException</code>",                    "Invalid use of a <code>null</code> reference"],
        ["<code>NumberFormatException</code>",                   "Invalid conversion of a string to a numeric format"],
        ["<code>SecurityException</code>",                        "Attempt to violate security"],
        ["<code>StringIndexOutOfBoundsException</code>",          "Attempt to index outside a string"],
        ["<code>TypeNotPresentException</code>",                   "Type not found"],
        ["<code>UnsupportedOperationException</code>",             "Unsupported operation encountered"],
      ],
    },
    {
      id: "table-checked-list",
      title: "Built-in <b>checked</b> exceptions (defined in <code>java.lang</code>)",
      headers: ["Exception", "Meaning"],
      rows: [
        ["<code>ClassNotFoundException</code>",         "Class not found"],
        ["<code>CloneNotSupportedException</code>",     "Attempt to clone an object that does not implement <code>Cloneable</code>"],
        ["<code>IllegalAccessException</code>",         "Access to a class is denied"],
        ["<code>InstantiationException</code>",         "Attempt to create an object of an abstract class or interface"],
        ["<code>InterruptedException</code>",           "One thread has been interrupted by another"],
        ["<code>NoSuchFieldException</code>",           "A requested field does not exist"],
        ["<code>NoSuchMethodException</code>",          "A requested method does not exist"],
        ["<code>ReflectiveOperationException</code>",   "Superclass of reflection-related exceptions"],
      ],
    },
    {
      id: "table-catch-order",
      title: "Multiple <code>catch</code> — subclass vs superclass ordering",
      headers: ["Order written", "Compiles?", "Why"],
      rows: [
        ["Subclass first, then superclass (e.g., <code>ArithmeticException</code> before <code>Exception</code>)", "<b>Yes</b>",           "Subclass handler sees the specific type; superclass handler is a safety net"],
        ["Superclass first, then subclass (e.g., <code>Exception</code> before <code>ArithmeticException</code>)", "<b>No — compile error</b>", "Superclass <code>catch</code> already matches every subclass → subclass <code>catch</code> is unreachable"],
      ],
    },
    {
      id: "table-finally",
      title: "Does <code>finally</code> run?",
      headers: ["Situation inside the <code>try</code>", "Does <code>finally</code> run?"],
      rows: [
        ["Normal completion",                        "<b>Yes</b>"],
        ["Exception thrown and caught locally",       "<b>Yes</b>, after the <code>catch</code>"],
        ["Exception thrown but <i>not</i> caught here", "<b>Yes</b>, before the exception propagates"],
        ["<code>return</code> from inside <code>try</code> or <code>catch</code>", "<b>Yes</b>, before returning to caller"],
        ["<code>System.exit(0)</code>",              "No — JVM terminated first [VERIFY]"],
      ],
    },
    {
      id: "table-chained",
      title: "Chained-exception API on <code>Throwable</code>",
      headers: ["Member", "Purpose"],
      rows: [
        ["<code>Throwable(Throwable cause)</code>",               "Constructor that records a cause"],
        ["<code>Throwable(String msg, Throwable cause)</code>",   "Constructor that records description + cause"],
        ["<code>Throwable getCause()</code>",                     "Returns the cause, or <code>null</code>"],
        ["<code>Throwable initCause(Throwable cause)</code>",     "Sets the cause (once, after construction); returns <code>this</code>"],
      ],
    },
    {
      id: "table-jdk7",
      title: "JDK 7 exception-handling additions",
      headers: ["Feature", "Purpose", "Key detail"],
      rows: [
        ["Try-with-resources",          "Automatic cleanup of <code>AutoCloseable</code> resources",    "Resources declared in <code>try (...)</code> are closed on block exit"],
        ["Multi-catch",                  "One catch handles several exception types",                    "Types joined by <code>|</code>; parameter is implicitly <code>final</code>"],
        ["More precise rethrow",         "Rethrown exception typed to what the <code>try</code> actually throws, not to catch-parameter type", "Requires catch parameter to be effectively final; mainly helps checked-exception declarations"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases ---------- */
  edgeCases: [
    {
      fact: "A bare <code>try { ... }</code> with no <code>catch</code> and no <code>finally</code> does not compile.",
      explain: "Every <code>try</code> must be followed by at least one <code>catch</code> clause or a <code>finally</code> block (or both). The compiler enforces this syntactically.",
      link: "keywords-and-form",
    },
    {
      fact: "You cannot use <code>try</code> with a single unbraced statement.",
      explain: "Unlike <code>if</code> and <code>while</code>, <code>try</code>'s body must always be enclosed in <code>{ ... }</code>, even for one statement.",
      link: "try-catch",
    },
    {
      fact: "Once a <code>catch</code> handles an exception, execution resumes <b>after</b> the try/catch — not at the statement that threw.",
      explain: "The remaining statements of the <code>try</code> block are skipped. If you need to retry, you must wrap the <code>try</code> in a loop.",
      link: "try-catch",
    },
    {
      fact: "Catching a superclass BEFORE its subclass is a compile error, not a warning.",
      explain: "The subclass <code>catch</code> becomes unreachable code, and Java treats unreachable code as a hard compile-time error.",
      link: "multiple-catch",
    },
    {
      fact: "<code>throws</code> is only required for <b>checked</b> exceptions.",
      explain: "Subclasses of <code>RuntimeException</code> and <code>Error</code> can be thrown without being declared. Declaring them is legal but redundant.",
      link: "throws",
    },
    {
      fact: "You can only throw an object of type <code>Throwable</code> or one of its subclasses.",
      explain: "<code>throw 42;</code>, <code>throw \"oops\";</code>, or <code>throw new String(...)</code> are all rejected by the compiler — strings and primitives are not <code>Throwable</code>.",
      link: "throw",
    },
    {
      fact: "<code>finally</code> runs even when <code>try</code> or <code>catch</code> contains a <code>return</code>.",
      explain: "The <code>finally</code> block executes just before control actually leaves the method. If <code>finally</code> itself contains a <code>return</code>, it overrides the earlier one — and this is usually a bug.",
      link: "finally",
    },
    {
      fact: "<code>finally</code> does NOT run after <code>System.exit(0)</code>.",
      explain: "<code>System.exit</code> terminates the JVM immediately, so the block never gets a chance to execute. [VERIFY — standard Java behaviour, not in the slide deck.]",
      link: "finally",
    },
    {
      fact: "Uncaught exceptions propagate up the call stack, not just out of the current method.",
      explain: "The JVM walks the dynamic call chain searching for a matching <code>catch</code>. Only if no frame matches does the default handler terminate the program.",
      link: "uncaught",
    },
    {
      fact: "A <code>catch</code> parameter typed as a superclass catches <b>all</b> its subclasses too.",
      explain: "This is why <code>catch (Exception e)</code> at the end of a chain acts as a safety net — and why placing it at the front would swallow every more-specific handler below it.",
      link: "multiple-catch",
    },
    {
      fact: "<code>initCause()</code> can be called <b>only once</b> per exception.",
      explain: "A second call raises <code>IllegalStateException</code>. Similarly, you cannot call <code>initCause</code> if a chaining constructor already set the cause.",
      link: "chained-exceptions",
    },
    {
      fact: "The multi-catch parameter (<code>catch (A | B ex)</code>) is implicitly <code>final</code>.",
      explain: "You cannot reassign <code>ex</code> inside the handler. The restriction lets the compiler know the exact type across all branches for rethrow analysis.",
      link: "jdk7-features",
    },
    {
      fact: "More precise rethrow needs the catch parameter to be <b>effectively final</b>.",
      explain: "If you reassign <code>e</code> inside the <code>catch</code> before rethrowing, the compiler falls back to treating the rethrow as the declared parameter type instead of the set of actually thrown types.",
      link: "jdk7-features",
    },
    {
      fact: "Declaring <code>throws RuntimeException</code> (or any unchecked subtype) does not force callers to catch.",
      explain: "The compiler tracks <code>throws</code> for checked exceptions only. The declaration is documentation — accurate and readable, but not enforced.",
      link: "throws",
    },
    {
      fact: "Stack frames are printed <i>innermost-first</i> — the top line is where the exception was thrown.",
      explain: "Each frame below is the caller of the one above. The last frame is typically <code>main</code>.",
      link: "uncaught",
    },
    {
      fact: "<code>Exception</code> itself defines <b>no methods of its own</b>.",
      explain: "All behaviour — <code>getMessage</code>, <code>toString</code>, <code>getCause</code>, <code>printStackTrace</code> — is inherited from <code>Throwable</code>. That is why every user-defined exception has those methods for free.",
      link: "custom-exception",
    },
    {
      fact: "Overriding <code>toString()</code> on a custom exception suppresses the default '<code>ClassName: </code>' prefix.",
      explain: "Since your override returns a complete string, <code>println(ex)</code> prints only what you return. Keep that in mind if you still want the class name visible.",
      link: "custom-exception",
    },
    {
      fact: "<code>Error</code>s should not be caught by application code.",
      explain: "They represent catastrophic JVM failures. Catching, say, <code>OutOfMemoryError</code> usually just hides the bug and makes the program behave unpredictably. [VERIFY — convention, not compiler-enforced.]",
      link: "hierarchy",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "Writing a <code>try</code> block with no <code>catch</code> and no <code>finally</code>.",
      correct: "Add at least one <code>catch</code> clause or a <code>finally</code> block.",
      why: "Java requires every <code>try</code> to be paired with at least one of them — otherwise the statement has no handler and no cleanup purpose.",
    },
    {
      wrong: "Catching <code>Exception</code> first and then trying to catch <code>ArithmeticException</code> later.",
      correct: "Reorder: put the most <b>specific</b> exception first, the most general last.",
      why: "A superclass <code>catch</code> already matches every subclass, making the later subclass handler unreachable — a compile error.",
    },
    {
      wrong: "Expecting the statements after the failing line to run once the catch returns.",
      correct: "Execution resumes <b>after</b> the entire try/catch, not at the failure point. If you need a retry, wrap the try in a loop.",
      why: "The remaining <code>try</code> body is abandoned the moment the exception is thrown.",
    },
    {
      wrong: "Throwing a <code>String</code>: <code>throw \"oops\";</code>.",
      correct: "Throw a <code>Throwable</code> subclass: <code>throw new RuntimeException(\"oops\");</code>.",
      why: "Only <code>Throwable</code> subclasses are valid — the compiler rejects everything else, including primitives and ordinary classes.",
    },
    {
      wrong: "Forgetting to declare or catch a checked exception — e.g., throwing <code>IllegalAccessException</code> from a method that doesn't declare it.",
      correct: "Either surround the <code>throw</code> with <code>try/catch</code>, or add <code>throws IllegalAccessException</code> to the method signature.",
      why: "Checked exceptions are enforced at compile time; failing to handle them is an error.",
    },
    {
      wrong: "Declaring <code>throws</code> for <code>RuntimeException</code> and expecting callers to be forced to catch it.",
      correct: "Use checked exceptions if you want compiler enforcement. Unchecked <code>throws</code> declarations are optional and ignored for that purpose.",
      why: "The compiler only enforces <code>throws</code> for checked exceptions.",
    },
    {
      wrong: "Relying on a <code>return</code> inside <code>try</code> to skip the <code>finally</code>.",
      correct: "<code>finally</code> still runs before the method actually returns. Put <b>no</b> <code>return</code> in <code>finally</code> itself — that would silently override the earlier return value.",
      why: "Returning from <code>finally</code> swallows the original return (and any in-flight exception), which is almost always a bug.",
    },
    {
      wrong: "Catching <code>Error</code> or one of its subclasses (e.g., <code>OutOfMemoryError</code>) to 'handle' the failure.",
      correct: "Let <code>Error</code>s propagate — fix the real bug instead.",
      why: "Errors signal catastrophic JVM problems; catching them is almost always hiding the real issue rather than solving it.",
    },
    {
      wrong: "Calling <code>e.initCause(cause)</code> a second time, or calling it after already passing a cause to the constructor.",
      correct: "Set the cause exactly <b>once</b> — via the chaining constructor or via <code>initCause</code>, not both.",
      why: "A second set-cause call throws <code>IllegalStateException</code>. The API enforces a single cause per exception.",
    },
    {
      wrong: "Reassigning the parameter in a multi-catch: <code>catch (A | B ex) { ex = ...; }</code>.",
      correct: "Treat multi-catch parameters as read-only. If you must rebind, use a new local.",
      why: "Multi-catch parameters are implicitly <code>final</code>. The compiler rejects reassignment.",
    },
    {
      wrong: "Writing <code>catch (NullPointerException, ArithmeticException e)</code> with a comma.",
      correct: "Use the <code>|</code> (pipe) separator: <code>catch (NullPointerException | ArithmeticException e)</code>.",
      why: "Multi-catch uses <code>|</code>, the same symbol used for bitwise-OR. Comma is a syntax error here.",
    },
    {
      wrong: "Swallowing an exception with an empty catch: <code>catch (Exception e) { }</code>.",
      correct: "At minimum, log it or rethrow. Silence makes bugs invisible.",
      why: "An empty catch hides all errors reported through that type — impossible to debug later.",
    },
    {
      wrong: "Throwing checked exceptions from methods whose callers cannot reasonably do anything about them.",
      correct: "Use an unchecked exception (subclass <code>RuntimeException</code>) for programming-bug-style errors; keep checked exceptions for recoverable, expected failures.",
      why: "Checked exceptions are a cost — they force every caller in the chain to handle or declare them. Overusing them leads to <code>throws Exception</code> everywhere. [VERIFY — style guidance, not rule.]",
    },
    {
      wrong: "Catching <code>Throwable</code> 'to be safe'.",
      correct: "Catch the narrowest type that can reasonably occur; let <code>Error</code> propagate.",
      why: "<code>Throwable</code> includes <code>Error</code>, so catching it also hides catastrophic JVM failures.",
    },
    {
      wrong: "Relying on the default <code>toString()</code> of a custom exception — <code>class MyException extends Exception { }</code> — to show the offending value.",
      correct: "Add a field, a constructor that stores it, and override <code>toString()</code> (or at least <code>getMessage()</code>).",
      why: "Without an override, all <code>println(e)</code> sees is the class name — no payload.",
    },
    {
      wrong: "Catching <code>ArithmeticException</code> in a thread that uses <code>float</code>/<code>double</code> divide-by-zero.",
      correct: "Check for <code>Double.isInfinite</code> / <code>Double.isNaN</code> — floating-point divide by zero yields ±∞ or NaN rather than throwing. [VERIFY]",
      why: "Only integer divide-by-zero throws <code>ArithmeticException</code>. Floating-point silently returns a special IEEE-754 value.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Exception (one-line definition)", back: "A Java object that represents an abnormal condition occurring at run time — created and thrown when the error happens, then caught by a matching handler or by the default run-time handler." },
    { front: "Five exception-handling keywords", back: "<code>try</code>, <code>catch</code>, <code>throw</code>, <code>throws</code>, <code>finally</code>." },
    { front: "General try/catch/finally form", back: "<code>try { ... } catch (T1 e) { ... } catch (T2 e) { ... } finally { ... }</code>. Every <code>try</code> must be paired with at least one <code>catch</code> or a <code>finally</code>." },
    { front: "Root of the exception hierarchy", back: "<code>java.lang.Throwable</code>. Two direct subclasses: <code>Exception</code> (should be caught) and <code>Error</code> (JVM-level, should not be caught). <code>RuntimeException</code> sits under <code>Exception</code>." },
    { front: "Checked vs unchecked", back: "Checked = subclass of <code>Exception</code> but not <code>RuntimeException</code> — must be caught or declared. Unchecked = subclass of <code>RuntimeException</code> or <code>Error</code> — no declaration needed." },
    { front: "What does the default exception handler do?", back: "(1) Prints the exception type and message. (2) Prints a stack trace. (3) Terminates the program." },
    { front: "How is a stack trace ordered?", back: "Innermost first — top line is where the exception was thrown; each subsequent line is the caller of the one above. Each frame shows class, method, file name, and line number." },
    { front: "Where can a <code>catch</code> appear?", back: "Immediately after its <code>try</code>. Each <code>catch</code> is scoped to that specific <code>try</code>; it cannot catch exceptions from another <code>try</code> except via nesting." },
    { front: "Rule for ordering multiple <code>catch</code> clauses", back: "Subclasses before superclasses. Otherwise the subclass <code>catch</code> becomes unreachable code — a compile-time error." },
    { front: "What is a nested <code>try</code>?", back: "A <code>try</code> placed (syntactically or dynamically through a method call) inside another <code>try</code>. An exception uncaught by the inner <code>try</code> unwinds to the outer <code>try</code>'s catches." },
    { front: "What can you <code>throw</code>?", back: "Only objects of type <code>Throwable</code> or its subclasses. Primitives and non-<code>Throwable</code> objects (like <code>String</code>) are rejected at compile time." },
    { front: "When is <code>throws</code> required?", back: "Whenever a method can propagate a <b>checked</b> exception it does not catch itself. <code>Error</code>s and <code>RuntimeException</code>s are exempt." },
    { front: "When does <code>finally</code> run?", back: "Always — after normal completion, after a caught exception, before an uncaught exception propagates, and before a <code>return</code> inside <code>try</code> or <code>catch</code> actually returns to the caller. (Not after <code>System.exit</code>.)" },
    { front: "Why use <code>finally</code>?", back: "Resource cleanup — closing files, releasing network connections, freeing locks — that must happen regardless of how the block is exited." },
    { front: "Name five unchecked exceptions", back: "<code>ArithmeticException</code>, <code>NullPointerException</code>, <code>ArrayIndexOutOfBoundsException</code>, <code>ClassCastException</code>, <code>NumberFormatException</code> (many others: <code>IllegalArgumentException</code>, <code>IllegalStateException</code>, …)." },
    { front: "Name three checked exceptions", back: "<code>ClassNotFoundException</code>, <code>IllegalAccessException</code>, <code>InterruptedException</code> (also: <code>CloneNotSupportedException</code>, <code>NoSuchMethodException</code>)." },
    { front: "How do you create a custom exception?", back: "Subclass <code>Exception</code> (or another throwable). No body is required — the class's existence in the type system is enough. Override <code>toString()</code> / provide a constructor that takes a message when you need custom output." },
    { front: "Does <code>Exception</code> define its own methods?", back: "No — <code>Exception</code> defines none of its own. All behaviour (<code>getMessage</code>, <code>toString</code>, <code>getCause</code>, <code>printStackTrace</code>, …) is inherited from <code>Throwable</code>." },
    { front: "Chained exceptions — which API?", back: "Constructors <code>Throwable(Throwable cause)</code> and <code>Throwable(String msg, Throwable cause)</code>; methods <code>getCause()</code> and <code>initCause(Throwable)</code>. <code>initCause</code> may be called only once." },
    { front: "Three JDK 7 additions to exception handling", back: "Try-with-resources (auto-close AutoCloseable resources), multi-catch (<code>catch (A | B e)</code>), and more precise rethrow (typed to what the <code>try</code> actually throws)." },
    { front: "Multi-catch — key restriction", back: "Exception types are separated by <code>|</code>; the parameter is implicitly <code>final</code> and cannot be reassigned inside the handler." },
    { front: "More precise rethrow requirement", back: "The catch parameter must be effectively final (or explicitly <code>final</code>). Then the method's <code>throws</code> clause can list only the exceptions the <code>try</code> block actually throws, not the catch-parameter type." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Which of the following is NOT one of Java's exception-handling keywords?",
        options: ["<code>try</code>", "<code>catch</code>", "<code>throws</code>", "<code>handle</code>"],
        answer: 3,
        why: "The five keywords are <code>try</code>, <code>catch</code>, <code>throw</code>, <code>throws</code>, <code>finally</code>. There is no <code>handle</code>.",
      },
      {
        q: "Which class is the root of all exception types in Java?",
        options: ["<code>Exception</code>", "<code>Error</code>", "<code>Throwable</code>", "<code>Object</code>"],
        answer: 2,
        why: "<code>Throwable</code> sits above both <code>Exception</code> and <code>Error</code>.",
      },
      {
        q: "Which of these is a <b>checked</b> exception?",
        options: [
          "<code>NullPointerException</code>",
          "<code>ArithmeticException</code>",
          "<code>ClassNotFoundException</code>",
          "<code>ArrayIndexOutOfBoundsException</code>",
        ],
        answer: 2,
        why: "<code>ClassNotFoundException</code> is a direct subclass of <code>Exception</code>, not of <code>RuntimeException</code>, so it is checked. The other three are unchecked.",
      },
      {
        q: "Which category does <code>RuntimeException</code> belong to?",
        options: ["Checked exceptions", "Unchecked exceptions", "Errors", "Neither — it's a primitive"],
        answer: 1,
        why: "<code>RuntimeException</code> and its subclasses are unchecked — no <code>throws</code> declaration is required.",
      },
      {
        q: "What does the default exception handler do when an exception is uncaught?",
        options: [
          "Silently ignores it",
          "Prints the exception type, message, and stack trace, then terminates the program",
          "Retries the statement",
          "Converts it to a warning",
        ],
        answer: 1,
        why: "The default handler reports the exception and stack trace, and stops the program.",
      },
      {
        q: "Which statement about <code>try</code>/<code>catch</code>/<code>finally</code> is TRUE?",
        options: [
          "A <code>try</code> block can exist with no <code>catch</code> and no <code>finally</code>",
          "A <code>try</code> must have at least one <code>catch</code> or one <code>finally</code>",
          "<code>finally</code> always precedes the first <code>catch</code>",
          "Only one <code>catch</code> clause is allowed per <code>try</code>",
        ],
        answer: 1,
        why: "A <code>try</code> block must be paired with at least a <code>catch</code> or a <code>finally</code>; multiple catches are allowed.",
      },
      {
        q: "Given:<br><code>try { int a = 10/0; }<br>catch (Exception e) { System.out.println(\"A\"); }<br>catch (ArithmeticException e) { System.out.println(\"B\"); }</code><br>What is the result?",
        options: [
          "Prints \"A\"",
          "Prints \"B\"",
          "Prints \"A\" then \"B\"",
          "<b>Compile error</b> — second <code>catch</code> unreachable",
        ],
        answer: 3,
        why: "Superclass (<code>Exception</code>) before subclass (<code>ArithmeticException</code>) makes the second catch unreachable, a compile-time error.",
      },
      {
        q: "Inside a <code>try</code>, a run-time error occurs. Where does execution resume after the matching <code>catch</code>?",
        options: [
          "At the statement that threw the exception",
          "At the very next statement inside the <code>try</code>",
          "After the entire <code>try/catch</code> block",
          "Back at the start of the method",
        ],
        answer: 2,
        why: "Control falls through past the try/catch; the remaining statements of the try are skipped.",
      },
      {
        q: "Which is the correct form of <code>throw</code>?",
        options: [
          "<code>throw ArithmeticException();</code>",
          "<code>throw new ArithmeticException(\"/ by zero\");</code>",
          "<code>throw \"error\";</code>",
          "<code>throw 42;</code>",
        ],
        answer: 1,
        why: "You can only throw a <code>Throwable</code> instance. The <code>new</code> keyword is required.",
      },
      {
        q: "When is a <code>throws</code> clause REQUIRED?",
        options: [
          "For every exception a method throws, including <code>Error</code> and <code>RuntimeException</code>",
          "Only for checked exceptions that the method does not catch",
          "Only for unchecked exceptions",
          "Never — it's optional",
        ],
        answer: 1,
        why: "Only checked exceptions not caught by the method need to appear in <code>throws</code>.",
      },
      {
        q: "Which statement about <code>finally</code> is TRUE?",
        options: [
          "<code>finally</code> only runs if an exception is thrown",
          "<code>finally</code> is skipped if a <code>return</code> executes inside <code>try</code>",
          "<code>finally</code> runs whether or not an exception was thrown",
          "<code>finally</code> must precede all <code>catch</code> blocks",
        ],
        answer: 2,
        why: "<code>finally</code> always runs — after normal completion, after a catch, before an uncaught exception propagates, and before a <code>return</code>.",
      },
      {
        q: "Which of the following is an unchecked exception?",
        options: [
          "<code>IllegalAccessException</code>",
          "<code>ClassNotFoundException</code>",
          "<code>NumberFormatException</code>",
          "<code>InterruptedException</code>",
        ],
        answer: 2,
        why: "<code>NumberFormatException</code> extends <code>RuntimeException</code> — unchecked. The other three are checked.",
      },
      {
        q: "To create a custom exception, you most commonly:",
        options: [
          "Subclass <code>Object</code>",
          "Subclass <code>Error</code>",
          "Subclass <code>Exception</code>",
          "Subclass <code>Throwable</code> directly",
        ],
        answer: 2,
        why: "Subclassing <code>Exception</code> gives you a checked exception suitable for application-level errors.",
      },
      {
        q: "Which pair of methods support chained exceptions?",
        options: [
          "<code>getMessage()</code> / <code>setMessage()</code>",
          "<code>getCause()</code> / <code>initCause()</code>",
          "<code>getTrace()</code> / <code>setTrace()</code>",
          "<code>getStack()</code> / <code>addStack()</code>",
        ],
        answer: 1,
        why: "<code>getCause()</code> retrieves, <code>initCause()</code> sets (once) the underlying cause.",
      },
      {
        q: "The multi-catch syntax (JDK 7) uses which separator between exception types?",
        options: ["Comma <code>,</code>", "Semicolon <code>;</code>", "Pipe <code>|</code>", "Double pipe <code>||</code>"],
        answer: 2,
        why: "<code>catch (A | B ex) { ... }</code>. Single pipe, same symbol as bitwise OR.",
      },
      {
        q: "In <code>catch (NullPointerException | ArithmeticException ex)</code>, what is the status of <code>ex</code>?",
        options: [
          "A normal local variable",
          "Implicitly <code>final</code>",
          "Declared <code>static</code>",
          "Must be reassigned before use",
        ],
        answer: 1,
        why: "Multi-catch parameters are implicitly <code>final</code>. Reassignment inside the block is a compile error.",
      },
      {
        q: "What happens when a thrown exception finds no matching <code>catch</code> anywhere in the call stack?",
        options: [
          "The JVM silently ignores it",
          "The program continues after the throw statement",
          "The default handler prints a stack trace and terminates the program",
          "The exception is stored for later inspection",
        ],
        answer: 2,
        why: "With no handler, the default run-time handler dumps the stack trace and exits.",
      },
      {
        q: "Which of these classes represents catastrophic JVM-level failures that user code should generally NOT catch?",
        options: ["<code>Exception</code>", "<code>RuntimeException</code>", "<code>Error</code>", "<code>Throwable</code>"],
        answer: 2,
        why: "<code>Error</code> and its subclasses (e.g., <code>OutOfMemoryError</code>) are not expected to be caught by application code.",
      },
      {
        q: "Which JDK version introduced try-with-resources, multi-catch, and more precise rethrow?",
        options: ["JDK 5", "JDK 6", "<b>JDK 7</b>", "JDK 8"],
        answer: 2,
        why: "All three features shipped together in JDK 7.",
      },
      {
        q: "Consider the <code>NestTry</code> example. When run as <code>java NestTry One</code>, what does the program print?",
        options: [
          "Just \"a = 1\"",
          "\"a = 1\" then \"Divide by 0: / by zero\"",
          "\"Array index out-of-bounds: ...\"",
          "Nothing — compile error",
        ],
        answer: 1,
        why: "<code>args.length</code> is 1, so the outer division succeeds; then the inner <code>a/(a-a)</code> divides by zero. The inner catch only handles <code>ArrayIndexOutOfBoundsException</code>, so the exception unwinds to the outer <code>ArithmeticException</code> handler.",
      },
    ],

    short: [
      {
        q: "Define an exception. Explain the difference between how a language without exception handling and Java handle run-time errors.",
        model: "An <b>exception</b> is an abnormal condition that arises during program execution — a run-time error that disrupts normal control flow. In Java, an exception is represented as an <b>object</b>, a subclass of <code>Throwable</code>, carrying a type, a message, and a stack trace. When something goes wrong, the exception is <i>thrown</i>; it is then either <i>caught</i> by a handler up the call stack or processed by Java's default handler, which prints the error and terminates the program. Languages without exception support (such as C) rely on <b>manual error checking</b>: each function returns an error code, and every caller must remember to test it. Missing a check silently propagates failure, and the mechanism has no standard way of carrying diagnostic context. Java's object-oriented approach centralises detection, propagation, and handling — the compiler even enforces that certain categories (checked exceptions) cannot be ignored.",
      },
      {
        q: "State the role of each of the five exception-handling keywords and give the general form of a <code>try / catch / finally</code> block.",
        model: "Java defines five keywords. <code>try</code> marks a block of code monitored for exceptions. <code>catch</code> immediately follows a <code>try</code> and handles a specific exception type thrown inside it. <code>throw</code> raises an exception manually; its operand must be a <code>Throwable</code> instance. <code>throws</code> is a method-signature clause that declares the checked exceptions the method may propagate to its callers. <code>finally</code> attaches cleanup code that always runs, regardless of how the <code>try</code> exits. General form: <pre><code>try { /* protected code */ } catch (ExceptionType1 e) { /* handler */ } catch (ExceptionType2 e) { /* handler */ } finally { /* cleanup */ }</code></pre> Every <code>try</code> must be paired with at least one <code>catch</code> or a <code>finally</code>, and the body of each <code>try</code> must be enclosed in braces, even for a single statement.",
      },
      {
        q: "Draw the Java exception hierarchy. Explain the difference between <code>Exception</code> and <code>Error</code>, and where <code>RuntimeException</code> fits.",
        model: "Every exception type descends from <code>java.lang.Throwable</code>. Immediately below <code>Throwable</code> sit two classes: <code>Exception</code> and <code>Error</code>. <code>Exception</code> represents conditions that user programs are expected to catch — things like failed I/O, missing classes, or domain-specific errors. <code>Error</code> represents serious run-time-environment problems such as <code>OutOfMemoryError</code> and <code>StackOverflowError</code> that applications should not try to handle. A critical subclass of <code>Exception</code> is <code>RuntimeException</code>, which groups common programming bugs — null dereference, out-of-bounds index, divide by zero, bad cast — that the JVM throws automatically. The <code>Exception</code>/<code>RuntimeException</code> split is the basis of the checked vs unchecked distinction: subclasses of <code>RuntimeException</code> (and of <code>Error</code>) are <i>unchecked</i>; everything else under <code>Exception</code> is <i>checked</i>, and the compiler forces each to be either caught or declared.",
      },
      {
        q: "Describe what happens to an <b>uncaught</b> exception. Use the example <code>int a = 42/0;</code> inside <code>main</code> to illustrate.",
        model: "If a program throws an exception and provides no handler for it, Java's default run-time handler takes over. It prints the exception's class name and message, follows that with a stack trace — a list of frames showing the class, method, file, and line number at each call site, innermost first — and then terminates the program. Given <code>int a = 42 / 0;</code> in <code>main</code>, the JVM detects the divide-by-zero, constructs an <code>ArithmeticException</code>, throws it, finds no catch, and falls back to the default handler. Output:<br><code>java.lang.ArithmeticException: / by zero</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;at Exc0.main(Exc0.java:4)</code><br>The exit code is non-zero, signalling abnormal termination to any calling process.",
      },
      {
        q: "Explain the subclass-before-superclass rule for multiple <code>catch</code> clauses. What error does the compiler give when it is violated?",
        model: "When a <code>try</code> has multiple <code>catch</code> clauses, Java checks them in order and runs the first match. Because a <code>catch</code> parameter typed as a <i>superclass</i> also matches every <i>subclass</i>, writing the superclass handler first would make every later, more-specific handler <b>unreachable</b> — no exception could ever reach them. Java treats unreachable code as a hard compile-time error, printing something like 'exception ArithmeticException has already been caught'. The rule is therefore simple: order <code>catch</code> clauses from <b>most specific</b> (subclass) to <b>most general</b> (superclass). A broad <code>catch (Exception e)</code> belongs at the end, as a final safety net, not at the start.",
      },
      {
        q: "Explain <b>nested</b> <code>try</code> statements. How does an exception propagate if the inner <code>try</code> does not handle it?",
        model: "A <code>try</code> can appear inside another <code>try</code>, either literally (one block nested in another) or dynamically (a method containing its own <code>try</code> is called from within another <code>try</code>). Each time execution enters a <code>try</code>, its exception context is pushed onto the stack. If an exception is thrown inside the inner <code>try</code>, the JVM first checks the inner <code>try</code>'s catches. If one matches, it handles the exception and execution continues after the inner try/catch. If none match, the stack is <b>unwound</b> one level: the outer <code>try</code>'s catches are checked next. The process repeats outward through every enclosing <code>try</code> until a match is found — or, if no match is found at any level, the default handler prints the stack trace and terminates the program. This mechanism is what makes it possible for a low-level method to throw a specific exception while a high-level caller decides how to recover.",
      },
      {
        q: "Explain the difference between <code>throw</code> and <code>throws</code>. Give a small code example that uses both correctly.",
        model: "The two are distinct constructs. <code>throw</code> is a <b>statement</b> that raises an exception at run time — its operand must be a <code>Throwable</code> instance. <code>throws</code> is a <b>method-signature clause</b> that declares, at compile time, which checked exceptions the method may propagate to its callers. <code>throw</code> is active (it actually does something); <code>throws</code> is descriptive (it documents and enforces type discipline). Example:<br><pre><code>static void check(int age) throws IllegalAccessException {\n    if (age &lt; 18) throw new IllegalAccessException(\"under-age\");\n}</code></pre> Here <code>throw</code> builds and raises the exception object, while <code>throws IllegalAccessException</code> tells the compiler that any caller of <code>check</code> must handle it or re-declare it.",
      },
      {
        q: "What does the <code>finally</code> block do? Describe at least three situations in which it runs.",
        model: "A <code>finally</code> block is an optional clause attached to a try/catch that runs cleanup code <b>unconditionally</b>. It executes after the <code>try</code> (and any matching <code>catch</code>) completes, regardless of how the completion happened: (1) <b>Normal completion</b> — the <code>try</code> body ran to the end without throwing. (2) <b>Caught exception</b> — an exception was thrown, a <code>catch</code> handled it, and then <code>finally</code> runs before control falls through to the code beyond the try/catch. (3) <b>Uncaught exception</b> — an exception was thrown but not matched; <code>finally</code> still runs just before the exception propagates out of the method. (4) <b>Early return</b> — a <code>return</code> inside <code>try</code> or <code>catch</code> still triggers <code>finally</code> before control actually returns to the caller. The guarantee makes <code>finally</code> the standard place for resource cleanup: closing files, releasing connections, unlocking monitors. One caveat: <code>System.exit</code> terminates the JVM outright and skips <code>finally</code>.",
      },
      {
        q: "Distinguish <b>checked</b> from <b>unchecked</b> exceptions. Give two examples of each and explain the compiler's treatment.",
        model: "The distinction lives in the class hierarchy. <b>Unchecked</b> exceptions are subclasses of <code>RuntimeException</code> (or of <code>Error</code>) — the compiler does <i>not</i> force callers to catch or declare them; they typically indicate programming bugs. Examples: <code>NullPointerException</code>, <code>ArithmeticException</code>, <code>ArrayIndexOutOfBoundsException</code>, <code>NumberFormatException</code>. <b>Checked</b> exceptions are subclasses of <code>Exception</code> that are <b>not</b> <code>RuntimeException</code> subclasses — the compiler <i>does</i> require every method that might throw one (without catching it) to declare it in its <code>throws</code> clause. Examples: <code>IOException</code> (outside <code>java.lang</code>, but common), <code>ClassNotFoundException</code>, <code>IllegalAccessException</code>, <code>InterruptedException</code>. Conceptually: use checked exceptions for recoverable, environmental conditions; use unchecked exceptions for errors that the calling code cannot reasonably recover from and should fix upstream.",
      },
      {
        q: "Describe how to create a custom exception that carries a payload value and produces a tailored message via <code>toString()</code>.",
        model: "Create a subclass of <code>Exception</code>. Because <code>Exception</code> inherits all of its behaviour from <code>Throwable</code>, you only need to add the state you care about and override the methods you want to specialise. Example:<br><pre><code>class MyException extends Exception {\n    private int detail;\n    MyException(int a) { detail = a; }\n    @Override public String toString() {\n        return \"Exception for value [\" + detail + \"]\";\n    }\n}</code></pre> Throw it with <code>throw new MyException(a);</code> from a method that declares <code>throws MyException</code>. When caught, printing the exception (<code>System.out.println(e)</code>) invokes your overridden <code>toString()</code>, which suppresses the default '<i>ClassName:</i> ' prefix and produces the custom description instead. The class's very existence in the type system is enough to make it usable as an exception — no abstract methods need to be implemented, since <code>Exception</code> inherits complete behaviour from <code>Throwable</code>.",
      },
      {
        q: "What are <b>chained exceptions</b>, and why are they useful? Name the API involved.",
        model: "Chained exceptions allow one exception to carry a reference to another — the <b>cause</b>. This is valuable when an intermediate layer translates a lower-level failure into a higher-level one that matches its own contract but wants to preserve the original diagnostic. For example, a data-access method declared to throw <code>DataAccessException</code> may internally encounter <code>IOException</code>; chaining lets it throw <code>DataAccessException</code> with the <code>IOException</code> attached as the cause, so callers can drill into the real source. The API, added to <code>Throwable</code>, is: two constructors — <code>Throwable(Throwable cause)</code> and <code>Throwable(String msg, Throwable cause)</code> — plus two methods — <code>Throwable getCause()</code>, which returns the recorded cause (or <code>null</code>), and <code>Throwable initCause(Throwable cause)</code>, which sets the cause after construction. <code>initCause</code> can be called only once, and not at all if a chaining constructor already supplied the cause; a second call raises <code>IllegalStateException</code>.",
      },
      {
        q: "Describe the three exception-handling features added in JDK 7.",
        model: "JDK 7 introduced three related enhancements. <b>Try-with-resources</b> is a new form of <code>try</code> that declares one or more <code>AutoCloseable</code> resources in parentheses; when the block exits — normally or via exception — each resource is closed automatically, eliminating boilerplate <code>finally</code> blocks. <b>Multi-catch</b> lets a single <code>catch</code> clause handle several exception types, separated by <code>|</code>: <code>catch (A | B e) { ... }</code>. This avoids duplicated handler bodies; the parameter is implicitly <code>final</code>. <b>More precise rethrow</b> (final rethrow) changes what the compiler treats as the type of a rethrown exception: when the catch parameter is effectively final, the rethrow is typed to the exceptions the <code>try</code> actually throws, not to the catch-parameter type. That lets a method declare only the specific checked exceptions it really propagates instead of falling back to the broader type of the catch parameter. Together the three features reduce boilerplate, duplication, and over-declaration.",
      },
    ],

    past: [],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Keywords",
      items: [
        "<code>try</code> / <code>catch</code> / <code>throw</code> / <code>throws</code> / <code>finally</code>",
        "Every <code>try</code> needs ≥ 1 <code>catch</code> OR <code>finally</code>",
        "<code>try</code> body always in <code>{ }</code>",
        "<code>throw</code> = statement; <code>throws</code> = method signature",
      ],
    },
    {
      title: "Hierarchy",
      items: [
        "<code>Throwable</code> root",
        "→ <code>Error</code> (JVM failures, don't catch)",
        "→ <code>Exception</code> (catch these)",
        "&nbsp;&nbsp;→ <code>RuntimeException</code> (unchecked)",
      ],
    },
    {
      title: "Checked vs unchecked",
      items: [
        "Unchecked = <code>RuntimeException</code> / <code>Error</code> subclasses",
        "Checked = other <code>Exception</code> subclasses",
        "Checked MUST be caught or declared",
        "Unchecked declaration optional (ignored)",
      ],
    },
    {
      title: "Default handler",
      items: [
        "Prints type + message",
        "Prints stack trace (innermost first)",
        "Terminates program",
        "Non-zero exit code",
      ],
    },
    {
      title: "Multiple <code>catch</code>",
      items: [
        "Checked in order written",
        "First match runs; rest skipped",
        "Subclass BEFORE superclass",
        "Superclass first → unreachable code → compile error",
      ],
    },
    {
      title: "Nested <code>try</code>",
      items: [
        "Inner catches checked first",
        "Unwinds to outer if no match",
        "Also happens through method calls",
        "Default handler last resort",
      ],
    },
    {
      title: "<code>throw</code>",
      items: [
        "<code>throw ThrowableInstance;</code>",
        "Must be <code>Throwable</code> (or subclass)",
        "Primitives/Strings: compile error",
        "Execution stops immediately after",
      ],
    },
    {
      title: "<code>throws</code>",
      items: [
        "<code>returnType m(params) throws E1, E2</code>",
        "Required for checked exceptions you don't catch",
        "Ignored by compiler for unchecked",
        "Not declaring → compile error",
      ],
    },
    {
      title: "<code>finally</code>",
      items: [
        "Runs on normal exit, catch, uncaught, <code>return</code>",
        "Does NOT run after <code>System.exit</code>",
        "Use for resource cleanup",
        "<code>return</code> inside <code>finally</code> overrides earlier one — AVOID",
      ],
    },
    {
      title: "Built-in unchecked (memorise)",
      items: [
        "<code>ArithmeticException</code>",
        "<code>NullPointerException</code>",
        "<code>ArrayIndexOutOfBoundsException</code>",
        "<code>ClassCastException</code>",
        "<code>NumberFormatException</code>",
      ],
    },
    {
      title: "Built-in checked (memorise)",
      items: [
        "<code>ClassNotFoundException</code>",
        "<code>IllegalAccessException</code>",
        "<code>InterruptedException</code>",
        "<code>CloneNotSupportedException</code>",
        "<code>NoSuchMethodException</code>",
      ],
    },
    {
      title: "Custom exceptions",
      items: [
        "<code>class MyException extends Exception { }</code>",
        "<code>Exception</code> defines no own methods — all from <code>Throwable</code>",
        "Override <code>toString()</code> for custom message",
        "Store payload in private fields",
      ],
    },
    {
      title: "Chained exceptions",
      items: [
        "<code>Throwable(Throwable cause)</code>",
        "<code>Throwable(String, Throwable cause)</code>",
        "<code>getCause()</code> / <code>initCause()</code>",
        "<code>initCause</code> callable ONCE",
      ],
    },
    {
      title: "JDK 7 features",
      items: [
        "Try-with-resources: <code>try (Resource r = ...)</code>",
        "Multi-catch: <code>catch (A | B e)</code>",
        "Multi-catch param is <code>final</code>",
        "More precise rethrow: typed to actual throws",
      ],
    },
  ],
};

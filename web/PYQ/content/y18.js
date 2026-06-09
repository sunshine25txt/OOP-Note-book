/* =============================================================
   PYQ — Final Exam, Session 2017-18 (held June 2019)
   Course: CSE 233 — Object-Oriented Programming Language
   Total: 100 marks · 3 hours
   Source: PYQ/18.pdf (4 pages)
   ============================================================= */

window.PYQ = {
  id:    "18",
  year:  "2019",
  label: "Final Exam · Session 2017-18",
  course:"CSE 233 — Object-Oriented Programming Language · SUST",
  marks: 100,
  durationHours: 3,
  sources: [
    { kind: "pdf", src: "18.pdf", label: "Original paper (4 pages)" },
  ],
  questions: [

  /* ================== GROUP A ================== */

  /* ---------------- Q1a ---------------- */
  { n: "1a", marks: 2, topic: "T/F — constructors static or non-static?",
    questionHtml: `
      <p>Determine whether the following statement is true or false and explain your answer:
      <em>"Constructors can be either static or non-static."</em></p>`,
    solutionHtml: `
      <p><strong>False.</strong> A constructor can <em>never</em> be declared <code>static</code>. Attempting <code>static ClassName() { ... }</code> is a compile error.</p>
      <p>Constructors always run in the context of a specific object being created — they initialise instance fields, can refer to <code>this</code>, and call <code>super(...)</code>. All of that is meaningless in a static context (no instance, no <code>this</code>, no superclass chain on a class).</p>
      <p>What you can have is a <strong>static initializer block</strong>, which <em>does</em> run at class-load time:</p>
<pre><code>class Example {
    static { System.out.println("class loaded"); }    // static init block
    Example() { System.out.println("object created"); } // constructor
}</code></pre>
      <p>The two look superficially similar but do different jobs: the static block initialises the class; the constructor initialises an instance.</p>`,
    explanationHtml: `
      <p><strong>The only modifiers legal on a constructor:</strong> <code>public</code>, <code>protected</code>, <code>private</code>, or none (package-private). That's it — no <code>static</code>, <code>final</code>, <code>abstract</code>, or <code>synchronized</code>.</p>`,
  },

  /* ---------------- Q1b ---------------- */
  { n: "1b", marks: 2, topic: "Can you reassign 'this'?",
    questionHtml: `<p>Can we assign any reference to "this" variable? Explain your answer.</p>`,
    solutionHtml: `
      <p><strong>No.</strong> <code>this</code> is effectively a <em>final</em> implicit parameter passed to every instance method and constructor. The compiler rejects <code>this = something;</code> with <em>"cannot assign a value to final variable this"</em>.</p>
<pre><code>class Foo {
    Foo other;
    void swap(Foo f) {
        // this = f;        // COMPILE ERROR
        this.other = f;     //  OK — modify a field of the current object
    }
}</code></pre>
      <p>You can read <code>this</code>, pass it to other methods, store it in a field, and access its members — but you cannot rebind it to point at a different object.</p>`,
    explanationHtml: `
      <p><strong>Why the language forbids it.</strong> The JVM arranges for <code>this</code> to be the receiver of every non-static method call. Reassigning it mid-method would mean "the object whose method I'm inside suddenly changes" — every subsequent field access and method call would land on a different object, breaking every invariant the method assumed. Java (like C++, C#) just rules that out.</p>`,
  },

  /* ---------------- Q1c ---------------- */
  { n: "1c", marks: 2, topic: "Purpose of final on variable / method",
    questionHtml: `<p>What is the purpose of declaring a variable or method as <code>final</code>?</p>`,
    solutionHtml: `
      <p><strong><code>final</code> variable.</strong> Once assigned, the value cannot change.</p>
      <ul>
        <li>Local / parameter — can be assigned exactly once (often used to allow a lambda to capture the variable).</li>
        <li>Instance field — must be initialised either at declaration or in every constructor, and cannot be reassigned afterwards.</li>
        <li><code>static final</code> — a class-level constant, typically inlined by the compiler.</li>
      </ul>
      <p>Note: for reference types, "final" means the reference cannot be rebound — the referred object can still be mutated.</p>
<pre><code>final int MAX = 100;          // cannot reassign
final List&lt;String&gt; l = new ArrayList&lt;&gt;();
l.add("ok");                   // list itself is mutable — only l cannot point elsewhere
// l = new ArrayList&lt;&gt;();      // COMPILE ERROR</code></pre>

      <p><strong><code>final</code> method.</strong> The method cannot be overridden in any subclass. Use when the method encodes an invariant you don't want subclasses to change (template-method steps, security checks, <code>equals</code>/<code>hashCode</code> pairings).</p>`,
    explanationHtml: `
      <p><strong>Triple role of <code>final</code></strong> — variable (value locked), method (behaviour locked), class (no subclass allowed). Same keyword, three scopes, same theme: <em>"this cannot change."</em></p>`,
  },

  /* ---------------- Q1d ---------------- */
  { n: "1d", marks: 2, topic: "Purposes of the super keyword",
    questionHtml: `<p>What are the purposes of <code>super</code> keyword?</p>`,
    solutionHtml: `
      <p><code>super</code> refers to the immediate parent class. Three distinct uses:</p>
      <ol>
        <li><strong>Call the superclass constructor</strong> — <code>super(args)</code>, must be the first statement in a subclass constructor.
<pre><code>class Dog extends Animal {
    Dog(String name) { super(name); }
}</code></pre>
        </li>
        <li><strong>Call an overridden superclass method</strong> — <code>super.method(args)</code>. Useful when the subclass wants to extend the parent's behaviour rather than replace it.
<pre><code>class Dog extends Animal {
    @Override
    void sound() {
        super.sound();       // run Animal's sound first
        System.out.println("bark");
    }
}</code></pre>
        </li>
        <li><strong>Access a hidden superclass field</strong> — <code>super.field</code>. Needed when the subclass declares a field with the same name.
<pre><code>class A { int x = 1; }
class B extends A {
    int x = 2;
    void show() { System.out.println(x + " " + super.x); }  // prints "2 1"
}</code></pre>
        </li>
      </ol>`,
    explanationHtml: `
      <p><strong>Intuition.</strong> <code>this</code> = "me". <code>super</code> = "my parent side of me". They refer to the same object, but <code>super</code> deliberately bypasses the subclass's overrides/shadowed fields to reach the parent's version.</p>`,
  },

  /* ---------------- Q1e ---------------- */
  { n: "1e", marks: 2, topic: "What happens when a constructor is private?",
    questionHtml: `<p>What happens when the constructor of a class is declared as "private"?</p>`,
    solutionHtml: `
      <p>A private constructor means <strong>no code outside the class can call <code>new ClassName()</code></strong>. The compiler blocks outside use. Only code inside the class itself (including nested classes) can instantiate the class.</p>
      <p>Two common patterns built on this:</p>
      <p><strong>Singleton</strong> — expose exactly one instance via a static getter:</p>
<pre><code>class Logger {
    private static final Logger INSTANCE = new Logger();
    private Logger() { }                           // only this class can call new
    public static Logger getInstance() { return INSTANCE; }
}</code></pre>
      <p><strong>Utility class</strong> — a class that is 100% static methods (e.g. <code>Math</code>). Making the constructor private prevents meaningless instantiation:</p>
<pre><code>final class MathUtil {
    private MathUtil() { throw new AssertionError("no instances"); }
    public static int square(int x) { return x * x; }
}</code></pre>
      <p>Side effect: <strong>a class with <em>only</em> private constructors cannot be extended</strong>. A subclass's constructor must call some accessible superclass constructor, and if none is accessible, the subclass won't compile.</p>`,
    explanationHtml: `
      <p><strong>Rule of thumb.</strong> Declare the constructor private when the class has exactly one correct way to be created (factory method, singleton, utility).</p>`,
  },

  /* ---------------- Q1f ---------------- */
  { n: "1f", marks: 2, topic: "Exception vs Error in Java",
    questionHtml: `<p>What is the difference between exception and error in Java?</p>`,
    solutionHtml: `
      <p>Both are subclasses of <code>java.lang.Throwable</code>, but they sit on different branches:</p>
<pre><code>Throwable
 ├── Error       (serious JVM-level problems — usually fatal)
 └── Exception   (application-level problems — usually recoverable)
       └── RuntimeException (unchecked)</code></pre>
      <table class="pyq-table">
        <thead><tr><th></th><th><code>Exception</code></th><th><code>Error</code></th></tr></thead>
        <tbody>
          <tr>
            <td><strong>Origin</strong></td>
            <td>Typically caused by the application — bad input, missing file, null reference.</td>
            <td>Typically caused by the environment or JVM — out of memory, stack overflow, class loading failure.</td>
          </tr>
          <tr>
            <td><strong>Recoverable?</strong></td>
            <td>Usually yes — you can catch and continue.</td>
            <td>Usually no — catching is allowed but rarely sensible.</td>
          </tr>
          <tr>
            <td><strong>Checked?</strong></td>
            <td>Checked exceptions must be declared/handled. Runtime (unchecked) exceptions need not.</td>
            <td>Unchecked. Not expected to be declared or caught.</td>
          </tr>
          <tr>
            <td><strong>Examples</strong></td>
            <td><code>IOException</code>, <code>SQLException</code>, <code>NullPointerException</code>, <code>ArithmeticException</code>.</td>
            <td><code>OutOfMemoryError</code>, <code>StackOverflowError</code>, <code>NoClassDefFoundError</code>.</td>
          </tr>
        </tbody>
      </table>`,
    explanationHtml: `
      <p><strong>Intuition.</strong> An Exception says "your program hit something wrong but the runtime is still healthy — you can react." An Error says "the runtime itself is sick — trying to react is usually pointless." Good application code catches <code>Exception</code>, not <code>Throwable</code>, precisely to avoid swallowing Errors.</p>`,
  },

  /* ---------------- Q1g ---------------- */
  { n: "1g", marks: 2, topic: "Default value of local variables",
    questionHtml: `<p>What is the default value of the local variables in Java?</p>`,
    solutionHtml: `
      <p><strong>Local variables have no default value.</strong> The JVM does not initialise them. The Java compiler enforces <em>definite assignment</em>: you must assign a value before first use, or the code is rejected with <em>"variable X might not have been initialized"</em>.</p>
<pre><code>void m() {
    int x;
    System.out.println(x);       // COMPILE ERROR — x might not have been initialised
}

void m2() {
    int x = 0;
    System.out.println(x);        // OK — prints 0
}</code></pre>
      <p>Compare with <strong>instance</strong> and <strong>static</strong> fields, which <em>do</em> get defaults:</p>
      <table class="pyq-table">
        <thead><tr><th>Field type</th><th>Default</th></tr></thead>
        <tbody>
          <tr><td>byte, short, int, long</td><td><code>0</code></td></tr>
          <tr><td>float, double</td><td><code>0.0</code></td></tr>
          <tr><td>char</td><td><code>'\\u0000'</code></td></tr>
          <tr><td>boolean</td><td><code>false</code></td></tr>
          <tr><td>any reference type</td><td><code>null</code></td></tr>
        </tbody>
      </table>`,
    explanationHtml: `
      <p><strong>Why the difference?</strong> Fields have a well-defined life tied to object/class creation — there's a natural moment to zero them. Locals live on the stack for as long as the method runs; leaving them undefined catches bugs early at the source level, so the language insists on explicit initialisation.</p>`,
  },

  /* ---------------- Q1h ---------------- */
  { n: "1h", marks: 2, topic: "Changing visibility of an overridden method",
    questionHtml: `<p>Can we change the scope of the overridden method in the subclass?</p>`,
    solutionHtml: `
      <p><strong>Yes — but only in one direction: wider (more permissive), never narrower.</strong></p>
      <p>Allowed (widening):</p>
      <ul>
        <li><code>protected</code> → <code>public</code></li>
        <li>default → <code>protected</code> or <code>public</code></li>
      </ul>
      <p>Rejected by the compiler (narrowing):</p>
      <ul>
        <li><code>public</code> → anything less</li>
        <li><code>protected</code> → default or <code>private</code></li>
      </ul>
<pre><code>class Parent {
    public void greet() { System.out.println("hi"); }
}
class Child extends Parent {
    // protected void greet() { ... }   // COMPILE ERROR: attempting to assign weaker access privileges
    public void greet() { ... }          //  OK — same access
}</code></pre>
      <p>(You also can't override <code>private</code> methods at all — they aren't inherited.)</p>`,
    explanationHtml: `
      <p><strong>Why one-way.</strong> Narrowing access would break Liskov substitution — code written against <code>Parent</code> assumes it can call <code>greet()</code>, but at runtime the object is a <code>Child</code> whose <code>greet()</code> is less accessible. The promise of the parent's API would no longer hold.</p>`,
  },

  /* ---------------- Q2a ---------------- */
  { n: "2a", marks: 5, topic: "True / False — five statements",
    questionHtml: `
      <p>Define True/False. If false give the correct answer.</p>
      <ol>
        <li>All exception types are subclasses of the Exception superclass.</li>
        <li>Static nested classes are called Inner class.</li>
        <li>Synchronized methods can only be accessed by one thread at a time.</li>
        <li>String is an immutable primitive data type.</li>
        <li>An inner class can access a private member of the outer class.</li>
      </ol>`,
    solutionHtml: `
      <ol>
        <li><strong>False.</strong> All exception types are subclasses of <code>Throwable</code>, not <code>Exception</code>. <code>Throwable</code> has two direct children: <code>Exception</code> and <code>Error</code>. Errors (like <code>OutOfMemoryError</code>) are not under <code>Exception</code>.</li>

        <li><strong>False.</strong> The <em>non-static</em> nested class is called an <strong>inner class</strong>. A <em>static</em> nested class is just called a "static nested class". Inner classes carry an implicit reference to the enclosing instance; static nested classes do not.</li>

        <li><strong>True.</strong> A <code>synchronized</code> instance method acquires the object's monitor lock; only one thread can hold it at a time, so at most one thread executes the method on a given object simultaneously. (A <code>static synchronized</code> method locks the <code>Class</code> object instead — same rule, class-wide.)</li>

        <li><strong>False.</strong> <code>String</code> is not primitive — it is a full-fledged <em>class</em> in <code>java.lang</code>. It <em>is</em> immutable, and the language gives it special literal syntax (<code>"abc"</code>) and the <code>+</code> operator, but objects of type <code>String</code> are reference types like any other class.</li>

        <li><strong>True.</strong> An inner class is a member of the enclosing class and has access to all members of the outer class, including <code>private</code> ones. The compiler implements this by generating synthetic accessor methods behind the scenes.</li>
      </ol>`,
    explanationHtml: `
      <p><strong>Nested class terminology cheat sheet:</strong></p>
      <ul>
        <li><em>Static nested class</em> — <code>static class Foo</code> inside another class. No enclosing instance.</li>
        <li><em>Inner class</em> — non-static nested class. Holds implicit reference to outer instance.</li>
        <li><em>Local class</em> — class declared inside a method.</li>
        <li><em>Anonymous class</em> — declared and instantiated in one expression (<code>new Runnable() { ... }</code>).</li>
      </ul>`,
  },

  /* ---------------- Q2b ---------------- */
  { n: "2b", marks: 5, topic: "Calling a static method on a null reference",
    questionHtml: `
<pre><code>1. class A {
2.     static void staticMethod() {
3.         System.out.println("Static Method");
4.     }
5. }
6. public class MainClass {
7.     public static void main(String[] args) {
8.         A a = null;
9.         a.staticMethod();
10.     }
11. }</code></pre>
      <p>Determine the following code is correct or incorrect. If the code is correct simply write down the output, if incorrect, specify why and rewrite the correct code.</p>`,
    solutionHtml: `
      <p><strong>The code is correct.</strong> It compiles and runs without error.</p>
      <p><strong>Output:</strong></p>
      <div class="pyq-output">Static Method</div>
      <p>Why this doesn't throw <code>NullPointerException</code>: <code>staticMethod</code> is <code>static</code>, so it is resolved by the compile-time type of the left-hand side (<code>A</code>), not by the object the reference points to. The call is effectively rewritten to <code>A.staticMethod()</code>; the <em>value</em> of <code>a</code> is never dereferenced.</p>
      <p>It's still bad style — the syntax <code>a.staticMethod()</code> looks like an instance call and misleads readers. Modern compilers emit a warning: <em>"The static method staticMethod() from the type A should be accessed in a static way"</em>.</p>
      <p><strong>Cleaner form:</strong></p>
<pre><code>A.staticMethod();    // no instance involved, no null trap, no warning</code></pre>`,
    explanationHtml: `
      <p><strong>Contrast.</strong> Change line 2 to <code>void staticMethod()</code> (non-static) and the same call <em>would</em> throw <code>NullPointerException</code> — an instance method needs a real receiver.</p>`,
  },

  /* ---------------- Q2c ---------------- */
  { n: "2c", marks: 5, topic: "Fix MainClass without editing its lines",
    questionHtml: `
<pre><code>1. public class MainClass {
2.     public static void main(String[] args) {
3.         MySystem.out.println("Static Method");
4.     }
5. }</code></pre>
      <p>Check the following Java program carefully. You can insert as many statements as you want but you can't delete or edit any statement from MainClass.</p>`,
    solutionHtml: `
      <p>The call <code>MySystem.out.println("Static Method")</code> means: access a static member <code>out</code> on a type <code>MySystem</code>, then call <code>println(String)</code> on whatever that <code>out</code> is. We need a <code>MySystem</code> class whose static <code>out</code> exposes a <code>println(String)</code>.</p>
      <p><strong>Simplest fix</strong> — reuse <code>System.out</code> (it's a <code>PrintStream</code> that already has <code>println(String)</code>):</p>
<pre><code>import java.io.PrintStream;

class MySystem {
    public static final PrintStream out = System.out;
}

public class MainClass {          // unchanged
    public static void main(String[] args) {
        MySystem.out.println("Static Method");
    }
}</code></pre>
      <p><strong>Output:</strong></p>
      <div class="pyq-output">Static Method</div>
      <p><strong>Alternative fix</strong> — write the plumbing yourself:</p>
<pre><code>class MySystem {
    public static final Out out = new Out();
    static class Out {
        public void println(String s) { System.out.println(s); }
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>What the compiler is really looking up.</strong> <code>MySystem.out.println("...")</code> decomposes into: (1) resolve the name <code>MySystem</code> as a type, (2) look up a static field named <code>out</code>, (3) look up an instance method <code>println(String)</code> on the type of that field. As long as all three exist with matching signatures, the call compiles — the name <code>System</code> isn't magical.</p>`,
  },

  /* ---------------- Q2d ---------------- */
  { n: "2d", marks: 5, topic: "Cross-package access — default / protected / public",
    questionHtml: `
<pre><code>package pkgA;
public class Frog {
    int a = 5;                   // default (package-private)
    protected int b = 6;
    public int c = 7;
}

package pkgB;
import pkgA.*;
public class clover {
    public static void main(String[] args) {
        Frog f = new Frog();
        System.out.println("a = " + f.a);
        System.out.println("b = " + f.b);
        System.out.println("c = " + f.c);
    }
}</code></pre>
      <p>What will be the output of the following code? Explain.</p>`,
    solutionHtml: `
      <p><strong>The code does not compile.</strong> Two of the three field accesses are rejected because <code>clover</code> is in a different package from <code>Frog</code> and is <em>not</em> a subclass of <code>Frog</code>.</p>
      <ul>
        <li><code>f.a</code> — <code>a</code> has <strong>default</strong> (package-private) access. Visible only inside <code>pkgA</code>. <code>clover</code> is in <code>pkgB</code> → <strong>compile error</strong>: <em>"a is not public in Frog; cannot be accessed from outside package"</em>.</li>
        <li><code>f.b</code> — <code>b</code> is <strong>protected</strong>. Visible inside the same package <em>or</em> inside a subclass (with a further rule: cross-package subclass access must be via a reference of the subclass's type). <code>clover</code> is neither same-package nor a subclass → <strong>compile error</strong>.</li>
        <li><code>f.c</code> — <code>c</code> is <strong>public</strong>. Visible everywhere. OK.</li>
      </ul>
      <p><strong>If we removed the two failing lines</strong>, the program would compile and print:</p>
      <div class="pyq-output">c = 7</div>
      <p><strong>If <code>clover extends Frog</code></strong>, then <code>b</code> would become accessible via <em>inherited</em> access (with the subclass-reference rule), but <code>a</code> (package-private) would still be out of reach. You'd get <code>b = 6</code> and <code>c = 7</code>; <code>a</code> would still fail.</p>`,
    explanationHtml: `
      <p><strong>Access-modifier matrix (who can see it):</strong></p>
      <table class="pyq-table">
        <thead><tr><th></th><th>Same class</th><th>Same pkg</th><th>Subclass (diff pkg)</th><th>Anywhere else</th></tr></thead>
        <tbody>
          <tr><td><code>public</code></td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
          <tr><td><code>protected</code></td><td>✓</td><td>✓</td><td>✓*</td><td>✗</td></tr>
          <tr><td>default</td><td>✓</td><td>✓</td><td>✗</td><td>✗</td></tr>
          <tr><td><code>private</code></td><td>✓</td><td>✗</td><td>✗</td><td>✗</td></tr>
        </tbody>
      </table>
      <p>* Cross-package subclass access to a protected member is only allowed through a reference whose static type is the subclass (or a further descendant) — not through a bare <code>Parent</code> reference.</p>`,
  },

  /* ---------------- Q2e ---------------- */
  { n: "2e", marks: 5, topic: "Ways to create threads & advantages of multithreading",
    questionHtml: `
      <p>What are the ways in which you can instantiate a thread? What are the advantages of using multiple threads in a program?</p>`,
    solutionHtml: `
      <p><strong>Four practical ways to get a thread running.</strong></p>
      <p><em>1. Extend <code>Thread</code>.</em></p>
<pre><code>class Worker extends Thread {
    public void run() { System.out.println("from " + getName()); }
}
new Worker().start();</code></pre>
      <p><em>2. Implement <code>Runnable</code> (preferred — keeps your inheritance slot free).</em></p>
<pre><code>Runnable r = () -&gt; System.out.println("running");
new Thread(r).start();</code></pre>
      <p><em>3. Implement <code>Callable&lt;V&gt;</code> and submit to an <code>ExecutorService</code> for a result.</em></p>
<pre><code>ExecutorService pool = Executors.newFixedThreadPool(4);
Future&lt;Integer&gt; f = pool.submit(() -&gt; 1 + 2);
int r = f.get();                 // 3
pool.shutdown();</code></pre>
      <p><em>4. Submit a Runnable to a thread pool</em> — same idea, no return value needed.</p>
<pre><code>pool.submit(() -&gt; System.out.println("hi"));</code></pre>
      <p>In all cases, <em>start the thread</em> (<code>start()</code>) — never <em>run it directly</em> (<code>run()</code>), which just executes the body on the current thread.</p>

      <p><strong>Advantages of multithreading.</strong></p>
      <ul>
        <li><strong>Parallelism on multi-core CPUs</strong> — real speed-up for CPU-bound work.</li>
        <li><strong>Responsive I/O</strong> — while one thread waits on disk or network, others keep the program alive (UI, server handling more requests).</li>
        <li><strong>Better resource utilisation</strong> — a single-threaded program leaves cores idle whenever it blocks.</li>
        <li><strong>Simpler modelling</strong> — each independent task (per connection, per request) can be its own thread with its own straight-line control flow.</li>
        <li><strong>Lower latency</strong> — long background work (compression, indexing) can run without freezing foreground tasks.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Runnable over Thread.</strong> Java allows only single inheritance of classes, so extending <code>Thread</code> burns your one inheritance slot on plumbing. <code>Runnable</code> is a functional interface — pass a lambda, keep your class hierarchy free, and the "what to do" stays cleanly separated from the "how to schedule it" (Thread vs pool vs scheduler).</p>`,
  },

  /* ---------------- Q2f ---------------- */
  { n: "2f", marks: 5, topic: "Minimal deadlock in Java",
    questionHtml: `<p>Write a code using Java threading where a deadlock condition must occur.</p>`,
    solutionHtml: `
<pre><code>public class DeadlockDemo {

    static final Object lockA = new Object();
    static final Object lockB = new Object();

    public static void main(String[] args) {
        Thread t1 = new Thread(() -&gt; {
            synchronized (lockA) {
                System.out.println("T1 holds A, wants B");
                try { Thread.sleep(50); } catch (InterruptedException ignored) {}
                synchronized (lockB) {
                    System.out.println("T1 got B");
                }
            }
        }, "T1");

        Thread t2 = new Thread(() -&gt; {
            synchronized (lockB) {
                System.out.println("T2 holds B, wants A");
                try { Thread.sleep(50); } catch (InterruptedException ignored) {}
                synchronized (lockA) {
                    System.out.println("T2 got A");
                }
            }
        }, "T2");

        t1.start();
        t2.start();
    }
}</code></pre>
      <p><strong>Expected run:</strong></p>
      <div class="pyq-output">T1 holds A, wants B
T2 holds B, wants A
(program hangs forever)</div>
      <p>Neither thread ever sees its second println because neither ever acquires its second lock.</p>`,
    explanationHtml: `
      <p><strong>Why it hangs.</strong> T1 holds <code>lockA</code> and waits for <code>lockB</code>; T2 holds <code>lockB</code> and waits for <code>lockA</code>. Circular wait: each thread needs what the other is holding, and neither will let go until it gets its second lock. Classic four-condition deadlock.</p>
      <p><strong>The <code>Thread.sleep(50)</code> trick.</strong> Without it the first thread usually grabs both locks before the second even starts, and no deadlock shows up in one run. Sleeping after the first acquisition guarantees both threads take their first lock before either tries the second — reliable deadlock every run.</p>
      <p><strong>Fix.</strong> Acquire locks in the <em>same global order</em> everywhere: always <code>lockA</code> first, then <code>lockB</code>. Without a cycle in the lock-order graph, no deadlock.</p>`,
  },

  /* ---------------- Q3a ---------------- */
  { n: "3a", marks: 10, topic: "Design Point / Shape / Rectangle / Circle classes to match an output",
    questionHtml: `
<pre><code>01 public class ObjectToClass {
02     public static void main (String[] args) {
03         Point p = new Point(1, 2);
04         System.out.println("Point:" + p.getX() + "," + p.getY());
05         Rectangle r = new Rectangle(p, 20.0, 40.0);
06         System.out.println("R:" + r.getHeight() + "," + r.getWidth());
07         System.out.println("R-Area:" + r.area());
08         r.setWidth(8.0); r.setHeight(6.0);
09         Shape s = r;     System.out.println("S-Area:" + s.area());
10         System.out.println("S-Point:" + s.getPoint().getX()
11                                    + "," + s.getPoint().getY());
12         p.setX(4); p.setY(6);
13         Circle c = new Circle(p, 5.0);
14         System.out.println("C:" + c.getRadius() + ",C-Area:" + c.area());
15         c.setRadius(4.0);
16         s = c;    System.out.println("S-Area:" + s.area());
17     }
18 }</code></pre>
      <p>Output of this program:</p>
<pre><code>Point:1,2
R:40.0,20.0
R-Area:800.0
S-Area:48.0
S-Point:1,2
C:5.0,C-Area:78.5
S-Area:50.24</code></pre>
      <p>Define the classes <em>Point</em>, <em>Shape</em>, <em>Rectangle</em>, and <em>Circle</em>. All member variables of these classes should be private.</p>`,
    solutionHtml: `
      <p><strong>Reading the output to pick the shape of each API:</strong></p>
      <ul>
        <li>Line 4: <code>Point(1,2)</code>, <code>getX()=1</code>, <code>getY()=2</code> → ints.</li>
        <li>Line 5–6: <code>Rectangle(p, 20.0, 40.0)</code> → <code>getHeight()=40</code>, <code>getWidth()=20</code>. So the constructor is <code>Rectangle(Point, width, height)</code> — 20 becomes width, 40 becomes height.</li>
        <li>Line 7: 40 &times; 20 = 800. ✓</li>
        <li>Line 9: after <code>setWidth(8)</code>, <code>setHeight(6)</code>: 8 &times; 6 = 48. ✓</li>
        <li>Line 10–11: <code>S-Point:1,2</code> — the Point passed to Rectangle is its own location, exposed via <code>getPoint()</code> on Shape. (<code>p.setX(4)</code> on line 12 happens <em>after</em> we print, so S-Point is still 1,2.)</li>
        <li>Line 14: <code>Circle(p, 5.0)</code>, area = 78.5 → with <code>PI = 3.14</code>, area = 3.14 &times; 5² = 78.5. ✓</li>
        <li>Line 16: after <code>setRadius(4)</code>, area = 3.14 &times; 16 = 50.24. ✓</li>
      </ul>
      <p><strong>Design.</strong></p>
<pre><code>class Point {
    private int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }
    public int getX() { return x; }
    public int getY() { return y; }
    public void setX(int x) { this.x = x; }
    public void setY(int y) { this.y = y; }
}

abstract class Shape {
    private Point p;
    Shape(Point p) { this.p = p; }
    public Point getPoint() { return p; }
    public abstract double area();
}

class Rectangle extends Shape {
    private double width, height;
    Rectangle(Point p, double w, double h) {
        super(p);
        this.width  = w;
        this.height = h;
    }
    public double getWidth()  { return width;  }
    public double getHeight() { return height; }
    public void   setWidth (double w) { this.width  = w; }
    public void   setHeight(double h) { this.height = h; }
    @Override
    public double area() { return width * height; }
}

class Circle extends Shape {
    private static final double PI = 3.14;
    private double radius;
    Circle(Point p, double r) {
        super(p);
        this.radius = r;
    }
    public double getRadius() { return radius; }
    public void   setRadius(double r) { this.radius = r; }
    @Override
    public double area() { return PI * radius * radius; }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Design decisions the output forces.</strong></p>
      <ol>
        <li><strong>Shape must be abstract with abstract <code>area()</code></strong>, because <code>s.area()</code> on line 9/16 dispatches to whichever concrete shape <code>s</code> currently points at. A concrete <code>Shape.area()</code> body would have no sensible value.</li>
        <li><strong>Point reference is <em>shared</em>, not cloned</strong>, between <code>p</code> and the shape. That's not shown in the output of Q3a but the problem statement ("S-Point:1,2" right after constructing with <code>p=(1,2)</code>) is consistent with storing the reference directly. If we cloned, mutations to <code>p</code> after construction wouldn't be reflected — not visible here but worth calling out.</li>
        <li><strong>Privacy through getters/setters</strong> — every field is private; all reads/writes go through methods.</li>
        <li><strong>PI = 3.14</strong>, not <code>Math.PI</code>, because <code>Math.PI * 25 = 78.539…</code>, whereas the output is exactly 78.5.</li>
      </ol>`,
  },

  /* ---------------- Q3b ---------------- */
  { n: "3b", marks: 10, topic: "Goalkeeper vs Shooter — 5 penalties with threads",
    questionHtml: `
      <p>A goalkeeper throws a die to decide whether to jump left or right during a penalty shootout. If he gets 3 or 5 he jumps left, otherwise right. The shooter also chooses left or right. If both choose the same side, the goal is saved; opposite sides → goal. Implement the problem for 5 penalties using multi-threaded programming.</p>`,
    solutionHtml: `
<pre><code>import java.util.Random;

public class Penalty {

    static final Random RNG = new Random();

    // Shared per-round decisions. reset for each penalty.
    static volatile String keeperSide = null;
    static volatile String shooterSide = null;
    static final Object roundLock = new Object();

    static String keeperRoll() {
        int d = RNG.nextInt(6) + 1;                 // 1..6
        return (d == 3 || d == 5) ? "LEFT" : "RIGHT";
    }
    static String shooterRoll() {
        return RNG.nextBoolean() ? "LEFT" : "RIGHT";
    }

    static class Keeper implements Runnable {
        public void run() {
            String side = keeperRoll();
            synchronized (roundLock) { keeperSide = side; roundLock.notifyAll(); }
        }
    }
    static class Shooter implements Runnable {
        public void run() {
            String side = shooterRoll();
            synchronized (roundLock) { shooterSide = side; roundLock.notifyAll(); }
        }
    }

    public static void main(String[] args) throws InterruptedException {
        int goals = 0, saves = 0;
        for (int i = 1; i &lt;= 5; i++) {
            keeperSide = null;
            shooterSide = null;

            Thread k = new Thread(new Keeper(),  "Keeper-"  + i);
            Thread s = new Thread(new Shooter(), "Shooter-" + i);
            k.start();
            s.start();
            k.join();
            s.join();

            String result;
            if (keeperSide.equals(shooterSide)) { result = "SAVED";  saves++; }
            else                                { result = "GOAL";   goals++; }

            System.out.printf("Penalty %d: keeper=%-5s shooter=%-5s -&gt; %s%n",
                              i, keeperSide, shooterSide, result);
        }
        System.out.println("Final: goals=" + goals + "  saves=" + saves);
    }
}</code></pre>
      <p><strong>Sample run (non-deterministic):</strong></p>
      <div class="pyq-output">Penalty 1: keeper=LEFT  shooter=RIGHT -&gt; GOAL
Penalty 2: keeper=RIGHT shooter=RIGHT -&gt; SAVED
Penalty 3: keeper=RIGHT shooter=LEFT  -&gt; GOAL
Penalty 4: keeper=LEFT  shooter=LEFT  -&gt; SAVED
Penalty 5: keeper=RIGHT shooter=LEFT  -&gt; GOAL
Final: goals=3  saves=2</div>`,
    explanationHtml: `
      <p><strong>What the question is testing.</strong></p>
      <ul>
        <li><strong>Thread creation &amp; start/join</strong> — one thread per actor per round, the main thread waits via <code>join()</code> before judging the round.</li>
        <li><strong>Shared state protected by a monitor</strong> — both threads write their decision under <code>synchronized (roundLock)</code>. Declaring the two <code>String</code> fields <code>volatile</code> ensures the main thread also sees the writes promptly after <code>join()</code>.</li>
        <li><strong>Independence of the two decisions</strong> — neither thread reads the other's choice; they each roll their own die and record it. The main thread compares afterwards, which matches the real game (keeper commits before the ball arrives).</li>
      </ul>`,
  },

  /* ---------------- Q3c ---------------- */
  { n: "3c", marks: 10, topic: "ExceptionExam — trace five command lines",
    questionHtml: `
<pre><code>01 class ExceptionExam {
02     public static void m() { throw new NullPointerException("Null"); }
03     public static void m(int e) {
04         try   { System.out.println("e = " + e); return; }
05         finally { System.out.println("not-reachable!"); }
06     }
07     public static void main(String[] exc) {
08         int e = exc.length;
09         System.out.println("Total Exceptions: " + e);
10         if (e == 0) e = 10 / e;
11         try {
12             if (e == 1) e = e / (e - e);
13             try {
14                 if (e == 2) { int a[] = {1}; a[1] = 99;
15                              System.out.println("a[1] = " + a[1]); }
16                 else if (e == 3) m();
17                 else             m(e);
18             } catch (ArrayIndexOutOfBoundsException ex) {
19                 System.out.println("Divide by 0");
20             } finally {
21                 System.out.println("Un-reachable code");
22             }
23         } catch (ArithmeticException | NullPointerException ex) {
24             System.out.println("Array index out-of-bounds or Null");
25         } catch (Exception ex) {
26             System.out.println("Any Exception");
27         } finally {
28             System.out.println("Program Completed");
29         }
30         System.out.println("Exam Ended");
31     }
32 }</code></pre>
      <p>Write the output for:</p>
      <ol>
        <li><code>java ExceptionExam</code></li>
        <li><code>java ExceptionExam e1</code></li>
        <li><code>java ExceptionExam e1 e2</code></li>
        <li><code>java ExceptionExam e1 e2 e3</code></li>
        <li><code>java ExceptionExam e1 e2 e3 e4</code></li>
      </ol>`,
    solutionHtml: `
      <p><strong>(i) <code>java ExceptionExam</code> — e = 0</strong></p>
      <div class="pyq-output">Total Exceptions: 0
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at ExceptionExam.main(ExceptionExam.java:10)</div>
      <p><em>Why:</em> Line 10's <code>10 / 0</code> runs <strong>before</strong> the outer <code>try</code> begins. The exception is uncaught and escapes <code>main</code>; none of the finally blocks run, <code>"Exam Ended"</code> never prints.</p>

      <p><strong>(ii) <code>java ExceptionExam e1</code> — e = 1</strong></p>
      <div class="pyq-output">Total Exceptions: 1
Array index out-of-bounds or Null
Program Completed
Exam Ended</div>
      <p><em>Why:</em> Line 12 computes <code>1 / 0</code> <strong>before</strong> entering the inner try, so the inner finally does <em>not</em> run. The outer <code>catch (ArithmeticException | NullPointerException)</code> catches it.</p>

      <p><strong>(iii) <code>java ExceptionExam e1 e2</code> — e = 2</strong></p>
      <div class="pyq-output">Total Exceptions: 2
Divide by 0
Un-reachable code
Program Completed
Exam Ended</div>
      <p><em>Why:</em> Line 14 tries <code>a[1] = 99</code> on an array of length 1 → <code>ArrayIndexOutOfBoundsException</code>. Inner catch prints <code>"Divide by 0"</code> (the label is misleading). Inner finally runs, then outer finally.</p>

      <p><strong>(iv) <code>java ExceptionExam e1 e2 e3</code> — e = 3</strong></p>
      <div class="pyq-output">Total Exceptions: 3
Un-reachable code
Array index out-of-bounds or Null
Program Completed
Exam Ended</div>
      <p><em>Why:</em> <code>m()</code> on line 16 throws <code>NullPointerException</code>. Inner catch handles only <code>ArrayIndexOutOfBoundsException</code> — no match. Inner finally runs. The NPE propagates to the outer catch that names <code>NullPointerException</code> → prints the combined label.</p>

      <p><strong>(v) <code>java ExceptionExam e1 e2 e3 e4</code> — e = 4</strong></p>
      <div class="pyq-output">Total Exceptions: 4
e = 4
not-reachable!
Un-reachable code
Program Completed
Exam Ended</div>
      <p><em>Why:</em> Falls through to <code>m(4)</code> (the <code>int</code> overload): prints <code>"e = 4"</code>, schedules a <code>return</code>, and the finally still runs (<code>"not-reachable!"</code>) before control leaves. No exception escapes, so inner finally and outer finally both run normally.</p>`,
    explanationHtml: `
      <p><strong>Same trap as Q3 in 2024-session paper.</strong> Four things are being tested at once:</p>
      <ol>
        <li><strong>Location of the bad arithmetic</strong> — in case (i) it's outside any try in <code>main</code>, so nothing catches it. In case (ii) it's inside the outer try, so the outer catch fires.</li>
        <li><strong>finally always runs</strong> — even on <code>return</code> (case v), even when an exception is propagating (case iv inner finally).</li>
        <li><strong>Catch matching</strong> — first matching catch from the top wins. <code>ArrayIndexOutOfBoundsException</code> in the inner doesn't match NPE (case iv), so the NPE escapes to the outer, where the multi-catch <code>ArithmeticException | NullPointerException</code> matches.</li>
        <li><strong>Catch-block labels are just strings</strong> — "Divide by 0" in inner and "Array index out-of-bounds or Null" in outer are labels the programmer chose; they don't have to be accurate. Output what the code prints, not what the label suggests.</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ================== GROUP B ================== */

  /* ---------------- Q4a ---------------- */
  { n: "4a", marks: 2, topic: "JDK / JRE / JVM relationship",
    questionHtml: `<p>What is the relation between JDK, JRE, and JVM?</p>`,
    solutionHtml: `
      <p>They are nested: <strong>JVM ⊂ JRE ⊂ JDK</strong>.</p>
      <ul>
        <li><strong>JVM (Java Virtual Machine)</strong> — the engine that loads and executes bytecode. Handles class loading, bytecode verification, interpretation + JIT, garbage collection.</li>
        <li><strong>JRE (Java Runtime Environment)</strong> = JVM + the core class libraries (<code>java.lang</code>, <code>java.util</code>, <code>java.io</code>, …). Enough to <em>run</em> a compiled Java program.</li>
        <li><strong>JDK (Java Development Kit)</strong> = JRE + developer tools (<code>javac</code>, <code>jar</code>, <code>javadoc</code>, <code>jdb</code>, <code>jshell</code>). Enough to <em>build</em> and debug Java programs.</li>
      </ul>
<pre><code>  JDK  [ dev tools +
       JRE  [ libraries +
            JVM ] ]</code></pre>`,
    explanationHtml: `
      <p><strong>Rule of thumb.</strong> End user → JRE is enough. Developer → needs the JDK.</p>`,
  },

  /* ---------------- Q4b ---------------- */
  { n: "4b", marks: 2, topic: "Why an interface can extend multiple interfaces",
    questionHtml: `<p>Why is it possible for an interface to extend another two interfaces in Java?</p>`,
    solutionHtml: `
      <p>Interfaces contain only method <em>contracts</em> (and, since Java 8, <code>default</code> / <code>static</code> methods — but still no instance state). Classes were denied multiple inheritance mainly to avoid the <strong>diamond problem</strong> — ambiguity in inherited instance state and in inherited method implementations.</p>
      <p>With interfaces, most of that problem disappears:</p>
      <ul>
        <li><strong>No instance fields</strong> — there is no state to duplicate, so no ambiguous field lookup.</li>
        <li><strong>Abstract methods are signatures only</strong> — the implementing class provides the one and only body. Multiple super-interfaces declaring the same abstract method just means "the implementer must supply it once."</li>
        <li><strong>Default methods</strong> — if two super-interfaces supply conflicting default bodies, Java <em>does</em> require the implementing class to resolve the conflict explicitly. That rule catches ambiguity at compile time rather than silently choosing.</li>
      </ul>
      <p>Hence the language allows <code>interface Z extends X, Y { ... }</code> and <code>class C implements A, B, D { ... }</code> — the common cause of multiple-inheritance bugs (shared mutable state) is absent.</p>`,
    explanationHtml: `
      <p><strong>One-line summary.</strong> Java forbids multiple inheritance of <em>state</em> (to avoid diamond) but allows multiple inheritance of <em>type</em> (because interfaces carry no state).</p>`,
  },

  /* ---------------- Q4c ---------------- */
  { n: "4c", marks: 2, topic: "What gives Java WORA",
    questionHtml: `<p>What gives Java its 'write once and run anywhere' nature?</p>`,
    solutionHtml: `
      <p>The combination of <strong>bytecode</strong> and the <strong>JVM</strong>.</p>
      <ul>
        <li><code>javac</code> compiles source to bytecode (<code>.class</code>) — a platform-neutral instruction set with no CPU-specific assumptions.</li>
        <li>Each OS/CPU ships its own JVM implementation. Every JVM reads the <em>same</em> bytecode and executes it on that specific platform (via interpretation + JIT compilation).</li>
      </ul>
      <p>So the developer compiles once (producing bytecode) and the user's JVM handles the platform-specific translation at runtime. Native-compiled languages (C/C++) instead produce a binary that is locked to one OS+CPU pair.</p>`,
    explanationHtml: `
      <p>(Plus a well-specified standard library — <code>java.*</code> — so the same API behaves identically across JVMs. Bytecode portability without library portability wouldn't help.)</p>`,
  },

  /* ---------------- Q4d ---------------- */
  { n: "4d", marks: 2, topic: "Partial interface implementation",
    questionHtml: `<p>What happens if a class partially implements an interface?</p>`,
    solutionHtml: `
      <p>If a class declares <code>implements SomeInterface</code> but does not provide bodies for every abstract method of that interface, the class <strong>must itself be declared <code>abstract</code></strong>. The obligation to implement the remaining methods is passed to the first non-abstract subclass.</p>
<pre><code>interface Shape {
    double area();
    double perimeter();
}

abstract class HalfShape implements Shape {
    public double area() { return 0; }
    // perimeter() not implemented &rarr; class MUST be abstract
}

class Circle extends HalfShape {
    private double r;
    Circle(double r) { this.r = r; }
    public double area()      { return Math.PI * r * r; }
    public double perimeter() { return 2 * Math.PI * r; }  // now supplied
}</code></pre>
      <p>If <code>HalfShape</code> were not abstract, the compiler would reject it with <em>"HalfShape is not abstract and does not override abstract method perimeter() in Shape"</em>.</p>`,
    explanationHtml: `
      <p><strong>Rule.</strong> Every concrete class in the hierarchy must satisfy every abstract method declared by every interface it implements (directly or inherited). Abstract classes get a pass — they promise to finish the job later.</p>`,
  },

  /* ---------------- Q4e ---------------- */
  { n: "4e", marks: 2, topic: "Final inner class",
    questionHtml: `<p>What happens when an inner class is declared as <code>final</code>?</p>`,
    solutionHtml: `
      <p><code>final</code> on a class means "this class cannot be extended." Applied to an inner class, no other class — including nested inside the same outer class or elsewhere — can subclass it.</p>
<pre><code>class Outer {
    final class Inner { /* ... */ }
}

class Bad extends Outer.Inner { }   // COMPILE ERROR: cannot inherit from final Outer.Inner</code></pre>
      <p>Besides that, <code>final</code> on an inner class behaves exactly like <code>final</code> on a top-level class — the compiler and JVM can perform extra optimisations (e.g. devirtualise method calls, inline more aggressively) because no subclass can ever override a method.</p>`,
    explanationHtml: `
      <p><strong>When it's useful.</strong> When the inner class captures invariants of the outer (helper types, iterators, event handlers) and a subclass overriding them would corrupt those invariants.</p>`,
  },

  /* ---------------- Q4f ---------------- */
  { n: "4f", marks: 2, topic: "Three MyClass references, how many objects?",
    questionHtml: `
<pre><code>1. MyClass c  = new MyClass();
2. MyClass c2 = c;
3. MyClass c3 = new MyClass();</code></pre>
      <p>What do you think the following fragment of code does?</p>`,
    solutionHtml: `
      <p><strong>Three references, two objects.</strong></p>
      <ul>
        <li>Line 1 allocates a new <code>MyClass</code> object on the heap and stores its address in <code>c</code>.</li>
        <li>Line 2 copies the <em>reference</em> into <code>c2</code>. Both <code>c</code> and <code>c2</code> now point to the same object — they are aliases. No new object is created.</li>
        <li>Line 3 allocates a second, independent <code>MyClass</code> object and stores its address in <code>c3</code>.</li>
      </ul>
<pre><code>c  -&gt; [obj #1]
c2 -&gt; [obj #1]     (same object)
c3 -&gt; [obj #2]</code></pre>
      <p>Consequence: mutating state through <code>c</code> is visible through <code>c2</code>, but not through <code>c3</code>.</p>`,
    explanationHtml: `
      <p><strong>Key lesson.</strong> In Java, assignment between reference-typed variables copies <em>the reference</em>, never the object it points to. To get two independent objects, you must call <code>new</code> twice (or use a clone/copy).</p>`,
  },

  /* ---------------- Q4g ---------------- */
  { n: "4g", marks: 2, topic: "Multiple inheritance in Java",
    questionHtml: `<p>Does Java support multiple inheritances? If not why?</p>`,
    solutionHtml: `
      <p><strong>Not for classes.</strong> A class has exactly one direct superclass. <strong>Yes for interfaces.</strong> A class can <code>implements</code> any number of interfaces, and an interface can <code>extends</code> any number of interfaces.</p>
      <p><strong>Why no multiple inheritance of classes — the diamond problem:</strong></p>
<pre><code>    A
   / \\
  B   C      // both override m()
   \\ /
    D      // if D extends B, C &rarr; D.m() is ambiguous</code></pre>
      <p>If <code>D</code> inherited from both <code>B</code> and <code>C</code>, and both overrode <code>m()</code>, then <code>new D().m()</code> would have no unambiguous answer. Shared fields add further trouble (which <code>A</code> is the diamond's top — one copy or two?). C++ allows multiple inheritance but requires virtual inheritance and extra discipline to avoid these traps. Java avoids the problem entirely by the single-class-inheritance rule.</p>
      <p>The workaround — multiple interfaces — works because interfaces carry no instance state and require the implementing class to supply a single concrete body.</p>`,
    explanationHtml: `
      <p><strong>Phrasing for the exam.</strong> "Java permits multiple inheritance of <em>type</em> (via interfaces) but forbids multiple inheritance of <em>implementation state</em> (classes) to prevent the diamond problem."</p>`,
  },

  /* ---------------- Q4h ---------------- */
  { n: "4h", marks: 2, topic: "Restrictions on static methods",
    questionHtml: `<p>What are the restrictions that are applied to the Java static methods?</p>`,
    solutionHtml: `
      <ul>
        <li><strong>No <code>this</code>, no <code>super</code>.</strong> A static method is not attached to any instance, so there is no "current object" and no parent-of-current-object.</li>
        <li><strong>Cannot directly access instance fields or instance methods.</strong> They require an object. You can, however, take a reference as a parameter and access through that.</li>
        <li><strong>Cannot be overridden</strong> — they are resolved at compile time by the declared type. A same-signature static method in a subclass <em>hides</em> the parent's version; it doesn't override it. No dynamic dispatch.</li>
        <li><strong>Cannot be <code>abstract</code></strong> — abstract methods are meant to be overridden, and static methods cannot be overridden. The combination is a compile error.</li>
        <li><strong>Cannot use a class-level type parameter</strong> in a generic class — the type parameter belongs to an instance. A static method can declare its own type parameter: <code>static &lt;T&gt; T pick(...)</code>.</li>
      </ul>
<pre><code>class C {
    int x;
    static void bad() { System.out.println(x); }  // COMPILE ERROR: x is non-static
    static void good(C c) { System.out.println(c.x); }  // OK — access via parameter
}</code></pre>`,
    explanationHtml: `
      <p><strong>Mental model.</strong> A static method is a global function that happens to live inside a class's namespace. It doesn't know about any particular object unless you hand it one.</p>`,
  },

  /* ---------------- Q5a ---------------- */
  { n: "5a", marks: 5, topic: "True / False — five statements (set 2)",
    questionHtml: `
      <p>Define True/False. If false give the correct answer.</p>
      <ol>
        <li>Inner class cannot be public.</li>
        <li>Since constructor does not have any return type, it cannot be overloaded.</li>
        <li>Protected members of a class cannot be accessed from non-subclass within same package.</li>
        <li>Abstract class cannot have static method.</li>
        <li>Static interface methods are not inherited by either an implementing class or a sub-interface.</li>
      </ol>`,
    solutionHtml: `
      <ol>
        <li><strong>False.</strong> An inner class (and any nested class) may be declared with any of the four access levels — <code>public</code>, <code>protected</code>, default, or <code>private</code>. Only <em>top-level</em> classes are restricted (public or package-private, nothing else).</li>

        <li><strong>False.</strong> Constructors <em>can</em> be overloaded. What makes overloading work is different parameter lists, not different return types. A class with <code>Account(String)</code> and <code>Account(String, double)</code> has two legitimate overloaded constructors.</li>

        <li><strong>False.</strong> Protected members <em>are</em> visible to every class in the same package — subclass or not. The matrix: <code>protected</code> = package access + cross-package subclass access. So a non-subclass in the same package sees protected members fine.</li>

        <li><strong>False.</strong> An abstract class can have static methods (fields, static blocks, and final members too). What it cannot have is an instance of itself constructed with <code>new</code>. Static methods don't need an instance, so they are unaffected.</li>

        <li><strong>True.</strong> Static methods declared on an interface (Java 8+) are <em>not</em> inherited by implementing classes or by sub-interfaces. You can only call <code>MyInterface.staticMethod()</code> — calling it through an implementing class or a sub-interface is a compile error. They behave as namespaced helpers on the interface itself, like <code>List.of(...)</code>.</li>
      </ol>`,
    explanationHtml: `
      <p><strong>Easy to confuse points:</strong></p>
      <ul>
        <li>Default interface methods (Java 8+) <em>are</em> inherited. Static interface methods are not. Don't mix the two.</li>
        <li><code>protected</code> gives you <em>more</em> access than default, not less — it adds subclasses-in-other-packages on top of everyone-in-same-package.</li>
      </ul>`,
  },

  /* ---------------- Q5b ---------------- */
  { n: "5b", marks: 5, topic: "Throwing without a throws declaration",
    questionHtml: `
      <p>Is there any way to throw an exception from a method without adding <code>throws</code> declaration? If possible show an example, if not write the reason.</p>`,
    solutionHtml: `
      <p><strong>Yes — for <em>unchecked</em> exceptions.</strong> Java's exceptions split into two groups:</p>
      <ul>
        <li><strong>Checked</strong> — subclasses of <code>Exception</code> that are <em>not</em> subclasses of <code>RuntimeException</code>. Example: <code>IOException</code>, <code>SQLException</code>. The compiler forces either a <code>try/catch</code> or a <code>throws</code> declaration.</li>
        <li><strong>Unchecked</strong> — subclasses of <code>RuntimeException</code> (and <code>Error</code>). Example: <code>ArithmeticException</code>, <code>NullPointerException</code>, <code>IllegalArgumentException</code>. <em>No</em> declaration needed.</li>
      </ul>
      <p>So any method can freely throw an unchecked exception without mentioning it in the signature:</p>
<pre><code>class Bank {
    int balance;
    void withdraw(int amount) {
        if (amount &gt; balance)
            throw new IllegalArgumentException("overdraft");   // unchecked — no throws clause
        balance -= amount;
    }
}</code></pre>
      <p><strong>Why the distinction exists.</strong> Checked exceptions represent recoverable conditions the caller needs to handle deliberately (the filesystem might fail). Unchecked exceptions represent programmer errors or irrecoverable states (null dereference, divide by zero, illegal argument) — declaring them on every method up the call stack would be noise without value, so the compiler lets them propagate silently.</p>`,
    explanationHtml: `
      <p><strong>What if you want to throw a <em>checked</em> exception without declaring it?</strong> You can't do it directly. The canonical workarounds:</p>
      <ul>
        <li>Wrap it in an unchecked exception: <code>throw new RuntimeException(ioe);</code></li>
        <li>Use "sneaky throws" — a generics trick that fools the compiler. Clever, rarely a good idea.</li>
      </ul>`,
  },

  /* ---------------- Q5c ---------------- */
  { n: "5c", marks: 5, topic: "Garbage collection + GC eligibility of Bar",
    questionHtml: `
      <p>Briefly describe the garbage collection mechanism of Java. Consider the following code and determine at what point is the Bar object, created on line 6, eligible for garbage collection?</p>
<pre><code>1. class Bar { }
2.
3.
4. public class Test {
5.    Bar doBar() {
6.       Bar b = new Bar();
7.       return b;
8.    }
9.    public static void main (String args[]) {
10.       Test t = new Test();
11.       Bar newBar = t.doBar();
12.       System.out.println("newBar");
13.       newBar = new Bar();
14.       System.out.println("finishing");
15.    }
16. }</code></pre>`,
    solutionHtml: `
      <p><strong>How Java GC works (high level).</strong></p>
      <ul>
        <li>Every Java object lives on the <strong>heap</strong>. Local variables and method frames live on the stack and hold references into the heap.</li>
        <li>An object is <strong>reachable</strong> if there exists a chain of references from a "GC root" (a live stack frame, static field, JNI handle, …) to it.</li>
        <li>An object is <strong>eligible for GC</strong> when no such chain exists. It is not yet collected — just a candidate.</li>
        <li>The <strong>garbage collector</strong> runs periodically, discovers unreachable objects, and reclaims their memory. The programmer does not call <code>free()</code>. Modern JVMs use generational collectors that optimise for the observation that most objects die young.</li>
        <li><strong>You cannot force GC</strong>: <code>System.gc()</code> is only a <em>hint</em> the JVM may ignore.</li>
      </ul>

      <p><strong>Eligibility trace for the Bar from line 6: after line 13.</strong></p>
      <ul>
        <li>Line 6 — Bar created. Local <code>b</code> inside <code>doBar</code> points at it.</li>
        <li>Line 7 — returns <code>b</code>; line 11 stores that reference into <code>newBar</code>. The local <code>b</code> dies with <code>doBar</code>, but the object itself is now held by <code>newBar</code>.</li>
        <li>Line 12 — prints the literal string <code>"newBar"</code>. Reference untouched.</li>
        <li>Line 13 — <code>newBar = new Bar()</code>. A <em>new</em> Bar is created and <code>newBar</code> is rebound to it. <strong>The original Bar loses its last reference</strong> — unreachable, hence GC-eligible.</li>
      </ul>
      <p>So the answer is <strong>"after line 13 executes"</strong>. (Eligible ≠ actually collected — the JVM may free it any time later.)</p>`,
    explanationHtml: `
      <p><strong>Common trap.</strong> Students sometimes answer "after line 14" (thinking the reassignment effect happens "at" the next statement). The reassignment takes effect <em>on</em> line 13 itself — the right-hand side <code>new Bar()</code> is evaluated first, then the variable is rebound, all within that statement.</p>`,
  },

  /* ---------------- Q5d ---------------- */
  { n: "5d", marks: 5, topic: "Importing twice & String-pool object count",
    questionHtml: `
      <p>Can you import the same package or class twice? Will the JVM load the package twice at runtime? How many objects will be created in the following code?</p>
<pre><code>String s1 = "Welcome";
String s2 = "Welcome";
String s3 = "Welcome";</code></pre>`,
    solutionHtml: `
      <p><strong>Importing twice.</strong> Yes, repeating an <code>import</code> statement (or importing the same class via two different wildcards) is allowed by the compiler. It does not cause an error, but it's redundant — imports are compile-time hints, not runtime actions.</p>
      <p><strong>Will the JVM load the class twice?</strong> <strong>No.</strong> Each class is loaded at most once per class loader, regardless of how many times you import or reference it. The JVM's class loader tracks already-loaded classes; the second request returns the already-loaded <code>Class</code> object.</p>

      <p><strong>How many String objects for those three lines? → <strong>One</strong>.</strong> All three variables point to the <em>same</em> interned <code>String</code> object in the string pool.</p>
<pre><code>s1 -&gt; ["Welcome"]
s2 -&gt; ["Welcome"]    (same object)
s3 -&gt; ["Welcome"]    (same object)</code></pre>
      <p>Rules at play:</p>
      <ol>
        <li>A <em>string literal</em> is interned automatically. The first time the JVM encounters <code>"Welcome"</code>, it creates one <code>String</code> and adds it to the pool.</li>
        <li>Every subsequent literal with the same character content returns the pre-existing pool entry — no new object.</li>
      </ol>
      <p>Proof:</p>
<pre><code>System.out.println(s1 == s2);   // true — reference equality
System.out.println(s2 == s3);   // true</code></pre>

      <p><strong>Contrast — <code>new String</code> bypasses the pool:</strong></p>
<pre><code>String a = "Welcome";
String b = new String("Welcome");   // NEW object on heap, even though content matches pool
System.out.println(a == b);          // false
System.out.println(a.equals(b));     // true</code></pre>`,
    explanationHtml: `
      <p><strong>Why intern literals?</strong> Strings are so common that sharing identical literal instances saves significant memory. Since Strings are immutable, sharing is safe — no caller can mutate "Welcome" and surprise another holder of the same reference.</p>`,
  },

  /* ---------------- Q5e ---------------- */
  { n: "5e", marks: 5, topic: "Trace an array-modifying loop",
    questionHtml: `
<pre><code>int p[] = {10, 23, 2, 121, 232, 211};

for (int i = 1; i &lt; p.length; i++)
    if (p[i] % 2 == 0)
        p[i] = p[i] + p[i - 1];

for (int i = 0; i &lt; p.length; i++)
    System.out.println(p[i]);</code></pre>
      <p>Write down the output of the program segment.</p>`,
    solutionHtml: `
      <p><strong>Trace of the first loop</strong> (modifies only the even cells):</p>
      <table class="pyq-table">
        <thead><tr><th>i</th><th>p[i]</th><th>p[i] % 2</th><th>action</th><th>array after</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>23</td><td>odd</td><td>skip</td><td>{10, 23, 2, 121, 232, 211}</td></tr>
          <tr><td>2</td><td>2</td><td>even</td><td>p[2] = 2 + p[1] = 2 + 23 = 25</td><td>{10, 23, <strong>25</strong>, 121, 232, 211}</td></tr>
          <tr><td>3</td><td>121</td><td>odd</td><td>skip</td><td>{10, 23, 25, 121, 232, 211}</td></tr>
          <tr><td>4</td><td>232</td><td>even</td><td>p[4] = 232 + p[3] = 232 + 121 = 353</td><td>{10, 23, 25, 121, <strong>353</strong>, 211}</td></tr>
          <tr><td>5</td><td>211</td><td>odd</td><td>skip</td><td>{10, 23, 25, 121, 353, 211}</td></tr>
        </tbody>
      </table>
      <p><strong>Output of the second loop:</strong></p>
      <div class="pyq-output">10
23
25
121
353
211</div>`,
    explanationHtml: `
      <p><strong>Why <code>i</code> starts at 1.</strong> The body reads <code>p[i-1]</code>, which would be <code>p[-1]</code> if <code>i</code> were 0 — guaranteed ArrayIndexOutOfBoundsException.</p>
      <p><strong>Note on the original paper.</strong> The print line is written as <code>System.out.println(int p[i];)</code> — clearly a typo. The intended call is <code>System.out.println(p[i]);</code>.</p>
      <p><strong>Trap to avoid.</strong> After modifying <code>p[2]</code> to 25, <code>p[2] % 2</code> would now be odd — but we don't re-test it, since the condition on <code>p[i]</code> is evaluated <em>before</em> the update for that iteration. Each <code>i</code> is visited once.</p>`,
  },

  /* ---------------- Q5f ---------------- */
  { n: "5f", marks: 5, topic: "ArrayIndexOutOfBoundsException example",
    questionHtml: `<p>Show an example of "Array index out of bound exception" by writing a Java program.</p>`,
    solutionHtml: `
<pre><code>public class AioobeDemo {
    public static void main(String[] args) {
        int[] arr = { 10, 20, 30 };   // valid indices: 0, 1, 2

        // Legal access
        System.out.println("arr[0] = " + arr[0]);

        // Illegal access — index 5 is out of range
        System.out.println("arr[5] = " + arr[5]);
    }
}</code></pre>
      <p><strong>Output:</strong></p>
      <div class="pyq-output">arr[0] = 10
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException:
    Index 5 out of bounds for length 3
    at AioobeDemo.main(AioobeDemo.java:8)</div>

      <p><strong>Version with a catch</strong> so the program doesn't die:</p>
<pre><code>public class AioobeDemo2 {
    public static void main(String[] args) {
        int[] arr = { 10, 20, 30 };
        try {
            System.out.println(arr[5]);
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("caught: " + ex.getMessage());
        }
    }
}</code></pre>
      <div class="pyq-output">caught: Index 5 out of bounds for length 3</div>`,
    explanationHtml: `
      <p><strong>When does this exception fire?</strong> Any time an array access uses an index <code>i</code> that is negative or <code>&gt;= arr.length</code>. It's a <code>RuntimeException</code> subclass — unchecked, no need to declare it.</p>
      <p><strong>Related exceptions:</strong> <code>StringIndexOutOfBoundsException</code> (on <code>String.charAt</code>/<code>substring</code>), <code>IndexOutOfBoundsException</code> (generic parent — used by <code>List.get</code>).</p>`,
  },

  /* ---------------- Q6a ---------------- */
  { n: "6a", marks: 10, topic: "OOP principles, overload/override, polymorphism trap",
    questionHtml: `
      <ol>
        <li>Explain the basic principles of OOP.</li>
        <li>What is method overloading and overriding in Java?</li>
        <li>Will the following program work properly? Does the program represent polymorphism property of Java, and how?</li>
      </ol>
<pre><code>public class Main {
    public static void main(String[] args) {
        main();
    }
    Static void main() {
        System.out.println("It is main method");
    }
}</code></pre>`,
    solutionHtml: `
      <p><strong>(i) Four basic principles of OOP.</strong></p>
      <ul>
        <li><strong>Encapsulation</strong> — bundle state and behaviour together in a class; hide internal details behind a controlled interface (usually by making fields <code>private</code> and exposing getters/setters or higher-level operations).</li>
        <li><strong>Inheritance</strong> — derive new classes from existing ones (<code>extends</code>), reusing and extending behaviour. Models "is-a" relationships.</li>
        <li><strong>Polymorphism</strong> — a single interface handles many underlying forms. Runtime: overridden methods dispatch by object type (<code>Shape s; s.area()</code>). Compile time: overloaded methods dispatch by argument types.</li>
        <li><strong>Abstraction</strong> — model the essential behaviour ignoring irrelevant detail. Achieved via abstract classes and interfaces — clients program against the interface, not the implementation.</li>
      </ul>

      <p><strong>(ii) Overloading vs overriding.</strong></p>
      <table class="pyq-table">
        <thead><tr><th></th><th>Overloading</th><th>Overriding</th></tr></thead>
        <tbody>
          <tr><td>Scope</td><td>Within one class (or inherited together)</td><td>Across a parent/child pair</td></tr>
          <tr><td>Signature</td><td>Same name, <em>different</em> parameter list</td><td>Same name, <em>same</em> parameter list</td></tr>
          <tr><td>Return type</td><td>Can vary</td><td>Same or a covariant subtype</td></tr>
          <tr><td>Binding</td><td>Compile time (static)</td><td>Run time (dynamic)</td></tr>
          <tr><td>Role</td><td>Convenience — multiple ways to call</td><td>Specialisation — subclass changes behaviour</td></tr>
        </tbody>
      </table>

      <p><strong>(iii) Will the program work?</strong> <strong>No — it doesn't compile.</strong> Two independent bugs:</p>
      <ul>
        <li><strong>Capital <code>S</code> in <code>Static</code>.</strong> Java is case-sensitive; the keyword is <code>static</code>. <code>javac</code> reports an error at the method declaration.</li>
        <li><strong>Even if we fix the <code>S</code>, calling <code>main()</code> from inside <code>public static void main(String[] args)</code> requires the target to be static</strong> (so it can be called without an instance). As written in the question, <code>Static void main()</code> is treated as non-static plus a garbled modifier, so the call from static context fails for that reason too.</li>
      </ul>
      <p><strong>Fixed version:</strong></p>
<pre><code>public class Main {
    public static void main(String[] args) {
        main();
    }
    static void main() {
        System.out.println("It is main method");
    }
}</code></pre>
      <div class="pyq-output">It is main method</div>
      <p><strong>Does it show polymorphism?</strong> The fix uses <strong>method overloading</strong> — two methods named <code>main</code> with different parameter lists (<code>String[]</code> vs no args). That is <em>compile-time</em> polymorphism (also called ad-hoc polymorphism). The compiler picks the right <code>main</code> by inspecting the call site's argument list. It does <strong>not</strong> show <em>runtime</em> polymorphism — that would require an overridden method dispatched on object type.</p>`,
    explanationHtml: `
      <p><strong>Two flavours of polymorphism</strong></p>
      <ul>
        <li><em>Compile-time (ad-hoc)</em> — overloading. Decision made by <code>javac</code> based on argument types.</li>
        <li><em>Run-time (subtype)</em> — overriding. Decision made by the JVM based on the object's actual class.</li>
      </ul>
      <p>Both count as polymorphism in the general sense ("one name, many forms"). Exam questions usually mean the runtime kind unless stated otherwise.</p>`,
  },

  /* ---------------- Q6b ---------------- */
  { n: "6b", marks: 10, topic: "Remove duplicates from an ArrayList — preserve order",
    questionHtml: `
      <p>Given an ArrayList with duplicate values, the task is to remove the duplicate values from this ArrayList in Java.</p>
<pre><code>Input:  List = [1, 10, 2, 2, 10, 3, 3, 3, 4, 5, 5]
Output: List = [1, 10, 2, 3, 4, 5]</code></pre>`,
    solutionHtml: `
      <p>The output preserves <strong>first-seen order</strong> (1 before 10 before 2 …), not sorted order. Three clean approaches, from shortest to most explicit:</p>

      <p><strong>1) One-liner — <code>LinkedHashSet</code>.</strong> A <code>LinkedHashSet</code> is a Set (no duplicates) that preserves insertion order. Feeding the list into one and back out gives exactly the required behaviour:</p>
<pre><code>import java.util.*;

public class Dedup {
    public static void main(String[] args) {
        List&lt;Integer&gt; input  = new ArrayList&lt;&gt;(Arrays.asList(1,10,2,2,10,3,3,3,4,5,5));
        List&lt;Integer&gt; output = new ArrayList&lt;&gt;(new LinkedHashSet&lt;&gt;(input));
        System.out.println(output);        // [1, 10, 2, 3, 4, 5]
    }
}</code></pre>

      <p><strong>2) Stream <code>distinct()</code>.</strong> Also preserves first-seen order:</p>
<pre><code>List&lt;Integer&gt; output = input.stream()
                             .distinct()
                             .collect(Collectors.toList());</code></pre>

      <p><strong>3) Manual loop</strong> — what the above do under the hood, shown explicitly:</p>
<pre><code>List&lt;Integer&gt; output = new ArrayList&lt;&gt;();
Set&lt;Integer&gt; seen    = new HashSet&lt;&gt;();
for (Integer n : input) {
    if (seen.add(n)) {        // add() returns false if n was already present
        output.add(n);
    }
}</code></pre>
      <p>All three produce <code>[1, 10, 2, 3, 4, 5]</code>.</p>`,
    explanationHtml: `
      <p><strong>Why not just use a <code>HashSet</code>?</strong> A plain <code>HashSet</code> would deduplicate but <em>lose insertion order</em> — you might get <code>[1, 2, 3, 4, 5, 10]</code> or any permutation. The problem requires order preservation, so the data structure has to remember insertion order: that's <code>LinkedHashSet</code>'s reason to exist.</p>
      <p><strong>Avoid <code>list.contains(n)</code> in the loop.</strong> On an ArrayList, <code>contains</code> is O(n). Doing it once per element makes the whole dedup O(n²). A hash set makes membership O(1) average, so the whole dedup is O(n).</p>`,
  },

  /* ---------------- Q6c ---------------- */
  { n: "6c", marks: 10, topic: "Generics — restrictions, type safety, reverseArray method",
    questionHtml: `
      <p>What are the restrictions of generics? How do generics improve type safety? Write a generic method <code>reverseArray</code> that reverses the order of elements in an array. Use this generic method in a program to reverse arrays of different types. Print each array both before and after calling <code>reverseArray</code> method.</p>`,
    solutionHtml: `
      <p><strong>Restrictions on generics</strong> (all follow from <em>type erasure</em> — the JVM drops type parameters at runtime):</p>
      <ul>
        <li><strong>No primitive type arguments.</strong> <code>List&lt;int&gt;</code> is illegal; you must use the wrapper (<code>List&lt;Integer&gt;</code>).</li>
        <li><strong>Cannot instantiate a type parameter</strong> — <code>new T()</code> is a compile error. At runtime <code>T</code> doesn't exist.</li>
        <li><strong>Cannot create an array of a parameterised type</strong> — <code>new T[10]</code> and <code>new List&lt;String&gt;[10]</code> are rejected.</li>
        <li><strong>Cannot use <code>instanceof</code> on a parameterised type</strong> — <code>x instanceof List&lt;String&gt;</code> is a compile error (only the raw <code>List</code> test is allowed).</li>
        <li><strong>Static members cannot reference a class-level type parameter</strong> — statics belong to the class, type parameters belong to an instance. (Static generic <em>methods</em> with their own parameter are fine.)</li>
        <li><strong>Cannot catch a generic exception type</strong> — <code>catch (T e)</code> and <code>catch (MyEx&lt;String&gt; e)</code> are both invalid.</li>
        <li><strong>Cannot overload based solely on different parameterisations</strong> — <code>void f(List&lt;String&gt;)</code> and <code>void f(List&lt;Integer&gt;)</code> have the same erasure, so they clash.</li>
      </ul>

      <p><strong>How generics improve type safety.</strong> Before generics (Java 4 and earlier), collections held <code>Object</code>; you cast on every read, and the compiler couldn't warn you about putting a <code>String</code> into a list of <code>Integer</code>:</p>
<pre><code>// Pre-generics
List names = new ArrayList();
names.add("Alice");
names.add(42);                   // silently legal
String s = (String) names.get(1); // ClassCastException at runtime</code></pre>
      <p>With generics, the mistake is caught at <em>compile time</em>:</p>
<pre><code>List&lt;String&gt; names = new ArrayList&lt;&gt;();
names.add("Alice");
names.add(42);                   // COMPILE ERROR
String s = names.get(0);         // no cast needed, no runtime surprise</code></pre>
      <p>Bugs become compile errors instead of runtime <code>ClassCastException</code>s, and user code no longer needs casts.</p>

      <p><strong>Generic reverseArray + driver:</strong></p>
<pre><code>import java.util.Arrays;

public class GenericReverse {

    public static &lt;T&gt; void reverseArray(T[] arr) {
        for (int i = 0, j = arr.length - 1; i &lt; j; i++, j--) {
            T tmp  = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
        }
    }

    public static void main(String[] args) {
        Integer[] nums   = { 1, 2, 3, 4, 5 };
        String[]  words  = { "alpha", "beta", "gamma" };
        Double[]  reals  = { 1.1, 2.2, 3.3, 4.4 };

        System.out.println("nums  before: " + Arrays.toString(nums));
        reverseArray(nums);
        System.out.println("nums  after : " + Arrays.toString(nums));

        System.out.println("words before: " + Arrays.toString(words));
        reverseArray(words);
        System.out.println("words after : " + Arrays.toString(words));

        System.out.println("reals before: " + Arrays.toString(reals));
        reverseArray(reals);
        System.out.println("reals after : " + Arrays.toString(reals));
    }
}</code></pre>
      <p><strong>Output:</strong></p>
      <div class="pyq-output">nums  before: [1, 2, 3, 4, 5]
nums  after : [5, 4, 3, 2, 1]
words before: [alpha, beta, gamma]
words after : [gamma, beta, alpha]
reals before: [1.1, 2.2, 3.3, 4.4]
reals after : [4.4, 3.3, 2.2, 1.1]</div>`,
    explanationHtml: `
      <p><strong>Why <code>T[]</code> and not <code>int[]</code>?</strong> Primitive arrays (<code>int[]</code>, <code>double[]</code>) are not objects in the generic sense — you can't parameterise a method over them with <code>&lt;T&gt;</code>. Use wrapper arrays (<code>Integer[]</code>, <code>Double[]</code>) so the elements themselves are objects and <code>T</code> can bind.</p>
      <p><strong>Why no <code>extends Comparable</code>?</strong> Reversal doesn't need to compare elements — it only swaps. A bare <code>&lt;T&gt;</code> (no bound) is exactly the right level of generality: accept any reference type, reverse in place.</p>`,
  },

  ],
};

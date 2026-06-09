/* =============================================================
   TT — Term Test 02, Session 2019 batch
   Course: CSE 233 — Object-Oriented Programming
   Total: 20 marks · 30 minutes
   Source: PYQ/TT/19-2.jpg (1 page)
   ============================================================= */

window.PYQ = {
  id:    "tt19-2",
  year:  "2019",
  label: "Term Test 02 · 2019 batch",
  course:"CSE 233 — Object-Oriented Programming · SUST",
  marks: 20,
  durationHours: 0.5,
  sources: [
    { kind: "image", src: "TT/19-2.jpg", label: "Original paper (1 page)" },
  ],
  questions: [

  { n: "1", marks: 8, topic: "Dynamic method dispatch — 2+2+1+3",
    questionHtml: `<p>What is <strong>dynamic method dispatching</strong>? In which case does Java implement this concept? Which principle of OOP is supported through this implementation? Write a code as an example of this concept.</p>`,
    solutionHtml: `
      <h4>What it is (2 marks)</h4>
      <p><strong>Dynamic method dispatch</strong> (also called <em>runtime polymorphism</em> or <em>late binding</em>) is the mechanism by which Java decides <em>at run time</em> which version of an overridden method to invoke, based on the <strong>actual class of the object</strong> the reference points to — not the compile-time type of the reference.</p>
      <p>The compiler only checks that a method with the right signature <em>exists</em> on the reference's declared type; the JVM then looks up the version to run using the object's actual class at the moment of the call (via its method table / vtable).</p>

      <h4>When Java uses it (2 marks)</h4>
      <p>Dispatch is dynamic for any <strong>non-static, non-private, non-final instance method</strong> called on an object reference, whenever:</p>
      <ol>
        <li>A <strong>superclass reference</strong> holds a <strong>subclass object</strong> and you call an overridden method:
<pre><code>Animal a = new Dog();
a.sound();     // Dog.sound() runs — decided at runtime</code></pre>
        </li>
        <li>An <strong>interface reference</strong> holds any implementing object:
<pre><code>Runnable r = new MyTask();
r.run();       // MyTask.run() runs</code></pre>
        </li>
      </ol>
      <p><strong>Excluded from dynamic dispatch</strong> — resolved statically at compile time:</p>
      <ul>
        <li><code>static</code> methods (bound by reference type).</li>
        <li><code>private</code> methods (not inherited; invisible to subclasses).</li>
        <li><code>final</code> methods (cannot be overridden, so no choice).</li>
        <li>Fields (always resolved by reference type, never overridden — just hidden).</li>
        <li>Constructors.</li>
      </ul>

      <h4>Which OOP principle it supports (1 mark)</h4>
      <p><strong>Polymorphism</strong> — specifically <em>subtype polymorphism</em> / <em>runtime polymorphism</em>. The same method call expresses different behaviour depending on the concrete type behind the reference, letting you write code against a general abstraction (<code>Animal</code>) and have it do the right thing for each specific subtype.</p>

      <h4>Code example (3 marks)</h4>
<pre><code>class Animal {
    void sound() { System.out.println("generic animal sound"); }
}

class Dog extends Animal {
    @Override
    void sound() { System.out.println("bark"); }
}

class Cat extends Animal {
    @Override
    void sound() { System.out.println("meow"); }
}

class Cow extends Animal {
    @Override
    void sound() { System.out.println("moo"); }
}

public class Demo {
    public static void main(String[] args) {
        Animal a;                // reference of superclass type

        a = new Dog();  a.sound();   // bark
        a = new Cat();  a.sound();   // meow
        a = new Cow();  a.sound();   // moo
    }
}</code></pre>
      <p><strong>Output</strong></p>
<pre><code>bark
meow
moo</code></pre>
      <p>The reference <code>a</code> is declared <code>Animal</code>, but each call routes to the method on the <em>actual object</em> assigned to <code>a</code>. The compiler cannot know which version will run; the JVM looks it up at the moment of call.</p>`,
    explanationHtml: `
      <p><strong>How the JVM does it, informally.</strong> Every class has a method table. A subclass's table starts as a copy of its parent's, but any overridden slot is replaced with a pointer to the subclass's version. A call <code>a.sound()</code> becomes: <em>follow the object's class pointer → look up the <code>sound</code> slot in its method table → invoke whatever lives there.</em> The reference's <em>declared</em> type never enters that lookup.</p>
      <p><strong>Why it matters.</strong> Without dynamic dispatch, <code>extends</code> would only share code, not customise behaviour — every time you wanted a new kind of <code>Animal</code>, every caller of <code>sound()</code> would need an <code>if-instanceof</code> chain. Dispatch keeps the callers closed and lets the types be open to extension.</p>`,
  },

  { n: "2", marks: 3, topic: "Access specifiers — 1+2",
    questionHtml: `<p>What are the 4 different access specifiers in Java? In which cases do <code>public</code>, <code>protected</code>, and <code>default</code> work differently from each other?</p>`,
    solutionHtml: `
      <h4>The four specifiers (1 mark)</h4>
      <ol>
        <li><code>private</code></li>
        <li><em>default</em> — no keyword, a.k.a. <em>package-private</em></li>
        <li><code>protected</code></li>
        <li><code>public</code></li>
      </ol>
      <p>They widen from most restrictive to least: <code>private</code> &lt; <code>default</code> &lt; <code>protected</code> &lt; <code>public</code>.</p>

      <h4>Where public / protected / default differ (2 marks)</h4>
      <table class="pyq-table">
        <thead>
          <tr><th>Caller location</th><th><code>public</code></th><th><code>protected</code></th><th><code>default</code></th></tr>
        </thead>
        <tbody>
          <tr><td>Same class</td><td>✓</td><td>✓</td><td>✓</td></tr>
          <tr><td>Any class in the <em>same package</em></td><td>✓</td><td>✓</td><td>✓</td></tr>
          <tr><td>Subclass in a <em>different package</em> (access via inheritance)</td><td>✓</td><td>✓</td><td>✗</td></tr>
          <tr><td>Unrelated class in a <em>different package</em></td><td>✓</td><td>✗</td><td>✗</td></tr>
        </tbody>
      </table>

      <p><strong>So the three differ in exactly two situations:</strong></p>
      <ol>
        <li><strong>Subclass in a different package.</strong> <code>public</code> and <code>protected</code> are visible; <code>default</code> is not. This is the cell that separates <code>default</code> from <code>protected</code>.</li>
        <li><strong>Unrelated class in a different package.</strong> Only <code>public</code> is visible; <code>protected</code> and <code>default</code> both become invisible. This is the cell that separates <code>protected</code> from <code>public</code>.</li>
      </ol>

      <p><strong>Concise example</strong></p>
<pre><code>// package p1
package p1;
public class Parent {
    public    int pub;
    protected int prot;
              int pkg;      // default
    private   int pri;
}

// package p2
package p2;
import p1.Parent;

class Stranger {
    void f(Parent p) {
        int a = p.pub;      // ✓
        // int b = p.prot;  // ✗ protected, unrelated class in different package
        // int c = p.pkg;   // ✗ default, different package
    }
}

class Child extends Parent {
    void f() {
        int a = pub;        // ✓
        int b = prot;       // ✓ protected — via inheritance in subclass
        // int c = pkg;     // ✗ default still hidden across packages
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Subtle rule on protected across packages.</strong> A subclass in another package can touch a <code>protected</code> member only through a reference whose static type is the subclass itself (or a further subclass) — not through a bare <code>Parent</code> reference. This is rarely tested, but good to know.</p>`,
  },

  { n: "3", marks: 4, topic: "Class vs Abstract Class vs Interface — 2+2",
    questionHtml: `<p>Present a discussion on <strong>Class</strong>, <strong>Abstract Class</strong>, and <strong>Interface</strong>. How do they differ from each other? What type of relationships are found among them?</p>`,
    solutionHtml: `
      <h4>The three constructs (2 marks)</h4>
      <table class="pyq-table">
        <thead>
          <tr><th></th><th>Class</th><th>Abstract Class</th><th>Interface</th></tr>
        </thead>
        <tbody>
          <tr><td>Instantiable?</td><td>Yes — <code>new C()</code></td><td>No — <code>abstract</code> forbids <code>new</code></td><td>No — only reference type</td></tr>
          <tr><td>Methods</td><td>All concrete.</td><td>Mix: abstract + concrete.</td>
              <td>Abstract (public by default). Java 8+ also allows <code>default</code> and <code>static</code> methods; Java 9+ adds <code>private</code> helpers.</td></tr>
          <tr><td>Fields</td><td>Any: instance, static, final.</td><td>Same as class.</td>
              <td>Only <code>public static final</code> constants (implicit).</td></tr>
          <tr><td>Constructors</td><td>Yes.</td><td>Yes — but only called via <code>super(…)</code> from a subclass.</td><td>No.</td></tr>
          <tr><td>Inheritance limit</td><td>Extends one class, implements many interfaces.</td><td>Same as class.</td>
              <td>Extends many interfaces.</td></tr>
          <tr><td>Purpose</td><td>Ready-to-use implementation.</td><td>Partial implementation + contract for subclasses.</td><td>Pure contract — "what", not "how".</td></tr>
        </tbody>
      </table>

      <h4>Key differences in one line each</h4>
      <ul>
        <li><strong>Class vs abstract class</strong>: abstract class cannot be instantiated and may leave some methods unimplemented.</li>
        <li><strong>Abstract class vs interface</strong>: abstract class supports state (instance fields) and a single-inheritance relationship; interface is (traditionally) pure behaviour contract and supports multiple inheritance of type.</li>
        <li><strong>Class vs interface</strong>: one has state and implementation; the other only publishes signatures.</li>
      </ul>

      <h4>Relationships among them (2 marks)</h4>
      <p>The valid relationships form this network:</p>
      <ul>
        <li><strong>Class</strong> <code>extends</code> <strong>Class</strong> — exactly one parent (single inheritance of implementation).</li>
        <li><strong>Class</strong> <code>extends</code> <strong>Abstract Class</strong> — the subclass must implement all remaining abstract methods, or be abstract itself.</li>
        <li><strong>Class / Abstract Class</strong> <code>implements</code> <strong>Interface(s)</strong> — any number of interfaces. A concrete class must supply bodies for all interface methods; an abstract class may leave some unimplemented.</li>
        <li><strong>Interface</strong> <code>extends</code> <strong>Interface(s)</strong> — an interface may extend any number of other interfaces, inheriting their abstract methods.</li>
      </ul>

<pre><code>interface Flyer       { void fly(); }
interface Swimmer     { void swim(); }

abstract class Bird implements Flyer {
    String name;
    Bird(String n) { name = n; }
    abstract void sing();          // still abstract
    public void fly() { System.out.println(name + " flies"); }
}

class Duck extends Bird implements Swimmer {
    Duck(String n) { super(n); }
    public void swim() { System.out.println(name + " swims"); }
    void sing()        { System.out.println(name + " quacks"); }
}</code></pre>

      <p>Hierarchy: <code>Duck</code> <em>is a</em> <code>Bird</code> (extends), <em>is a</em> <code>Flyer</code> (via Bird), <em>is a</em> <code>Swimmer</code> (directly). Three "is-a" relationships, single implementation inheritance, multiple type inheritance.</p>

      <h4>Types of relationships in OOP</h4>
      <ul>
        <li><strong>IS-A</strong> — inheritance (<code>extends</code>) and realisation (<code>implements</code>).</li>
        <li><strong>HAS-A</strong> — composition/aggregation: one class owns / uses another as a field. Not what the three constructs above do, but relevant when you choose between "extend" and "contain".</li>
      </ul>`,
    explanationHtml: `
      <p><strong>When to pick which.</strong></p>
      <ul>
        <li><em>Class</em>: a complete, usable type.</li>
        <li><em>Abstract class</em>: you want to share partial implementation and state between a family of types ("template method" pattern).</li>
        <li><em>Interface</em>: you want to specify a capability that could be mixed into unrelated classes without forcing a common ancestor.</li>
      </ul>
      <p><strong>Since Java 8</strong>, interfaces can have <code>default</code> methods, blurring the line with abstract classes — but interfaces still cannot hold instance state, and that is usually the deciding factor.</p>`,
  },

  { n: "4", marks: 5, topic: "Error vs Exception / finally / custom exception / throws — 1+2+1+1",
    questionHtml: `<p>What is the difference between <strong>error</strong> and <strong>exception</strong>? What is the purpose of <code>finally</code>? To create an exception, which class do you have to extend? In which case should the <code>throws</code> keyword be used?</p>`,
    solutionHtml: `
      <h4>Error vs Exception (1 mark)</h4>
      <p>Both are subclasses of <code>java.lang.Throwable</code> but sit on different branches:</p>
<pre><code>Throwable
 ├── Error       (serious JVM-level problems — usually unrecoverable)
 └── Exception   (application-level problems — usually recoverable)
       └── RuntimeException (unchecked)</code></pre>
      <table class="pyq-table">
        <thead><tr><th></th><th><code>Exception</code></th><th><code>Error</code></th></tr></thead>
        <tbody>
          <tr><td>Origin</td>
              <td>Application code / external state (bad input, file missing, null reference).</td>
              <td>JVM / environment (out of memory, stack overflow, class loader failure).</td></tr>
          <tr><td>Recoverable?</td><td>Usually yes — catch, log, retry.</td><td>Usually no — the process is typically doomed.</td></tr>
          <tr><td>Checked?</td><td><code>Exception</code> (non-runtime) is checked; <code>RuntimeException</code> and below are unchecked.</td><td>Always unchecked.</td></tr>
          <tr><td>Examples</td><td><code>IOException</code>, <code>SQLException</code>, <code>NullPointerException</code>, <code>IllegalArgumentException</code>.</td><td><code>OutOfMemoryError</code>, <code>StackOverflowError</code>, <code>NoClassDefFoundError</code>.</td></tr>
        </tbody>
      </table>
      <p><strong>Rule of thumb</strong>: catch exceptions, don't try to catch errors.</p>

      <h4>Purpose of <code>finally</code> (2 marks)</h4>
      <p><code>finally</code> is a block attached to a <code>try</code> (optionally with <code>catch</code>) that is <strong>guaranteed to execute</strong> whether the <code>try</code> completes normally, throws an exception (caught or uncaught), or even returns early. Its job is <strong>cleanup that must always happen</strong> — releasing locks, closing streams, restoring UI state.</p>
<pre><code>FileInputStream in = null;
try {
    in = new FileInputStream("data.txt");
    // read …
} catch (IOException e) {
    // handle
} finally {
    if (in != null) in.close();   // runs on every path out
}</code></pre>
      <p>Execution rules:</p>
      <ul>
        <li>Runs after the <code>try</code> (and any matching <code>catch</code>).</li>
        <li>Runs even if the <code>try</code> block executes a <code>return</code>, <code>break</code>, or <code>continue</code>.</li>
        <li>Runs even if an uncaught exception is propagating out of the <code>try</code>/<code>catch</code>.</li>
        <li>Skipped only on process termination (<code>System.exit</code>, JVM crash).</li>
      </ul>
      <p><strong>Since Java 7</strong>, <code>try-with-resources</code> covers the common "always close()" case more concisely and is preferred over manual <code>finally</code> for <code>AutoCloseable</code> resources.</p>

      <h4>Which class to extend for a custom exception (1 mark)</h4>
      <p>Extend <strong><code>Exception</code></strong> to create a <em>checked</em> custom exception (callers must handle or declare it), or <strong><code>RuntimeException</code></strong> for an <em>unchecked</em> one (no compiler enforcement).</p>
<pre><code>public class InsufficientFundsException extends Exception {
    public InsufficientFundsException(String msg) { super(msg); }
}

public class InvalidStateException extends RuntimeException {
    public InvalidStateException(String msg) { super(msg); }
}</code></pre>
      <p><strong>When to choose which</strong>: use checked (<code>Exception</code>) if the caller can reasonably recover and you want the compiler to make sure they deal with it (e.g. <code>IOException</code>). Use unchecked (<code>RuntimeException</code>) for programmer errors / invariant violations the caller shouldn't need to handle (e.g. <code>IllegalArgumentException</code>).</p>

      <h4>When to use <code>throws</code> (1 mark)</h4>
      <p>Use <code>throws</code> in a method signature to <strong>declare a checked exception</strong> that the method may throw but does not handle — shifting the handling obligation to the caller:</p>
<pre><code>public void load() throws IOException, SQLException {
    // code that may throw either; the caller must deal with them
}</code></pre>
      <p>Rules:</p>
      <ul>
        <li>Required for any <strong>checked</strong> exception that can propagate out of the method (not caught inside it).</li>
        <li><em>Optional</em> for unchecked exceptions (<code>RuntimeException</code>, <code>Error</code>) — you can declare them for documentation, but the compiler does not require it.</li>
        <li>An overriding method may declare <em>fewer</em> or <em>narrower</em> checked exceptions than the method it overrides, but not more/broader ones.</li>
      </ul>
      <p><strong>Do not confuse with <code>throw</code></strong> (no "s"): <code>throw</code> is an executable statement that actually raises an exception; <code>throws</code> is a signature clause that declares what the method may raise.</p>`,
    explanationHtml: `
      <p><strong>Trap on <code>finally</code>.</strong> If both the <code>try</code> (or <code>catch</code>) <em>and</em> the <code>finally</code> block contain a <code>return</code>, the <code>finally</code>'s return wins — and any exception propagating out of the <code>try</code> is silently discarded. Same for a <code>return</code> in <code>finally</code> swallowing a thrown exception from <code>try</code>. Avoid returning from <code>finally</code>.</p>`,
  },

  ],
};

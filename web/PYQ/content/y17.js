/* =============================================================
   PYQ — Mid-Term / Class Test, Session 2018-19 (held 2019)
   Course: CSE 233 — Object-Oriented Programming
   Total: 20 marks · 30 minutes
   Source: PYQ/17.jpeg (1 page)
   ============================================================= */

window.PYQ = {
  id:    "17",
  year:  "2019",
  label: "Mid-Term · 2nd Year 2nd Semester, 2019",
  course:"CSE 233 — Object-Oriented Programming · SUST",
  marks: 20,
  durationHours: 0.5,
  sources: [
    { kind: "image", src: "17.jpeg", label: "Original paper (1 page)" },
  ],
  questions: [

  /* ================== Q1 — True/False ================== */
  { n: "1", marks: 5, topic: "True / False (5 × 1 mark)",
    questionHtml: `
      <p>Write <strong>True</strong> or <strong>False</strong> in the given box.</p>
      <ol type="i">
        <li>Java supports the implementation of multiple interfaces in a single class.</li>
        <li>Methods that are declared as <code>final</code> cannot be overridden.</li>
        <li>An abstract class can inherit an interface.</li>
        <li>In Java, class names must start with an uppercase letter.</li>
        <li>Wrapper classes allow primitive types to be accessed as objects.</li>
      </ol>`,
    solutionHtml: `
      <table class="pyq-table">
        <thead><tr><th>#</th><th>Statement</th><th>Answer</th></tr></thead>
        <tbody>
          <tr><td><strong>i</strong></td>
              <td>Java supports the implementation of multiple interfaces in a single class.</td>
              <td><strong>True</strong></td></tr>
          <tr><td><strong>ii</strong></td>
              <td>Methods that are declared as <code>final</code> cannot be overridden.</td>
              <td><strong>True</strong></td></tr>
          <tr><td><strong>iii</strong></td>
              <td>An abstract class can inherit an interface.</td>
              <td><strong>True</strong></td></tr>
          <tr><td><strong>iv</strong></td>
              <td>In Java, class names must start with an uppercase letter.</td>
              <td><strong>False</strong></td></tr>
          <tr><td><strong>v</strong></td>
              <td>Wrapper classes allow primitive types to be accessed as objects.</td>
              <td><strong>True</strong></td></tr>
        </tbody>
      </table>

      <h4>Per-item justification</h4>

      <p><strong>i. True.</strong> A class extends at most one class, but may <code>implements</code> any number of interfaces:</p>
<pre><code>class Duck implements Swimmer, Flyer, Quacker { ... }</code></pre>
      <p>This is Java's answer to multiple inheritance — inheritance of <em>type</em>, not of state.</p>

      <p><strong>ii. True.</strong> <code>final</code> on a method locks the implementation. Any subclass that declares a method with the same signature gets a compile error <em>"cannot override … overridden method is final"</em>.</p>

      <p><strong>iii. True.</strong> "Inherit" here is the textbook's loose phrasing for "implement". An abstract class may <code>implements</code> an interface and is <em>not</em> required to provide bodies for the interface methods — they stay abstract and are inherited by the first concrete subclass, which must implement them.</p>
<pre><code>interface Drawable { void draw(); }
abstract class Shape implements Drawable {      // no draw() body required
    abstract double area();
}
class Circle extends Shape {
    double area() { return Math.PI; }
    public void draw() { /* required here */ }
}</code></pre>

      <p><strong>iv. False.</strong> <em>Convention</em> is PascalCase, but the <em>language</em> does not require it. <code>class foo {}</code> compiles fine. The rule is only that identifiers start with a letter, <code>_</code>, or <code>$</code> and aren't reserved words.</p>

      <p><strong>v. True.</strong> Each primitive has a wrapper class: <code>int→Integer</code>, <code>double→Double</code>, <code>char→Character</code>, <code>boolean→Boolean</code>, etc. Wrapping lets primitives live inside object-only APIs (generics, collections, reflection). Autoboxing automates the conversion.</p>`,
    explanationHtml: `
      <p><strong>Trap on (iv).</strong> Students often mark this <em>True</em> because every textbook example uses uppercase. The question asks about <em>language rules</em>, not <em>convention</em>. Compiler doesn't care.</p>
      <p><strong>Trap on (iii).</strong> Some answer keys mark this False on the grounds that classes "implement" interfaces and don't "inherit" them. In the Java Language Specification the relationship is called <em>direct superinterface</em>, and interface methods are described as <em>inherited</em> by the class. Either way the abstract class acquires the interface's abstract methods — the practical answer is <strong>True</strong>.</p>`,
  },

  /* ================== Q2 — Short Answers (answer any 5) ================== */
  /* Paper says "Any five" of 9 sub-questions. All 9 solved for revision. */

  { n: "2i", marks: 2, topic: "When is finalize() called?",
    questionHtml: `<p>When is the <code>finalize()</code> method called in Java?</p>`,
    solutionHtml: `
      <p><code>finalize()</code> is an <code>Object</code> method the garbage collector <em>may</em> call on an object just before it reclaims the memory — <strong>after</strong> the GC has determined the object is unreachable, and <strong>before</strong> its memory is actually freed.</p>
<pre><code>class Resource {
    @Override
    protected void finalize() throws Throwable {
        System.out.println("about to be collected");
        super.finalize();
    }
}</code></pre>
      <p>Key facts:</p>
      <ul>
        <li>Called <strong>at most once</strong> per object.</li>
        <li><strong>Not guaranteed</strong> to be called — the JVM may exit before GC reaches the object.</li>
        <li>Timing is unpredictable (whenever GC runs).</li>
        <li>Deprecated since Java 9; removed from newer JDKs. Use <code>try-with-resources</code> or <code>Cleaner</code> instead.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Why it's discouraged.</strong> You can't rely on it running, it can resurrect objects (assign <code>this</code> to a static field), and it delays collection by a full GC cycle. Modern resource management uses explicit <code>close()</code> via <code>AutoCloseable</code>.</p>`,
  },

  { n: "2ii", marks: 2, topic: "Uses of super",
    questionHtml: `<p>What are the uses of <code>"super"</code> keyword?</p>`,
    solutionHtml: `
      <p><code>super</code> refers to the immediate parent class side of the current object. Three distinct uses:</p>
      <ol>
        <li><strong>Call superclass constructor</strong> — <code>super(args)</code>. Must be the first statement in the subclass constructor. If omitted, the compiler inserts an implicit <code>super()</code>.
<pre><code>class Dog extends Animal {
    Dog(String name) { super(name); }   // invokes Animal(String)
}</code></pre>
        </li>
        <li><strong>Call an overridden method of the parent</strong> — <code>super.method()</code>. Lets the subclass extend parent behaviour instead of replacing it.
<pre><code>@Override void sound() {
    super.sound();           // parent's version first
    System.out.println("bark");
}</code></pre>
        </li>
        <li><strong>Access a hidden parent field</strong> — <code>super.field</code>. Used when subclass declares a field with the same name as a parent field.
<pre><code>class A { int x = 1; }
class B extends A {
    int x = 2;
    void p() { System.out.println(x + " " + super.x); } // 2 1
}</code></pre>
        </li>
      </ol>`,
    explanationHtml: `
      <p><strong>Intuition.</strong> <code>this</code> = "me". <code>super</code> = "my parent side of me". Both reference the same object; <code>super</code> bypasses subclass overrides to reach the parent's version.</p>`,
  },

  { n: "2iii", marks: 2, topic: "Purpose of final on class/method",
    questionHtml: `<p>What is the purpose of declaring a class or method as <code>final</code>?</p>`,
    solutionHtml: `
      <p><strong>final class</strong> — cannot be subclassed. Example: <code>String</code>, <code>Integer</code>.</p>
<pre><code>public final class Password { ... }
// class MyPwd extends Password { }   // COMPILE ERROR</code></pre>

      <p><strong>final method</strong> — cannot be overridden in any subclass.</p>
<pre><code>class Secure {
    public final void authenticate() { ... }
}
class Fake extends Secure {
    // public void authenticate() {}   // COMPILE ERROR: cannot override final
}</code></pre>

      <p><strong>Why you would use it</strong></p>
      <ul>
        <li><strong>Immutability / security</strong> — prevent subclasses from altering a critical invariant (e.g. <code>String</code> is final so nobody can write a "mutable String" subclass that APIs trust).</li>
        <li><strong>Design intent</strong> — say "this class / method is complete; do not extend it".</li>
        <li><strong>Performance</strong> — allows the JIT to inline the method since no dynamic dispatch is possible.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Three faces of <code>final</code>:</strong> variable (value locked), method (behaviour locked), class (no subclass). Same keyword, same theme — <em>"this cannot change."</em></p>`,
  },

  { n: "2iv", marks: 2, topic: "Different return type in overridden method?",
    questionHtml: `<p>Is it possible to have a different return type for an overridden method?</p>`,
    solutionHtml: `
      <p><strong>Yes — but only if the new type is a subtype of the original.</strong> This is called the <strong>covariant return type</strong> rule (since Java 5).</p>
<pre><code>class Animal { }
class Dog extends Animal { }

class Shelter {
    Animal adopt() { return new Animal(); }
}
class DogShelter extends Shelter {
    @Override
    Dog adopt() { return new Dog(); }   // OK — Dog is-a Animal
}</code></pre>

      <p>Rules:</p>
      <ul>
        <li>Reference types: subclass return type must be a subclass (or same class) of the parent's return type.</li>
        <li>Primitive types: must match <em>exactly</em>. <code>int</code> cannot be "narrowed" or "widened" on override.</li>
        <li><code>void</code> must stay <code>void</code>.</li>
        <li>If the new return type is unrelated, it is <strong>not an override</strong> — it's a compile error (same signature, different return types are not overloads).</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Why covariance is safe.</strong> Anyone holding a <code>Shelter</code> reference expects at least an <code>Animal</code>. If they actually have a <code>DogShelter</code> returning <code>Dog</code>, a <code>Dog</code> <em>is</em> an <code>Animal</code> — no caller assumption breaks (Liskov substitution).</p>`,
  },

  { n: "2v", marks: 2, topic: "Private constructor — effect",
    questionHtml: `<p>What happens when the constructor of a class is declared as <code>"private"</code>?</p>`,
    solutionHtml: `
      <p>No code <em>outside</em> the class can call <code>new ClassName()</code>. Only the class itself (and its nested classes) can create instances.</p>

      <p><strong>Consequences</strong></p>
      <ul>
        <li>Clients must obtain instances via a static factory method exposed by the class.</li>
        <li>The class <strong>cannot be subclassed</strong> — every subclass constructor implicitly or explicitly calls <code>super(...)</code>, and no superclass constructor is accessible.</li>
      </ul>

      <p><strong>Use cases</strong></p>
      <p><em>Singleton</em> — exactly one instance:</p>
<pre><code>class Logger {
    private static final Logger INSTANCE = new Logger();
    private Logger() { }
    public static Logger getInstance() { return INSTANCE; }
}</code></pre>

      <p><em>Utility class</em> — only static members (e.g. <code>Math</code>):</p>
<pre><code>final class MathUtil {
    private MathUtil() { throw new AssertionError("no instances"); }
    public static int sq(int x) { return x * x; }
}</code></pre>

      <p><em>Factory-only creation</em> — validate or cache instances:</p>
<pre><code>class Temperature {
    private final double k;
    private Temperature(double k) { this.k = k; }
    public static Temperature celsius(double c) { return new Temperature(c + 273.15); }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Rule of thumb.</strong> Make the constructor private when there is exactly one correct way to obtain an instance — factory, singleton, or "never instantiate".</p>`,
  },

  { n: "2vi", marks: 2, topic: "Can we override an overloaded method?",
    questionHtml: `<p>Can we override an overloaded method?</p>`,
    solutionHtml: `
      <p><strong>Yes.</strong> Overloading and overriding are independent: a class may have several overloaded versions of a method, and a subclass may override <em>any one</em> (or all) of them, as long as the override matches the signature (same name + same parameter types).</p>
<pre><code>class Printer {
    void print(String s)  { System.out.println("parent: " + s); }
    void print(int n)     { System.out.println("parent: " + n); }
}
class LoudPrinter extends Printer {
    @Override
    void print(String s)  { System.out.println("LOUD: " + s); }   // overrides one overload
    // print(int) is inherited unchanged
}</code></pre>
      <p>Which overload gets overridden is determined by the parameter list; the one you match, you override — the others are inherited as-is.</p>`,
    explanationHtml: `
      <p><strong>Two different mechanisms.</strong></p>
      <ul>
        <li><strong>Overloading</strong> = compile-time resolution, same class, different signatures.</li>
        <li><strong>Overriding</strong> = runtime resolution (dynamic dispatch), parent vs subclass, same signature.</li>
      </ul>
      <p>They can coexist freely.</p>`,
  },

  { n: "2vii", marks: 2, topic: "Call by Value vs Call by Reference",
    questionHtml: `<p>Differentiate between Call by Value and Call by Reference.</p>`,
    solutionHtml: `
      <table class="pyq-table">
        <thead><tr><th></th><th>Call by Value</th><th>Call by Reference</th></tr></thead>
        <tbody>
          <tr><td><strong>What is passed</strong></td>
              <td>A <em>copy</em> of the argument's value.</td>
              <td>The actual <em>address / alias</em> of the argument.</td></tr>
          <tr><td><strong>Caller affected?</strong></td>
              <td>No. Parameter is a separate variable; mutating it does not touch the caller.</td>
              <td>Yes. Parameter and argument are the same storage; assigning to the parameter changes the caller's variable.</td></tr>
          <tr><td><strong>Memory</strong></td>
              <td>New stack slot per call — value copied in.</td>
              <td>No copy — caller's memory is shared.</td></tr>
          <tr><td><strong>Languages</strong></td>
              <td>Java, C (default), Python (semantic equivalent), Go.</td>
              <td>C++ (<code>T&amp;</code>), C# (<code>ref</code>), Pascal (<code>var</code>).</td></tr>
        </tbody>
      </table>

      <p><strong>Where Java sits.</strong> Java is <strong>strictly call-by-value</strong>.</p>
      <ul>
        <li><em>Primitives</em> — the value is copied.</li>
        <li><em>Objects</em> — the <em>reference</em> is copied. The method gets its own copy of a pointer to the same object. So:
          <ul>
            <li>Mutating fields through the parameter <em>is</em> visible to the caller (same object).</li>
            <li>Reassigning the parameter (<code>p = new Foo();</code>) is <em>not</em> visible — it only rebinds the local copy.</li>
          </ul>
        </li>
      </ul>
<pre><code>void reassign(StringBuilder sb) { sb = new StringBuilder("nope"); }  // caller unaffected
void mutate(StringBuilder sb)   { sb.append("!"); }                   // caller sees change</code></pre>`,
    explanationHtml: `
      <p><strong>Key clarification for Java.</strong> "Java passes objects by reference" is a common but <em>wrong</em> shorthand. It passes <em>the reference by value</em> — the reference itself is copied. The effect on mutation looks like call-by-reference, but reassignment reveals the truth.</p>`,
  },

  { n: "2viii", marks: 2, topic: "Can you override a private method?",
    questionHtml: `<p>Can you override a private method in Java?</p>`,
    solutionHtml: `
      <p><strong>No.</strong> A <code>private</code> method is not inherited by subclasses — it is invisible outside the declaring class. Because the subclass has no reference to it, there is nothing to override.</p>

      <p>A subclass <em>may</em> declare a method with the same name and signature, but the JVM treats it as a <strong>completely independent method</strong>. No dynamic dispatch links the two.</p>
<pre><code>class A {
    private void greet() { System.out.println("A.greet"); }
    public void run()    { greet(); }            // always calls A.greet
}
class B extends A {
    private void greet() { System.out.println("B.greet"); }   // unrelated to A.greet
}

A x = new B();
x.run();        // prints "A.greet"  — no polymorphism on private</code></pre>

      <p>For contrast, if <code>greet()</code> were <code>public</code> or <code>protected</code>, the same call prints <code>"B.greet"</code>.</p>`,
    explanationHtml: `
      <p><strong>Why this is safe / by design.</strong> Private means "implementation detail". Subclasses should not be able to change it, because the owning class's internal logic may depend on that exact implementation. The <code>@Override</code> annotation on a subclass <code>private</code> method with the same signature will fail to compile — a useful diagnostic.</p>`,
  },

  { n: "2ix", marks: 2, topic: "protected vs default",
    questionHtml: `<p>Write down the difference between <code>protected</code> and <code>default</code> (package-private) access specifiers.</p>`,
    solutionHtml: `
      <table class="pyq-table">
        <thead>
          <tr><th>Context</th><th><code>default</code> (no modifier)</th><th><code>protected</code></th></tr>
        </thead>
        <tbody>
          <tr><td>Same class</td><td>✓ accessible</td><td>✓ accessible</td></tr>
          <tr><td>Same package, any class</td><td>✓ accessible</td><td>✓ accessible</td></tr>
          <tr><td>Different package, <em>subclass</em> (via inheritance)</td><td>✗</td><td>✓ accessible</td></tr>
          <tr><td>Different package, unrelated class</td><td>✗</td><td>✗</td></tr>
        </tbody>
      </table>

      <p><strong>Essentially</strong>: <code>protected</code> = <code>default</code> + <em>subclasses in other packages</em>. Everything else behaves the same.</p>

<pre><code>// package p1
package p1;
public class Parent {
    int pkg;            // default — package-private
    protected int prot; // protected
}

// package p2
package p2;
import p1.Parent;

class Outside {
    void f(Parent p) {
        // p.pkg  = 1;   // ERROR — default not visible outside p1
        // p.prot = 1;   // ERROR — unrelated class, even in p2
    }
}

class Child extends Parent {
    void f() {
        // pkg  = 1;   // ERROR — default still hidden across packages
        prot = 1;     // OK — protected visible to subclass via inheritance
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Subtle rule on <code>protected</code> across packages.</strong> A subclass in another package can access a <code>protected</code> member only <em>through a reference whose static type is the subclass itself (or a further subclass)</em>. It cannot access it through a bare <code>Parent</code> reference. Pure default (package-private) is simpler: "same package only, full stop".</p>
      <p><strong>Mnemonic.</strong> Access widens: <code>private</code> &lt; <code>default</code> &lt; <code>protected</code> &lt; <code>public</code>.</p>`,
  },

  /* ================== Q3 — Code Analysis ================== */
  { n: "3", marks: 5, topic: "final + abstract method and missing override",
    questionHtml: `
      <p>Is the following code correct or incorrect? Justify your answer. If incorrect, specify why and rewrite the correct code.</p>
<pre><code>1. public abstract class A {
2.     final abstract void show();
3. }
4. public class B extends A {
5.     void show(int a) { }
6. }</code></pre>`,
    solutionHtml: `
      <p><strong>Incorrect — does not compile.</strong> There are <em>two independent</em> errors.</p>

      <h4>Error 1 — <code>final abstract</code> is a contradictory modifier pair</h4>
      <p>On line 2, <code>final abstract void show();</code> combines two modifiers that cancel each other:</p>
      <ul>
        <li><code>abstract</code> means "no body here — a subclass <em>must</em> override".</li>
        <li><code>final</code> means "this cannot be overridden — ever".</li>
      </ul>
      <p>The compiler rejects it with:</p>
      <pre><code>error: illegal combination of modifiers: abstract and final</code></pre>

      <h4>Error 2 — <code>B</code> does not actually override <code>show()</code></h4>
      <p>Line 5 declares <code>void show(int a) { }</code>. This has a <em>different parameter list</em> than the abstract <code>show()</code> in <code>A</code>, so it is an <strong>overload</strong>, not an override.</p>
      <p>Because <code>B</code> is concrete (not declared <code>abstract</code>) but inherits an unimplemented abstract method, the compiler reports:</p>
      <pre><code>error: B is not abstract and does not override abstract method show() in A</code></pre>

      <h4>Corrected code</h4>

      <p><strong>Option 1</strong> — the most natural reading: drop <code>final</code> from the abstract method, and give <code>B</code> a matching override.</p>
<pre><code>public abstract class A {
    abstract void show();              // remove 'final'
}

public class B extends A {
    @Override
    void show() {                      // matches A.show() signature
        System.out.println("B.show");
    }
}</code></pre>

      <p><strong>Option 2</strong> — if the intent is that <code>B</code> really does want both a no-arg override <em>and</em> an additional overload:</p>
<pre><code>public abstract class A {
    abstract void show();
}

public class B extends A {
    @Override
    void show()          { System.out.println("no arg"); }   // override
    void show(int a)     { System.out.println("with " + a); } // overload
}</code></pre>

      <p><strong>Option 3</strong> — if <code>A.show()</code> already has a default implementation, drop <code>abstract</code> instead of <code>final</code>. Then <code>final</code> alone is fine, but <code>B</code>'s overload must not pretend to override it:</p>
<pre><code>public abstract class A {
    final void show() { System.out.println("A.show"); }   // concrete + final
}

public class B extends A {
    void show(int a) { }   // overload — permitted; does not override final show()
}</code></pre>`,
    explanationHtml: `
      <p><strong>Trap this question tests.</strong> Students often spot only one of the two errors. The <em>first</em> error (<code>final abstract</code>) fails compilation before the <em>second</em> can even be reported — but both are needed for a full-marks answer.</p>
      <p><strong>Legal combinations on methods</strong></p>
      <ul>
        <li><code>abstract</code> excludes <code>final</code>, <code>static</code>, <code>private</code>, <code>synchronized</code>, <code>native</code>, <code>strictfp</code>.</li>
        <li><code>final</code> + concrete body → fine; method cannot be overridden.</li>
        <li><code>abstract</code> + no body → fine; subclass must override.</li>
      </ul>
      <p><strong>Overload vs override</strong> checklist: same name + <em>same</em> parameter types = override; same name + <em>different</em> parameter types = overload. Return-type changes alone cannot distinguish them.</p>`,
  },

  ],
};

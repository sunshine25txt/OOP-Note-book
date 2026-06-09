/* =============================================================
   Chapter 9 — Packages and Interfaces
   Source: L09_CH09 slides + Schildt Ch.9.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[9] = {
  n: 9,
  title: "Packages and Interfaces",
  subtitle: "Chapter 9 · Lecture 09",
  pdfPath: "../assets/pdfs/L09_CH09_Packages_and_Interfaces.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Explain what a <b>package</b> is: a <b>container for classes</b> that serves as both a <b>naming</b> and <b>visibility-control</b> mechanism.",
    "Declare a package with <code>package pkg;</code> as the <b>first statement</b> of a source file; understand the <b>default (unnamed)</b> package as a fallback.",
    "Build a multi-level package hierarchy (<code>package a.b.c;</code>) and map it to the matching directory tree (<code>a/b/c</code>).",
    "State how the JVM finds packages: current directory, <code>CLASSPATH</code> env variable, <code>-classpath</code> option.",
    "Compile and run a packaged class: <code>javac mypack/MyClass.java</code>, <code>java mypack.MyClass</code> (NOT <code>java MyClass</code>).",
    "Reproduce the <b>four access categories</b> for class members: same class; same-package subclass; same-package non-subclass; different-package subclass; different-package non-subclass — and the visibility matrix for <code>public</code>/<code>protected</code>/default/<code>private</code>.",
    "Know the two access levels for a <b>non-nested class</b>: <code>public</code> or default; only one public class per file; file name must match the public class name.",
    "Use <code>import pkg.Class;</code> and <code>import pkg.*;</code> to bring names into scope; recognise that <code>import</code> is a <b>convenience</b> — fully qualified names always work.",
    "Recall that <code>java.lang</code> is implicitly imported and that ambiguous names across star-imported packages cause a compile error <b>only on use</b>.",
    "Define an <b>interface</b> with <code>interface name { ... }</code>; know that interface variables are implicitly <code>public static final</code> and methods are implicitly <code>public</code> (and abstract, pre-JDK 8).",
    "Implement one or more interfaces with <code>class C implements I1, I2 { ... }</code>; know that implementing methods must be <code>public</code> with the exact signature.",
    "Explain why a class that does not implement every interface method must be declared <code>abstract</code>.",
    "Access a nested interface via <code>Outer.Inner</code>; know the default modifiers (public + static inside an interface; any modifier inside a class, still static).",
    "Use interfaces to declare <b>shared constants</b> and know that such variables become in-scope constants for implementing classes.",
    "Extend interfaces with <code>extends</code>; state that implementing classes must supply bodies for the full inheritance chain.",
    "Declare a <b>default method</b> (JDK 8) with the <code>default</code> keyword to add behaviour to interfaces without breaking existing implementers.",
    "Resolve multi-interface default-method conflicts using Java's three rules: class > interface, ambiguous conflict = compile error, subinterface wins over parent interface. Use <code>Interface.super.method()</code> to call a specific inherited default.",
    "Declare and call <b>static</b> interface methods via <code>I.staticMethod()</code>; know they are <b>not inherited</b> by classes or subinterfaces.",
    "Declare <b>private</b> interface methods (JDK 9) to share implementation between default methods without exposing helpers.",
  ],

  /* ---------- 2. Pre-quiz ---------- */
  preQuiz: [],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "packages-intro",
      title: "What a Package Is",
      body: `
        <p>A <b>package</b> is a container for classes. It serves two jobs at once:</p>
        <ul>
          <li><b>Naming</b> — packages compartmentalise the class namespace. <code>mypack.List</code> and <code>java.util.List</code> can coexist without clashing because their full names differ.</li>
          <li><b>Visibility control</b> — you can declare classes and members that are only accessible from within the same package. Other packages simply cannot see them.</li>
        </ul>
        <p>Inside a package you can also define <b>members</b> (fields, methods, nested types) that are exposed only to other classes in the same package. That's the whole point of the <code>default</code> (no-modifier) access level.</p>
      `,
      why: "'Packages are both a naming and visibility mechanism' is the stock exam definition — memorise it verbatim.",
    },

    {
      id: "defining-package",
      title: "Defining a Package",
      body: `
        <p>Create a package by placing a <code>package</code> statement as the <b>first statement</b> of the source file. Every class declared in that file then belongs to that package.</p>

        <pre><code>package pkg;        // must be the first statement

public class MyClass { ... }</code></pre>

        <ul>
          <li>If you omit the <code>package</code> statement, the class lands in the <b>default (unnamed) package</b>. Fine for throwaway scripts; no core Java class lives there.</li>
          <li>Package names are any valid identifier; convention is <b>all lowercase</b>, words separated by <code>_</code>.</li>
          <li>Multiple files may share one <code>package</code> declaration — that's how a package gains more than one class.</li>
          <li>The directory name on disk <b>must match the package name exactly</b>, case included. <code>package mypack;</code> lives in a folder named <code>mypack</code>.</li>
        </ul>

        <h5>Hierarchies</h5>
        <p>Build multi-level packages by separating names with a period:</p>
        <pre><code>package pkg1.pkg2.pkg3;</code></pre>
        <p>Packages must match the directory tree: <code>package a.b.c;</code> → files under <code>a/b/c/</code>. Depth has no practical limit — only the file system imposes one.</p>
      `,
      why: "'First statement' and 'package name = directory name' are prime MCQ trap material.",
    },

    {
      id: "classpath",
      title: "Finding Packages and <code>CLASSPATH</code>",
      body: `
        <p>When the JVM has to locate a class, it searches in three steps:</p>
        <ol>
          <li><b>Current working directory.</b> If your package is a subdirectory here, it will be found.</li>
          <li>The <b><code>CLASSPATH</code> environment variable</b>, which lists directories (and JARs) to search.</li>
          <li>The <b><code>-classpath</code> / <code>-cp</code> option</b> passed to <code>javac</code> or <code>java</code>, which overrides <code>CLASSPATH</code> for that invocation.</li>
        </ol>

        <h5>Running a packaged class</h5>
        <pre><code>// File: mypack/MyClass.java
package mypack;
public class MyClass {
    public static void main(String[] args) {
        System.out.println("This is MyClass in mypack package.");
    }
}</code></pre>

        <p>From the directory <b>that contains</b> the <code>mypack</code> folder:</p>
        <pre><code>javac mypack/MyClass.java     // compile — note the slash (the file path)
java  mypack.MyClass          // run    — note the DOT (the fully qualified class name)</code></pre>

        <blockquote>
          Running <code>java MyClass</code> (without the package prefix) <b>fails</b>. Packaged classes must be addressed by fully qualified name at launch.
        </blockquote>
      `,
      why: "The slash-vs-dot distinction is the single most common beginner mistake — also a guaranteed exam question.",
    },

    {
      id: "member-access-matrix",
      title: "Packages and Member Access — the Matrix",
      body: `
        <p>Classes and packages are both encapsulation tools. <b>Packages</b> contain classes (and sub-packages); <b>classes</b> contain data and code. Java resolves access against four categories of caller:</p>
        <ol>
          <li>Subclasses in the <b>same</b> package.</li>
          <li>Non-subclasses in the <b>same</b> package.</li>
          <li>Subclasses in a <b>different</b> package.</li>
          <li>Classes that are neither same-package nor subclasses.</li>
        </ol>

        <p>The visibility matrix (see tables section too):</p>
        <table>
          <tr><th>Caller</th><th><code>private</code></th><th>default</th><th><code>protected</code></th><th><code>public</code></th></tr>
          <tr><td>Same class</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
          <tr><td>Same-package subclass</td><td>No</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
          <tr><td>Same-package non-subclass</td><td>No</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
          <tr><td>Different-package subclass</td><td>No</td><td>No</td><td>Yes</td><td>Yes</td></tr>
          <tr><td>Different-package non-subclass</td><td>No</td><td>No</td><td>No</td><td>Yes</td></tr>
        </table>

        <h5>Shortcut mental model</h5>
        <ul>
          <li><code>public</code> — visible everywhere.</li>
          <li><code>private</code> — same class only.</li>
          <li>default (no modifier) — same package, including subclasses and non-subclasses.</li>
          <li><code>protected</code> — same package + subclasses in other packages. Adds cross-package subclass access on top of default.</li>
        </ul>

        <p><b>Non-nested classes</b> only have two access levels: <code>public</code> or default. A <code>public</code> class must be the <b>only</b> public class in its source file, and the file name must match the class name (e.g. <code>MyClass.java</code>).</p>
      `,
      why: "Fill-in-the-matrix questions are near-certain. Commit the four-category breakdown to memory.",
    },

    {
      id: "access-example",
      title: "Protection/Derived/SamePackage — Worked Access Example",
      body: `
        <p>The textbook's worked example shows which reads succeed from each caller. Base class:</p>

        <pre><code>package p1;
public class Protection {
    int          n      = 1;    // default
    private int  n_pri  = 2;    // private
    protected int n_pro = 3;    // protected
    public int   n_pub  = 4;    // public
    public Protection() {
        System.out.println("base constructor");
        System.out.println("n = "     + n);
        System.out.println("n_pri = " + n_pri);
        System.out.println("n_pro = " + n_pro);
        System.out.println("n_pub = " + n_pub);
    }
}</code></pre>

        <h5>Same-package subclass (can read <code>n</code>, <code>n_pro</code>, <code>n_pub</code>; NOT <code>n_pri</code>)</h5>
        <pre><code>package p1;
class Derived extends Protection {
    Derived() {
        System.out.println("n = "     + n);        // OK — default, same package
        // System.out.println("n_pri = " + n_pri); // ERROR — private
        System.out.println("n_pro = " + n_pro);    // OK — protected
        System.out.println("n_pub = " + n_pub);    // OK — public
    }
}</code></pre>

        <h5>Same-package non-subclass — same rules</h5>
        <pre><code>package p1;
class SamePackage {
    SamePackage() {
        Protection p = new Protection();
        System.out.println("n = "     + p.n);     // OK — default, same package
        // p.n_pri                                  // ERROR — private
        System.out.println("n_pro = " + p.n_pro); // OK — protected
        System.out.println("n_pub = " + p.n_pub); // OK — public
    }
}</code></pre>

        <h5>Different-package subclass (loses default access; keeps <code>protected</code>)</h5>
        <pre><code>package p2;
class Protection2 extends p1.Protection {
    Protection2() {
        // n       // ERROR — default, different package
        // n_pri   // ERROR — private
        System.out.println("n_pro = " + n_pro); // OK — protected (subclass)
        System.out.println("n_pub = " + n_pub); // OK — public
    }
}</code></pre>

        <h5>Different-package non-subclass — <code>public</code> only</h5>
        <pre><code>package p2;
class OtherPackage {
    OtherPackage() {
        p1.Protection p = new p1.Protection();
        // p.n       // ERROR — default
        // p.n_pri   // ERROR — private
        // p.n_pro   // ERROR — protected requires subclass relationship
        System.out.println("n_pub = " + p.n_pub); // OK
    }
}</code></pre>
      `,
      why: "'Which line compiles?' walk-throughs on this exact hierarchy are exam staples.",
    },

    {
      id: "importing",
      title: "Importing Packages",
      body: `
        <p>Without <code>import</code>, you'd refer to every out-of-package class by its <b>fully qualified name</b>. <code>import</code> is a <b>convenience</b> — it makes names visible so you can use them unqualified.</p>

        <pre><code>import pkg1[.pkg2].(classname | *);</code></pre>

        <p>Placement: <code>import</code> goes <b>after</b> the <code>package</code> statement (if present) and <b>before</b> any class declarations.</p>

        <h5>Explicit vs wildcard</h5>
        <pre><code>import java.util.Date;     // one class
import java.util.*;         // every public class in the package</code></pre>

        <p>With or without <code>import</code>, the following are equivalent:</p>
        <pre><code>import java.util.*;
class MyDate extends Date { }

// — versus —

class MyDate extends java.util.Date { }   // fully qualified, no import needed</code></pre>

        <h5>Rules / gotchas</h5>
        <ul>
          <li><code>import</code> is <b>not required</b> to write a complete program — qualified names work anywhere.</li>
          <li><b><code>java.lang</code> is implicitly imported</b> — that's why <code>String</code>, <code>System</code>, <code>Math</code>, etc. work without an <code>import</code>. Equivalent to an automatic <code>import java.lang.*;</code> at the top of every file.</li>
          <li>Wildcard clashes: if two starred packages contain a same-named class, the compiler <b>stays silent until you use it</b>; then you get a compile error and must disambiguate with the fully qualified name.</li>
          <li>Only <code>public</code> classes in another package are reachable; default-access classes are invisible outside their package regardless of <code>import</code>.</li>
        </ul>
      `,
      why: "'What's the implicit import?' → <code>java.lang.*</code>. 'Does <code>import java.util.*</code> recurse into <code>java.util.concurrent</code>?' → No, it only imports classes directly in <code>java.util</code>. [VERIFY — not explicit in slides.]",
    },

    {
      id: "interfaces-intro",
      title: "Interfaces — What and Why",
      body: `
        <p>An <b>interface</b> is Java's way of separating <b>what</b> a class must do from <b>how</b> it does it — pure behavioural specification, zero implementation (at least until JDK 8).</p>

        <ul>
          <li>Syntactically similar to a class, but (pre-JDK 8) contains only abstract method signatures and constants.</li>
          <li>Any number of classes can implement an interface. A single class can implement any number of interfaces.</li>
          <li>An implementing class must provide bodies for every interface method — it is otherwise free to define internal details however it wants.</li>
        </ul>

        <blockquote>
          Interfaces realise Java's <b>"one interface, many implementations"</b> form of polymorphism.
        </blockquote>

        <p>Because interfaces can be implemented by unrelated classes, they are also Java's practical substitute for <b>multiple inheritance</b>. A class has one superclass but can implement as many interfaces as you like.</p>
      `,
      why: "Know the one-line definition — 'specifies WHAT, not HOW' — and the multiple-inheritance-workaround framing. Both recur in short-answer questions.",
    },

    {
      id: "defining-interface",
      title: "Defining an Interface",
      body: `
        <pre><code>access interface name {
    return-type method-name1(parameter-list);
    return-type method-name2(parameter-list);
    type final-varname1 = value;
    type final-varname2 = value;
    // ...
}</code></pre>

        <p><code>access</code> is <code>public</code> or omitted (default = package-private). All other modifiers on members are <b>implicit</b>:</p>

        <ul>
          <li><b>Every method is implicitly <code>public</code></b>. (Pre-JDK 8 also implicitly <code>abstract</code>.)</li>
          <li><b>Every variable is implicitly <code>public static final</code></b> — a constant that must be <b>initialised at declaration</b> and cannot be reassigned by implementing classes.</li>
        </ul>

        <h5>JDK 8 / 9 additions</h5>
        <ul>
          <li><b>JDK 8</b> — interfaces may declare <code>default</code> methods (with bodies) and <code>static</code> methods.</li>
          <li><b>JDK 9</b> — interfaces may also declare <code>private</code> methods (helpers for default methods).</li>
        </ul>
        <p>These are special-purpose; the core role of an interface is still "specify what, not how".</p>
      `,
      why: "'Interface variables are implicitly ___' → public static final. Near-certain MCQ.",
    },

    {
      id: "implementing",
      title: "Implementing an Interface",
      body: `
        <pre><code>class classname [extends superclass] [implements interface[, interface...]] {
    // class body
}</code></pre>

        <ul>
          <li>Multiple interfaces: separate with commas.</li>
          <li>If two interfaces declare the same method, one body satisfies both.</li>
          <li>Implementing methods <b>must be <code>public</code></b> (because the interface method is implicitly public — you can't narrow access).</li>
          <li>The implementing method's type signature must <b>match exactly</b>.</li>
        </ul>

        <h5>Minimal example</h5>
        <pre><code>interface I {
    void m(int i);
}

class A implements I {
    public void m(int i) {
        System.out.println("A's implementation of m");
    }
}

class TestInterface {
    public static void main(String[] args) {
        I i = new A();      // interface-typed reference → concrete class instance
        i.m(10);             // "A's implementation of m"
    }
}</code></pre>

        <p>The power is that you can swap the concrete class without touching the caller:</p>
        <pre><code>class B implements I {
    public void m(int i) { System.out.println("B's implementation of m"); }
}
I i = new A(); i.m(10);   // A's ...
i   = new B(); i.m(20);   // B's ...</code></pre>
      `,
      why: "Expect 'why must implementing methods be public?' — because you can't narrow the access level inherited from the interface.",
    },

    {
      id: "partial-implementation",
      title: "Partial Implementations → <code>abstract</code>",
      body: `
        <p>If a class declares <code>implements I</code> but does not supply bodies for all of <code>I</code>'s methods, that class <b>must itself be declared <code>abstract</code></b>.</p>

        <pre><code>interface I {
    void m(int i);
}

abstract class C implements I {
    void someMethod() { System.out.println("This is some method in C"); }
    // m() is not implemented here — C stays abstract.
    // A concrete subclass of C will eventually have to implement m().
}</code></pre>

        <p>This is the same rule as abstract-class inheritance: incomplete classes cannot be instantiated and must be marked <code>abstract</code>.</p>
      `,
      why: "'What must a class do if it can't implement all interface methods?' → be declared abstract.",
    },

    {
      id: "nested-interfaces",
      title: "Nested Interfaces",
      body: `
        <p>An interface declared inside another class or interface is a <b>nested interface</b>.</p>
        <ul>
          <li>A nested interface declared inside an <b>interface</b> is implicitly <code>public static</code>.</li>
          <li>A nested interface declared inside a <b>class</b> may have any access modifier (<code>public</code>, <code>protected</code>, <code>private</code>, default) but is always implicitly <code>static</code>.</li>
          <li>Access it with the dot operator: <code>Outer.NestedIF</code>.</li>
        </ul>

        <h5>Example</h5>
        <pre><code>class A {
    public interface NestedIF {
        boolean isNotNegative(int x);
    }
}

class B implements A.NestedIF {
    public boolean isNotNegative(int x) { return x >= 0; }
}

A.NestedIF nif = new B();
nif.isNotNegative(10);    // true</code></pre>

        <p>A class can even implement both the outer interface and a nested one at once:</p>
        <pre><code>interface A {
    void m();
    interface B { void m2(); }
}

class NestedIF implements A, A.B {
    public void m()  { System.out.println("NestedIF.m()"); }
    public void m2() { System.out.println("NestedIF.m2()"); }
}</code></pre>
      `,
      why: "Know the default modifiers: nested inside interface = public static; nested inside class = static (any access).",
    },

    {
      id: "shared-constants",
      title: "Interfaces as Shared Constants",
      body: `
        <p>Since interface fields are implicitly <code>public static final</code>, an interface with no methods is a clean way to package constants. Any class that <code>implements</code> it pulls those names into its scope as <code>final</code> variables.</p>

        <pre><code>interface SharedConstants {
    int NO    = 0;
    int YES   = 1;
    int MAYBE = 2;
    int LATER = 3;
    int SOON  = 4;
    int NEVER = 5;
}

class Question implements SharedConstants {
    Random rand = new Random();
    int ask() {
        int prob = (int)(100 * rand.nextDouble());
        if (prob < 30)      return NO;
        else if (prob < 60) return YES;
        else if (prob < 75) return MAYBE;
        else if (prob < 98) return LATER;
        else                return NEVER;
    }
}

class AskMe implements SharedConstants {
    static void answer(int result) {
        switch (result) {
            case NO:    System.out.println("No");    break;
            case YES:   System.out.println("Yes");   break;
            case NEVER: System.out.println("Never"); break;
        }
    }
}</code></pre>

        <blockquote>
          Modern Java prefers <code>public static final</code> fields on a dedicated <code>final class</code> (with a private constructor) or an <code>enum</code> for this pattern. The "constant interface" idiom is considered an antipattern in production code because it leaks the constants into every subclass's public API. [VERIFY — standard industry guidance, not highlighted in slide.]
        </blockquote>
      `,
      why: "Know the pattern for exams (textbook loves it) AND know the modern criticism for viva/discussion questions.",
    },

    {
      id: "interfaces-extended",
      title: "Interfaces Can Extend Interfaces",
      body: `
        <p>One interface can inherit another using <code>extends</code>. A class that implements the derived interface must supply bodies for the <b>entire chain</b> of methods.</p>

        <pre><code>interface A {
    void meth1();
    void meth2();
}
interface B extends A {
    void meth3();
}
class MyClass implements B {
    public void meth1() { ... }       // from A
    public void meth2() { ... }       // from A
    public void meth3() { ... }       // from B
}</code></pre>

        <p>Interfaces, unlike classes, can <b>extend multiple interfaces</b>: <code>interface C extends A, B { }</code> is legal. That's how Java achieves "multiple inheritance of type". [VERIFY — standard Java, not explicit in slides.]</p>
      `,
      why: "Quick: 'Can an interface extend multiple interfaces?' → yes. 'Can a class extend multiple classes?' → no.",
    },

    {
      id: "default-methods",
      title: "Default Methods (JDK 8)",
      body: `
        <p>Before JDK 8, interfaces were pure specification. JDK 8 added <b>default methods</b> — methods with a body, prefixed by <code>default</code>, that live inside an interface.</p>

        <pre><code>default return-type method-name(parameter-list) {
    // method body
}</code></pre>

        <h5>Motivation</h5>
        <ul>
          <li><b>Evolve interfaces gracefully</b>: add a method to an existing interface without breaking every class that already implements it.</li>
          <li><b>Optional functionality</b>: a default body provides a reasonable fallback, so classes only override when they need to.</li>
        </ul>

        <h5>Limitations (still true)</h5>
        <ul>
          <li>Interfaces <b>still cannot maintain state</b> — no instance variables.</li>
          <li>Interfaces still cannot be instantiated on their own.</li>
          <li>Default methods were initially called "extension methods" — you may see both names.</li>
        </ul>

        <h5>Example</h5>
        <pre><code>interface MyIF {
    int getNumber();                              // abstract (as before)

    default String getString() {                  // concrete fallback
        return "Default String";
    }
}

class MyIFImp implements MyIF {
    public int getNumber() { return 100; }
    // Doesn't override getString() — gets "Default String" for free.
}

new MyIFImp().getNumber();   // 100
new MyIFImp().getString();   // "Default String"</code></pre>
      `,
      why: "'Why default methods?' → evolve interfaces without breaking implementers + provide optional functionality.",
    },

    {
      id: "default-conflicts",
      title: "Multi-Interface Default Conflicts — The Three Rules",
      body: `
        <p>Default methods reintroduce a limited form of multiple inheritance, which means conflict resolution rules are necessary. Java applies three rules, in order:</p>

        <ol>
          <li><b>Class wins over interface.</b> If the class itself (or a superclass) supplies a method, the class version is used, regardless of any default method on any implemented interface.</li>
          <li><b>Unrelated interfaces, same default → compile error.</b> If a class implements two interfaces that both provide the same default method, and the class does not override it, compilation fails. The programmer must override to disambiguate.</li>
          <li><b>Subinterface wins.</b> If one interface extends another and both define the same default method, the more derived (child) interface's version takes precedence.</li>
        </ol>

        <p>To explicitly invoke a specific default implementation, use:</p>
        <pre><code>InterfaceName.super.methodName();</code></pre>

        <h5>Rule 1 — class overrides default</h5>
        <pre><code>interface Alpha { default void reset() { System.out.println("Alpha Reset()."); } }
interface Beta  { default void reset() { System.out.println("Beta Reset().");  } }

class MyClass implements Alpha, Beta {
    public void reset() { System.out.println("MyClass Reset()."); }   // wins
}
new MyClass().reset();   // MyClass Reset().</code></pre>

        <h5>Rule 2 — conflict without override</h5>
        <pre><code>class MyClass implements Alpha, Beta { }   // Alpha and Beta both define reset()
// COMPILE ERROR:
// types Alpha and Beta are incompatible;
// class MyClass inherits unrelated defaults for reset() from types Alpha and Beta</code></pre>

        <h5>Rule 3 — subinterface wins</h5>
        <pre><code>interface Beta extends Alpha {
    default void reset() { System.out.println("Beta Reset()."); }
}
class MyClass implements Alpha, Beta { }
new MyClass().reset();   // Beta Reset().</code></pre>

        <h5>Explicitly calling a parent default</h5>
        <pre><code>interface Beta extends Alpha {
    default void reset() {
        Alpha.super.reset();                       // invoke Alpha's version explicitly
        System.out.println("Beta Reset().");
    }
}
// Output when called via MyClass:
// Alpha Reset().
// Beta Reset().</code></pre>
      `,
      why: "All three conflict rules + the <code>Interface.super.method()</code> syntax are prime MCQ material. Memorise them in order.",
    },

    {
      id: "constant-conflict",
      title: "Multi-Interface Constant Conflict",
      body: `
        <p>Default-method conflicts get dedicated rules; <b>constant conflicts</b> do not. If a class implements two interfaces that declare the same constant name, a direct reference is ambiguous.</p>

        <pre><code>interface A { int i = 10; }
interface B { int i = 20; }

class NestInf implements A, B {
    public static void main(String[] args) {
        System.out.println(i);    // ERROR — reference to i is ambiguous
        System.out.println(A.i);  // OK → 10
        System.out.println(B.i);  // OK → 20
    }
}</code></pre>

        <h5>Class-level field hides interface constants</h5>
        <pre><code>class NestInf implements A, B {
    int i = 30;                       // hides A.i and B.i in the class's scope
    public static void main(String[] args) {
        NestInf n = new NestInf();
        System.out.println(n.i);      // 30
        System.out.println(A.i);      // 10
        System.out.println(B.i);      // 20
    }
}</code></pre>

        <h5>Through an upcast reference, you get the interface's constant</h5>
        <pre><code>NestInf n = new NestInf();
A a = n;    B b = n;
System.out.println(a.i);   // 10  (A.i — static, resolved by reference type)
System.out.println(b.i);   // 20  (B.i)</code></pre>

        <p>Reminder from Ch.8: field access is <b>not</b> polymorphic. The reference's declared type decides.</p>
      `,
      why: "Constant-collision traces are easy to test. The key insight: qualify with <code>A.i</code> / <code>B.i</code> to disambiguate.",
    },

    {
      id: "static-interface-methods",
      title: "Static Methods in Interfaces (JDK 8)",
      body: `
        <p>Interfaces can declare <code>static</code> methods with bodies. Call them through the interface name:</p>

        <pre><code>public interface MyIF {
    int getNumber();
    default String getString() { return "Default String"; }
    static  int getDefaultNumber() { return 0; }
}

int defNum = MyIF.getDefaultNumber();   // OK — static interface method</code></pre>

        <blockquote>
          Static interface methods are <b>NOT inherited</b> by implementing classes or by sub-interfaces. They live on the declaring interface only.
        </blockquote>

        <h5>Consequences</h5>
        <ul>
          <li><code>s.sm()</code> through a class instance fails to compile — the class did not inherit <code>sm()</code>.</li>
          <li><code>B.sm()</code> on a sub-interface <code>B extends A</code> also fails — sub-interfaces don't inherit <code>sm()</code> either.</li>
          <li>Static interface methods are typically used for <b>utility helpers</b> directly related to the interface (factories, validators).</li>
        </ul>
      `,
      why: "'Are static interface methods inherited?' → NO. A frequent trap.",
    },

    {
      id: "private-interface-methods",
      title: "Private Interface Methods (JDK 9)",
      body: `
        <p>JDK 9 allows <code>private</code> methods in interfaces. They are visible only inside the interface and exist to let <b>default methods share common helpers</b> without exposing those helpers to implementers.</p>

        <pre><code>interface IntStack {
    void push(int item);
    int  pop();

    default int[] popNElements(int n)                 { return getElements(n); }
    default int[] skipAndPopNElements(int skip, int n) {
        getElements(skip);
        return getElements(n);
    }

    private int[] getElements(int n) {                // shared helper
        int[] elements = new int[n];
        for (int i = 0; i < n; i++) elements[i] = pop();
        return elements;
    }
}</code></pre>

        <ul>
          <li>Callable only from within the same interface (by default methods or other private methods).</li>
          <li><b>Not inherited</b> — not visible to implementing classes or sub-interfaces.</li>
          <li>Pure code-reuse mechanism; doesn't change the public contract of the interface.</li>
        </ul>
      `,
      why: "Know the version: default/static = JDK 8, private = JDK 9. Easy point on a timeline question.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-access-full",
      title: "Full access matrix — where can you see a member?",
      headers: ["Caller", "<code>private</code>", "default", "<code>protected</code>", "<code>public</code>"],
      rows: [
        ["Same class",                      "Yes", "Yes", "Yes", "Yes"],
        ["Same-package subclass",            "No",  "Yes", "Yes", "Yes"],
        ["Same-package non-subclass",        "No",  "Yes", "Yes", "Yes"],
        ["Different-package subclass",       "No",  "No",  "Yes", "Yes"],
        ["Different-package non-subclass",   "No",  "No",  "No",  "Yes"],
      ],
    },
    {
      id: "table-class-access",
      title: "Access on a non-nested class itself",
      headers: ["Modifier", "Effect"],
      rows: [
        ["<code>public</code>", "Accessible from any package. Must be the only public class in the file; file name must match the class name."],
        ["default (no modifier)", "Accessible only within its own package."],
        ["<code>private</code>",  "<b>Illegal</b> on non-nested classes."],
        ["<code>protected</code>","<b>Illegal</b> on non-nested classes."],
      ],
    },
    {
      id: "table-package-vs-import",
      title: "<code>package</code> vs <code>import</code>",
      headers: ["Keyword", "Purpose", "Placement", "Required?"],
      rows: [
        ["<code>package</code>",  "Declares what package this file contributes to", "First statement in the file", "No — omit for default unnamed package"],
        ["<code>import</code>",    "Shorthand so other packages' class names can be used unqualified", "After <code>package</code>, before class declarations", "No — fully qualified names always work"],
      ],
    },
    {
      id: "table-interface-vs-class",
      title: "Interface vs class — quick differences",
      headers: ["Aspect", "Class", "Interface"],
      rows: [
        ["Keyword",                       "<code>class</code>",              "<code>interface</code>"],
        ["Instantiation",                 "Yes, via <code>new</code>",        "No — only implementing classes"],
        ["Fields (instance state)",        "Yes",                              "No — variables are implicitly <code>public static final</code>"],
        ["Method bodies (pre-JDK 8)",      "Yes (abstract or concrete)",       "No — only signatures"],
        ["Method bodies (JDK 8+)",         "Yes",                              "Yes via <code>default</code>, <code>static</code>; JDK 9 also <code>private</code>"],
        ["Multiple inheritance",           "No (single superclass)",           "Yes — class implements many, interface extends many"],
        ["Constructors",                   "Yes",                              "No"],
        ["Default method modifier",        "Package-private",                  "<code>public</code>"],
      ],
    },
    {
      id: "table-jdk-timeline",
      title: "Interface features by JDK version",
      headers: ["JDK", "Added capability"],
      rows: [
        ["Pre-8",  "Abstract methods + <code>public static final</code> constants only"],
        ["JDK 8",  "<code>default</code> methods (instance bodies) and <code>static</code> methods"],
        ["JDK 9",  "<code>private</code> methods (helpers for default methods)"],
      ],
    },
    {
      id: "table-default-conflict",
      title: "Default method conflict resolution — 3 rules",
      headers: ["Situation", "Resolution"],
      rows: [
        ["Class (or superclass) supplies the method + one or more interfaces provide defaults",         "<b>Class wins</b>"],
        ["Two unrelated interfaces provide the same default, class doesn't override",                    "<b>Compile error</b> — ambiguous"],
        ["Subinterface and parent interface both define the same default",                               "<b>Subinterface wins</b>"],
        ["Need to call a specific inherited default explicitly",                                         "<code>InterfaceName.super.methodName()</code>"],
      ],
    },
    {
      id: "table-interface-methods",
      title: "Interface method kinds at a glance",
      headers: ["Kind", "Body?", "Modifiers", "Inherited?"],
      rows: [
        ["Abstract (declaration)", "No",  "implicitly <code>public abstract</code>",         "Yes — implementers must provide body"],
        ["<code>default</code>",   "Yes", "implicitly <code>public</code>",                   "Yes — overridable"],
        ["<code>static</code>",    "Yes", "<code>public static</code> (implicit)",            "<b>No</b> — not inherited by class or sub-interface"],
        ["<code>private</code> (JDK 9)", "Yes", "explicit <code>private</code>",              "<b>No</b> — not inherited"],
      ],
    },
    {
      id: "table-implicit-modifiers",
      title: "Implicit modifiers inside an interface",
      headers: ["Member", "Implicit modifiers"],
      rows: [
        ["Fields / variables",         "<code>public static final</code> — must be initialised at declaration"],
        ["Abstract methods",            "<code>public abstract</code>"],
        ["<code>default</code> methods", "<code>public</code>"],
        ["<code>static</code> methods", "<code>public</code>"],
        ["Nested interface (in interface)", "<code>public static</code>"],
        ["Nested interface (in class)",  "<code>static</code> (access can be any of public/protected/default/private)"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases ---------- */
  edgeCases: [
    {
      fact: "<code>package</code> must be the very first statement in the source file (comments and whitespace aside).",
      explain: "Even blank lines are fine, but any other statement before <code>package</code> is a compile error. This is also why there can be only one package declaration per file.",
      link: "defining-package",
    },
    {
      fact: "Package name and directory name must match <b>exactly</b>, including case.",
      explain: "<code>package mypack;</code> requires a folder literally named <code>mypack</code>. On case-insensitive file systems (Windows) it still matters — the class loader checks the declared name, not the on-disk casing. [VERIFY — Windows-specific quirk.]",
      link: "defining-package",
    },
    {
      fact: "<code>java MyClass</code> fails for a class declared in a package.",
      explain: "You must use the fully qualified name at launch: <code>java mypack.MyClass</code>. Running from the parent directory of <code>mypack/</code>, not from inside <code>mypack/</code>.",
      link: "classpath",
    },
    {
      fact: "Private superclass members are <i>inherited</i> but not <i>accessible</i>.",
      explain: "Same rule as Ch.8 — the memory exists in the subclass object, but the name is invisible in subclass source. Use a public/protected accessor.",
      link: "member-access-matrix",
    },
    {
      fact: "<code>protected</code> members are visible to same-package code <b>plus</b> subclasses in other packages.",
      explain: "Default access gives same-package; <code>protected</code> adds cross-package subclass access. A different-package non-subclass cannot see <code>protected</code>.",
      link: "member-access-matrix",
    },
    {
      fact: "Non-nested classes have only two access levels: <code>public</code> or default.",
      explain: "<code>private</code> and <code>protected</code> are illegal on top-level classes. A <code>public</code> class must match the file name and be the only public class in the file.",
      link: "member-access-matrix",
    },
    {
      fact: "<code>import</code> is optional — fully qualified names always work.",
      explain: "<code>class MyDate extends java.util.Date { }</code> compiles fine with zero imports. <code>import</code> exists purely to shorten source.",
      link: "importing",
    },
    {
      fact: "<code>java.lang</code> is implicitly imported in every file.",
      explain: "That's why <code>String</code>, <code>System</code>, <code>Math</code>, <code>Object</code>, <code>Integer</code>, etc. work without an <code>import</code> statement. Equivalent to an implicit <code>import java.lang.*;</code>.",
      link: "importing",
    },
    {
      fact: "Wildcard imports don't conflict until you use the name.",
      explain: "<code>import java.util.*;</code> and <code>import java.sql.*;</code> both define <code>Date</code>. The compiler stays silent; only <code>Date d;</code> triggers an ambiguity error. Fix with a fully qualified name or an explicit <code>import java.util.Date;</code>.",
      link: "importing",
    },
    {
      fact: "<code>import java.util.*;</code> does NOT recurse into sub-packages.",
      explain: "It imports only the public classes directly in <code>java.util</code>. Classes in <code>java.util.concurrent</code> need a separate import. Packages in Java form a <b>naming</b> hierarchy, not a nesting-of-contents one. [VERIFY — standard Java rule, not explicit in slides.]",
      link: "importing",
    },
    {
      fact: "Interface variables are implicitly <code>public static final</code> and must be initialised at declaration.",
      explain: "You can't leave an interface field uninitialised — there is no instance state and no constructor to run later.",
      link: "defining-interface",
    },
    {
      fact: "Interface methods (pre-JDK 8) are implicitly <code>public abstract</code>.",
      explain: "No bodies allowed. Implementing methods must be <code>public</code>; you cannot narrow access in Java.",
      link: "defining-interface",
    },
    {
      fact: "A class that partially implements an interface must itself be declared <code>abstract</code>.",
      explain: "Same rule as abstract classes — incomplete classes cannot be instantiated. A concrete subclass will have to fill in the remaining methods.",
      link: "partial-implementation",
    },
    {
      fact: "A nested interface inside a class is always <code>static</code>, but its access can be any of public/protected/default/private.",
      explain: "Inside another interface it's implicitly public static (because interface members are public).",
      link: "nested-interfaces",
    },
    {
      fact: "Interfaces can extend multiple interfaces — classes cannot extend multiple classes.",
      explain: "That asymmetry is why interfaces, not classes, are Java's answer to multiple inheritance. A class can <code>implements</code> many; an <code>interface</code> can <code>extends</code> many.",
      link: "interfaces-extended",
    },
    {
      fact: "Default methods don't make interfaces stateful.",
      explain: "You still can't declare instance fields on an interface. The fundamental distinction 'classes have state, interfaces don't' survives JDK 8.",
      link: "default-methods",
    },
    {
      fact: "Multi-interface conflict on the same default method = compile error, <b>not</b> silent disambiguation.",
      explain: "Java refuses to pick for you. The programmer must override the method (and optionally call <code>Interface.super.method()</code> explicitly).",
      link: "default-conflicts",
    },
    {
      fact: "Subinterface wins over parent interface on default-method conflicts.",
      explain: "Intuitive — the more specific interface supplies the 'current' answer. Like overriding: the derived definition is more authoritative.",
      link: "default-conflicts",
    },
    {
      fact: "<b>Constant conflicts</b> between two implemented interfaces are ambiguous on bare reference but resolvable via qualification.",
      explain: "<code>i</code> won't compile when both interfaces declare <code>int i</code>, but <code>A.i</code> and <code>B.i</code> are fine. A class-level <code>int i</code> hides both in the class's own scope.",
      link: "constant-conflict",
    },
    {
      fact: "Static interface methods are NOT inherited — not by classes, not by sub-interfaces.",
      explain: "<code>I.staticMethod()</code> is the only legal call form. Implementers don't see the method; sub-interfaces don't see it either.",
      link: "static-interface-methods",
    },
    {
      fact: "Private interface methods were added in JDK 9 — later than default/static (JDK 8).",
      explain: "They exist to let multiple default methods share a common helper without making the helper part of the interface's public contract.",
      link: "private-interface-methods",
    },
    {
      fact: "Implementing an interface's methods requires <code>public</code>.",
      explain: "Interface methods are implicitly public. Java forbids narrowing access on override/implement, so dropping <code>public</code> (or writing <code>protected</code>/default/<code>private</code>) is a compile error.",
      link: "implementing",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "Putting <code>import</code> before <code>package</code> in the same file.",
      correct: "<code>package ...;</code> first, then <code>import ...;</code>, then class declarations.",
      why: "The compiler enforces this order; anything else is a compile error.",
    },
    {
      wrong: "<code>java MyClass</code> when the class lives in <code>mypack</code>.",
      correct: "<code>java mypack.MyClass</code>, from the directory containing <code>mypack/</code>.",
      why: "The JVM needs the fully qualified class name; the bare name doesn't match any known class in that search path.",
    },
    {
      wrong: "<code>javac mypack.MyClass.java</code> (with a dot) to compile.",
      correct: "<code>javac mypack/MyClass.java</code> — slashes in the path, because that's a file path, not a class name.",
      why: "Compile uses file paths (slashes); launch uses class names (dots). Easy to mix up.",
    },
    {
      wrong: "Declaring two public classes in one file.",
      correct: "Move each public class to its own file named after it. Or make one default-access.",
      why: "A source file may contain at most one public class, and its name must match the file name.",
    },
    {
      wrong: "Expecting a different-package non-subclass to see <code>protected</code> members.",
      correct: "Either subclass the owner, or use <code>public</code>.",
      why: "<code>protected</code> = same package OR subclass. A different-package non-subclass gets neither.",
    },
    {
      wrong: "Thinking <code>import java.util.*;</code> pulls in <code>java.util.concurrent</code> too.",
      correct: "Each sub-package needs its own import.",
      why: "Packages form a <i>naming</i> hierarchy; they don't contain each other. Only classes directly in <code>java.util</code> are imported.",
    },
    {
      wrong: "Declaring <code>private int x;</code> inside an interface.",
      correct: "Interface variables are implicitly <code>public static final</code>. Don't try to change their access.",
      why: "No access other than public is legal on interface fields — the whole point is a shared constant.",
    },
    {
      wrong: "Leaving an interface field uninitialised: <code>int MAX_SIZE;</code>.",
      correct: "<code>int MAX_SIZE = 100;</code> — interface fields must be initialised at declaration.",
      why: "They're implicitly <code>final</code>, and there's no constructor to initialise them later.",
    },
    {
      wrong: "Writing <code>void m(int i) { ... }</code> (default access) in a class that implements an interface.",
      correct: "Prefix with <code>public</code>: <code>public void m(int i) { ... }</code>.",
      why: "Interface methods are public; you can't narrow access when implementing.",
    },
    {
      wrong: "Implementing only some interface methods but leaving the class concrete.",
      correct: "Declare the class <code>abstract</code>, or finish implementing every method.",
      why: "A concrete class must honour its interface contract in full; partial implementations must stay abstract.",
    },
    {
      wrong: "Trying to instantiate an interface: <code>I i = new I();</code>.",
      correct: "Instantiate a concrete class: <code>I i = new MyImpl();</code>.",
      why: "Interfaces are not classes — they have no constructors and no state.",
    },
    {
      wrong: "Assuming two interfaces with the same default method will just 'pick one'.",
      correct: "Override the method in your class. Optionally call <code>Interface.super.method()</code> to chain to a specific parent default.",
      why: "Java refuses to guess; the ambiguity is a compile error by design.",
    },
    {
      wrong: "Calling a static interface method through an implementing class: <code>impl.staticMethod()</code>.",
      correct: "Call it on the interface: <code>I.staticMethod()</code>.",
      why: "Static interface methods are NOT inherited by implementers or sub-interfaces.",
    },
    {
      wrong: "Using the 'constant interface' pattern for shared constants in production code.",
      correct: "Prefer <code>public static final</code> fields on a dedicated utility class, or an <code>enum</code>.",
      why: "Implementing an interface just to get its constants leaks those names into the class's public API forever. Fine on textbook exercises; poor style in real code. [VERIFY — industry guidance, not emphasised in slides.]",
    },
    {
      wrong: "Expecting a class-level field to resolve an inherited interface-constant ambiguity: <code>System.out.println(i);</code> when <code>A.i</code> and <code>B.i</code> both exist and the class also has <code>int i</code>.",
      correct: "Use <code>this.i</code> / <code>n.i</code> / <code>A.i</code> / <code>B.i</code> — qualify explicitly.",
      why: "Bare <code>i</code> is ambiguous between the interface constants. Only qualified references compile.",
    },
    {
      wrong: "Trying to make an interface method <code>private</code> on JDK 8.",
      correct: "Use JDK 9 or later. Pre-JDK 9 interfaces only allow abstract + default + static.",
      why: "Private interface methods were added in JDK 9 specifically to let default methods share helpers.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "What is a package?", back: "A container for classes that serves as both a NAMING mechanism (compartmentalised namespace) and a VISIBILITY-CONTROL mechanism." },
    { front: "Syntax for declaring a package", back: "<code>package pkg;</code> as the FIRST statement in a source file. Multi-level: <code>package a.b.c;</code>." },
    { front: "Where does a class live on disk?", back: "In a directory matching the package name exactly (case sensitive). <code>package a.b.c;</code> → folder <code>a/b/c/</code>." },
    { front: "How does the JVM find packages?", back: "(1) Current working directory. (2) <code>CLASSPATH</code> env variable. (3) <code>-classpath</code> / <code>-cp</code> option on the command line." },
    { front: "How do you run a packaged class?", back: "<code>java mypack.MyClass</code> from the parent of <code>mypack/</code>. <code>java MyClass</code> won't work for packaged classes." },
    { front: "Four access levels on class members", back: "<code>private</code> (same class), default / no modifier (same package), <code>protected</code> (same package + any-package subclass), <code>public</code> (everywhere)." },
    { front: "Access levels on a non-nested class", back: "Only <code>public</code> or default. <code>private</code> and <code>protected</code> are illegal on top-level classes." },
    { front: "Rule for a public top-level class", back: "File name must match the class name, and only one public class is allowed per source file." },
    { front: "What does <code>import</code> do?", back: "Lets you refer to classes from another package by their short name. It's a convenience — fully qualified names always work." },
    { front: "Implicit import in every Java file", back: "<code>import java.lang.*;</code> — that's why <code>String</code>, <code>System</code>, <code>Math</code>, <code>Object</code>, etc. work without import." },
    { front: "Wildcard import and sub-packages", back: "<code>import java.util.*;</code> brings in classes directly in <code>java.util</code> only, NOT those in <code>java.util.concurrent</code>. Packages are namespaces, not containers." },
    { front: "What is an interface?", back: "A specification of WHAT a class must do without saying HOW. Declared with <code>interface</code>. Classes use <code>implements</code> to commit to an interface." },
    { front: "Implicit modifiers on interface variables", back: "<code>public static final</code> — constants that must be initialised at declaration." },
    { front: "Implicit modifiers on interface methods (pre-JDK 8)", back: "<code>public abstract</code>. No bodies allowed." },
    { front: "How many interfaces can a class implement?", back: "Any number — separate with commas: <code>class C implements I1, I2, I3 { }</code>. Contrast: a class extends at most one class." },
    { front: "What if a class doesn't implement every interface method?", back: "The class must be declared <code>abstract</code>. Otherwise the compiler rejects it." },
    { front: "Access required on a method that implements an interface method", back: "<code>public</code>. You can't narrow access when implementing." },
    { front: "Nested interface default modifiers", back: "Inside an interface: public + static. Inside a class: static, with any access level (public/protected/default/private)." },
    { front: "Interface as shared constants pattern", back: "Declare an interface with only <code>public static final</code> fields; classes that <code>implements</code> it pull those names into scope. Considered antipattern in modern code — prefer utility class or <code>enum</code>." },
    { front: "Can an interface extend another interface?", back: "Yes, with <code>extends</code>. An interface can even extend MULTIPLE interfaces (unlike a class)." },
    { front: "Default methods (JDK 8)", back: "Methods with a body declared in an interface, prefixed by <code>default</code>. Lets interfaces evolve without breaking existing implementers and provides optional functionality." },
    { front: "Do default methods make interfaces stateful?", back: "No. Interfaces still can't have instance fields. Classes have state, interfaces don't." },
    { front: "Rule 1 — default method conflict", back: "Class (or superclass) method wins over any interface default." },
    { front: "Rule 2 — default method conflict", back: "Two unrelated interfaces with the same default, class doesn't override → COMPILE ERROR. Must override to disambiguate." },
    { front: "Rule 3 — default method conflict", back: "If one interface extends another and both define the same default, the SUBINTERFACE wins." },
    { front: "How to explicitly call a specific inherited default", back: "<code>InterfaceName.super.methodName();</code> — works only for default methods." },
    { front: "Constant conflict between two implemented interfaces", back: "Bare reference is ambiguous = compile error on use. Qualify: <code>A.i</code> or <code>B.i</code>. A class-level field hides both in the class's own scope." },
    { front: "Static interface methods (JDK 8)", back: "Methods with a body declared <code>static</code> on the interface. Called via <code>I.staticMethod()</code>. NOT inherited by implementers or sub-interfaces." },
    { front: "Private interface methods (JDK 9)", back: "Helpers shared by default methods inside the same interface. Not inherited; not part of the public contract. Pure code-reuse mechanism." },
    { front: "Timeline: default, static, private interface methods", back: "default + static → JDK 8. private → JDK 9." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "A <code>package</code> statement must appear:",
        options: [
          "Anywhere in the source file",
          "As the first statement in the source file",
          "Just before any class declaration",
          "After all <code>import</code> statements",
        ],
        answer: 1,
        why: "The package declaration is required to be the first statement; <code>import</code> comes after it.",
      },
      {
        q: "If a Java file contains no <code>package</code> statement, its classes belong to:",
        options: [
          "The <code>java.lang</code> package",
          "The <code>default</code> (unnamed) package",
          "The <code>global</code> package",
          "No package — they won't compile",
        ],
        answer: 1,
        why: "Omitting <code>package</code> puts classes in the unnamed default package.",
      },
      {
        q: "For <code>package a.b.c;</code>, the source file must live in which folder (relative to the classpath root)?",
        options: ["<code>a.b.c/</code>", "<code>a_b_c/</code>", "<code>a/b/c/</code>", "Anywhere"],
        answer: 2,
        why: "Package hierarchy maps 1-to-1 to directory structure.",
      },
      {
        q: "Which command correctly launches a class <code>MyClass</code> declared in <code>package mypack;</code>?",
        options: [
          "<code>java MyClass</code>",
          "<code>java mypack/MyClass</code>",
          "<code>java mypack.MyClass</code>",
          "<code>java mypack:MyClass</code>",
        ],
        answer: 2,
        why: "Launch uses the fully qualified class name with dots.",
      },
      {
        q: "Which access modifier allows visibility within the same package AND from subclasses in other packages?",
        options: ["<code>public</code>", "<code>protected</code>", "default (no modifier)", "<code>private</code>"],
        answer: 1,
        why: "<code>protected</code> adds cross-package subclass visibility on top of default (package) visibility.",
      },
      {
        q: "Which of the following is TRUE for a non-nested top-level class?",
        options: [
          "It can be declared <code>private</code>",
          "It can be declared <code>protected</code>",
          "It can be declared <code>public</code> or use default access",
          "It must be declared <code>final</code>",
        ],
        answer: 2,
        why: "Top-level classes allow only <code>public</code> or default. <code>private</code>/<code>protected</code> are illegal.",
      },
      {
        q: "Which statement about <code>import</code> is FALSE?",
        options: [
          "It makes out-of-package classes usable without qualification",
          "It is technically required to use a class from another package",
          "It must appear after <code>package</code> but before class declarations",
          "<code>import pkg.*;</code> imports every public class directly in <code>pkg</code>",
        ],
        answer: 1,
        why: "<code>import</code> is a convenience — fully qualified names always work without it.",
      },
      {
        q: "Which package is implicitly imported in every Java source file?",
        options: ["<code>java.util</code>", "<code>java.io</code>", "<code>java.lang</code>", "<code>java.base</code>"],
        answer: 2,
        why: "<code>java.lang.*</code> is implicitly imported — that's why <code>String</code>, <code>System</code>, <code>Math</code> compile without import statements.",
      },
      {
        q: "If two starred imports contain a same-named class, when does Java complain?",
        options: [
          "Immediately at the <code>import</code> statement",
          "Only when you actually use the ambiguous class name",
          "At runtime",
          "Never — the last import wins",
        ],
        answer: 1,
        why: "The compiler stays silent until you try to use the ambiguous name; then it's a compile error until you qualify.",
      },
      {
        q: "Variables declared inside an interface are implicitly:",
        options: [
          "<code>public static final</code>",
          "<code>private static</code>",
          "<code>protected final</code>",
          "<code>default abstract</code>",
        ],
        answer: 0,
        why: "Interface fields are always <code>public static final</code> and must be initialised at declaration.",
      },
      {
        q: "Which is the correct way for a class to implement an interface <code>I</code> with method <code>void m(int x);</code>?",
        options: [
          "<code>void m(int x) { ... }</code>",
          "<code>private void m(int x) { ... }</code>",
          "<code>public void m(int x) { ... }</code>",
          "<code>abstract void m(int x);</code>",
        ],
        answer: 2,
        why: "Implementing methods must be <code>public</code> — interface methods are implicitly public, and you can't narrow access.",
      },
      {
        q: "A class <code>C implements I</code> but does not implement every method of <code>I</code>. What must be true of <code>C</code>?",
        options: [
          "It must be declared <code>final</code>",
          "It must be declared <code>abstract</code>",
          "It must be declared <code>static</code>",
          "It must not have a constructor",
        ],
        answer: 1,
        why: "A concrete class must implement all inherited abstract methods. Incomplete classes stay abstract.",
      },
      {
        q: "Which is TRUE of interfaces before JDK 8?",
        options: [
          "They could contain static methods",
          "They could contain default method implementations",
          "They could only declare abstract methods and constants",
          "They could have instance variables",
        ],
        answer: 2,
        why: "Pre-JDK 8 interfaces had no method bodies — only abstract signatures and <code>public static final</code> constants.",
      },
      {
        q: "Which feature was added to interfaces in JDK 8?",
        options: [
          "Instance variables",
          "Constructors",
          "<code>default</code> and <code>static</code> methods",
          "Multiple inheritance of classes",
        ],
        answer: 2,
        why: "JDK 8 added <code>default</code> and <code>static</code> method bodies. JDK 9 later added <code>private</code> helpers.",
      },
      {
        q: "When a class implements two unrelated interfaces with the same default method and does NOT override it:",
        options: [
          "The first listed interface wins",
          "The second listed interface wins",
          "Compile error — ambiguous defaults",
          "Runtime exception on first invocation",
        ],
        answer: 2,
        why: "Rule 2 of default conflict resolution: unrelated interfaces = compile error unless the class overrides.",
      },
      {
        q: "To explicitly invoke a specific inherited interface default method, you write:",
        options: [
          "<code>super.methodName()</code>",
          "<code>this.super.methodName()</code>",
          "<code>InterfaceName.methodName()</code>",
          "<code>InterfaceName.super.methodName()</code>",
        ],
        answer: 3,
        why: "The dedicated syntax for calling a particular interface's default is <code>IfaceName.super.method()</code>.",
      },
      {
        q: "Given <code>interface Alpha</code> with a default <code>reset()</code> and <code>interface Beta extends Alpha</code> with its own default <code>reset()</code>, a class that implements both gets which <code>reset()</code>?",
        options: [
          "Alpha's reset",
          "Beta's reset",
          "Compile error",
          "Ambiguous — needs override",
        ],
        answer: 1,
        why: "Rule 3: subinterface wins when one interface extends another and both define the same default.",
      },
      {
        q: "How do you call a static interface method <code>sm()</code> declared in interface <code>I</code>?",
        options: [
          "<code>new I().sm()</code>",
          "<code>I.sm()</code>",
          "<code>sm()</code> (unqualified)",
          "Only via a class that implements <code>I</code>",
        ],
        answer: 1,
        why: "Static interface methods are called through the interface name and are not inherited.",
      },
      {
        q: "Are static interface methods inherited by implementing classes?",
        options: ["Yes, always", "Yes, if the class is in the same package", "No, never", "Only if declared <code>public</code>"],
        answer: 2,
        why: "Static interface methods stay on the declaring interface; no class or sub-interface inherits them.",
      },
      {
        q: "Private methods were added to interfaces in which JDK version?",
        options: ["JDK 7", "JDK 8", "JDK 9", "JDK 11"],
        answer: 2,
        why: "default + static = JDK 8; private interface methods = JDK 9.",
      },
      {
        q: "Given <code>interface A { int i = 10; } interface B { int i = 20; } class C implements A, B { }</code>, what compiles in <code>main</code>?",
        options: [
          "<code>System.out.println(i);</code>",
          "<code>System.out.println(A.i);</code>",
          "<code>System.out.println(this.i);</code>",
          "None of the above",
        ],
        answer: 1,
        why: "Bare <code>i</code> is ambiguous; <code>this.i</code> needs an instance field. <code>A.i</code> and <code>B.i</code> are unambiguous and compile.",
      },
      {
        q: "How many superclasses and how many interfaces can a single class have in Java?",
        options: [
          "One superclass, one interface",
          "One superclass, many interfaces",
          "Many superclasses, one interface",
          "Many superclasses, many interfaces",
        ],
        answer: 1,
        why: "Java supports single inheritance of classes but multiple inheritance of interfaces.",
      },
    ],

    short: [
      {
        q: "Define a Java package and explain the two roles it plays in a program.",
        model: "A Java <b>package</b> is a named container for classes. It plays two roles simultaneously. First, <b>naming</b>: each package provides a separate namespace, so two classes named <code>List</code> in different packages (e.g. <code>java.util.List</code> and <code>my.util.List</code>) can coexist without colliding. Second, <b>visibility control</b>: certain members — those declared with default access or inside a default-access class — are visible only from within the same package. A class can expose only a curated subset of its members to the wider program by combining access modifiers with package boundaries. Declaration is done with a <code>package</code> statement as the very first line of a source file; if omitted, classes land in the unnamed default package. Package names map directly to directories on disk, so <code>package a.b.c;</code> implies that the file lives under <code>a/b/c/</code>.",
      },
      {
        q: "Explain how the Java runtime locates packages at runtime and how you would compile and run a class <code>MyClass</code> declared in <code>package mypack;</code>.",
        model: "The Java runtime searches for classes in three places, in order. First, the <b>current working directory</b>: if the required package is a subdirectory of where you launched the JVM, it is found automatically. Second, any directory (or JAR) listed in the <b><code>CLASSPATH</code> environment variable</b>. Third, any path passed explicitly via the <b><code>-classpath</code></b> (or <code>-cp</code>) option to <code>java</code> or <code>javac</code> for that invocation, which overrides <code>CLASSPATH</code>. To compile and run a class <code>MyClass</code> declared in <code>package mypack;</code>, you would first place the file <code>MyClass.java</code> inside a folder called <code>mypack</code>. From the <i>parent</i> of that folder you compile with <code>javac mypack/MyClass.java</code> — note the slash, because that's a file path — and then run with <code>java mypack.MyClass</code> — note the dot, because that's a fully qualified class name. <code>java MyClass</code> on its own will not work: the launcher needs the package-qualified name to locate a class that is declared in a package.",
      },
      {
        q: "Give the access matrix for <code>public</code>, <code>protected</code>, default, and <code>private</code> members across the four caller categories, and explain the mental shortcut.",
        model: "Java recognises four categories of caller: same class; same-package subclass; same-package non-subclass; different-package subclass; different-package non-subclass. The matrix is as follows. <code>public</code> is visible to every caller. <code>protected</code> is visible to same-class, same-package subclasses, same-package non-subclasses, and different-package subclasses — but not to a different-package non-subclass. <b>Default</b> (no modifier) is visible to same-class and same-package callers (subclass or not), but invisible from any other package. <code>private</code> is visible only to the same class. The shortcut: public = everywhere; private = same class only; default = package-private; <code>protected</code> = package-private PLUS cross-package subclasses. In practical terms, <code>protected</code> and default differ only in whether subclasses outside the package can see the member.",
      },
      {
        q: "What does the <code>import</code> statement do, and why is it technically optional?",
        model: "The <code>import</code> statement makes classes from other packages visible to the current source file under their short name, so you can write <code>Date</code> rather than <code>java.util.Date</code> repeatedly. It has two forms: <code>import pkg.Class;</code> for a single class and <code>import pkg.*;</code> for every public class directly in that package (note: it does NOT recurse into sub-packages). <code>import</code> is <b>technically optional</b>: at every point in source where you use a class, you can substitute its <b>fully qualified name</b>, e.g. <code>class MyDate extends java.util.Date { }</code>, and the compiler accepts it without any imports. <code>import</code> is purely a convenience for readability. One package is special: <code>java.lang</code> is implicitly imported in every file, which is why <code>String</code>, <code>System</code>, <code>Math</code>, and <code>Object</code> work out of the box.",
      },
      {
        q: "Define an interface and state the implicit modifiers on its fields and on its methods.",
        model: "An <b>interface</b> in Java is declared with the <code>interface</code> keyword and specifies WHAT a class must do without saying HOW. A class commits to an interface via the <code>implements</code> clause and must supply bodies for every method the interface declares (unless the class is itself <code>abstract</code>). Interface members are subject to strong implicit modifiers: every <b>field</b> is implicitly <code>public static final</code>, must be initialised at declaration, and cannot be reassigned by implementing classes — effectively a shared constant. Every <b>abstract method</b> is implicitly <code>public abstract</code>; since JDK 8, interfaces can also contain concrete <code>default</code> methods (implicitly <code>public</code>) and <code>static</code> methods, and since JDK 9, <code>private</code> helper methods. Interfaces have no constructors, no instance state, and cannot be instantiated directly — you always go through an implementing class.",
      },
      {
        q: "Describe how a class implements an interface, including the rules on method access and the handling of partial implementations.",
        model: "A class implements an interface using the <code>implements</code> clause, optionally alongside an <code>extends</code> superclass: <code>class C extends S implements I1, I2 { }</code>. Multiple interfaces are separated by commas, and a class can implement any number of them, which is how Java provides multiple inheritance of type without multiple inheritance of implementation. Implementing methods must match the interface method signatures <b>exactly</b> and must be declared <code>public</code>, because interface methods are implicitly public and Java does not allow narrowing access when implementing or overriding. If a class declares <code>implements I</code> but does not provide bodies for every one of <code>I</code>'s abstract methods, the class itself must be declared <code>abstract</code>; otherwise compilation fails. A concrete subclass will eventually have to supply the remaining implementations. When two implemented interfaces declare the same method signature, a single body in the class satisfies both.",
      },
      {
        q: "Explain the motivation behind default methods in JDK 8 and state Java's three rules for resolving multi-interface default-method conflicts.",
        model: "Default methods (JDK 8) let an interface declare a method with a body, prefixed by the <code>default</code> keyword. Their motivation is twofold: <b>evolution</b> — allowing an interface to gain new methods without breaking every class that already implements it, since classes inherit the default body automatically — and <b>optional functionality</b> — giving implementers a reasonable fallback and freeing them from writing stub bodies when the feature is irrelevant. Because default methods reintroduce a limited form of multiple inheritance of implementation, Java codifies conflict resolution in three rules. <b>Rule 1 (class wins)</b>: if the class itself or a superclass declares the method, that implementation takes priority over any inherited interface default. <b>Rule 2 (unrelated interfaces clash = compile error)</b>: if a class implements two unrelated interfaces each providing a default for the same method, and the class does not override it, the compiler refuses to pick — the programmer must override to disambiguate. <b>Rule 3 (subinterface wins)</b>: if one interface extends another and both define the same default, the more derived interface's version takes precedence. To call a specific inherited default explicitly, use the dedicated syntax <code>InterfaceName.super.methodName()</code>.",
      },
      {
        q: "Compare static and private interface methods — when were they introduced, where can they be called, and are they inherited?",
        model: "Both kinds of methods were added as interfaces grew to support limited implementation: <b>static</b> interface methods arrived in JDK 8 alongside default methods; <b>private</b> interface methods arrived later in JDK 9. A <b>static</b> interface method has a body and is called through the interface name, e.g. <code>I.staticMethod()</code>. No instance of any implementing class is required; the method provides utility functionality directly tied to the interface's concept. Critically, static interface methods are <b>not inherited</b> — neither by classes that implement the interface nor by sub-interfaces. Attempting <code>impl.staticMethod()</code> or <code>SubIface.staticMethod()</code> fails to compile. A <b>private</b> interface method can only be called from within the same interface, by its default methods or by other private methods. It exists purely to let several default methods share a common helper without exposing that helper as part of the interface's public contract. Private methods are likewise not inherited. Together they keep interfaces focused on API specification while still permitting internal code reuse.",
      },
      {
        q: "Explain why bare references to an interface constant can be ambiguous when multiple interfaces are implemented, and show how to resolve the ambiguity.",
        model: "Interface variables are implicitly <code>public static final</code> constants, which means each interface has its own independent copy. If a class implements two interfaces that declare a constant with the same name, a bare reference is ambiguous. For example, with <code>interface A { int i = 10; } interface B { int i = 20; }</code> and <code>class C implements A, B</code>, the expression <code>System.out.println(i);</code> inside <code>C</code>'s code fails to compile — the compiler reports 'reference to i is ambiguous; both variable i in A and variable i in B match'. There are three ways to resolve the ambiguity. First, <b>qualify explicitly</b>: <code>System.out.println(A.i);</code> or <code>System.out.println(B.i);</code> unambiguously picks one interface's constant. Second, <b>introduce a class-level field</b>: if <code>C</code> declares its own <code>int i = 30;</code>, that field hides both interface constants within <code>C</code>'s own scope, and <code>this.i</code> reads 30, while <code>A.i</code> and <code>B.i</code> still read 10 and 20. Third, through an <b>upcast reference</b> (<code>A a = n;</code>, <code>B b = n;</code>), <code>a.i</code> reads <code>A.i</code> and <code>b.i</code> reads <code>B.i</code> — a reminder that field access in Java is bound by the reference's declared type, not the object's runtime type. The underlying lesson is the same: constants belong to the interface, not to implementers; qualify to disambiguate.",
      },
      {
        q: "Contrast interfaces and classes — their capabilities, modifiers, and role in supporting multiple inheritance.",
        model: "Classes and interfaces serve complementary roles. A <b>class</b> is instantiated with <code>new</code>, holds instance state in fields, defines constructors, and can provide method bodies. It extends at most one superclass. An <b>interface</b> is a pure type specification that cannot be instantiated; pre-JDK 8 it has no method bodies at all, and its variables are implicitly <code>public static final</code> — no instance state, no constructor, no mutable storage. Since JDK 8, interfaces can host <code>default</code> and <code>static</code> method bodies, and since JDK 9 also <code>private</code> helpers, but the constraint 'no instance state' remains — that is still the fundamental distinction. On modifiers, interface methods are implicitly <code>public</code>, so implementing methods must also be <code>public</code>; you cannot narrow access. Crucially, a class can implement <b>any number</b> of interfaces (and an interface can extend multiple interfaces), while a class extends only one class. That asymmetry makes interfaces Java's answer to multiple inheritance of <b>type</b>: a class can satisfy several role-contracts simultaneously even though it has a single parent in the class hierarchy. Default methods in JDK 8 brought a controlled form of multiple inheritance of <b>behaviour</b> as well, subject to the three conflict-resolution rules.",
      },
    ],

    past: [],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Packages",
      items: [
        "<code>package pkg;</code> FIRST statement",
        "Dir = package name, case sensitive",
        "<code>package a.b.c;</code> → <code>a/b/c/</code>",
        "Skip <code>package</code> → default unnamed pkg",
        "Runtime search: CWD → CLASSPATH → -cp",
        "Compile: <code>javac pkg/X.java</code>",
        "Run: <code>java pkg.X</code> (DOT not slash)",
      ],
    },
    {
      title: "Access cheatsheet",
      items: [
        "<code>public</code> → everywhere",
        "<code>protected</code> → pkg + any-pkg subclass",
        "default → same pkg only",
        "<code>private</code> → same class only",
        "Top-level class: only public or default",
        "public class ↔ filename must match",
      ],
    },
    {
      title: "<code>import</code>",
      items: [
        "Placement: after package, before class",
        "Convenience only — FQN always works",
        "<code>java.lang.*</code> implicitly imported",
        "<code>import pkg.*;</code> no recursion into sub-pkgs",
        "Wildcard clash = error ONLY on use",
      ],
    },
    {
      title: "Interface basics",
      items: [
        "<code>interface I { ... }</code>",
        "Fields: implicitly <code>public static final</code>",
        "Must be initialised at declaration",
        "Methods: implicitly <code>public</code> (+ abstract)",
        "Implement with <code>implements I1, I2</code>",
        "Implementing method must be <code>public</code>",
      ],
    },
    {
      title: "Implementation rules",
      items: [
        "Partial impl → class must be <code>abstract</code>",
        "Class can implement MANY interfaces",
        "Interface can extend MANY interfaces",
        "Same method in 2 interfaces = 1 body satisfies both",
        "Interface ref can hold any impl object",
      ],
    },
    {
      title: "Nested / shared constants",
      items: [
        "Nested in iface → public + static",
        "Nested in class → static, any access",
        "Access: <code>Outer.Nested</code>",
        "Constant-interface pattern works but poor style",
        "Prefer utility class + <code>static final</code> or <code>enum</code>",
      ],
    },
    {
      title: "Default methods (JDK 8)",
      items: [
        "<code>default return m() { ... }</code>",
        "Motivation: evolve API + optional functionality",
        "Still NO instance state on interfaces",
        "Rule 1: class > interface",
        "Rule 2: unrelated = compile error",
        "Rule 3: subinterface wins",
        "Call parent default: <code>I.super.m()</code>",
      ],
    },
    {
      title: "Static / private / constants",
      items: [
        "<code>static</code> iface method (JDK 8) via <code>I.m()</code>",
        "Static NOT inherited by class or sub-iface",
        "<code>private</code> iface method (JDK 9) helpers only",
        "Constant conflict: bare <code>i</code> = error",
        "Fix: qualify with <code>A.i</code> or <code>B.i</code>",
        "Class-level field hides iface constants in class",
      ],
    },
    {
      title: "JDK timeline",
      items: [
        "Pre-8: abstract methods + constants only",
        "JDK 8: default + static methods",
        "JDK 9: private methods",
        "Interfaces still stateless (no instance fields)",
      ],
    },
  ],
};

window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[12] = {
  n: 12,
  title: "Interfaces & Default Methods",
  subtitle: "Lab 12 · pairs with Chapter 9",
  pairsWith: 9,
  topicSummary: "<p>Lab 12 covers interfaces — Java's contract-based polymorphism mechanism. Interface fields are implicitly <code>public static final</code>; interface methods are implicitly <code>public abstract</code> (pre-Java 8). Java 8 added <code>default</code> and <code>static</code> methods; Java 9 added <code>private</code> helper methods. A class can implement multiple interfaces; an interface can extend multiple interfaces. The <strong>diamond problem</strong> with default methods requires explicit override resolution.</p>",

  files: [
    {
      id: "file-Lab12",
      filename: "Lab12.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab12/Lab12.java",
      language: "java",
      source: `package Lab12;
interface A {
    // {} //  error: initializers not allowed in interfaces
    // int i; //  error: = expected (must initialize)
    int i = 10;
    public static final int j = 20;
    void m();
    // void m2() {} // error: interface abstract methods cannot have body
    abstract void m2();
    // final void m5(); // error: modifier final not allowed
}

// class H implements A {} // error: H is not abstract; missing m()/m2()
abstract class H implements A {}
class K implements A {
    public void m() {}
    public void m2() {}
    void m4() {}
}

class Lab12 {
    public static void main(String[] args) {
        A a;
        // A a2 = new A(); // error: A is abstract; cannot be instantiated
        a = new K();
        a.m(); a.m2();
        // a.m4(); // error: cannot find symbol (not on A)
        IO.println(A.i+" "+A.j);
        K k = new K();
        IO.println(k.i+" "+k.j);
    }
}`,
      whatItDoes: "Implicit modifiers on interface members; classes implementing interfaces; access through interface reference loses class-only methods.",
      whyItMatters: "Cannot instantiate an interface; can reference one. Implementing class must provide <code>public</code> bodies for every abstract method.",
      walkthrough: "<p>Interface A's <code>int i = 10</code> is implicitly <code>public static final</code>. Initializer blocks (<code>{}</code>, <code>static {}</code>) are illegal. <code>final</code> on a method is illegal. K implements A, must override both abstracts as <code>public</code>. Through reference <code>a</code> typed as A, <code>m4()</code> is invisible. Constants accessible via <code>A.i</code> or instance <code>k.i</code>.</p>",
      expectedOutput: "10 20\n10 20"
    },
    {
      id: "file-Lab12-part2",
      filename: "Lab12_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab12/Lab12_part2.java",
      language: "java",
      source: `package Lab12;
interface A {
    void m();
    interface B { // implicitly public when nested in interface
        void m2();
    }
    // private interface G {} // error: illegal combination of modifiers
}

// final interface X {} // error: illegal combination

class R implements A {
    public void m() {}
}
// class T implements B {} // error: cannot find symbol — must qualify
class T implements A.B { public void m2() {}}

class C {
    private interface Y {} // OK in class
    public interface Z {}
}
// class D implements C.Y {} // error: Y has private access
class Q implements C.Z {}
public class Lab12_part2 {
    public static void main(String[] args) {
        A a = new R(); a.m();
        C.Z z = new Q();
    }
}`,
      whatItDoes: "Nested interfaces: implicitly public when nested in another interface; can be private/public when nested in a class.",
      whyItMatters: "Use qualified name <code>Outer.Nested</code> to implement. Privacy rules differ by enclosing type.",
      walkthrough: "<p>Inside an interface, all nested types are <code>public</code> implicitly — <code>private</code> there is illegal. Inside a class, <code>private interface Y {}</code> is fine (and unreachable from outside). Implementing nested interface uses qualified syntax: <code>implements A.B</code>.</p>",
      expectedOutput: "(no output)"
    },
    {
      id: "file-Lab12-part3",
      filename: "Lab12_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab12/Lab12_part3.java",
      language: "java",
      source: `package Lab12;
interface A { void m();
    interface R { void m(); }
}
interface B { void m2(); }
interface C { void m(); }

class W implements A, B, C, A.R {
    public void m() { IO.println("m()");}
    public void m2() {IO.println("m2()");}
}

interface D extends A { void m3(); }
class X implements D {
    public void m() { IO.println("m()");}
    public void m3() { IO.println("m3()");}
}

interface E extends B, C { void m3();}
class Y implements E {
    public void m() {}
    public void m2() {}
    public void m3() {}
}

public class Lab12_part3 {
    public static void main(String[] args) {
        A a = new W(); a.m();
        C c = new W(); c.m();
        A.R r = new W(); r.m();
    }
}`,
      whatItDoes: "Multiple-interface implementation, interface extension (single and multiple), and how identical method signatures across interfaces collapse to one implementation slot.",
      whyItMatters: "Java's method resolution is signature-based. Same signature across multiple interfaces = one implementation satisfies all.",
      walkthrough: "<p>W implements four interfaces (A, B, C, A.R). Three of them declare <code>m()</code> with the same signature, so a single <code>public void m()</code> in W satisfies all three. Through any of those reference types, <code>m()</code> dispatches to the same body.</p>",
      expectedOutput: "m()\nm()\nm()"
    },
    {
      id: "file-Lab12-part4",
      filename: "Lab12_part4.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab12/Lab12_part4.java",
      language: "java",
      source: `package Lab12;
interface A {
    // default void m(); // error: default method must have a body
    default void m() {}
}
interface B { default void m() {} }
// class W implements A, B {} // error: types A and B are incompatible
class W implements A, B {
    public void m() {}
}

public class Lab12_part4 {
    public static void main(String[] args) {
    }
}`,
      whatItDoes: "Default methods in interfaces (Java 8+). Diamond problem: when two interfaces provide the same default method, implementing both forces the class to override.",
      whyItMatters: "Defaults break the 'no concrete code in interfaces' rule from earlier Java. Conflict resolution becomes the implementer's responsibility.",
      walkthrough: "<p><code>default void m() {}</code> needs a body — the keyword exists to provide concrete code. Two interfaces with same-signature default methods → 'incompatible types' unless the class overrides. Inside the override you can invoke either parent default via <code>A.super.m()</code> or <code>B.super.m()</code>.</p>",
      expectedOutput: "(no output)"
    }
  ],

  edgeCases: [
    { fact: "Interface fields are always <code>public static final</code>.", explain: "<p>Must be initialized at declaration. No instance fields possible.</p>", link: "file-Lab12" },
    { fact: "Interface methods (pre-Java 8) are implicitly <code>public abstract</code>.", explain: "<p>Implementers must use <code>public</code> — cannot reduce visibility.</p>", link: "file-Lab12" },
    { fact: "Initializer blocks (instance and static) are illegal in interfaces.", explain: "<p>Fields must initialize at declaration only.</p>", link: "file-Lab12" },
    { fact: "<code>final</code> on interface methods is illegal.", explain: "<p>Interfaces exist to be overridden; <code>final</code> defeats that.</p>", link: "file-Lab12" },
    { fact: "Cannot instantiate an interface, but can reference one.", explain: "<p><code>new MyInterface() { ... }</code> is anonymous-implementation, not raw interface instantiation.</p>", link: "file-Lab12" },
    { fact: "Nested interfaces in interfaces are implicitly <code>public</code>.", explain: "<p><code>private interface</code> inside an interface is rejected. In classes, both <code>private</code> and <code>public</code> nested interfaces are legal.</p>", link: "file-Lab12-part2" },
    { fact: "Interface can <code>extends</code> multiple interfaces.", explain: "<p>True multiple inheritance of contract; classes are restricted to single <code>extends</code>.</p>", link: "file-Lab12-part3" },
    { fact: "Identical signatures across multiple interfaces merge into one slot.", explain: "<p>One <code>public void m() {}</code> body in the class satisfies every interface that declares <code>m()</code>.</p>", link: "file-Lab12-part3" },
    { fact: "Diamond default conflict: compile error unless class overrides.", explain: "<p>Two interfaces with same-signature defaults → 'types incompatible'. Override and optionally call <code>A.super.m()</code> to delegate.</p>", link: "file-Lab12-part4" },
    { fact: "Class-method beats interface-default in resolution.", explain: "<p>If a class extends another class AND implements an interface with the same default method, the class method wins.</p>", link: "file-Lab12-part4" },
    { fact: "Static interface methods are not inherited.", explain: "<p>Call as <code>InterfaceName.method()</code>; sub-interfaces don't see them.</p>", link: "file-Lab12" },
    { fact: "<code>@FunctionalInterface</code> enforces single abstract method.", explain: "<p>Optional but useful for lambda-target validation.</p>", link: "file-Lab12-part4" }
  ],

  commonMistakes: [
    { wrong: "Trying to initialize interface field in a constructor", correct: "Initialize at declaration: <code>int i = 10;</code>", why: "<p>Interface fields are static; constructors are instance.</p>" },
    { wrong: "Override interface method without <code>public</code>", correct: "<code>public void m()</code>", why: "<p>Cannot reduce visibility of an inherited method.</p>" },
    { wrong: "<code>new MyInterface()</code> directly", correct: "Use a concrete class or anonymous implementation", why: "<p>Interfaces are abstract.</p>" },
    { wrong: "Assuming default conflict resolves automatically", correct: "Override <code>m()</code> in the implementing class", why: "<p>Java requires the implementer to disambiguate.</p>" },
    { wrong: "Confusing <code>extends</code> (between classes/interfaces) with <code>implements</code>", correct: "Class <code>extends</code> class, class <code>implements</code> interface, interface <code>extends</code> interface", why: "<p>Different keywords for different relationships.</p>" },
    { wrong: "Calling static interface method via instance", correct: "<code>InterfaceName.method()</code>", why: "<p>Static methods belong to the interface, not instances; not inherited.</p>" },
    { wrong: "Uninitialized interface field", correct: "Always initialize: <code>int i = 0;</code>", why: "<p>Interface fields must be assigned at declaration.</p>" },
    { wrong: "<code>private interface B</code> nested in another interface", correct: "Remove <code>private</code> or nest in a class", why: "<p>Interfaces nested in interfaces are implicitly public.</p>" }
  ]
};

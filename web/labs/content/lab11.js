window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[11] = {
  n: 11,
  title: "Abstract, Final & Object Contract",
  subtitle: "Lab 11 · pairs with Chapter 8",
  pairsWith: 8,
  topicSummary: "<p>Lab 11 covers class-shape vocabulary beyond plain inheritance: <code>abstract</code> classes/methods that demand subclassing, <code>final</code> classes/methods that forbid it, the Object contract (<code>toString</code>, <code>equals</code>, <code>hashCode</code>, <code>instanceof</code>), anonymous subclasses, and package visibility (<code>public</code> vs default access).</p>",

  files: [
    {
      id: "file-Lab11",
      filename: "Lab11.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab11/Lab11.java",
      language: "java",
      source: `abstract class A {
    // abstract void m() {} // error: abstract methods cannot have a body
    abstract void m();
    abstract void m2();
}
// class B extends A {} // error: B is not abstract and does not override m()
class B extends A {
    void m(int a) {}
    void m() {}
    void m2() {}
}
abstract class C extends A {}

class X {int i;} class Y extends X {int j,i;}
class Z extends Y { int i, j;
    Z() { super.j=10;  i=10; super.i=10;
        // super.super.i=10; // error: <identifier> expected
    }
}

public class Lab11 {
    public static void main(String[] args) {
        // new A(); // error: A is abstract; cannot be instantiated
    }
}`,
      whatItDoes: "Abstract classes and abstract methods, the must-override rule, abstract subclasses, and field hiding through 3-level inheritance.",
      whyItMatters: "Abstract is the contract enforcement mechanism for incomplete classes. Concrete subclasses must implement every abstract method.",
      walkthrough: "<p><code>abstract class A</code> declares <code>m()</code>, <code>m2()</code> with no body (use <code>;</code>). Body on an abstract method is a compile error.</p><p><code>class B extends A</code> must implement BOTH <code>m()</code> and <code>m2()</code>; just <code>void m()</code> alone is insufficient.</p><p><code>abstract class C extends A {}</code> is fine — C remains incomplete.</p><p><code>super.super.i</code> is illegal — Java doesn't allow chained super.</p>",
      expectedOutput: "(no output — main is empty)"
    },
    {
      id: "file-Lab11-part2",
      filename: "Lab11_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab11/Lab11_part2.java",
      language: "java",
      source: `// final abstract class Q {} // error: illegal combination of modifiers
final class A {}
// class B extends A {} // error: cannot inherit from final A
class C { final void m(){}}
// class D extends C { void m() {} } //  error: cannot override final m()
// class E {final void m();} //  error: missing method body, or declare abstract

class P { int i = 10; }
class Q extends P { int j = 20; Q() {i=40;} }
class R extends Q { int k = 30; R() {i=50; j=60;} }

public class Lab11_part2 {
    static P m(int n) {
        switch (n) {
            case 0: return new P();
            case 1: return new Q();
            default: return new R();
        }
    }
    public static void main(String[] args) {
        var a = m(0); IO.println(a.i);
        var b = m(1); IO.println(b.i);
        var c = m(2); IO.println(c.i);
        IO.println(a.getClass().getName());
        IO.println(b.getClass().getName());
        IO.println(c.getClass().getName());
    }
}`,
      whatItDoes: "Final classes and final methods (no extension/override), factory pattern returning polymorphic <code>P</code> reference, and runtime class identification.",
      whyItMatters: "<code>final abstract</code> is contradictory. Factory methods are polymorphic — caller sees the parent type, but the actual subtype is preserved (<code>getClass()</code>).",
      walkthrough: "<p><code>final class A</code> can't be extended. <code>final void m()</code> can't be overridden. <code>final void m();</code> without body is illegal — final means complete.</p><p>The factory <code>m(n)</code> returns P, Q, or R polymorphically. <code>var</code> infers the static type as P (declared return), but <code>getClass()</code> reveals the concrete class.</p>",
      expectedOutput: "10\n40\n50\nP\nQ\nR"
    },
    {
      id: "file-Lab11-part3",
      filename: "Lab11_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab11/Lab11_part3.java",
      language: "java",
      source: `class A {} class B { public String toString() { return "This is B";}
}
class P {} class Q extends P {}
public class Lab11_part3 {
    public static void main(String[] args) {
        A a = new A(); B b = new B();
        IO.println(a);
        IO.println(a.toString());
        IO.println(b.toString());
        Object o = b; IO.println(o.toString());
        IO.println(a.hashCode()); IO.println(b.hashCode());
        IO.println(a.equals(b)); A a2 = a;
        IO.println(a.equals(a2)); A a3  = new A();
        IO.println(a.equals(a3));
        // A a4  = a.clone(); //error: clone() has protected access in Object
        P p = new P(); Q q = new Q();
        IO.println(p instanceof P);
        // IO.println(p instanceof A); //  error: incompatible types
        IO.println(q instanceof P);
        IO.println(q instanceof Object);
    }
}`,
      whatItDoes: "The Object contract: default <code>toString</code>, overriding it, default <code>equals</code> as reference identity, <code>hashCode</code>, and <code>instanceof</code>.",
      whyItMatters: "Override <code>equals</code> AND <code>hashCode</code> together. <code>instanceof</code> checks are compile-checked against type hierarchy — unrelated types fail at compile.",
      walkthrough: "<p>A inherits default <code>toString</code> → <code>ClassName@hex</code>. B overrides → returns <code>\"This is B\"</code>. Default <code>equals</code> is reference equality: <code>a.equals(a2)</code> true (same ref), <code>a.equals(a3)</code> false (different objects).</p><p><code>instanceof</code> with unrelated types is a compile error, not runtime false. <code>q instanceof P</code> is true (Q is-a P).</p>",
      expectedOutput: "(reference-formatted toString)\n(same)\nThis is B\nThis is B\n(hashCode int)\n(hashCode int)\nfalse\ntrue\nfalse\ntrue\ntrue\ntrue"
    },
    {
      id: "file-Lab11-part4",
      filename: "Lab11_part4.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab11/Lab11_part4.java",
      language: "java",
      source: `abstract class A { abstract void m();}
class B {
    B() {
        A a = new A() { void m() {IO.println("AnnoA.m()");}};
        a.m();
        A a2 = new A() {
            void m() {IO.println("AnnoA.m_DIFF()");}
            void m2() {IO.println("AnnoA.m2()");}
        };
        a2.m();
        // a2.m2(); // error: not visible through type A
    }
}

public class Lab11_part4 {
    public static void main(String[] args) {
        new B();
    }
}`,
      whatItDoes: "Anonymous subclass syntax. <code>new A() { ... }</code> creates an inline subclass instance. Extra methods exist on the anonymous class but are invisible through the parent reference.",
      whyItMatters: "Common pattern for one-off implementations. Methods added in the anonymous body can only be called via the anonymous type — usually unreachable from outside.",
      walkthrough: "<p>Two anonymous subclasses of A inside B's constructor. The second adds <code>m2()</code>, but <code>a2.m2()</code> fails because <code>a2</code> is typed as A.</p>",
      expectedOutput: "AnnoA.m()\nAnnoA.m_DIFF()"
    },
    {
      id: "file-p1-A",
      filename: "p1/A.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab11/p1/A.java",
      language: "java",
      source: `package p1;
public class A {
    public static void m() { IO.println("A.m()");}
    static void m2() { IO.println("A.m2()");}
    public static void main(String[] args) {
        IO.println("From p1.A.main()");
    }
}`,
      whatItDoes: "Public class in package <code>p1</code> with one public static method (visible cross-package) and one default-access static method (visible only within p1).",
      whyItMatters: "Demonstrates the access-modifier boundary at package edges.",
      walkthrough: "<p><code>m()</code> is <code>public</code> — callable from any package. <code>m2()</code> has default access — only visible within p1.</p>",
      expectedOutput: "From p1.A.main()"
    },
    {
      id: "file-p1-C",
      filename: "p1/C.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab11/p1/C.java",
      language: "java",
      source: `package p1;

public class C {
    public static void main(String[] args) {
        A.m2();
    }
}`,
      whatItDoes: "Same-package class calls A's package-private <code>m2()</code> — succeeds because both live in <code>p1</code>.",
      whyItMatters: "Confirms package-private access within a package.",
      walkthrough: "<p>No <code>import</code> needed — same-package classes are visible by simple name.</p>",
      expectedOutput: "A.m2()"
    },
    {
      id: "file-p2-B",
      filename: "p2/B.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab11/p2/B.java",
      language: "java",
      source: `package p2;
import p1.A;

public class B {
    public static void main(String[] args) {
        A.m();
    }
}`,
      whatItDoes: "Different-package class imports <code>p1.A</code> and calls its public <code>m()</code>. Calling <code>A.m2()</code> from here would fail (package-private).",
      whyItMatters: "Cross-package access requires <code>import</code> AND <code>public</code>.",
      walkthrough: "<p>Without <code>import p1.A;</code>, the simple name <code>A</code> wouldn't resolve. Even with import, only <code>public</code> members are reachable.</p>",
      expectedOutput: "A.m()"
    }
  ],

  edgeCases: [
    { fact: "Abstract methods have no body; end with <code>;</code>.", explain: "<p><code>abstract void m() {}</code> is an error. Abstract is 'must be overridden'; body would be a contradiction.</p>", link: "file-Lab11" },
    { fact: "Concrete subclass MUST implement every abstract method.", explain: "<p>Otherwise the subclass must itself be declared <code>abstract</code>. Adding an unrelated overload is not enough.</p>", link: "file-Lab11" },
    { fact: "Abstract classes can have constructors, fields, concrete methods.", explain: "<p>Only the abstract methods need overriding. Constructors are invoked via <code>super()</code> from concrete subclasses.</p>", link: "file-Lab11" },
    { fact: "<code>final class</code> blocks extension; <code>final method</code> blocks override.", explain: "<p><code>final abstract</code> is contradictory and illegal.</p>", link: "file-Lab11-part2" },
    { fact: "Default <code>toString()</code> = <code>ClassName@hexHashCode</code>.", explain: "<p>Override to provide a meaningful representation.</p>", link: "file-Lab11-part3" },
    { fact: "Default <code>equals()</code> is reference identity (<code>==</code>).", explain: "<p>Override for value equality. Always pair with <code>hashCode</code>.</p>", link: "file-Lab11-part3" },
    { fact: "<code>hashCode</code> contract: equal objects → equal hashes.", explain: "<p>Reverse not required. Violating breaks <code>HashMap</code>/<code>HashSet</code>.</p>", link: "file-Lab11-part3" },
    { fact: "<code>null instanceof X</code> is always false (no NPE).", explain: "<p>Safe to use <code>instanceof</code> as a null guard implicitly.</p>", link: "file-Lab11-part3" },
    { fact: "<code>instanceof</code> with unrelated types fails at compile time.", explain: "<p><code>p instanceof A</code> where P and A share no hierarchy is rejected outright.</p>", link: "file-Lab11-part3" },
    { fact: "Anonymous subclass syntax: <code>new Foo() { ... }</code>.", explain: "<p>Captures effectively-final locals. Extra members on the anonymous class are unreachable through the parent reference.</p>", link: "file-Lab11-part4" },
    { fact: "<code>package</code> must be the first non-comment line.", explain: "<p>One package per file. Public class name must match file name.</p>", link: "file-p1-A" },
    { fact: "Default access = package-private.", explain: "<p>Visible only within the same package. Cross-package use requires <code>public</code> (or <code>protected</code> through inheritance).</p>", link: "file-p2-B" }
  ],

  commonMistakes: [
    { wrong: "<code>new AbstractClass()</code>", correct: "Subclass it (concrete) or use anonymous <code>new AbstractClass() { ... }</code>", why: "<p>Abstract classes can't be instantiated directly.</p>" },
    { wrong: "Override <code>equals</code> without <code>hashCode</code>", correct: "Override both together", why: "<p>HashMap/HashSet rely on the hashCode contract; mismatches break lookups.</p>" },
    { wrong: "<code>boolean equals(MyClass o)</code> instead of <code>(Object)</code>", correct: "<code>public boolean equals(Object o)</code>", why: "<p>Specific-type signature is overload, not override. Polymorphic dispatch still calls <code>equals(Object)</code>.</p>" },
    { wrong: "Assuming <code>null instanceof X</code> throws NPE", correct: "It returns false safely", why: "<p>Designed as a null-safe check.</p>" },
    { wrong: "Cross-package use without <code>import</code>", correct: "Add <code>import p1.A;</code>", why: "<p>Simple name only resolves within the same package or via import.</p>" },
    { wrong: "Confusing <code>final</code> on class vs method", correct: "Class <code>final</code> blocks inheritance; method <code>final</code> blocks override", why: "<p>Different scopes; not interchangeable.</p>" },
    { wrong: "<code>abstract int x;</code> on a field", correct: "<code>abstract</code> only applies to classes/methods", why: "<p>No notion of abstract field; fields must be concrete.</p>" },
    { wrong: "Assuming package-private members cross packages", correct: "Mark <code>public</code> for cross-package access", why: "<p>Default access strictly limits to the declaring package.</p>" }
  ]
};

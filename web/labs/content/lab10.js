window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[10] = {
  n: 10,
  title: "Inheritance & Polymorphism",
  subtitle: "Lab 10 · pairs with Chapter 8",
  pairsWith: 8,
  topicSummary: "<p>Lab 10 covers the foundations of inheritance: <code>extends</code>, upcasting (automatic, always safe), downcasting (explicit, may throw <code>ClassCastException</code>), the critical reference-type-vs-object-type distinction, field hiding (compile-time, by reference type) versus method overriding (runtime, by object type), <code>super.field</code> / <code>super.method()</code>, and the constructor chain that begins with an implicit <code>super()</code>.</p>",

  files: [
    {
      id: "file-Lab10",
      filename: "Lab10.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab10/Lab10.java",
      language: "java",
      source: `class A {int i = 10;}
class B extends A {int j = 20;}
class C {}
public class Lab10 {
    public static void main(String[] args) {
        IO.println("Main Starts");
        A a = new A();
        B b = new B();
        // a = new C(); // error: incompatible types
        A a2 = new B();
        // B b2 = new A(); // error: incompatible types
        IO.println(a.i+" "+b.i+" "+a2.i);
        IO.println(b.j);
        // IO.println(a2.j);  // error: cannot find symbol (j is on B, not A)
        B b2 = (B)a2;
        IO.println(b2.j);
        // B b3 = (B)a; // ClassCastException at runtime
        C c = new C();
        // B b4 = (B)c; // error: incompatible types: C cannot be converted to B
    }
}`,
      whatItDoes: "Demonstrates upcasting (automatic) and downcasting (explicit), safe vs unsafe casts, ClassCastException, and compile-time vs runtime type checking.",
      whyItMatters: "Polymorphic Java code revolves around upcasting and downcasting. Knowing when each is safe is critical.",
      walkthrough: "<p><code>A a2 = new B();</code> — upcast, automatic. Reference type is A but object is B. <code>a2.i</code> sees A's <code>i</code> (10) due to compile-time field resolution by reference type.</p><p><code>B b2 = (B)a2;</code> — safe downcast, since <code>a2</code> actually points to a B. <code>(B)a</code> would compile but throw ClassCastException at runtime. <code>(B)c</code> doesn't even compile (unrelated types).</p>",
      expectedOutput: "Main Starts\n10 20 10\n20\n20"
    },
    {
      id: "file-Lab10-part2",
      filename: "Lab10_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab10/Lab10_part2.java",
      language: "java",
      source: `class A {int i = 10;
    {i++;}
}
class B extends A {int j = 20; int i = 30;
    {i++; super.i++;}
}

class Lab10_part2 {
    public static void main(String[] args) {
        A a = new A();
        B b = new B();
        A a2 = new B();
        IO.println(a.i+" "+b.i+" "+a2.i);
    }
}`,
      whatItDoes: "Field hiding: B redeclares <code>int i</code>, hiding A's <code>i</code>. Both fields coexist on a B object; reference type picks which you see.",
      whyItMatters: "Field hiding is NOT polymorphic. Many bugs come from expecting field access to dispatch like methods do.",
      walkthrough: "<p><code>A a = new A();</code> → A's instance block runs <code>i++</code> → <code>a.i = 11</code>.</p><p><code>B b = new B();</code> → A's init runs first (i=10 then i++ = 11), then B's field <code>int i = 30</code>, then B's instance block: <code>i++</code> → B.i = 31, <code>super.i++</code> → A.i = 12.</p><p><code>A a2 = new B();</code> — same as above; A.i = 12, B.i = 31 on this object. <code>a2.i</code> sees A's slice → 12.</p>",
      expectedOutput: "11 31 12"
    },
    {
      id: "file-Lab10-part3",
      filename: "Lab10_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab10/Lab10_part3.java",
      language: "java",
      source: `class A {
    A() {IO.println("A()");}
    {IO.println("B1");}
}
class B extends A { int j = 20;
    {IO.println("B2");}
    B() {
        int k = 100; k++;
        IO.println("Before Super");
        // j++; // error: cannot reference j before supertype constructor has been called
        super();
        IO.println("B()");
    }
}
class C extends B {
    C() {IO.println("C()");}
}
public class Lab10_part3 {
    public static void main(String[] args) {
        IO.println("Main Start");
        new C();
    }
}`,
      whatItDoes: "Constructor chain: implicit <code>super()</code> as first statement; ancestor inits run before descendant body. Pre-super local statements allowed (JDK 22+).",
      whyItMatters: "Understanding the chain is essential to avoid 'cannot reference X before supertype constructor' errors and to know when fields are valid.",
      walkthrough: "<p><code>new C()</code> chains C → B → A. C's body implicitly calls <code>super()</code> (B). B does pre-super local stuff (legal), prints 'Before Super', then explicit <code>super()</code> → A. A's instance block runs (B1), A's body runs (A()). Back to B: instance block runs (B2), then B's body continues (B()). Back to C: body runs (C()).</p>",
      expectedOutput: "Main Start\nB1\nA()\nB2\nBefore Super\nB()\nC()"
    },
    {
      id: "file-Lab10-part4",
      filename: "Lab10_part4.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab10/Lab10_part4.java",
      language: "java",
      source: `class A { int i = 10;
    void m() {IO.println("A.m:"+i);}
    void m(String s) {
        IO.println("A.m(s)");}
}
class B extends A { int j = 20; int i = 30;
    void m(int k) {IO.println("B.m(k):"+i);}
    void m() { int i = 50;
        IO.println("B.m():"+i);
        IO.println("B.m():"+super.i);
        IO.println("B.m():"+this.i);
    }
}
public class Lab10_part4 {
    public static void main(String[] args) {
        A a2 = new B(); a2.m();
    }
}`,
      whatItDoes: "Method overriding (B's <code>m()</code> replaces A's), method overloading (B adds <code>m(int)</code>), field hiding, local variable shadowing, and disambiguating with <code>super.field</code>/<code>this.field</code>.",
      whyItMatters: "Methods dispatch by object type (polymorphic); fields and locals do not. Disambiguation rules: local > <code>this</code> > <code>super</code>.",
      walkthrough: "<p><code>A a2 = new B(); a2.m();</code> — virtual dispatch picks B's <code>m()</code>. Inside it: local <code>int i = 50</code>, <code>super.i</code> reaches A's hidden 10, <code>this.i</code> reaches B's 30.</p>",
      expectedOutput: "B.m():50\nB.m():10\nB.m():30"
    }
  ],

  edgeCases: [
    { fact: "Upcast is automatic and always safe.", explain: "<p><code>Parent p = new Child();</code> compiles and runs — Child is-a Parent. Through the Parent reference you can only access Parent's members.</p>", link: "file-Lab10" },
    { fact: "Downcast needs explicit cast and may throw <code>ClassCastException</code>.", explain: "<p><code>Child c = (Child) p;</code>. Use <code>instanceof</code> to guard. Java 16+ supports <code>if (p instanceof Child c) { ... }</code>.</p>", link: "file-Lab10" },
    { fact: "Field access is compile-time by reference type; method calls are runtime by object type.", explain: "<p>Fields are NOT polymorphic. <code>p.field</code> sees Parent's value even when the object is a Child.</p>", link: "file-Lab10-part2" },
    { fact: "Field hiding leaves both fields in memory.", explain: "<p>A B object has both A's <code>i</code> and B's <code>i</code>. <code>super.i</code> reaches the parent slot.</p>", link: "file-Lab10-part2" },
    { fact: "Constructors implicitly start with <code>super()</code> unless you call <code>super(args)</code> or <code>this(...)</code>.", explain: "<p>If parent has no no-arg ctor, you MUST call <code>super(args)</code> explicitly.</p>", link: "file-Lab10-part3" },
    { fact: "Pre-super statements (JDK 22+) limited to non-<code>this</code>-touching code.", explain: "<p>Local variable declarations and prints are OK before <code>super()</code>; reading instance fields is not.</p>", link: "file-Lab10-part3" },
    { fact: "Method overriding is polymorphic; method overloading is not.", explain: "<p>Override = same signature, runtime dispatch. Overload = different signatures, compile-time selection.</p>", link: "file-Lab10-part4" },
    { fact: "<code>super.method()</code> calls the immediate parent's version.", explain: "<p>Bypasses dynamic dispatch for the immediate ancestor. <code>super.super</code> is illegal.</p>", link: "file-Lab10-part4" },
    { fact: "Casting between unrelated types fails at compile time.", explain: "<p>If types share no inheritance link, the compiler rejects immediately — no runtime ClassCastException involved.</p>", link: "file-Lab10" },
    { fact: "Java has single-class inheritance only.", explain: "<p><code>class X extends A, B {}</code> is illegal. Multiple interface implementation is allowed.</p>", link: "file-Lab10-part3" }
  ],

  commonMistakes: [
    { wrong: "Expecting <code>p.field</code> to dispatch to Child's value", correct: "Use a method getter; methods dispatch, fields don't", why: "<p>Field resolution is compile-time by reference type. Bug-prone if your mental model assumes polymorphism.</p>" },
    { wrong: "<code>Child c = p;</code> without cast", correct: "<code>Child c = (Child) p;</code>, ideally guarded with <code>instanceof</code>", why: "<p>Implicit downcast is rejected; cast signals you accept runtime risk.</p>" },
    { wrong: "Touching instance fields before <code>super()</code> in a ctor", correct: "Move post-<code>super()</code>; or assign locals before", why: "<p>Parent fields aren't initialized yet; access is forbidden.</p>" },
    { wrong: "Omitting <code>super(args)</code> when parent has no no-arg ctor", correct: "Explicit <code>super(...)</code> as first statement", why: "<p>Compiler refuses to insert <code>super()</code> when none exists.</p>" },
    { wrong: "Confusing local <code>i</code>, <code>this.i</code>, <code>super.i</code>", correct: "Use the prefix that matches your intent; avoid shadowing where possible", why: "<p>Resolution priority: local > this > super. Shadowing leads to silent bugs.</p>" },
    { wrong: "<code>a2.super.m()</code> outside the class body", correct: "<code>super</code> is valid only inside the class's own methods/ctors", why: "<p>It's a keyword for the implicit parent context, not a path.</p>" },
    { wrong: "Mistaking <code>final</code> class for abstract class", correct: "<code>final</code> blocks subclassing; <code>abstract</code> mandates it", why: "<p>Opposite intents. <code>abstract final</code> is illegal.</p>" }
  ]
};

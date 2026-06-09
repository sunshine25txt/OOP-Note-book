window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[9] = {
  n: 9,
  title: "Static, Nested Classes & Varargs",
  subtitle: "Lab 09 · pairs with Chapter 7",
  pairsWith: 7,
  topicSummary: "<p>Lab 09 covers static initializer blocks (run once on class loading in source order, not per object), the static-vs-instance context boundary (static code can't see <code>this</code> or instance members), varargs (<code>T...</code> is sugar for <code>T[]</code>) plus the overload-ambiguity traps with empty varargs, and the difference between non-static inner classes (require an enclosing instance, instantiated as <code>outer.new Inner()</code>) and static nested classes (independent, instantiated as <code>new Outer.Nested()</code>).</p>",

  files: [
    {
      id: "file-Lab09",
      filename: "Lab09.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab09/Lab09.java",
      language: "java",
      source: `package Lab09;
class A { static int i = 10;
    static { IO.println("A:Static Block B1.");}
    { IO.println("A:Normal Block B2.");}
    static { IO.println("A:Static Block B3.");}
    static void m() {
        IO.println("A:static m()");
    }
}

class Lab09 {
    static {IO.println("Lab09:Static Block.");}
    public static void main(String[] args) {
        IO.println("Main starts");
        // A a = new A(); new A();
        // IO.println("A.i="+A.i);
        // A.m();
        IO.println("Main ends");
    }
}`,
      whatItDoes: "Demonstrates static initializer blocks firing once on class loading, in source order, independent of object creation.",
      whyItMatters: "Static blocks run on class load (first active use), not on <code>new</code>. Multiple static blocks run in source order. Just declaring class A doesn't load it — only active use does.",
      walkthrough: "<p>When <code>Lab09</code> is loaded, its static block prints <code>Lab09:Static Block.</code> first. Then <code>main</code> runs. Class <code>A</code> is never actively used (everything commented), so its static blocks B1/B3 never fire and instance block B2 never fires either.</p>",
      expectedOutput: "Lab09:Static Block.\nMain starts\nMain ends"
    },
    {
      id: "file-Lab09-part2",
      filename: "Lab09_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab09/Lab09_part2.java",
      language: "java",
      source: `package Lab09;
class A {
    static { i = 30; } // forward reference (write OK)
    // static { i++; } // error: illegal forward reference (read)
    { i = 30; } // not a forward reference
    // static {k=20;} //error: cannot find symbol
    static int i = 10;
    int j = 20;
    // static { j++; } //error: non-static variable j cannot be referenced from a static context
    void m() { IO.println("m():"+i); }
    static void m2() {
        // IO.println("m2():"+j); // error: non-static from static context
        IO.println("m2():"+i);
        // m(); // error: non-static method from static context
    }
}
public class Lab09_part2 {
    public static void main(String[] args) {
        A.m2();
        A a = new A(); a.m();
    }
}`,
      whatItDoes: "Forward-reference rules in static blocks; the asymmetry between static and instance contexts; what each can access.",
      whyItMatters: "Knowing the write-only forward-reference rule and the static-cannot-touch-instance rule prevents a class of compile errors and makes class-init order predictable.",
      walkthrough: "<p>Line 3: static block writes <code>i = 30</code> (forward write OK to a not-yet-declared field). Line 4 commented (<code>i++</code>) is illegal forward read. After class load: line 3 sets <code>i=30</code>, then line 7's initializer overwrites <code>i=10</code>.</p><p><code>A.m2()</code> triggers class load: m2 prints <code>m2():10</code>. Then <code>new A()</code> runs the instance block (sets <code>i=30</code>) then <code>j=20</code>. <code>a.m()</code> prints <code>m():30</code>.</p>",
      expectedOutput: "m2():10\nm():30"
    },
    {
      id: "file-Lab09-part3",
      filename: "Lab09_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab09/Lab09_part3.java",
      language: "java",
      source: `package Lab09;
public class Lab09_part3 {
    static void m(int...n) {
        IO.println(n.length);
        for (int i : n) {
            IO.println(i);
        }
    }
    static void m2(String...s) {
        IO.println("m2()");
    }
    static void m(String s, int...n) {
        IO.println("m(s,n)");
    }
    static void m(int n, int...m) {
        IO.println("m(n, m)");
    }
    static void m(boolean...b){
        IO.println("m(b)");
    }
    // static void m(String...s, int...n){} //error: varargs parameter must be the last parameter
    public static void main(String[] args) {
        m("A");
        // m(1); //error: reference to m is ambiguous
        // m(); // error: reference to m is ambiguous
        m(true);
    }
}`,
      whatItDoes: "Varargs syntax (<code>T...</code> is sugar for <code>T[]</code>), the rule that varargs must be the LAST parameter, and how overload resolution can become ambiguous when empty varargs make multiple signatures equally applicable.",
      whyItMatters: "Varargs ambiguity is a classic exam trap.",
      walkthrough: "<p><code>m(\"A\")</code> binds to <code>m(String s, int...n)</code> with empty varargs → prints <code>m(s,n)</code>.</p><p><code>m(true)</code> binds only to <code>m(boolean...b)</code> → prints <code>m(b)</code>.</p><p>Commented calls <code>m(1)</code>, <code>m()</code>, <code>m(1,2,3)</code> are ambiguous between <code>m(int...)</code> and <code>m(int, int...)</code>.</p>",
      expectedOutput: "m(s,n)\nm(b)"
    },
    {
      id: "file-Lab09-part4",
      filename: "Lab09_part4.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab09/Lab09_part4.java",
      language: "java",
      source: `package Lab09;
// static class D {} // error: modifier static not allowed here
class A { int i; static int j;
    // Non-static inner class:
    class B {
        void m() {
            IO.println("B.m()"+i);
            IO.println("B.m()"+j);
        }
        static void m2() {
            IO.println("B.m(i)"+j);
            // IO.println("B.m(i)"+i); //error: non-static from static context
        }
    }
    void m() { B.m2(); B b = new B(); b.m(); }
    // Static nested class:
    static class C {
        void m() {
            IO.println("C.m()"+j);
            // IO.println("C.m()"+i); // error: cannot reference instance member
        }
        static void m2() {
            IO.println("C.m(i)"+j);
        }
    }
    void m2() {
        C.m2();
        C c = new C(); c.m();
    }
}
public class Lab09_part4 {
    public static void main(String[] args) {
        A a = new A();
        // A.B b = new A.B();// error: enclosing instance required
        // A.B b = a.new B(); b.m();
        a.m2();
        A.C.m2();
        A.C c;
        // c = a.new C(); // error: qualified new of static class
        c = new A.C(); c.m();
    }
}`,
      whatItDoes: "Contrasts non-static inner classes (need an outer instance, instantiated as <code>outer.new Inner()</code>) with static nested classes (independent, instantiated as <code>new Outer.Nested()</code>).",
      whyItMatters: "The <code>outer.new Inner()</code> syntax is non-obvious and a frequent exam target. Understanding what each nested type can access cuts a class of compile errors.",
      walkthrough: "<p>Inner class <code>B</code>: each instance bound to an <code>A</code>. <code>B.m()</code> reads both <code>i</code> (via enclosing) and <code>j</code> (static). Static <code>B.m2()</code> can access <code>j</code> but not <code>i</code>.</p><p>Static nested <code>C</code>: independent of any <code>A</code> instance. <code>C.m()</code> reads <code>j</code>, cannot read <code>i</code>.</p><p>From outside: <code>A.B b = new A.B()</code> fails (no enclosing). Correct: <code>a.new B()</code>. For static nested: <code>new A.C()</code>, never <code>a.new C()</code>.</p>",
      expectedOutput: "C.m(i)0\nC.m()0"
    }
  ],

  edgeCases: [
    { fact: "Static blocks run on class load, not on <code>new</code>.", explain: "<p>Triggered by first active use: <code>new</code>, static field read/write, static method call, or <code>Class.forName()</code>. Class loads exactly once; multiple static blocks fire in source order.</p>", link: "file-Lab09" },
    { fact: "Forward-reference rule: write-OK, read-FAIL in static blocks.", explain: "<p>Inside a static block you can assign to a field declared later, but not read it. Instance blocks have no such restriction (class is already loaded).</p>", link: "file-Lab09-part2" },
    { fact: "Static context has no <code>this</code>; can't touch instance members.", explain: "<p>Static blocks/methods can't read instance fields or call instance methods without an explicit object reference.</p>", link: "file-Lab09-part2" },
    { fact: "Varargs <code>T...</code> is desugared to <code>T[]</code>.", explain: "<p>Inside the method, the parameter is an array. Caller can pass 0+ items or an array directly. Varargs must be the LAST formal parameter; at most one per method.</p>", link: "file-Lab09-part3" },
    { fact: "Empty varargs cause overload ambiguity.", explain: "<p><code>m(1)</code> with both <code>m(int...)</code> and <code>m(int, int...)</code> available is ambiguous — both apply with different vararg lengths. Compiler rejects.</p>", link: "file-Lab09-part3" },
    { fact: "Non-static inner class needs <code>outer.new Inner()</code> from outside.", explain: "<p><code>new A.B()</code> fails because <code>B</code> needs an enclosing <code>A</code>. <code>a.new B()</code> binds the new <code>B</code> to outer instance <code>a</code>.</p>", link: "file-Lab09-part4" },
    { fact: "Static nested class uses unqualified <code>new Outer.Nested()</code>.", explain: "<p><code>a.new C()</code> or <code>A.new C()</code> are 'qualified new of static class' errors. Static nested classes have no enclosing instance.</p>", link: "file-Lab09-part4" },
    { fact: "Inside non-static inner class, you see outer instance + outer statics.", explain: "<p>Instance methods of the inner class read both. Static methods of the inner class (Java 16+) can read outer statics only.</p>", link: "file-Lab09-part4" },
    { fact: "<code>static</code> on a top-level class is illegal.", explain: "<p>Only nested types can be static. Top-level classes have no enclosing context to ignore.</p>", link: "file-Lab09-part4" },
    { fact: "Multiple static blocks + static initializers run top-to-bottom on load.", explain: "<p>The compiler concatenates them into a single <code>&lt;clinit&gt;</code> in source order. Mind the read/write interactions.</p>", link: "file-Lab09" }
  ],

  commonMistakes: [
    { wrong: "<code>static { obj.m(); }</code> calling instance method without a reference", correct: "<code>static { A a = new A(); a.m(); }</code>", why: "<p>Static context has no <code>this</code> — must provide an object explicitly.</p>" },
    { wrong: "<code>void m(int...n, String...s) {}</code>", correct: "<code>void m(int n, String...s) {}</code> — at most one varargs, last", why: "<p>Multiple varargs would be ambiguous at the call site.</p>" },
    { wrong: "<code>A.B b = new A.B();</code> for non-static inner", correct: "<code>A a = new A(); A.B b = a.new B();</code>", why: "<p>Non-static inner classes require an enclosing instance.</p>" },
    { wrong: "Assuming class A loads when you only declare a static method", correct: "Active use loads the class — <code>new A()</code>, static field access, static method call, or <code>Class.forName</code>", why: "<p>Java's classloader is lazy; declarations alone don't trigger load.</p>" },
    { wrong: "<code>static { int x = i; } static int i = 10;</code> — forward read", correct: "Read after the field is declared, or write-only forward-reference", why: "<p>The compiler refuses forward-reads to prevent reading uninitialized values.</p>" },
    { wrong: "<code>a.new C();</code> for static nested C", correct: "<code>new A.C();</code>", why: "<p>Static nested classes are independent — qualified <code>new</code> is rejected.</p>" },
    { wrong: "Assuming <code>m(1)</code> picks <code>m(int...)</code> over <code>m(int, int...)</code>", correct: "Add an exact-match fixed-arity overload, or rename one method", why: "<p>No 'simplicity' rule for varargs. Equally applicable varargs overloads → compile error.</p>" }
  ]
};

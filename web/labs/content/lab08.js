window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[8] = {
  n: 8,
  title: "Constructors & Overloading",
  subtitle: "Lab 08 · pairs with Chapter 7",
  pairsWith: 7,
  topicSummary: "<p>Lab 08 drills the lifecycle of object construction: instance initializer blocks and field initializers run in <strong>source order</strong> before the constructor body. Constructor chaining with <code>this(...)</code> lets you delegate to sibling constructors. Method and <code>main</code> can be overloaded, but the JVM only invokes <code>public static void main(String[])</code>. Overload resolution picks the most-specific applicable method, using widening conversions on primitives but never auto-narrowing. Forward-reference rules prevent reading fields that haven't been initialized yet.</p>",

  files: [
    {
      id: "file-Lab08",
      filename: "Lab08.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab08/Lab08.java",
      language: "java",
      source: `package Lab08;
class Lab08 {
    {i = 20; // Forward Reference
        // IO.println("BL00|"+i); //error: illegal forward reference
        // j=10; //error: cannot find symbol
    }
    // A: {IO.println("BL01");} //error: <identifier> expected
    int i;
    // i = 10; // error: <identifier> expected
    // i++;// error: <identifier> expected
    // IO.println("Body");  // error: <identifier> expected
    // m(); // error: invalid method declaration; return type required
    // {i = 20;}
    {IO.println("BL01|"+i);} // Normal Initiallizer Block Executes on Object Creation
    String s = "AB";
    // s = "DEF"; // error: <identifier> expected
    {IO.println("BL02");
    s += "123";
    A:{IO.println("BL02:SBL01");}
    m();
    }
    Lab08() {
        IO.println("Const.");
    }
    void m() {IO.println("m()");}
    public static void main(String[] args) {
        IO.println("Main Starts");
        Lab08 a = new Lab08();
        IO.println(a.i);
    }
    {IO.println("BL03"); i++;}
}`,
      whatItDoes: "Demonstrates instance initializer blocks and their interleaving with field initializers, running in strict source-code order before the constructor body executes.",
      whyItMatters: "Shows the exact lifecycle of object construction and proves that blocks and fields run top-to-bottom regardless of their position relative to the constructor.",
      walkthrough: "<p><strong>BL00 (lines 3-6):</strong> First initializer block forward-writes <code>i=20</code>. Reading <code>i</code> here would be illegal forward reference; <code>j</code> doesn't exist yet so it errors as cannot find symbol.</p><p><strong>BL01 (line 14):</strong> Prints <code>BL01|20</code> because BL00 already set <code>i=20</code>.</p><p><strong>BL02 (lines 17-21):</strong> prints <code>BL02</code>, mutates <code>s</code> to <code>\"AB123\"</code>, runs labeled block <code>A:{}</code>, then calls instance method <code>m()</code>.</p><p><strong>Constructor (line 22-24):</strong> runs after all field/block initialization. Prints <code>Const.</code></p><p><strong>BL03 (line 33):</strong> declared after the constructor but runs before constructor body — order is source order. Increments <code>i</code> from 20 to 21.</p><p><strong>Final order on <code>new Lab08()</code>:</strong> BL00 (silent set i=20) → BL01 prints → field s init → BL02 prints + calls m() → BL03 prints + i++ → constructor body. Then main prints <code>a.i</code> = 21.</p>",
      expectedOutput: "Main Starts\nBL01|20\nBL02\nBL02:SBL01\nm()\nBL03\nConst.\n21"
    },
    {
      id: "file-Lab08-part2",
      filename: "Lab08_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab08/Lab08_part2.java",
      language: "java",
      source: `package Lab08;
class A {
    public static void main(String[] args) {
        IO.println("A.main()");
    }
}
class Lab08_part2 {
    public static void main(String[] args) {
        IO.println("Lab08_part2");
        main();
    }
    // error: method main(String[]) is already defined in class Lab08_part2
    // public static void main(String[] args) {
    //     IO.println("Lab08_part2");
    // }
    public static void main() {
        IO.println("main()");
    }
}`,
      whatItDoes: "Shows that <code>main</code> can be overloaded with different signatures, but only the JVM entry point <code>public static void main(String[])</code> is called automatically by the runtime.",
      whyItMatters: "Reinforces that overloading means different parameter lists are allowed; demonstrates the JVM's special treatment of the canonical main signature.",
      walkthrough: "<p>Class <code>A</code> defines its own <code>main(String[])</code>. Two top-level classes can coexist when only one is public; <code>java A</code> or <code>java Lab08_part2</code> chooses entry. Duplicate <code>main(String[])</code> in same class is forbidden (commented). The no-arg <code>public static void main()</code> is a valid overload but NOT a JVM entry point — it runs only when explicitly invoked.</p>",
      expectedOutput: "Lab08_part2\nmain()"
    },
    {
      id: "file-Lab08-part3",
      filename: "Lab08_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab08/Lab08_part3.java",
      language: "java",
      source: `package Lab08;
class A {
    void m() {IO.println("m()");}
    // void m(int i) {IO.println("m(i)");}
    // void m(int abc) {IO.println("m(abc)");}
    // int m(int i) {return 10;} //error: method m(int) is already defined in class A
    // void m(byte b) {IO.println("m(b)");}
    // void m(long i) {IO.println("m(l)");}
    void m(double d) {IO.println("m(d)");}
    // void m(float f) {IO.println("m(f)");}
    void m(String s) {IO.println("m(s)");}
    void m(int i, long l) {
        IO.println("m(i,l)");
    }
    void m(int i, byte b) {
        IO.println("m(i,b)");
    }
}
class Lab08_part3 {
    public static void main(String[] args) {
        A a = new A(); a.m(); a.m(256);
        // a.m(10); //error: incompatible types: possible lossy conversion from int to byte
        a.m((byte)10); a.m(10l);
        a.m(10,10l);
        a.m(10,10); a.m(10,(byte)10);
    }
}`,
      whatItDoes: "Exercises method overloading and overload resolution: the compiler picks the most-specific applicable method using widening conversions (never narrowing).",
      whyItMatters: "Critical for understanding which overload resolves at compile time and why calls fail when no applicable overload exists without narrowing.",
      walkthrough: "<p><code>a.m()</code> → no-arg, prints <code>m()</code>.</p><p><code>a.m(256)</code> — int widens to double → <code>m(d)</code>.</p><p><code>a.m((byte)10)</code> — byte widens to double → <code>m(d)</code>.</p><p><code>a.m(10l)</code> — long widens to double → <code>m(d)</code>.</p><p><code>a.m(10, 10l)</code> — exact match (int,long) → <code>m(i,l)</code>.</p><p><code>a.m(10, 10)</code> — second int widens to long → <code>m(i,l)</code> (m(int,byte) needs narrowing, rejected).</p><p><code>a.m(10, (byte)10)</code> — exact match → <code>m(i,b)</code>.</p>",
      expectedOutput: "m()\nm(d)\nm(d)\nm(d)\nm(i,l)\nm(i,l)\nm(i,b)"
    },
    {
      id: "file-Lab08-part4",
      filename: "Lab08_part4.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab08/Lab08_part4.java",
      language: "java",
      source: `import A;

package Lab08;
class A { int i=10;
    A() {IO.println("A()");}
    A(int i) {
        // this.i = i; //error: cannot assign initialized field 'i' before supertype constructor has been called
        // A();//error: cannot find symbol
        IO.println("BeforeThis");
        this();
        this.i = i;
        IO.println("A(i)");}
    A(String s) {IO.println("A(s)");}
    // void A() {IO.println("mA()");}
    void m() {
        this(); //error: explicit constructor invocation may only appear within a constructor body
    }
}
class Lab08_part4 {
    public static void main(String[] args) {
        new A(); new A(0); new A("ABC");
    }
}`,
      whatItDoes: "Constructor chaining with <code>this(...)</code>, rules for when it may appear, and the constraint on field access before a chained constructor runs. Also flags illegal <code>import A;</code> appearing BEFORE the package declaration — that ordering is a syntax error.",
      whyItMatters: "Constructor chaining is a frequent source of compile errors when ordering rules are violated.",
      walkthrough: "<p><strong>Header bug:</strong> <code>import A;</code> on line 1 sits BEFORE <code>package Lab08;</code> — illegal. Imports must follow the package declaration; also, importing an unqualified type from the unnamed package is forbidden.</p><p><code>A()</code>: prints <code>A()</code>.</p><p><code>A(int i)</code>: <code>this.i = i</code> before <code>this()</code> is illegal (cannot assign initialized field before supertype/this constructor). Bare <code>A();</code> reads as a method call to nonexistent method <code>A</code>. <code>IO.println(\"BeforeThis\")</code> is allowed before <code>this()</code> (JEP 447, JDK 22+) since it does not touch <code>this</code>. After <code>this()</code> chains to no-arg ctor (prints <code>A()</code>), <code>this.i = i</code> is now safe, then prints <code>A(i)</code>.</p><p><code>A(String s)</code>: prints <code>A(s)</code>.</p><p><code>m()</code>: <code>this()</code> in a regular method → 'explicit constructor invocation may only appear within a constructor body'.</p><p>Main creates three instances: <code>new A()</code> → <code>A()</code>; <code>new A(0)</code> → <code>BeforeThis</code> + <code>A()</code> + <code>A(i)</code>; <code>new A(\"ABC\")</code> → <code>A(s)</code>.</p>",
      expectedOutput: "A()\nBeforeThis\nA()\nA(i)\nA(s)"
    }
  ],

  edgeCases: [
    { fact: "Initializer blocks run in source order, not constructor-relative.", explain: "<p>A block declared <em>after</em> the constructor still runs <em>before</em> the constructor body. Order is determined by source position within the class body.</p>", link: "file-Lab08" },
    { fact: "Cannot read a field in an initializer block declared later in source.", explain: "<p>Forward-write is OK (<code>i = 20</code> before <code>int i;</code>), but forward-read is illegal forward reference. The field declaration must appear before any read.</p>", link: "file-Lab08" },
    { fact: "Bare statements at class body level are illegal.", explain: "<p>Only declarations and blocks are allowed in the class body. <code>i = 10;</code> or <code>m();</code> at class scope produces <code>&lt;identifier&gt; expected</code>.</p>", link: "file-Lab08" },
    { fact: "JVM only invokes <code>public static void main(String[])</code>.", explain: "<p>Other overloads of <code>main</code> compile but won't be auto-invoked at startup. They run only when explicitly called.</p>", link: "file-Lab08-part2" },
    { fact: "Overload resolution uses widening but never narrowing.", explain: "<p>An <code>int</code> literal can match <code>m(double)</code> (widening) but not <code>m(byte)</code> (would need narrowing). Cast explicitly to force a narrower overload.</p>", link: "file-Lab08-part3" },
    { fact: "<code>this(...)</code> chaining must appear in a constructor body.", explain: "<p>Explicit constructor invocation (<code>this(...)</code> / <code>super(...)</code>) is forbidden in regular methods. JEP 447+ allows non-<code>this</code>-touching statements before the chain.</p>", link: "file-Lab08-part4" },
    { fact: "Cannot assign to an initialized field before a chained constructor returns.", explain: "<p>If the field has an initializer (<code>int i = 10;</code>), <code>this.i = i;</code> before <code>this()</code> or <code>super()</code> fails. Move the assignment after the chain.</p>", link: "file-Lab08-part4" },
    { fact: "Constructor invocation syntax is <code>this(args)</code>, not <code>ClassName(args)</code>.", explain: "<p><code>A();</code> is parsed as a method call. To chain, use <code>this()</code> or <code>super()</code>. Bare class-name calls produce <code>cannot find symbol</code>.</p>", link: "file-Lab08-part4" },
    { fact: "Most-specific applicable overload wins; ambiguity is a compile error.", explain: "<p>When two overloads are equally applicable for a call, the compiler refuses with <code>reference to m is ambiguous</code>. Cast or rename.</p>", link: "file-Lab08-part3" },
    { fact: "Duplicate method signatures (not overloads) are forbidden.", explain: "<p>Two <code>main(String[])</code> in one class fails as 'already defined'. Overloading needs distinct parameter lists; return type alone does not distinguish overloads.</p>", link: "file-Lab08-part2" },
    { fact: "Lab08_part4 puts <code>import A;</code> before <code>package</code> — illegal.", explain: "<p>Real Java requires package first, then imports. Also <code>import A;</code> on its own (unqualified) imports from the unnamed package, which is not allowed.</p>", link: "file-Lab08-part4" }
  ],

  commonMistakes: [
    { wrong: "<code>new Lab08(); IO.println(i);</code> with no reference saved", correct: "<code>Lab08 a = new Lab08(); IO.println(a.i);</code>", why: "<p>Instance fields need a reference. Discarding the new object loses access to <code>i</code>.</p>" },
    { wrong: "<code>void m() { int x; x++; }</code> — uninitialized local", correct: "<code>void m() { int x = 0; x++; }</code>", why: "<p>Local variables aren't auto-initialized. Reading before assignment is a compile error.</p>" },
    { wrong: "<code>a.m(10);</code> when only <code>m(byte)</code> exists", correct: "<code>a.m((byte)10);</code> or define <code>m(int)</code>", why: "<p>Java never auto-narrows. Cast to force the narrower type.</p>" },
    { wrong: "<code>public static void main()</code> as the launch entry", correct: "<code>public static void main(String[] args)</code>", why: "<p>Only the canonical signature is auto-invoked by the JVM.</p>" },
    { wrong: "<code>void m() { this(); }</code> — chaining outside ctor", correct: "<code>A() { this(); }</code> — chaining inside ctor", why: "<p><code>this(...)</code> is an explicit constructor invocation, valid only inside a constructor body.</p>" },
    { wrong: "<code>A(int i) { this.i = i; this(); }</code>", correct: "<code>A(int i) { this(); this.i = i; }</code>", why: "<p>Cannot assign an initialized field before the chained constructor finishes.</p>" },
    { wrong: "<code>class A { i = 20; }</code> — bare assignment at class level", correct: "<code>class A { { i = 20; } int i; }</code> — inside a block", why: "<p>Class body permits only declarations and blocks. Executable code must live inside a block, method, or constructor.</p>" },
    { wrong: "<code>A();</code> to chain a sibling constructor", correct: "<code>this();</code> or <code>super();</code>", why: "<p>Class name as a call resolves to a method lookup, not a constructor. Use the chaining keywords.</p>" }
  ]
};

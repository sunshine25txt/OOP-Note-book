/* =============================================================
   Chapter 7 — A Closer Look at Methods and Classes
   Source: L07_CH07 slides + Schildt Ch.7.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[7] = {
  n: 7,
  title: "A Closer Look at Methods and Classes",
  subtitle: "Chapter 7 · Lecture 07",
  pdfPath: "../assets/pdfs/L07_CH07_A_Closer_Look_at_Methods_and_Classes.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Define <b>method overloading</b>: multiple methods in one class sharing a name but differing in <b>parameter list</b>.",
    "Explain why <b>return type alone</b> cannot distinguish overloaded methods.",
    "Trace <b>overload resolution</b> — exact match first, then automatic type conversions (widening).",
    "Write <b>overloaded constructors</b> and choose the right one based on <code>new</code>-call arguments.",
    "Pass <b>objects as parameters</b> (e.g., copy constructor, <code>equalTo</code>) and return objects from methods.",
    "Distinguish <b>call-by-value</b> from <b>call-by-reference</b> and explain Java's precise rule: always call-by-value, but the <b>value of a reference</b> is a reference — so object state appears shared.",
    "Write a <b>recursive</b> method (e.g., factorial) with an explicit base case and understand why a missing base case blows the stack.",
    "Apply the four access levels: <code>public</code>, <code>private</code>, <code>protected</code>, and default (package-private).",
    "Use <code>static</code> fields, methods, and <b>static blocks</b>; call static members via <code>ClassName.member</code>.",
    "Recite the three restrictions on static methods: only static members, no <code>this</code>, no <code>super</code>.",
    "Use <code>final</code> on fields (constants), parameters, and locals; explain what <code>final</code> does NOT do for reference-typed fields.",
    "Use the <code>length</code> field of an array; explain how it differs from the 'elements actually in use'.",
    "Distinguish <b>static nested</b> classes from <b>inner</b> (non-static nested) classes; know what each can access.",
    "Explain that <code>String</code> is an <b>immutable</b> class; use <code>equals()</code>, <code>length()</code>, <code>charAt()</code>; know <code>StringBuffer</code>/<code>StringBuilder</code> as mutable peers.",
    "Read <b>command-line arguments</b> from <code>String[] args</code> in <code>main</code>.",
    "Declare and call a <b>varargs</b> method (<code>int... v</code>); recite the two rules (last parameter, only one varargs).",
    "Recognise <b>varargs ambiguity</b> when overloading causes a call like <code>vaTest()</code> or <code>vaTest(1)</code> to be unresolvable.",
    "Use <code>var</code> (JDK 10+) with reference types for cleaner local declarations.",
  ],

  /* ---------- 2. Pre-quiz ---------- */
  preQuiz: [],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "overloading-methods",
      title: "Overloading Methods",
      body: `
        <p>Java allows two or more methods in the <b>same class</b> to share a <b>name</b>, provided their <b>parameter lists</b> differ. The methods are said to be <b>overloaded</b>; the process is <b>method overloading</b> — one of Java's forms of <b>polymorphism</b>.</p>

        <h5>What counts as "different parameter lists"</h5>
        <ul>
          <li>Different <b>number</b> of parameters, or</li>
          <li>Different <b>types</b> of parameters, or</li>
          <li>Different <b>order</b> of parameter types.</li>
        </ul>

        <blockquote>
          <b>Return type alone is not enough.</b> Overloaded methods <i>may</i> have different return types, but two methods that differ <i>only</i> in return type are a compile error.
        </blockquote>

        <pre><code>class OverloadDemo {
    void test() { System.out.println("No parameters"); }
    void test(int a) { System.out.println("a: " + a); }
    void test(int a, int b) { System.out.println("a and b: " + a + " " + b); }
    double test(double a) {
        System.out.println("double a: " + a);
        return a * a;
    }
}</code></pre>

        <p>Each signature — <code>test()</code>, <code>test(int)</code>, <code>test(int,int)</code>, <code>test(double)</code> — is distinct, so all four coexist.</p>
      `,
      why: "Expect 'which of these are valid overloads?' questions. Remember: signature = name + param types (not return type).",
    },

    {
      id: "overload-resolution",
      title: "Overload Resolution and Type Conversion",
      body: `
        <p>When you call an overloaded method, Java tries to <b>match the argument types</b> to a parameter list. The match need not be exact — <b>widening conversions</b> may apply.</p>

        <pre><code>class OverloadDemo {
    void test()                   { System.out.println("No parameters"); }
    void test(int a, int b)       { ... }
    void test(double a)           { System.out.println("Inside test(double) a: " + a); }
}
// No test(int a) exists.

OverloadDemo ob = new OverloadDemo();
int i = 88;
ob.test();            // → test()
ob.test(10, 20);      // → test(int, int)
ob.test(i);           // → test(double)  — int widened to double
ob.test(123.2);       // → test(double)  — exact match</code></pre>

        <h5>Resolution order (simplified)</h5>
        <ol>
          <li><b>Exact match</b> on types.</li>
          <li><b>Widening</b> primitive conversion (e.g., <code>int → long → float → double</code>).</li>
          <li><b>Autoboxing</b> / unboxing. [VERIFY — boxing is standard Java but not emphasised in slides.]</li>
          <li><b>Varargs</b>.</li>
        </ol>

        <p>If more than one overload ties at the same step, the compiler reports an <b>ambiguous call</b> error.</p>
      `,
      why: "'<code>ob.test(i)</code> where <code>i</code> is <code>int</code> goes to <code>test(double)</code>' is a favourite exam trace.",
    },

    {
      id: "overloading-constructors",
      title: "Overloading Constructors",
      body: `
        <p>Constructors overload by the same rule — parameter lists must differ. A class often provides several constructors so callers can initialise objects in different ways.</p>

        <pre><code>class Box {
    double width, height, depth;

    Box(double w, double h, double d) {     // 3 dims
        width = w; height = h; depth = d;
    }
    Box() {                                  // default / 'uninitialised'
        width = -1; height = -1; depth = -1;
    }
    Box(double len) {                        // cube
        width = height = depth = len;
    }
    double volume() { return width * height * depth; }
}</code></pre>

        <pre><code>Box mybox1 = new Box(10, 20, 15);   // three-arg
Box mybox2 = new Box();              // no-arg
Box mycube = new Box(7);             // one-arg (cube)</code></pre>

        <blockquote>
          Overloading the constructor removes the auto-generated default no-arg constructor, so if you want <code>new Box()</code> to work, declare it yourself — as above.
        </blockquote>
      `,
      why: "Box-with-three-constructors is the textbook's standard example — expect to write similar code on paper.",
    },

    {
      id: "objects-as-parameters",
      title: "Using Objects as Parameters",
      body: `
        <p>Methods can take reference-typed parameters. A very common pattern is an <code>equalTo</code>/equality method that compares fields of two objects:</p>
        <pre><code>class Test {
    int a, b;
    Test(int i, int j) { a = i; b = j; }

    boolean equalTo(Test o) {
        if (o.a == a && o.b == b) return true;
        else return false;
    }
}
// ob1.equalTo(ob2)  compares field values, not references.</code></pre>

        <h5>Copy-constructor style</h5>
        <pre><code>class Box {
    double width, height, depth;

    Box(Box ob) {               // pass an object to the constructor
        width  = ob.width;
        height = ob.height;
        depth  = ob.depth;
    }
    Box(double w, double h, double d) { width = w; height = h; depth = d; }
}
Box myclone = new Box(mybox1);   // independent object with identical dims</code></pre>
      `,
      why: "Copy-constructor and <code>equalTo</code> patterns are staple exam code-writing prompts.",
    },

    {
      id: "argument-passing-theory",
      title: "Argument Passing — Call-by-Value vs Call-by-Reference (Theory)",
      body: `
        <p>Two general mechanisms languages use to pass arguments:</p>
        <ul>
          <li><b>Call-by-value</b> — the caller's value is <b>copied</b> into the parameter. Changes to the parameter inside the method do <b>not</b> affect the caller's argument.</li>
          <li><b>Call-by-reference</b> — a <b>reference</b> (pointer / alias) to the caller's argument is passed. Changes to the parameter <b>do</b> affect the caller's argument.</li>
        </ul>
        <p>Next section: how Java actually does it.</p>
      `,
      why: "Examiner expects you to name both mechanisms precisely before explaining Java's behaviour.",
    },

    {
      id: "java-argument-passing",
      title: "Argument Passing in Java — the Precise Rule",
      body: `
        <blockquote>
          <b>Java always uses call-by-value.</b> What differs is <i>what kind of value</i> is copied.
        </blockquote>

        <h5>Primitives — copy the value</h5>
        <pre><code>class Test {
    void meth(int i, int j) {
        i *= 2;
        j /= 2;
    }
}
int a = 15, b = 20;
new Test().meth(a, b);
// After call: a = 15, b = 20    (unchanged)</code></pre>
        <p>The parameters <code>i</code>, <code>j</code> are <b>copies</b>. Mutating them is invisible to the caller.</p>

        <h5>Objects — copy the reference</h5>
        <pre><code>class Test {
    int a, b;
    Test(int i, int j) { a = i; b = j; }

    void meth(Test o) {      // o is a COPY of the reference
        o.a *= 2;            // mutates the SHARED object
        o.b /= 2;
    }
}
Test ob = new Test(15, 20);
ob.meth(ob);
// After call: ob.a = 30, ob.b = 10   (changed!)</code></pre>

        <p>The reference is copied by value — but both the copy and the original point to the <b>same object</b>. Field mutations via either are visible through the other. This is often summarised as "objects are effectively passed by reference" — accurate in spirit, technically a value-copy of a reference.</p>

        <h5>But reassigning the parameter does NOT propagate</h5>
        <pre><code>void rebind(Test o) {
    o = new Test(1, 1);    // changes only the LOCAL copy
}
// Caller's reference is unaffected.</code></pre>
        <p>This is the crisp test for "is it really call-by-reference?" — a true call-by-reference language would let <code>rebind</code> replace the caller's variable. Java cannot. So: value-copy of a reference.</p>
      `,
      why: "THE single most-asked conceptual question of this chapter. Master the 'copy of a reference' phrasing.",
    },

    {
      id: "returning-objects",
      title: "Returning Objects",
      body: `
        <p>A method can return an object — really, a reference to one. The object itself lives on the heap and survives as long as any reference to it remains.</p>

        <pre><code>class Test {
    int a;
    Test(int i) { a = i; }

    Test incrByTen() {
        Test temp = new Test(a + 10);
        return temp;
    }
}

Test ob1 = new Test(2);
Test ob2 = ob1.incrByTen();   // ob2.a == 12
ob2 = ob2.incrByTen();         // ob2.a == 22
// ob1 unaffected — it still has a == 2</code></pre>
      `,
      why: "Chained calls like <code>ob1.m().n()</code> rely on this pattern. Track which reference points at which object.",
    },

    {
      id: "recursion",
      title: "Recursion",
      body: `
        <p><b>Recursion</b> is a method calling itself. Java supports it directly.</p>

        <pre><code>class Factorial {
    int fact(int n) {
        int result;
        if (n == 1) return 1;             // base case
        result = fact(n - 1) * n;          // recursive case
        return result;
    }
}</code></pre>

        <h5>Two parts every recursive method must have</h5>
        <ul>
          <li>A <b>base case</b> — a condition under which the method returns <i>without</i> recursing.</li>
          <li>A <b>recursive case</b> that makes progress toward the base case.</li>
        </ul>
        <p>Missing or wrong base case → infinite recursion → <code>StackOverflowError</code>. [VERIFY — slide doesn't name the error, but standard JVM behaviour.]</p>
      `,
      why: "Expect a factorial / Fibonacci / power-of trace. Always name the base case first.",
    },

    {
      id: "access-control",
      title: "Access Control — <code>public</code>, <code>private</code>, <code>protected</code>, default",
      body: `
        <p>Access modifiers control which parts of a program can reach each class member. The mechanism supports <b>encapsulation</b> — preventing misuse by exposing a clean API and hiding internals.</p>

        <ul>
          <li><b><code>public</code></b> — accessible from <b>any</b> other code.</li>
          <li><b><code>private</code></b> — accessible <b>only</b> from other members of the <b>same class</b>.</li>
          <li><b><code>protected</code></b> — accessible within the package <b>and</b> by subclasses. Relevant only when inheritance is involved (Ch.8).</li>
          <li><b>default</b> (no modifier) — accessible within the <b>same package</b>, but not outside.</li>
        </ul>

        <pre><code>class Test {
    int a;                // default access
    public int b;         // public access
    private int c;        // private access

    void setc(int i) { c = i; }
    int  getc()       { return c; }
}

class AccessTest {
    public static void main(String[] args) {
        Test ob = new Test();
        ob.a = 10;        // OK — default: same package
        ob.b = 20;        // OK — public
        // ob.c = 100;    // ERROR — c is private
        ob.setc(100);     // OK — going through a public API
        System.out.println("a, b, c: " + ob.a + " " + ob.b + " " + ob.getc());
    }
}</code></pre>

        <h5>Encapsulation idiom</h5>
        <p>Make fields <code>private</code>; expose <code>public</code> getter/setter methods (<code>getc</code>/<code>setc</code>). That way the class controls how data is read and modified.</p>
      `,
      why: "Access-modifier table is almost always an exam question. The <code>private + public getter/setter</code> pattern is the textbook encapsulation answer.",
    },

    {
      id: "static",
      title: "Understanding <code>static</code>",
      body: `
        <p>A normal class member is tied to an instance — you need an object to access it. A <code>static</code> member belongs to the <b>class itself</b>; no instance is required.</p>

        <h5>Key properties</h5>
        <ul>
          <li>Static members exist <b>before any object is created</b>. That's why <code>main</code> is static — the JVM must call it without making an instance.</li>
          <li>Static variables are shared by <b>all</b> instances. They behave like global class-level state (no per-instance copy).</li>
          <li>Access from outside the class via the class name: <code>ClassName.method()</code>, <code>ClassName.field</code>.</li>
          <li>Instance members can also access static members directly (instance code may read/write static state freely).</li>
        </ul>

        <h5>Three restrictions on <code>static</code> methods</h5>
        <ol>
          <li>They can directly call <b>only other static methods</b> of the same class.</li>
          <li>They can directly access <b>only static variables</b> of the same class.</li>
          <li>They <b>cannot</b> refer to <code>this</code> or <code>super</code> (no current instance exists from their point of view).</li>
        </ol>

        <h5>Static blocks — one-shot class initialisation</h5>
        <p>A <code>static { ... }</code> block runs <b>exactly once</b> when the class is first loaded, before any static method is called or any instance is made. Useful when setting up static variables needs real computation.</p>

        <pre><code>class UseStatic {
    static int a = 3;
    static int b;

    static void meth(int x) {
        System.out.println("x = " + x);
        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }

    static {
        System.out.println("Static block initialized.");
        b = a * 4;
    }

    public static void main(String[] args) {
        meth(42);
    }
}
// Output:
//   Static block initialized.
//   x = 42
//   a = 3
//   b = 12</code></pre>

        <h5>Access by class name</h5>
        <pre><code>class StaticDemo {
    static int a = 42;
    static int b = 99;
    static void callme() { System.out.println("a = " + a); }
}

class StaticByName {
    public static void main(String[] args) {
        StaticDemo.callme();              // a = 42
        System.out.println("b = " + StaticDemo.b);
    }
}</code></pre>
      `,
      why: "The three restrictions and the static-block load-order rule both appear often — memorise verbatim.",
    },

    {
      id: "final",
      title: "Introducing <code>final</code>",
      body: `
        <p><code>final</code> means "cannot change after initialisation". It applies to fields, parameters, local variables, methods, and classes — with slightly different meanings each time.</p>

        <h5>Final fields — constants</h5>
        <pre><code>final int FILE_NEW    = 1;
final int FILE_OPEN   = 2;
final int FILE_SAVE   = 3;
final int FILE_SAVEAS = 4;
final int FILE_QUIT   = 5;</code></pre>
        <ul>
          <li>A final field <b>must be initialised</b> when declared (or in the constructor, for instance finals) [VERIFY].</li>
          <li>Convention: <b>ALL_UPPERCASE</b> identifier with underscores.</li>
        </ul>

        <h5>Final parameters / locals</h5>
        <ul>
          <li><code>final</code> parameter → cannot be reassigned inside the method.</li>
          <li><code>final</code> local → can be assigned <b>at most once</b>.</li>
        </ul>

        <h5>Gotcha — <code>final</code> on references</h5>
        <p><code>final</code> on a reference-typed variable makes the <b>reference</b> immutable, <b>not the object</b>:</p>
        <pre><code>final Box b = new Box(1, 2, 3);
b.width = 999;     // OK — object state is still mutable
b = new Box(...); // ERROR — reference is final</code></pre>

        <p><code>final</code> on <b>methods</b> has a substantially different meaning (it prevents overriding) — covered in Chapter 8.</p>
      `,
      why: "'<code>final</code> reference but you can mutate the object?' is THE common misconception this section fixes.",
    },

    {
      id: "arrays-revisited",
      title: "Arrays Revisited",
      body: `
        <p>In Java, arrays are <b>objects</b>. Each array exposes a built-in <code>length</code> field that holds its capacity.</p>
        <pre><code>int[] nums = new int[10];
System.out.println(nums.length);   // 10</code></pre>
        <ul>
          <li><code>length</code> is a <b>field</b> (no parentheses), unlike <code>String.length()</code> which is a method.</li>
          <li><code>length</code> is <b>fixed at creation</b> — it reflects capacity, not how many elements you've used.</li>
          <li>Arrays are reference types, so assignment copies the reference, not the elements.</li>
        </ul>
      `,
      why: "'<code>array.length</code> vs <code>String.length()</code>' is a classic typo trap.",
    },

    {
      id: "nested-inner-classes",
      title: "Nested and Inner Classes",
      body: `
        <p>A class declared inside another class is a <b>nested class</b>. Its scope is <b>bounded by the enclosing class</b> — outside of the enclosing class, the nested class has no independent life.</p>

        <h5>Two kinds of nested class</h5>
        <ul>
          <li><b>Static nested class</b> — declared <code>static</code>. Like a regular top-level class that happens to live inside another. <b>Cannot</b> refer to non-static members of the enclosing class directly — it needs an instance.</li>
          <li><b>Inner class</b> — non-static nested class. Has access to <b>all</b> members of the enclosing class (even <code>private</code>), directly by name. Needs an instance of the outer to exist.</li>
        </ul>

        <p>A nested class can see the outer class's <b>private</b> members. The outer class cannot see the inner class's private members without an instance.</p>

        <h5>Inner class example</h5>
        <pre><code>class Outer {
    int outer_x = 100;
    void test() {
        Inner inner = new Inner();
        inner.display();
    }
    class Inner {
        void display() {
            System.out.println("display: outer_x = " + outer_x);
        }
    }
}

class InnerClassDemo {
    public static void main(String[] args) {
        new Outer().test();     // "display: outer_x = 100"
    }
}</code></pre>

        <h5>Scope runs one way</h5>
        <pre><code>class Outer {
    class Inner { int y = 10; }
    void showy() {
        System.out.println(y);   // ERROR — y is local to Inner
    }
}</code></pre>
        <p>The <b>inner</b> sees the outer's members; the <b>outer</b> cannot see inner members without going through an <code>Inner</code> instance.</p>

        <h5>Local inner class — scoped to a block</h5>
        <pre><code>void test() {
    for (int i = 0; i &lt; 10; i++) {
        class Inner { void display() { /* can see outer_x */ } }
        new Inner().display();
    }
}</code></pre>
        <p>An inner class can be declared inside a block (method, loop, etc.). It is usable only within that block.</p>
      `,
      why: "Know the asymmetry: inner → outer access is free; outer → inner needs an instance. And remember static nested ≠ inner.",
    },

    {
      id: "string-class",
      title: "Exploring the <code>String</code> Class",
      body: `
        <p>Every string literal in Java is an actual object of type <code>String</code>.</p>
        <pre><code>System.out.println("This is a String, too");   // literal is a String object</code></pre>

        <h5>Strings are immutable</h5>
        <p>Once a <code>String</code> is created, its contents cannot be changed. Operations that look like they modify a string actually return a <b>new</b> String:</p>
        <pre><code>String s = "hello";
s = s + " world";    // creates a NEW String; old "hello" may be GC'd</code></pre>

        <p>Immutability is not a real restriction because:</p>
        <ul>
          <li>You can always build a new string with the modifications.</li>
          <li>Java provides mutable peer classes: <code>StringBuffer</code> (thread-safe) and <code>StringBuilder</code> (faster, not thread-safe).</li>
        </ul>

        <h5>The one String operator — <code>+</code></h5>
        <p>String objects support only one operator: <code>+</code>, for concatenation. (Under the hood it uses <code>StringBuilder</code>.)</p>

        <h5>Core methods</h5>
        <pre><code>String s = "First String";
s.length();            // 12
s.charAt(3);           // 's'
s.equals("First String");      // true
s.equals(otherRef);            // tests VALUE equality, not reference</code></pre>

        <h5>CRITICAL — <code>==</code> vs <code>.equals()</code></h5>
        <pre><code>String a = new String("hi");
String b = new String("hi");
a == b         // FALSE — different objects
a.equals(b)   // TRUE  — same contents</code></pre>
        <p>On objects, <code>==</code> compares <b>references</b>. Use <code>.equals()</code> for content comparison. Forgetting this is the #1 String bug in student code.</p>
      `,
      why: "'<code>==</code> vs <code>.equals</code> on Strings' is almost certain exam material.",
    },

    {
      id: "command-line-args",
      title: "Using Command-Line Arguments",
      body: `
        <p>Values typed after the program name on the command line are passed to <code>main</code> as the <code>String[] args</code> parameter.</p>
        <pre><code>public static void main(String[] args) {
    for (int i = 0; i &lt; args.length; i++)
        System.out.println("args[" + i + "]: " + args[i]);
}

// Invocation:  java MyProg one two three
// args[0] = "one", args[1] = "two", args[2] = "three"</code></pre>
        <p>Arguments are always <code>String</code>s — convert with <code>Integer.parseInt(args[i])</code> etc. [VERIFY — slide stops at 'stored as strings'.]</p>
      `,
      why: "'What type is <code>args</code>?' → <code>String[]</code>. 'Where is the first argument?' → <code>args[0]</code>.",
    },

    {
      id: "varargs",
      title: "Varargs — Variable-Length Arguments",
      body: `
        <p><b>Varargs</b> let a method accept a variable number of arguments, written with three dots <code>...</code>:</p>
        <pre><code>static void vaTest(int... v) {
    System.out.print("Number of args: " + v.length + " Contents: ");
    for (int x : v) System.out.print(x + " ");
    System.out.println();
}

vaTest(10);         // 1 arg
vaTest(1, 2, 3);    // 3 args
vaTest();           // zero args — legal</code></pre>
        <p>Inside the method, <code>v</code> is an ordinary <code>int[]</code>. Callers pass zero or more values.</p>

        <h5>Rules</h5>
        <ol>
          <li>A method can have normal parameters plus <b>at most one</b> varargs parameter.</li>
          <li>The varargs parameter must be <b>last</b>.</li>
        </ol>
        <pre><code>int doIt(int a, int b, double c, int... vals)         { ... }  // OK
int doIt(int a, int b, double c, int... vals, boolean stopFlag) { } // ERROR — varargs not last
int doIt(int a, int b, double c, int... vals, double... more)  { } // ERROR — two varargs</code></pre>
      `,
      why: "'Varargs must be last and there can be only one' is a guaranteed compile-vs-error MCQ.",
    },

    {
      id: "varargs-overload",
      title: "Overloading Varargs — and Ambiguity",
      body: `
        <p>Varargs methods can be overloaded, just like any other method.</p>
        <pre><code>static void vaTest(int... v)             { ... }
static void vaTest(boolean... v)         { ... }
static void vaTest(String msg, int... v) { ... }

vaTest(1, 2, 3);             // → vaTest(int...)
vaTest("Testing: ", 10, 20); // → vaTest(String, int...)
vaTest(true, false, false);  // → vaTest(boolean...)</code></pre>

        <h5>Ambiguity pitfall #1 — same type, different fixed prefix</h5>
        <pre><code>static void vaTest(int... v)        { ... }
static void vaTest(int n, int... v) { ... }

vaTest(1);   // AMBIGUOUS — could be the first with one varargs arg,
             //             or the second with one fixed arg and zero varargs.</code></pre>

        <h5>Ambiguity pitfall #2 — empty call across different types</h5>
        <pre><code>static void vaTest(int... v)     { ... }
static void vaTest(boolean... v) { ... }

vaTest(1, 2, 3);            // OK — int overload
vaTest(true, false, false); // OK — boolean overload
vaTest();                    // AMBIGUOUS — empty matches both</code></pre>
        <p>When multiple varargs overloads can all absorb the same call with zero or ambiguous arguments, the compiler refuses to guess — you get a compile error.</p>
      `,
      why: "The two ambiguity traps are classic 'which call is a compile error?' MCQs.",
    },

    {
      id: "var-reference-types",
      title: "Local Variable Type Inference with Reference Types",
      body: `
        <p><code>var</code> (JDK 10+) works with reference types too — primary use in practice because class names can be long.</p>
        <pre><code>var myStr = "This is a string";              // inferred as String

FileInputStream fin = new FileInputStream("test.txt");   // traditional
var fin             = new FileInputStream("test.txt");   // concise, same type</code></pre>
        <ul>
          <li>Only works for <b>local variables</b> that are <b>initialised</b> at declaration.</li>
          <li>Does not change the type system — <code>var</code> is a compile-time shortcut. Inferred type is whatever the right-hand side produces.</li>
        </ul>
        <pre><code>class MyClass {
    private int i;
    MyClass(int k) { i = k; }
    int  geti()       { return i; }
    void seti(int k) { if (k &gt;= 0) i = k; }
}

var mc = new MyClass(10);   // mc inferred as MyClass
mc.seti(19);</code></pre>
      `,
      why: "'Can <code>var</code> be used for fields?' → No. 'Must there be an initializer?' → Yes.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-overload-rules",
      title: "What counts as a valid method overload?",
      headers: ["Difference between two methods", "Counts as overload?"],
      rows: [
        ["Different number of parameters",          "<b>Yes</b>"],
        ["Different parameter types",                "<b>Yes</b>"],
        ["Different order of parameter types",       "<b>Yes</b>"],
        ["Only different return type",               "<b>No</b> — compile error"],
        ["Only different parameter names",           "<b>No</b> — identical signature"],
        ["Different <code>throws</code> clause",     "<b>No</b>  [VERIFY — Ch.10 covers this]"],
      ],
    },
    {
      id: "table-passing",
      title: "Argument passing in Java — primitives vs objects",
      headers: ["Aspect", "Primitive", "Object (reference)"],
      rows: [
        ["Mechanism name (informal)", "call-by-value", "'effectively call-by-reference'"],
        ["What gets copied",          "the value itself", "the reference (pointer)"],
        ["Param mutation visible to caller?", "No", "<b>Yes</b>, if you mutate the object's fields via the reference"],
        ["Reassigning the param visible to caller?", "N/A", "<b>No</b> — caller's reference is unchanged"],
        ["Strict Java rule",          "call-by-value",    "call-by-value (of the reference)"],
      ],
    },
    {
      id: "table-access-modifiers",
      title: "Access modifiers — visibility matrix",
      headers: ["Modifier", "Same class", "Same package", "Subclass (any package)", "Elsewhere"],
      rows: [
        ["<code>public</code>",     "✓", "✓", "✓", "✓"],
        ["<code>protected</code>",  "✓", "✓", "✓", "✗"],
        ["default (no modifier)",    "✓", "✓", "✗", "✗"],
        ["<code>private</code>",    "✓", "✗", "✗", "✗"],
      ],
    },
    {
      id: "table-static-rules",
      title: "<code>static</code> — what it can and can't touch",
      headers: ["From a static method, you can…", "Allowed?"],
      rows: [
        ["Call another static method of the same class",      "<b>Yes</b>"],
        ["Access a static field of the same class",           "<b>Yes</b>"],
        ["Call an instance method of the same class directly", "<b>No</b> — need an object"],
        ["Access an instance field of the same class directly","<b>No</b> — need an object"],
        ["Use <code>this</code>",                               "<b>No</b>"],
        ["Use <code>super</code>",                              "<b>No</b>"],
      ],
    },
    {
      id: "table-nested-classes",
      title: "Static nested vs inner class",
      headers: ["Property", "Static nested",                    "Inner (non-static nested)"],
      rows: [
        ["Declared with",     "<code>static</code>",              "no <code>static</code>"],
        ["Needs outer instance?", "No — like a top-level class",  "Yes — tied to an outer instance"],
        ["Access outer's non-static members directly?", "No (needs outer ref)", "Yes"],
        ["Access outer's static members directly?", "Yes",        "Yes"],
        ["Can be declared inside a block/method?", "No [VERIFY]", "Yes (local inner class)"],
      ],
    },
    {
      id: "table-string-equality",
      title: "<code>==</code> vs <code>.equals()</code> on <code>String</code>",
      headers: ["Comparison", "Meaning", "Example result"],
      rows: [
        ["<code>==</code>",       "Reference identity — same object?", "Usually false for <code>new String(\"x\")</code> pairs"],
        ["<code>.equals()</code>", "Value equality — same characters?", "True when contents match"],
        ["String-literal pool",   "Literals with identical text share one object",          "<code>\"hi\" == \"hi\"</code> is typically true [VERIFY]"],
      ],
    },
    {
      id: "table-final-uses",
      title: "<code>final</code> — where it applies",
      headers: ["Applied to", "Effect"],
      rows: [
        ["Field (primitive)",                "Value cannot change — a constant"],
        ["Field (reference)",                "Reference cannot be reassigned; <b>object itself still mutable</b>"],
        ["Method parameter",                  "Cannot be reassigned inside the method body"],
        ["Local variable",                    "May be assigned at most once"],
        ["Method (Ch.8)",                     "Cannot be overridden in a subclass"],
        ["Class (Ch.8)",                      "Cannot be subclassed"],
      ],
    },
    {
      id: "table-varargs-rules",
      title: "Varargs — rules and ambiguity triggers",
      headers: ["Rule / situation", "Legal?"],
      rows: [
        ["Varargs parameter appears last",               "<b>Yes</b>"],
        ["Varargs parameter followed by normal params",   "<b>No</b>"],
        ["Two varargs parameters in one method",          "<b>No</b>"],
        ["Calling <code>vaTest()</code> (zero args) when two varargs overloads exist with different element types", "<b>Ambiguous</b> — compile error"],
        ["Calling <code>vaTest(1)</code> when both <code>vaTest(int...)</code> and <code>vaTest(int, int...)</code> exist", "<b>Ambiguous</b>"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases ---------- */
  edgeCases: [
    {
      fact: "Two methods that differ ONLY in return type don't overload — it's a compile error.",
      explain: "Java resolves overloads by parameter list alone. The return type isn't part of the signature for overload-resolution purposes.",
      link: "overloading-methods",
    },
    {
      fact: "Calling <code>ob.test(someInt)</code> can invoke <code>test(double)</code>.",
      explain: "If no <code>test(int)</code> exists, Java widens the <code>int</code> argument to <code>double</code> and picks <code>test(double)</code>. Automatic widening participates in overload resolution.",
      link: "overload-resolution",
    },
    {
      fact: "Java is ALWAYS call-by-value — even for objects.",
      explain: "The value copied is the reference, not the object. Object fields appear shared because both copies point at the same heap object, but reassigning the parameter inside the method doesn't propagate to the caller.",
      link: "java-argument-passing",
    },
    {
      fact: "<code>void rebind(Test o) { o = new Test(1,1); }</code> does NOT change the caller's reference.",
      explain: "The parameter <code>o</code> is a copy of the caller's reference. Reassigning it replaces only the local copy. This is the acid test for 'not truly call-by-reference'.",
      link: "java-argument-passing",
    },
    {
      fact: "A recursive method without a base case blows the stack.",
      explain: "Each call pushes a new stack frame. With no termination, the JVM throws <code>StackOverflowError</code>. Always write the base case first.",
      link: "recursion",
    },
    {
      fact: "'Default' access is NOT a keyword.",
      explain: "When you omit <code>public</code>/<code>private</code>/<code>protected</code>, Java applies package-private access — visible in the same package only. There is no <code>default</code> modifier for members.",
      link: "access-control",
    },
    {
      fact: "Static methods cannot use <code>this</code>.",
      explain: "A static method is tied to the class, not an instance, so there's no current object for <code>this</code> to refer to. Same applies to <code>super</code>.",
      link: "static",
    },
    {
      fact: "Static blocks run exactly once — when the class is first loaded.",
      explain: "Before any static method is called or any object of the class is created. Great for complex static-field initialisation.",
      link: "static",
    },
    {
      fact: "<code>final</code> on a reference does NOT make the object immutable.",
      explain: "<code>final Box b = new Box(1, 2, 3); b.width = 999;</code> is perfectly legal. Only <code>b = anotherBox;</code> is rejected.",
      link: "final",
    },
    {
      fact: "<code>array.length</code> has no parentheses; <code>String.length()</code> does.",
      explain: "Array length is a field — capacity, fixed at creation. String length is a method. Don't mix them up.",
      link: "arrays-revisited",
    },
    {
      fact: "An outer class CANNOT see the inner class's private members without an Inner instance.",
      explain: "Inner can reach outer freely; outer must go through an Inner reference. The relationship is asymmetric.",
      link: "nested-inner-classes",
    },
    {
      fact: "Static nested class ≠ inner class.",
      explain: "Static nested = declared <code>static</code>; like a top-level class living inside another; cannot touch non-static members of the enclosing class directly. Inner = non-static nested; tied to an outer instance; can.",
      link: "nested-inner-classes",
    },
    {
      fact: "String literals are objects — and share memory via the string pool.",
      explain: "<code>\"hi\" == \"hi\"</code> may return <b>true</b> because both references point to the same pooled object. But <code>new String(\"hi\") == new String(\"hi\")</code> is false. Always use <code>.equals()</code> for value comparison.",
      link: "string-class",
    },
    {
      fact: "Strings are immutable — operations return new objects.",
      explain: "<code>s = s + \" world\";</code> does not mutate the old <code>s</code> — it creates a new String and points <code>s</code> at it. Old object is GC-eligible once no references remain.",
      link: "string-class",
    },
    {
      fact: "A varargs method parameter is secretly an array.",
      explain: "<code>int... v</code> becomes <code>int[] v</code> inside the method — you can loop with for-each, read <code>v.length</code>, index <code>v[i]</code>, etc.",
      link: "varargs",
    },
    {
      fact: "<code>vaTest()</code> with zero args can be AMBIGUOUS.",
      explain: "If both <code>vaTest(int...)</code> and <code>vaTest(boolean...)</code> exist, the empty call fits both equally — compile error. Add at least one argument to disambiguate, or remove one overload.",
      link: "varargs-overload",
    },
    {
      fact: "<code>var</code> cannot be used for fields or method parameters.",
      explain: "Only for local variables with an initialiser. The compiler needs an initialiser to infer the type.",
      link: "var-reference-types",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "Declaring two methods with same name + params but different return types: <code>int foo() { ... }</code> and <code>double foo() { ... }</code>",
      correct: "Give them different parameter lists, or use completely different names.",
      why: "Return type isn't part of the overload signature — the compiler treats these as duplicate declarations.",
    },
    {
      wrong: "Believing Java is call-by-reference for objects.",
      correct: "Java is call-by-value always — but when you pass an object, the VALUE copied is the reference.",
      why: "The distinction matters: you can mutate fields of the shared object, but you cannot replace the caller's variable from inside the method.",
    },
    {
      wrong: "<code>void rebind(Test o) { o = new Test(1, 1); }</code> — expecting caller's variable to now hold the new object.",
      correct: "Either mutate <code>o</code>'s fields, or return the new object and let the caller reassign.",
      why: "Reassigning a parameter only changes the local copy of the reference.",
    },
    {
      wrong: "Recursive method with no base case or wrong base case.",
      correct: "Always check your base case first and make sure every recursive call moves TOWARDS it.",
      why: "Missing base case → infinite recursion → <code>StackOverflowError</code>.",
    },
    {
      wrong: "<code>private</code> field directly read/written from another class.",
      correct: "Go through public getter/setter methods defined inside the class.",
      why: "<code>private</code> means same-class only. The point is encapsulation — expose a controlled API.",
    },
    {
      wrong: "Calling an instance method from <code>main</code> directly: <code>doSomething();</code> inside <code>public static void main</code>.",
      correct: "Either make <code>doSomething</code> static, or create an instance: <code>new MyClass().doSomething();</code>",
      why: "<code>main</code> is static. Static code can't call instance methods of the same class without an object.",
    },
    {
      wrong: "<code>final Box b = new Box(1,2,3); b = new Box(...)</code>, treating <code>final</code> as 'deep immutable'.",
      correct: "<code>final</code> only freezes the reference. Use immutable types or encapsulate the object's fields if you need deeper immutability.",
      why: "<code>b.width = 999</code> remains legal even on a <code>final</code> reference. Only reassignment of <code>b</code> itself is blocked.",
    },
    {
      wrong: "<code>array.length()</code>  or  <code>string.length</code>",
      correct: "<code>array.length</code>  (field)  and  <code>string.length()</code>  (method).",
      why: "Arrays expose a length field; String exposes a length method. Opposite conventions.",
    },
    {
      wrong: "<code>if (s1 == s2)</code> to compare string contents.",
      correct: "<code>if (s1.equals(s2))</code>",
      why: "<code>==</code> compares object references. Literals share the pool and may accidentally look equal, but <code>new String(\"hi\")</code> won't. <code>.equals()</code> is the only correct content-comparison.",
    },
    {
      wrong: "Trying to modify a <code>String</code> in place: <code>s.replace('a','b'); // s unchanged</code>",
      correct: "<code>s = s.replace('a', 'b');</code>  — reassign to the new String.",
      why: "Strings are immutable. All 'mutator' methods return a new String.",
    },
    {
      wrong: "Varargs parameter placed before a normal parameter: <code>void m(int... v, int x)</code>",
      correct: "Varargs must be LAST: <code>void m(int x, int... v)</code>",
      why: "Compiler rule. Otherwise parsing ambiguity would be intractable.",
    },
    {
      wrong: "Two varargs in one signature: <code>void m(int... a, double... b)</code>",
      correct: "Only one varargs per method. Collect into one or wrap in objects.",
      why: "Same reason — only the final parameter can be varargs.",
    },
    {
      wrong: "Overloading that causes <code>vaTest()</code> to be ambiguous.",
      correct: "Add a unique non-varargs overload or drop one of the overloads.",
      why: "If zero arguments can match multiple varargs overloads, the compiler refuses to pick one.",
    },
    {
      wrong: "<code>var x;</code>  — no initialiser.",
      correct: "<code>var x = 0;</code>  or  <code>int x;</code>",
      why: "<code>var</code> needs an initialiser to infer the type. It's not the same as TypeScript's <code>any</code>.",
    },
    {
      wrong: "Using <code>var</code> for class fields.",
      correct: "<code>var</code> is local only. Fields must declare an explicit type.",
      why: "Design choice — keeping fields explicit preserves API readability.",
    },
    {
      wrong: "Static method of class A calling instance method of class A directly.",
      correct: "<code>new A().instanceMethod();</code>  or make the called method static.",
      why: "Without an instance there's no <code>this</code> to bind — compile error.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Method overloading definition", back: "Multiple methods in one class sharing a name but with different parameter lists (number/type/order). A form of polymorphism." },
    { front: "Can overloads differ only in return type?", back: "No — compile error. Return type is not part of the signature for overload resolution." },
    { front: "Overload resolution order", back: "Exact match → widening → autoboxing → varargs. Tie = ambiguous call error." },
    { front: "Overloaded constructors", back: "Same rule as methods — signatures must differ by params. Declare a no-arg one explicitly if you also add parameterized ones and want <code>new T()</code> to work." },
    { front: "Java argument passing — the precise rule", back: "ALWAYS call-by-value. For primitives, the value is copied; for objects, the reference is copied (both references point to the same object)." },
    { front: "Can a method mutate the caller's object?", back: "Yes — via the copied reference you can set fields. But you cannot replace the caller's variable with a different object." },
    { front: "Recursion requirements", back: "A base case that stops recursion + a recursive case that makes progress toward it. Missing → StackOverflowError." },
    { front: "Access modifiers — four levels", back: "<code>public</code> (everywhere), <code>protected</code> (package + subclasses), default / no modifier (package only), <code>private</code> (same class only)." },
    { front: "Default access visibility", back: "Same package only. It's package-private. There is no <code>default</code> keyword." },
    { front: "Why is <code>main</code> static?", back: "It must run before any object exists — the JVM calls it without creating an instance of the class." },
    { front: "Three restrictions on static methods", back: "1) Only directly call other static methods of the class. 2) Only directly access static variables of the class. 3) Cannot use <code>this</code> or <code>super</code>." },
    { front: "Static block", back: "A <code>static { ... }</code> block that runs exactly once when the class is first loaded. Used to initialise static fields with computation." },
    { front: "Access static member by class name", back: "<code>ClassName.method()</code>, <code>ClassName.field</code>. No object needed." },
    { front: "Effect of <code>final</code> on a field", back: "Cannot be modified after initialisation — a constant. Must be initialised at declaration or in the constructor." },
    { front: "<code>final</code> on a reference variable", back: "The reference cannot be reassigned, but the object it points to is still mutable. Only reference binding is frozen." },
    { front: "<code>final</code> convention", back: "All uppercase identifier with underscores: <code>MAX_SIZE</code>, <code>FILE_QUIT</code>." },
    { front: "Array size field", back: "<code>array.length</code> — a field, no parentheses. Fixed at creation." },
    { front: "array.length vs String.length()", back: "Array: field (<code>arr.length</code>). String: method (<code>s.length()</code>)." },
    { front: "Nested class scope", back: "Bounded by the enclosing class. Nested class can access enclosing private members; the reverse requires going through a nested-class instance." },
    { front: "Static nested vs inner class", back: "Static nested: has <code>static</code> modifier; cannot access non-static members of outer directly. Inner: non-static nested; needs outer instance; can access everything in outer including privates." },
    { front: "String immutability", back: "Once created, a String's contents cannot change. All 'modifier' methods return a new String object." },
    { front: "Mutable String peers", back: "<code>StringBuffer</code> (thread-safe, older) and <code>StringBuilder</code> (faster, not thread-safe)." },
    { front: "String operator", back: "Only <code>+</code> — concatenates two strings. No other operators are defined for String." },
    { front: "String equality test", back: "Use <code>a.equals(b)</code> for content equality. <code>==</code> tests reference identity and is wrong for string comparison." },
    { front: "Command-line args in Java", back: "Passed as <code>String[] args</code> to <code>main</code>. First = <code>args[0]</code>. Always strings; parse with <code>Integer.parseInt</code> etc." },
    { front: "Varargs syntax", back: "<code>type... name</code> — e.g. <code>void m(int... v)</code>. Inside, <code>v</code> behaves as <code>int[]</code>." },
    { front: "Varargs rules", back: "Only ONE varargs per method, and it must be LAST." },
    { front: "Varargs ambiguity trigger", back: "Two varargs overloads that both accept a zero-arg call (e.g., <code>vaTest(int...)</code> and <code>vaTest(boolean...)</code>) — <code>vaTest()</code> is ambiguous." },
    { front: "<code>var</code> scope", back: "Local variables only, with an initialiser required. Cannot be used on fields, parameters, or without initialisation." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Which of these is NOT a valid way to overload a method?",
        options: [
          "Different number of parameters",
          "Different parameter types",
          "Different order of parameter types",
          "Different return type only",
        ],
        answer: 3,
        why: "Return type alone cannot distinguish overloads — parameter lists must differ.",
      },
      {
        q: "Method overloading is a form of:",
        options: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"],
        answer: 2,
        why: "Java supports compile-time polymorphism through method overloading.",
      },
      {
        q: "Given only <code>void test(double a)</code> and <code>void test(int a, int b)</code>, which overload runs for <code>ob.test(7)</code>?",
        options: [
          "<code>test(int a, int b)</code>",
          "<code>test(double a)</code>  — <code>int</code> widens to <code>double</code>",
          "Compile error — no <code>test(int)</code>",
          "Runtime error",
        ],
        answer: 1,
        why: "Java applies automatic widening during overload resolution; <code>int → double</code>.",
      },
      {
        q: "Java's argument-passing mechanism is:",
        options: [
          "Call-by-value for primitives, call-by-reference for objects",
          "Call-by-value for everything",
          "Call-by-reference for everything",
          "Depends on the <code>final</code> modifier",
        ],
        answer: 1,
        why: "Java is always call-by-value. For objects, the VALUE being copied is the reference — that's why object fields appear shared.",
      },
      {
        q: "Inside <code>void meth(Test o) { o = new Test(1,1); }</code>, what happens to the caller's variable after <code>ob.meth(ob)</code>?",
        options: [
          "<code>ob</code> now points to the new Test(1,1)",
          "<code>ob</code> is unchanged; a new Test was created and immediately abandoned",
          "Compile error",
          "NullPointerException",
        ],
        answer: 1,
        why: "Reassigning the parameter only changes the local copy of the reference. The caller's <code>ob</code> still points to its original object.",
      },
      {
        q: "A recursive method must have:",
        options: [
          "A loop",
          "A base case and a recursive case",
          "A <code>static</code> modifier",
          "Two parameters minimum",
        ],
        answer: 1,
        why: "Without a base case, the recursion never terminates → StackOverflowError.",
      },
      {
        q: "Which modifier makes a member accessible only inside its own package?",
        options: ["<code>public</code>", "<code>protected</code>", "<code>private</code>", "No modifier (default)"],
        answer: 3,
        why: "Default (package-private) = visible within the same package only.",
      },
      {
        q: "A <code>private</code> member is accessible from:",
        options: [
          "Anywhere",
          "Only within the same package",
          "Only within the same class",
          "Only subclasses",
        ],
        answer: 2,
        why: "<code>private</code> restricts to same-class members.",
      },
      {
        q: "Which is NOT a restriction of static methods?",
        options: [
          "Cannot use <code>this</code>",
          "Cannot use <code>super</code>",
          "Cannot call static methods directly",
          "Cannot access instance variables directly",
        ],
        answer: 2,
        why: "Static methods CAN (and often do) call other static methods directly. The other three are real restrictions.",
      },
      {
        q: "A <code>static</code> block is executed:",
        options: [
          "Every time an object is created",
          "Exactly once, when the class is first loaded",
          "Each time a static method is called",
          "At program exit",
        ],
        answer: 1,
        why: "Static blocks run once at class load time — before any static method is called or any instance is created.",
      },
      {
        q: "What's wrong with: <code>final Box b = new Box(1,2,3); b.width = 999;</code>",
        options: [
          "Compile error — final reference can't touch object",
          "Nothing wrong — final freezes only the reference, not the object",
          "Runtime error",
          "<code>width</code> must also be final",
        ],
        answer: 1,
        why: "<code>final</code> on a reference prevents reassignment of <code>b</code>. The object's fields are still mutable.",
      },
      {
        q: "Which gives you the size of an int array <code>nums</code>?",
        options: ["<code>nums.size()</code>", "<code>nums.length()</code>", "<code>nums.length</code>", "<code>length(nums)</code>"],
        answer: 2,
        why: "Array length is a field: <code>nums.length</code>. No parentheses.",
      },
      {
        q: "For a 2-D array <code>int[][] m = new int[3][5];</code>, what does <code>m.length</code> return?",
        options: ["3", "5", "15", "Compile error"],
        answer: 0,
        why: "A 2-D array is an array of 1-D arrays. Outer length = 3 (number of rows). <code>m[0].length</code> = 5.",
      },
      {
        q: "A static nested class (as opposed to an inner class):",
        options: [
          "Can access non-static members of the enclosing class directly",
          "Needs an instance of the enclosing class to exist",
          "Cannot access non-static members of the enclosing class directly",
          "Is implicitly final",
        ],
        answer: 2,
        why: "Because it's static, there is no implicit outer instance. It must go through an outer reference to reach non-static members.",
      },
      {
        q: "Which best describes <code>String</code> in Java?",
        options: [
          "Primitive type",
          "Mutable object",
          "Immutable object",
          "Array of <code>char</code>",
        ],
        answer: 2,
        why: "Strings are immutable — modifications return a new String. Mutable peers: StringBuffer / StringBuilder.",
      },
      {
        q: "<code>String a = new String(\"hi\"); String b = new String(\"hi\"); a == b;</code> evaluates to:",
        options: ["true", "false", "Compile error", "Depends on JVM"],
        answer: 1,
        why: "<code>==</code> compares references. Two separate <code>new String</code> objects with equal contents are distinct objects. Use <code>a.equals(b)</code> for content equality.",
      },
      {
        q: "<code>public static void main(String[] args)</code> — what does <code>args</code> hold?",
        options: [
          "Environment variables",
          "Command-line arguments as a String array",
          "JVM options",
          "The program name",
        ],
        answer: 1,
        why: "Words after the program name on the command line are passed in order — <code>args[0]</code>, <code>args[1]</code>, …",
      },
      {
        q: "Which varargs declaration is LEGAL?",
        options: [
          "<code>void m(int... v, int x)</code>",
          "<code>void m(int x, int... v)</code>",
          "<code>void m(int... a, double... b)</code>",
          "<code>void m(int x, int... v, boolean flag)</code>",
        ],
        answer: 1,
        why: "Varargs must be LAST and there must be only ONE varargs parameter.",
      },
      {
        q: "Given <code>static void vaTest(int... v)</code> and <code>static void vaTest(boolean... v)</code>, what is the status of <code>vaTest();</code>?",
        options: [
          "Calls <code>vaTest(int...)</code> with an empty array",
          "Calls <code>vaTest(boolean...)</code> with an empty array",
          "Ambiguous — compile error",
          "Runtime error",
        ],
        answer: 2,
        why: "Zero arguments fit both overloads equally; compiler refuses to choose.",
      },
      {
        q: "<code>var</code> (JDK 10+) can be used for:",
        options: [
          "Fields of a class",
          "Method parameters",
          "Local variables with an initialiser",
          "Array type declarations",
        ],
        answer: 2,
        why: "Local variable type inference requires an initialiser and applies to locals only.",
      },
    ],

    short: [
      {
        q: "Define method overloading. What distinguishes overloaded methods, and what does NOT?",
        model: "Method overloading is the practice of defining two or more methods in the same class that share a name but have different <b>parameter lists</b>. The parameter lists can differ by number of parameters, types of parameters, or order of parameter types. Overloaded methods may also have different return types, but return type alone is NOT sufficient — two methods that differ only in return type are a compile error, because Java resolves overloads based on the argument types at the call site, not the context of the return. Overloading is a form of compile-time polymorphism.",
      },
      {
        q: "Explain overload resolution, including the role of automatic type conversions, with an example.",
        model: "When you call an overloaded method, the Java compiler looks at the types of the arguments and tries to find the most specific matching overload. It proceeds roughly in order: (1) exact match, (2) widening primitive conversion, (3) autoboxing / unboxing, (4) varargs. For example, given only <code>void test(double a)</code> and <code>void test(int a, int b)</code>, the call <code>ob.test(7)</code> where <code>7</code> is an <code>int</code> does not match either exactly, but the single-argument call widens <code>int → double</code> and invokes <code>test(double)</code>. If two overloads tie at the same step, the compiler reports an ambiguous-call error.",
      },
      {
        q: "Describe precisely how Java passes arguments to methods. Cover both primitives and objects.",
        model: "Java always uses <b>call-by-value</b>. What differs is the kind of value that's copied. For primitive types (<code>int</code>, <code>double</code>, etc.) the value itself is copied into the parameter — mutations of the parameter are invisible to the caller. For objects (reference types), the <b>reference</b> is copied into the parameter. Both the copy and the caller's variable now refer to the same heap object, so if you <i>mutate fields</i> through the parameter you see the change outside the method. However, if you <i>reassign</i> the parameter itself (e.g. <code>o = new Test(...)</code>), only the local copy is redirected — the caller's variable is unaffected. This is why saying Java is 'call-by-reference for objects' is wrong in the strict sense, even though the effect on field mutation resembles reference semantics.",
      },
      {
        q: "What is a recursive method? Give an example and explain the two parts it must contain.",
        model: "A recursive method is one that calls itself. It must contain a <b>base case</b> — a condition under which the method returns directly without recursing — and a <b>recursive case</b> that makes progress toward the base case by calling itself on a simpler input. Without a base case, recursion never stops and the JVM eventually runs out of stack space, throwing <code>StackOverflowError</code>. The classic example is factorial: <code>int fact(int n) { if (n == 1) return 1; return fact(n - 1) * n; }</code>. Here <code>n == 1</code> is the base case and <code>fact(n - 1)</code> is the recursive call, decreasing <code>n</code> toward 1.",
      },
      {
        q: "List Java's four access levels and state what each permits.",
        model: "<b>public</b> members are accessible from any code anywhere, across packages and regardless of class relationship. <b>protected</b> members are accessible within the same package and from subclasses (in any package); this level only becomes meaningful when inheritance is involved. <b>Default</b> (no modifier, also called package-private) means the member is accessible only within its own package — not from outside it, even by subclasses. <b>private</b> is the most restrictive: the member is accessible only to other members of the same class. Used together with public getters/setters, <code>private</code> is the core of encapsulation.",
      },
      {
        q: "State the three main restrictions on static methods and briefly explain why each exists.",
        model: "First, a static method can directly call only other <b>static methods</b> of its class, because without an instance there's no way to resolve an instance-method call. Second, a static method can directly access only <b>static variables</b> of its class — instance variables belong to individual objects, and no object is implied. Third, a static method cannot use <b>this</b> or <b>super</b>, because <code>this</code> refers to the current object (there is none) and <code>super</code> refers to the current object's superclass (same reason). These restrictions fall out of one root cause: a static member is tied to the class, not to any specific instance.",
      },
      {
        q: "Explain what <code>final</code> means when applied to a field, a parameter, a local variable, and a reference-typed variable. Mention the common pitfall.",
        model: "On a <b>field</b>, <code>final</code> means the field's value cannot change after initialisation — it's a constant, and must be initialised at declaration or within the constructor. Common convention is to use ALL_CAPS naming. On a <b>parameter</b>, <code>final</code> prevents you from reassigning the parameter inside the method body. On a <b>local variable</b>, <code>final</code> restricts the variable to at most one assignment. The crucial pitfall is with <b>reference-typed variables</b>: <code>final</code> freezes only the reference, not the object. For <code>final Box b = new Box(1,2,3);</code>, you cannot do <code>b = otherBox;</code>, but you CAN do <code>b.width = 999;</code> because the object's fields remain mutable. True deep immutability requires either primitive/String fields or constructing an immutable class explicitly.",
      },
      {
        q: "Distinguish a static nested class from an inner class. When should you use each?",
        model: "A <b>static nested class</b> is declared with the <code>static</code> modifier. It behaves like a top-level class that happens to live inside another for namespacing. It has no implicit reference to an enclosing instance, so it cannot access the outer class's non-static members directly — it must be given an outer reference. An <b>inner class</b> is a non-static nested class. Every inner-class instance is tied to an instance of the outer class and has full access to all outer members, including privates, as though they were its own. Use a static nested class when the helper type is conceptually part of the outer type but does not depend on any single outer instance (e.g. a static factory, a node in a data structure). Use an inner class when each instance needs to cooperate with a specific outer-class instance (e.g. an iterator that walks its enclosing collection).",
      },
      {
        q: "Why are Strings immutable in Java, and how should you compare two strings for content equality?",
        model: "String objects in Java are immutable: once constructed, their contents cannot be modified. Any 'modifier' method returns a new String instead. Immutability enables safe sharing (including in the string pool), cleanly cache-friendly hashing, and thread safety without synchronisation. If you need a mutable sequence of characters, Java provides the peer classes <code>StringBuffer</code> (thread-safe) and <code>StringBuilder</code> (faster, not thread-safe). To compare strings for <b>content equality</b> always use <code>s1.equals(s2)</code>; <code>s1 == s2</code> compares references and will return false for strings constructed with <code>new String(\"…\")</code> even when the contents match. The string pool can make <code>==</code> on literals happen to return true, but you should never rely on that.",
      },
      {
        q: "Describe varargs, state the two rules, and explain how ambiguity can arise when varargs methods are overloaded.",
        model: "A <b>varargs</b> (variable-length argument) parameter is written with three dots, e.g. <code>void vaTest(int... v)</code>. The method can be called with any number of arguments of the element type, including zero; inside the method, <code>v</code> behaves as an ordinary array <code>int[]</code>. Two rules apply: (1) the varargs parameter must be the <b>last</b> declared parameter, and (2) there can be at most <b>one</b> varargs parameter per method. Overloading varargs is allowed but can create ambiguity: if two overloads like <code>vaTest(int...)</code> and <code>vaTest(boolean...)</code> both accept a zero-argument call, then <code>vaTest();</code> is ambiguous and won't compile. Similarly, <code>vaTest(int...)</code> and <code>vaTest(int, int...)</code> both accept <code>vaTest(1)</code>, and the compiler cannot choose between them. Add a non-varargs overload or remove one to disambiguate.",
      },
    ],

    past: [],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Overloading",
      items: [
        "Same name, different param lists",
        "Return type alone = NOT enough",
        "Form of polymorphism",
        "Resolution: exact → widen → box → varargs",
      ],
    },
    {
      title: "Argument passing",
      items: [
        "Java = call-by-VALUE always",
        "Primitive → value copied; caller unchanged",
        "Object → REFERENCE copied; same object",
        "Mutation via param: visible outside",
        "Reassign param: NOT visible outside",
      ],
    },
    {
      title: "Recursion",
      items: [
        "Base case + recursive case",
        "No base case → StackOverflowError",
        "Always move toward base case",
      ],
    },
    {
      title: "Access modifiers",
      items: [
        "<code>public</code> — everywhere",
        "<code>protected</code> — package + subclasses",
        "default (no modifier) — package only",
        "<code>private</code> — same class only",
      ],
    },
    {
      title: "<code>static</code>",
      items: [
        "Belongs to class, not instance",
        "Callable before any object exists",
        "Access via <code>Class.member</code>",
        "No <code>this</code>, no <code>super</code>",
        "Only touch static members directly",
        "<code>static { }</code> runs once at class load",
      ],
    },
    {
      title: "<code>final</code>",
      items: [
        "Field → constant (UPPER_CASE)",
        "Param / local → cannot reassign",
        "Reference var → ref frozen, object mutable",
        "Must initialise at declaration",
      ],
    },
    {
      title: "Arrays & Strings",
      items: [
        "Arrays are objects — <code>arr.length</code> field",
        "Strings immutable — ops return new String",
        "Mutable peers: StringBuffer / StringBuilder",
        "<code>s.equals(t)</code> for content, NOT <code>==</code>",
        "Single String operator: <code>+</code>",
      ],
    },
    {
      title: "Nested / inner classes",
      items: [
        "Scope bounded by enclosing class",
        "Static nested → like a top-level inside",
        "Inner = non-static → has outer instance",
        "Inner can see outer's privates",
        "Outer can't see inner's privates w/o instance",
      ],
    },
    {
      title: "Varargs & <code>var</code>",
      items: [
        "<code>type... name</code> inside = array",
        "Varargs LAST, only ONE",
        "Zero-arg call can be ambiguous",
        "<code>var</code> = local only, needs initialiser",
        "<code>var</code> NOT for fields / params",
      ],
    },
  ],
};

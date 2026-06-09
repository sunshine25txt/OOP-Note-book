/* =============================================================
   Chapter 14 — Generics
   Source: L14_CH14 slides + Schildt Ch.14.
   Generics = compile-time type parameters that give type safety
   and remove casts. They feel simple but hide two hard ideas:
   erasure (runtime has no type params) and wildcards (? with
   bounds). Both are exam favorites.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[14] = {
  n: 14,
  title: "Generics",
  subtitle: "Chapter 14 · Lecture 14",
  pdfPath: "../assets/pdfs/L14_CH14_Generics.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "State the two problems generics solve: type safety and explicit casts.",
    "Declare a generic class <code>Gen&lt;T&gt;</code> and instantiate it with a concrete type argument.",
    "Explain why <code>Gen&lt;Integer&gt;</code> and <code>Gen&lt;String&gt;</code> are <b>not</b> related by inheritance.",
    "Write a generic class with <b>two</b> type parameters <code>&lt;T, V&gt;</code>.",
    "Apply a <b>bounded type parameter</b> <code>&lt;T extends Number&gt;</code> and explain why the bound is needed.",
    "Distinguish the three wildcard forms: <code>?</code>, <code>? extends T</code>, <code>? super T</code> (PECS).",
    "Write a <b>generic method</b> with its own type parameter list.",
    "Write a <b>generic constructor</b> inside a non-generic class.",
    "Declare and implement a <b>generic interface</b>.",
    "Describe <b>raw types</b> and why they exist (legacy compatibility) and why they're unsafe.",
    "Explain <b>type erasure</b>: what the JVM actually sees at runtime.",
    "Recognise <b>bridge methods</b> and why the compiler inserts them.",
    "List the classic generics <b>restrictions</b>: no <code>new T()</code>, no generic static members, no generic arrays, no generic Throwables.",
    "Use the <b>diamond operator</b> <code>&lt;&gt;</code> and explain how type inference fills it in.",
  ],

  /* ---------- 2. Pre-quiz ---------- */
  preQuiz: [
    {
      q: "What does <code>&lt;T&gt;</code> in <code>class Gen&lt;T&gt;</code> represent?",
      options: [
        "A reserved Java keyword",
        "A type parameter — a placeholder for an actual type supplied at use",
        "A compile-time macro expanded by javac",
        "An annotation on the class",
      ],
      answer: 1,
      why: "<code>T</code> is a type parameter. At use, you supply a concrete reference type (<code>Integer</code>, <code>String</code>, …) that replaces <code>T</code> throughout the class.",
    },
    {
      q: "<code>Gen&lt;Integer&gt; a = new Gen&lt;Integer&gt;(); Gen&lt;Number&gt; b = a;</code> — result?",
      options: ["compiles", "compile error", "runtime ClassCastException", "runs silently"],
      answer: 1,
      why: "Generic types are <b>invariant</b>. <code>Gen&lt;Integer&gt;</code> is not a subtype of <code>Gen&lt;Number&gt;</code> even though <code>Integer</code> is a subtype of <code>Number</code>. Use <code>? extends Number</code> if you need that.",
    },
    {
      q: "Which of these is <b>illegal</b>?",
      options: [
        "<code>class Gen&lt;T&gt; { T ob; }</code>",
        "<code>class Gen&lt;T&gt; { static T ob; }</code>",
        "<code>&lt;T&gt; T first(T[] a) { return a[0]; }</code>",
        "<code>class Gen&lt;T extends Number&gt; {}</code>",
      ],
      answer: 1,
      why: "A static field cannot use the class's type parameter — static members are shared across <i>all</i> instantiations, but <code>T</code> is instance-level.",
    },
    {
      q: "Inside <code>Gen&lt;T&gt;</code>, <code>T x = new T();</code> is:",
      options: ["legal", "compile error", "legal only if T extends Object", "runtime error"],
      answer: 1,
      why: "You cannot instantiate a type parameter. Erasure replaces <code>T</code> with <code>Object</code> (or its bound) at runtime, so the JVM has no constructor to call.",
    },
    {
      q: "After erasure, <code>Gen&lt;T&gt;</code> becomes:",
      options: [
        "<code>Gen&lt;Object&gt;</code>",
        "<code>Gen</code> with <code>T</code> replaced by its bound (or <code>Object</code> if unbounded)",
        "Deleted at runtime",
        "A new class per instantiation",
      ],
      answer: 1,
      why: "Erasure replaces every type parameter with its <i>erasure</i> — the bound if declared, else <code>Object</code> — and inserts casts at usage sites.",
    },
    {
      q: "<code>List&lt;? super Integer&gt;</code> accepts writes of:",
      options: [
        "Any <code>Number</code>",
        "Only <code>Integer</code> and its subtypes",
        "Only <code>Object</code>",
        "Nothing — it's read-only",
      ],
      answer: 1,
      why: "Lower-bounded wildcard <code>? super Integer</code> means \"some unknown type that is <code>Integer</code> or a supertype of it\". You can safely <code>add(Integer)</code> — any Integer fits. Reading gives back <code>Object</code>.",
    },
  ],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "why-generics",
      title: "Why generics exist — the pre-JDK 5 pain",
      body: `
        <p>Before JDK 5, collections held <code>Object</code>. You put anything in and had to
        cast on the way out, trusting yourself to remember the type.</p>

<pre><code>// Pre-JDK 5 style
List list = new ArrayList();
list.add("hello");
list.add(42);                       // silently accepted
String s = (String) list.get(1);    // ClassCastException at runtime
</code></pre>

        <p>Two problems:</p>
        <ol>
          <li><b>No type safety</b> — the compiler lets you mix apples and oranges.</li>
          <li><b>Explicit casts</b> everywhere — noisy and error-prone.</li>
        </ol>

        <p><b>Generics</b> (JDK 5) let you parameterise a class or method with a type. The
        compiler then enforces that type and inserts the casts for you.</p>

<pre><code>List&lt;String&gt; list = new ArrayList&lt;&gt;();
list.add("hello");
list.add(42);                       // compile error
String s = list.get(0);             // no cast needed
</code></pre>

        <p><b>One-line definition:</b> a generic is a class, interface, or method that takes
        one or more <i>type parameters</i>, supplied when you use it.</p>
      `,
      why: "Exam intro question: \"What two problems do generics solve?\" — type safety + eliminated casts.",
    },

    {
      id: "simple-generic",
      title: "A simple generic class",
      body: `
        <p>Declare the type parameter in angle brackets after the class name. Use it wherever
        you'd normally write a type.</p>

<pre><code>class Gen&lt;T&gt; {
    T ob;                         // T is a type

    Gen(T o)    { ob = o; }
    T   getob() { return ob; }
    void showType() {
        System.out.println("Type of T is " + ob.getClass().getName());
    }
}

Gen&lt;Integer&gt; iOb = new Gen&lt;Integer&gt;(88);
iOb.showType();                   // java.lang.Integer
int v = iOb.getob();              // no cast

Gen&lt;String&gt; sOb = new Gen&lt;String&gt;("Generics Test");
</code></pre>

        <p><b>Terminology to burn in:</b></p>
        <ul>
          <li><b>Type parameter</b> — the <code>T</code> in <code>Gen&lt;T&gt;</code> (placeholder).</li>
          <li><b>Type argument</b> — the <code>Integer</code> in <code>Gen&lt;Integer&gt;</code> (what you pass).</li>
          <li><b>Parameterised type</b> — the whole expression <code>Gen&lt;Integer&gt;</code>.</li>
          <li><b>Generic type / raw type</b> — <code>Gen&lt;T&gt;</code> declaration / <code>Gen</code> used without arguments.</li>
        </ul>

        <p><b>Conventions</b> (not enforced, but universal): <code>T</code> = Type,
        <code>E</code> = Element, <code>K, V</code> = Key/Value, <code>N</code> = Number,
        <code>R</code> = Return.</p>
      `,
      why: "First page of every generics paper — define the terms precisely.",
    },

    {
      id: "reference-only",
      title: "Generics only work with reference types",
      body: `
        <p>A type argument must be a reference type. Primitives are not allowed:</p>

<pre><code>Gen&lt;int&gt;     bad = ...;   // compile error
Gen&lt;Integer&gt; ok  = ...;   // fine — use the wrapper
</code></pre>

        <p>This is <i>the</i> reason autoboxing matters for generics. To store an
        <code>int</code> in <code>List&lt;Integer&gt;</code> the compiler autoboxes it.</p>

        <p>Why the restriction? Erasure replaces <code>T</code> with <code>Object</code> (or
        the bound) at runtime. Primitives don't extend <code>Object</code>, so they can't
        occupy that slot.</p>
      `,
      why: "Common trick question: \"Why can't you write <code>List&lt;int&gt;</code>?\"",
    },

    {
      id: "invariance",
      title: "Generic types are invariant — no subtyping by type argument",
      body: `
        <p>Even though <code>Integer</code> is a subtype of <code>Number</code>,
        <code>Gen&lt;Integer&gt;</code> is <b>not</b> a subtype of <code>Gen&lt;Number&gt;</code>.
        The parameterised types are distinct and unrelated.</p>

<pre><code>Gen&lt;Integer&gt; iOb = new Gen&lt;Integer&gt;(88);
Gen&lt;Number&gt;  nOb = iOb;       // compile error
</code></pre>

        <p><b>Why so strict?</b> Imagine it were allowed:</p>

<pre><code>List&lt;Integer&gt; ints = new ArrayList&lt;&gt;();
List&lt;Number&gt;  nums = ints;          // pretend this compiled
nums.add(3.14);                     // Double into List&lt;Integer&gt; — disaster
Integer i = ints.get(0);            // ClassCastException
</code></pre>

        <p>The fix is <b>wildcards</b> (below): <code>List&lt;? extends Number&gt;</code> is
        the common supertype of <code>List&lt;Integer&gt;</code>, <code>List&lt;Double&gt;</code>,
        etc. — but you can only <i>read</i> from it.</p>
      `,
      why: "Midterm classic: \"Does <code>List&lt;Integer&gt;</code> extend <code>List&lt;Number&gt;</code>?\" — No.",
    },

    {
      id: "two-params",
      title: "Multiple type parameters",
      body: `
        <p>Separate parameters with commas. Each is independent.</p>

<pre><code>class TwoGen&lt;T, V&gt; {
    T ob1;  V ob2;
    TwoGen(T o1, V o2) { ob1 = o1; ob2 = o2; }
    void showTypes() {
        System.out.println("T = " + ob1.getClass().getName());
        System.out.println("V = " + ob2.getClass().getName());
    }
    T getob1() { return ob1; }
    V getob2() { return ob2; }
}

TwoGen&lt;Integer, String&gt; x = new TwoGen&lt;&gt;(88, "Generics");
</code></pre>

        <p>You can pass the same type twice: <code>TwoGen&lt;String, String&gt;</code> is
        legal. The parameters are positional.</p>

        <p><b>General form</b> of a generic class:</p>

<pre><code>class class-name&lt;type-param-list&gt; { ... }
class-name&lt;type-arg-list&gt; var = new class-name&lt;type-arg-list&gt;(...);
</code></pre>
      `,
      why: "Common coding question: write a <code>Pair&lt;K,V&gt;</code> class.",
    },

    {
      id: "bounded",
      title: "Bounded type parameters",
      body: `
        <p>Sometimes <code>T</code> must be at least some type so you can call its methods.
        Use <code>extends</code> to set an <b>upper bound</b>:</p>

<pre><code>class Stats&lt;T extends Number&gt; {        // T is Number or a subclass
    T[] nums;
    Stats(T[] o) { nums = o; }
    double average() {
        double sum = 0.0;
        for (T n : nums) sum += n.doubleValue();   // legal because T extends Number
        return sum / nums.length;
    }
}
</code></pre>

        <p>Without <code>extends Number</code> you could not call <code>doubleValue()</code>
        — the compiler only knows about <code>Object</code>'s methods on an unbounded
        <code>T</code>.</p>

        <p><b>Multiple bounds</b> with <code>&amp;</code>. The class bound (if any) comes
        first, interfaces after:</p>

<pre><code>&lt;T extends Number &amp; Comparable&lt;T&gt; &amp; Serializable&gt;
</code></pre>

        <p>An unbounded <code>T</code> behaves as if bounded by <code>Object</code>.</p>
      `,
      why: "You need bounds to call any method other than <code>Object</code>'s on <code>T</code>. Every real generic problem uses them.",
    },

    {
      id: "wildcards",
      title: "Wildcards — the ? type",
      body: `
        <p>A wildcard (<code>?</code>) says "some unknown type". It gives you a way to
        accept many parameterised types in <i>one</i> method, without committing to which.</p>

<pre><code>class Stats&lt;T extends Number&gt; {
    // ...
    // Accept any Stats, regardless of T
    boolean sameAvg(Stats&lt;?&gt; other) {
        return average() == other.average();
    }
}

Stats&lt;Integer&gt; ia = new Stats&lt;&gt;(new Integer[]{1,2,3});
Stats&lt;Double&gt;  da = new Stats&lt;&gt;(new Double[]{1.0,2.0,3.0});
ia.sameAvg(da);      // fine — wildcards allow it
</code></pre>

        <p><code>Stats&lt;?&gt;</code> is the common supertype of every <code>Stats&lt;X&gt;</code>.
        Reading from <code>Stats&lt;?&gt;</code> gives <code>Object</code>. You generally
        <b>cannot write</b> to it (the element type is unknown).</p>
      `,
      why: "Without wildcards you'd need an overload per type argument. Exam loves \"why can't you use <code>Stats&lt;T&gt;</code> here?\".",
    },

    {
      id: "bounded-wildcards",
      title: "Bounded wildcards — PECS",
      body: `
        <p>Unbounded <code>?</code> is often too permissive. Two bounds tighten it:</p>

        <ul>
          <li><b>Upper-bounded</b>: <code>? extends T</code> — any subtype of <code>T</code>.
            <i>Producer</i>: you read <code>T</code>s out of it.</li>
          <li><b>Lower-bounded</b>: <code>? super T</code> — any supertype of <code>T</code>.
            <i>Consumer</i>: you write <code>T</code>s into it.</li>
        </ul>

<pre><code>class TwoD { int x, y; ... }
class ThreeD extends TwoD { int z; ... }
class FourD  extends ThreeD { int t; ... }

// Print coords of any TwoD list (or its subclass lists)
static void showXY(List&lt;? extends TwoD&gt; list) {
    for (TwoD p : list) System.out.println(p.x + "," + p.y);
    // list.add(new TwoD(...));   // compile error — write forbidden
}

// Pour Integers into any container that accepts Integer or wider
static void addInts(List&lt;? super Integer&gt; list) {
    list.add(1); list.add(2);                  // fine
    // Integer i = list.get(0);                // compile error — read gives Object
}
</code></pre>

        <p><b>PECS mnemonic</b> (Joshua Bloch):</p>
        <blockquote><b>P</b>roducer <b>E</b>xtends, <b>C</b>onsumer <b>S</b>uper.</blockquote>
        <p>If the parameterised thing <i>produces</i> <code>T</code> (you read from it), use
        <code>? extends T</code>. If it <i>consumes</i> <code>T</code> (you write into it),
        use <code>? super T</code>. Both read and write → invariant <code>List&lt;T&gt;</code>.</p>
      `,
      why: "Bounded wildcards are the most over-tested and under-understood part of generics.",
    },

    {
      id: "generic-methods",
      title: "Generic methods",
      body: `
        <p>A method can declare its own type parameters, independent of its enclosing class.
        The parameter list goes <b>before</b> the return type.</p>

<pre><code>class GenMethDemo {
    // &lt;T, V extends T&gt; is this method's own parameter list
    static &lt;T, V extends T&gt; boolean isIn(T x, V[] y) {
        for (V v : y) if (x.equals(v)) return true;
        return false;
    }
}

Integer[] ns = { 1, 2, 3, 4, 5 };
boolean ok = GenMethDemo.&lt;Integer, Integer&gt;isIn(2, ns);
boolean ok2 = GenMethDemo.isIn(2, ns);           // inferred — same call
</code></pre>

        <p><b>Key points:</b></p>
        <ul>
          <li>Parameter list <code>&lt;T, V extends T&gt;</code> sits between
            <code>static</code>/modifiers and the return type.</li>
          <li>Method type parameters are independent of any class type parameters.</li>
          <li>The compiler usually <b>infers</b> them from the call's arguments — you rarely
            write <code>Class.&lt;Integer, Integer&gt;isIn(...)</code> explicitly.</li>
          <li>Instance (non-static) generic methods work identically.</li>
        </ul>
      `,
      why: "You'll write a generic method on every exam. Put the parameter list in the right place.",
    },

    {
      id: "generic-ctor",
      title: "Generic constructors",
      body: `
        <p>A constructor can be generic even if its enclosing class is not. Type parameter
        list goes <b>before</b> the constructor name.</p>

<pre><code>class GenCons {
    private double val;

    &lt;T extends Number&gt; GenCons(T arg) {
        val = arg.doubleValue();
    }
    void show() { System.out.println(val); }
}

new GenCons(100);       // T = Integer
new GenCons(123.5F);    // T = Float
</code></pre>

        <p>Class is ordinary — only the constructor is generic. Same rules as generic
        methods: bound with <code>extends</code>, compiler infers the argument.</p>
      `,
      why: "Trick question: constructor has a parameter list but the class doesn't. Yes, allowed.",
    },

    {
      id: "generic-interfaces",
      title: "Generic interfaces",
      body: `
        <p>Interfaces can declare type parameters just like classes:</p>

<pre><code>interface MinMax&lt;T extends Comparable&lt;T&gt;&gt; {
    T min();
    T max();
}

class MyClass&lt;T extends Comparable&lt;T&gt;&gt; implements MinMax&lt;T&gt; {
    T[] vals;
    MyClass(T[] o) { vals = o; }
    public T min() {
        T v = vals[0];
        for (int i = 1; i &lt; vals.length; i++)
            if (vals[i].compareTo(v) &lt; 0) v = vals[i];
        return v;
    }
    public T max() {
        T v = vals[0];
        for (int i = 1; i &lt; vals.length; i++)
            if (vals[i].compareTo(v) &gt; 0) v = vals[i];
        return v;
    }
}
</code></pre>

        <p><b>Rule</b>: if the interface is generic, either:</p>
        <ul>
          <li>Pass the type parameter through from the class, as above, or</li>
          <li>Supply a concrete type: <code>class StringBox implements MinMax&lt;String&gt;</code>.</li>
        </ul>

        <p>If <code>MyClass</code> implements <code>MinMax&lt;T&gt;</code>, <code>MyClass</code>
        itself must either be generic in <code>T</code> or fix <code>T</code> concretely.</p>
      `,
      why: "The <code>Comparable&lt;T&gt;</code> example returns every term — know the pattern.",
    },

    {
      id: "raw-types",
      title: "Raw types and legacy code",
      body: `
        <p>Pre-generics code used <code>List</code>, <code>Map</code>, etc. without type
        arguments. Java keeps those spellings legal for compatibility — they are called
        <b>raw types</b>.</p>

<pre><code>Gen raw = new Gen(Double.valueOf(3.14));    // raw — no type arg
Gen&lt;Integer&gt; iOb = new Gen&lt;&gt;(88);

iOb = raw;         // unchecked warning — you said it's Integer, but raw can hold anything
int i = iOb.getob(); // ClassCastException — actually a Double
</code></pre>

        <p><b>Using raw types loses all the guarantees generics give you</b>:</p>
        <ul>
          <li>No compile-time type checks — you can put in anything.</li>
          <li>The compiler emits <b>unchecked warnings</b> — don't suppress them lazily.</li>
          <li>Errors surface as <code>ClassCastException</code> at unrelated points in
            your program.</li>
        </ul>

        <p>Rule: treat raw types as legacy-only. In new code, always parameterise (use
        <code>&lt;?&gt;</code> if you truly don't care about the type).</p>
      `,
      why: "Raw-types question appears as \"what's wrong with this code?\" on most papers.",
    },

    {
      id: "hierarchy",
      title: "Generic class hierarchies",
      body: `
        <p>A generic class can be a superclass or subclass — you just have to carry the type
        parameter through.</p>

<pre><code>class Gen&lt;T&gt; {
    T ob;
    Gen(T o) { ob = o; }
    T getob() { return ob; }
}

// Gen2 adds its own parameter V, passes T up to Gen
class Gen2&lt;T, V&gt; extends Gen&lt;T&gt; {
    V ob2;
    Gen2(T o, V o2) { super(o); ob2 = o2; }
    V getob2() { return ob2; }
}
</code></pre>

        <p>A <b>non-generic class can extend a specific parameterisation</b> of a generic:</p>

<pre><code>class NonGen extends Gen&lt;Integer&gt; {
    NonGen(Integer o) { super(o); }
}
</code></pre>

        <p>Inheritance and <code>instanceof</code>: at runtime, generic information is
        erased. So <code>iOb instanceof Gen&lt;Integer&gt;</code> is illegal; use
        <code>iOb instanceof Gen&lt;?&gt;</code> or just <code>iOb instanceof Gen</code>.</p>
      `,
      why: "Hierarchy question + runtime type check trap — knowing both is a free mark.",
    },

    {
      id: "erasure",
      title: "Erasure — what the JVM actually sees",
      body: `
        <p>Generics are a <b>compile-time</b> feature. At runtime the JVM has no idea that a
        <code>List&lt;Integer&gt;</code> is any different from a <code>List&lt;String&gt;</code>
        — both are just <code>List</code>.</p>

        <p><b>Process:</b></p>
        <ol>
          <li>The compiler checks your code against the declared type parameters.</li>
          <li>It then <b>erases</b> every type parameter:
            <ul>
              <li>Unbounded <code>T</code> → <code>Object</code>.</li>
              <li>Bounded <code>T extends Number</code> → <code>Number</code>.</li>
            </ul>
          </li>
          <li>It inserts <b>casts</b> at every usage site so the untyped bytecode still
            returns the right type to the caller.</li>
        </ol>

<pre><code>// What you write:
class Gen&lt;T extends Number&gt; { T ob; T getob() { return ob; } }

// What javac emits (conceptually):
class Gen { Number ob; Number getob() { return ob; } }
// and at callers: Integer i = (Integer) g.getob();
</code></pre>

        <p><b>Consequences:</b></p>
        <ul>
          <li>Only one <code>.class</code> file per generic class, not one per instantiation
            (unlike C++ templates).</li>
          <li>You cannot use <code>T</code> in anything the JVM needs type info for at
            runtime: <code>new T()</code>, <code>new T[10]</code>,
            <code>x instanceof T</code>, <code>class T</code>.</li>
          <li><code>getClass()</code> on a <code>List&lt;Integer&gt;</code> returns the
            same <code>Class</code> as on <code>List&lt;String&gt;</code>.</li>
        </ul>
      `,
      why: "Erasure explains <i>every</i> generics restriction. If you only remember one concept, make it this.",
    },

    {
      id: "bridge-methods",
      title: "Bridge methods — why the compiler adds hidden methods",
      body: `
        <p>Erasure can create a mismatch: the subclass's overriding method has a different
        erased signature than the superclass's method. To preserve polymorphism, the
        compiler inserts a <b>bridge method</b>.</p>

<pre><code>class Gen&lt;T&gt;      { T getob() { return ob; } }   // erased to Object getob()
class Gen2 extends Gen&lt;String&gt; {
    String getob() { return "..."; }                     // you wrote this
    // Compiler also inserts:
    //   Object getob() { return this.getob(); }          // bridge method
}
</code></pre>

        <p>At runtime when the JVM dispatches <code>getob()</code> through a
        <code>Gen</code> reference, it goes via the bridge, which in turn calls the
        string-returning override. You won't see bridge methods in source, but you'll see
        them with <code>javap</code>.</p>
      `,
      why: "Short-answer favorite: \"What is a bridge method and why does the compiler create one?\".",
    },

    {
      id: "ambiguity",
      title: "Ambiguity errors",
      body: `
        <p>Two overloads that look distinct <i>before</i> erasure can collide <i>after</i>
        erasure.</p>

<pre><code>class MyGenClass&lt;T, V&gt; {
    void set(T a) { ... }    // after erasure: set(Object)
    void set(V b) { ... }    // after erasure: set(Object)  —  CLASH
}
</code></pre>

        <p>Both methods erase to the same signature — the compiler cannot tell them apart at
        the bytecode level and rejects the class. Fix by giving at least one a bound that
        produces a different erasure, or by renaming.</p>
      `,
      why: "Trap: you see two different type parameters and assume they're different signatures.",
    },

    {
      id: "restrictions",
      title: "Restrictions — the things you can't do",
      body: `
        <p>All these fall out of erasure. Learn the list; exam questions love it.</p>

        <ol>
          <li><b>Cannot instantiate a type parameter.</b>
<pre><code>class Gen&lt;T&gt; { T x = new T(); }   // ERROR
</code></pre>
          The JVM doesn't know which class to call the constructor on. Workaround: pass
          a <code>Supplier&lt;T&gt;</code> or a <code>Class&lt;T&gt;</code>.</li>

          <li><b>Cannot use a type parameter in a static field or static method.</b>
<pre><code>class Gen&lt;T&gt; {
    static T ob;                    // ERROR — shared by all parameterisations
    static T getob() { ... }        // ERROR
    static &lt;U&gt; U pick(U[] a) { ... } // FINE — static generic method with its OWN param
}
</code></pre>
          Statics belong to the class, not any particular instantiation.</li>

          <li><b>Cannot create arrays of a parameterised type.</b>
<pre><code>Gen&lt;Integer&gt;[] a = new Gen&lt;Integer&gt;[10];   // ERROR
Gen&lt;Integer&gt;[] b = new Gen&lt;?&gt;[10];         // FINE (unchecked cast on use)
</code></pre>
          Arrays are covariant and track their element type at runtime — erasure would
          break that.</li>

          <li><b>Cannot create an instance of a type-parameter array inside a generic class.</b>
<pre><code>class Gen&lt;T&gt; {
    T[] a = new T[10];          // ERROR
    T[] b;                      // FINE — declaring
    @SuppressWarnings("unchecked")
    void init(int n) {
        b = (T[]) new Object[n]; // usual workaround with unchecked cast
    }
}
</code></pre></li>

          <li><b>Cannot extend <code>Throwable</code> generically (or throw/catch by type parameter).</b>
<pre><code>class MyEx&lt;T&gt; extends Exception { }       // ERROR
void bad() throws T { ... }               // ERROR
try { ... } catch (T e) { ... }           // ERROR
</code></pre>
          <code>catch</code> matches on runtime type, which erasure has already lost.</li>
        </ol>
      `,
      why: "One MCQ per restriction on nearly every paper. Memorise all five.",
    },

    {
      id: "inference-diamond",
      title: "Type inference and the diamond operator",
      body: `
        <p>From JDK 7, you don't repeat the type arguments on the right-hand side. The
        empty <code>&lt;&gt;</code> is the <b>diamond operator</b>; the compiler infers the
        type from the target on the left:</p>

<pre><code>// Before JDK 7:
Map&lt;String, List&lt;Integer&gt;&gt; m = new HashMap&lt;String, List&lt;Integer&gt;&gt;();

// JDK 7+ diamond:
Map&lt;String, List&lt;Integer&gt;&gt; m = new HashMap&lt;&gt;();
</code></pre>

        <p>Inference also works for generic methods — the compiler picks the type argument
        from the actual arguments.</p>

<pre><code>static &lt;T&gt; T pickFirst(List&lt;T&gt; list) { return list.get(0); }

String s = pickFirst(List.of("a","b"));   // T = String, inferred
</code></pre>

        <p><b>JDK 10 <code>var</code></b> is a separate feature (local-variable type
        inference), but it interacts with generics: <code>var list = new ArrayList&lt;String&gt;();</code>
        gives <code>ArrayList&lt;String&gt;</code>. <code>var list = new ArrayList&lt;&gt;();</code>
        infers the diamond as <code>Object</code> — usually not what you want.</p>
      `,
      why: "Practical question: what's the type of <code>var x = new ArrayList&lt;&gt;();</code>? <i>ArrayList&lt;Object&gt;</i>.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "pre-post-generics",
      title: "Pre-generics vs generic collections",
      headers: ["Aspect", "Pre-JDK 5 (raw)", "JDK 5+ (generic)"],
      rows: [
        ["Declaration",
          "<code>List list = new ArrayList();</code>",
          "<code>List&lt;String&gt; list = new ArrayList&lt;&gt;();</code>"],
        ["Adding wrong type",
          "Compiles — fails later as <code>ClassCastException</code>",
          "Compile error at the <code>add()</code>"],
        ["Reading an element",
          "<code>String s = (String) list.get(0);</code> — explicit cast",
          "<code>String s = list.get(0);</code> — no cast"],
        ["Compile-time safety",
          "None",
          "Full"],
        ["Runtime representation",
          "<code>List</code>",
          "<code>List</code> (same — erasure)"],
      ],
    },
    {
      id: "wildcard-table",
      title: "Wildcards and bounds — what you can do",
      headers: ["Form", "Meaning", "Read yields", "Write accepts"],
      rows: [
        ["<code>List&lt;T&gt;</code>",
          "Exactly T",
          "<code>T</code>",
          "<code>T</code>"],
        ["<code>List&lt;?&gt;</code>",
          "Any type",
          "<code>Object</code>",
          "<code>null</code> only"],
        ["<code>List&lt;? extends T&gt;</code>",
          "T or a subtype (producer)",
          "<code>T</code>",
          "<code>null</code> only"],
        ["<code>List&lt;? super T&gt;</code>",
          "T or a supertype (consumer)",
          "<code>Object</code>",
          "<code>T</code> and its subtypes"],
      ],
    },
    {
      id: "restrictions-table",
      title: "What erasure forbids",
      headers: ["Construct", "Legal?", "Why"],
      rows: [
        ["<code>new T()</code>",
          "No",
          "JVM doesn't know T's constructor"],
        ["<code>new T[n]</code>",
          "No",
          "Erasure loses the element type arrays track at runtime"],
        ["<code>static T field</code>",
          "No",
          "Statics are per-class, T is per-instance"],
        ["<code>static T get()</code>",
          "No",
          "Same reason — unless the method declares its own <code>&lt;U&gt;</code>"],
        ["<code>x instanceof Gen&lt;String&gt;</code>",
          "No",
          "Runtime has no type argument — only <code>Gen&lt;?&gt;</code> or raw <code>Gen</code>"],
        ["<code>class MyEx&lt;T&gt; extends Exception</code>",
          "No",
          "<code>catch</code> matches by runtime type"],
        ["<code>throws T</code>",
          "No",
          "Same"],
      ],
    },
    {
      id: "method-vs-class-generic",
      title: "Generic class vs generic method",
      headers: ["", "Generic class", "Generic method"],
      rows: [
        ["Parameter list goes",
          "After the class name: <code>class Gen&lt;T&gt;</code>",
          "Before the return type: <code>&lt;T&gt; T first(...)</code>"],
        ["Scope",
          "Every non-static member",
          "Only the method body"],
        ["Works on static methods?",
          "N/A — static members can't use class's T",
          "Yes — a static method can be generic with its own T"],
        ["Caller syntax",
          "<code>new Gen&lt;Integer&gt;(...)</code>",
          "Usually inferred: <code>first(arr)</code>"],
      ],
    },
  ],

  /* ---------- 5. Edge cases ---------- */
  edgeCases: [
    {
      fact: "<code>List&lt;Integer&gt;</code> and <code>List&lt;String&gt;</code> have the <b>same</b> <code>Class</code> object at runtime.",
      explain: "Erasure wipes type arguments. <code>a.getClass() == b.getClass()</code> is <code>true</code> — both report <code>ArrayList</code>. You cannot distinguish them reflectively.",
      link: "erasure",
    },
    {
      fact: "You can extend a <i>specific</i> parameterisation: <code>class IntBox extends Gen&lt;Integer&gt;</code>.",
      explain: "Legal and common. <code>IntBox</code> inherits <code>Gen&lt;Integer&gt;</code> with T fixed — no further type argument needed.",
      link: "hierarchy",
    },
    {
      fact: "A static method can be generic even though static <i>fields</i> can't use T.",
      explain: "The method declares <i>its own</i> type parameter list <code>&lt;U&gt;</code> before the return type. That parameter exists only for the call — not tied to the class's T.",
      link: "restrictions",
    },
    {
      fact: "<code>new ArrayList&lt;String&gt;[10]</code> is illegal, but <code>new ArrayList&lt;?&gt;[10]</code> is fine.",
      explain: "Arrays refuse parameterised element types (reifiable-element rule). Unbounded wildcards are reifiable, so the JVM can track them.",
      link: "restrictions",
    },
    {
      fact: "You can <code>add(null)</code> to a <code>List&lt;? extends T&gt;</code>, but nothing else.",
      explain: "The list's real type might be <code>List&lt;Subtype1&gt;</code> — the compiler can't prove your element fits. <code>null</code> is the only value that's a member of every reference type.",
      link: "bounded-wildcards",
    },
    {
      fact: "<code>List&lt;? super Integer&gt;</code> can be a <code>List&lt;Object&gt;</code>.",
      explain: "<code>Object</code> is a supertype of <code>Integer</code>, so <code>List&lt;Object&gt;</code> qualifies. That's why reading back yields <code>Object</code>, not <code>Integer</code>.",
      link: "bounded-wildcards",
    },
    {
      fact: "Two overloads <code>set(T)</code> and <code>set(V)</code> in <code>MyGen&lt;T,V&gt;</code> are a compile error.",
      explain: "Both erase to <code>set(Object)</code> — ambiguous. Even a concrete call with distinct T and V can't save it: the JVM bytecode has one method, not two.",
      link: "ambiguity",
    },
    {
      fact: "The compiler inserts a <b>bridge method</b> when erased subclass and superclass signatures differ.",
      explain: "Without the bridge, dispatch through the superclass reference would miss the override. Visible via <code>javap -c</code>; never in source.",
      link: "bridge-methods",
    },
    {
      fact: "<code>var list = new ArrayList&lt;&gt;();</code> infers <code>ArrayList&lt;Object&gt;</code>.",
      explain: "There's no target type on the left (<code>var</code> takes the type from the initialiser), so the diamond falls back to <code>Object</code>. Rarely what you want — prefer explicit <code>ArrayList&lt;String&gt;</code>.",
      link: "inference-diamond",
    },
    {
      fact: "<code>Comparable&lt;T&gt;</code> is self-referential — <code>T extends Comparable&lt;T&gt;</code>.",
      explain: "Reads as \"T is something you can compare with its own kind\". Lets generic code call <code>compareTo</code> without casts. Pattern: <code>&lt;T extends Comparable&lt;T&gt;&gt; T max(List&lt;T&gt; xs)</code>.",
      link: "generic-interfaces",
    },
    {
      fact: "A generic class can have a <b>non-generic</b> inner class, and vice versa.",
      explain: "The inner class can freely use the outer's T — it just doesn't have its own parameter list. You can also nest generics: <code>List&lt;Map&lt;String, Integer&gt;&gt;</code>.",
      link: "simple-generic",
    },
    {
      fact: "<code>catch (T e)</code> is always a compile error.",
      explain: "<code>catch</code> matches on runtime type, which erasure deletes. The compiler refuses at the try-catch, not at the class header.",
      link: "restrictions",
    },
  ],

  /* ---------- 6. Common mistakes ---------- */
  commonMistakes: [
    {
      wrong: "<code>Gen&lt;Integer&gt; a = ...; Gen&lt;Number&gt; b = a;</code>",
      correct: "Use a wildcard: <code>Gen&lt;? extends Number&gt; b = a;</code>",
      why: "Generics are invariant — <code>Gen&lt;Integer&gt;</code> is not a subtype of <code>Gen&lt;Number&gt;</code>. Wildcards add the variance you need.",
    },
    {
      wrong: "<code>class Gen&lt;T&gt; { T ob = new T(); }</code>",
      correct: "Pass a factory: <code>Gen(Supplier&lt;T&gt; s) { ob = s.get(); }</code>.",
      why: "Erasure leaves the JVM with no constructor for <code>T</code>. A <code>Supplier</code> or <code>Class&lt;T&gt;</code> is the standard workaround.",
    },
    {
      wrong: "<code>class Gen&lt;T&gt; { static T shared; }</code>",
      correct: "Make the field non-static, or parameterise the method instead: <code>static &lt;U&gt; U doThing(U x)</code>.",
      why: "<code>T</code> varies per instance but statics are class-wide. The compiler rejects the field outright.",
    },
    {
      wrong: "<code>if (obj instanceof List&lt;String&gt;) ...</code>",
      correct: "<code>if (obj instanceof List&lt;?&gt;) ...</code> (or raw <code>List</code>).",
      why: "Type arguments are erased at runtime. Only unbounded wildcards or raw types are <i>reifiable</i>.",
    },
    {
      wrong: "<code>List&lt;String&gt;[] arr = new List&lt;String&gt;[10];</code>",
      correct: "Use a <code>List&lt;List&lt;String&gt;&gt;</code>, or <code>(List&lt;String&gt;[]) new List&lt;?&gt;[10]</code> (with unchecked warning).",
      why: "Generic array creation is banned. Arrays check their element type at runtime; erased generics can't be checked.",
    },
    {
      wrong: "<code>void addAll(List&lt;Number&gt; dst, List&lt;Integer&gt; src) { ... }</code> — caller can't pass <code>List&lt;Double&gt;</code>.",
      correct: "<code>void addAll(List&lt;? super T&gt; dst, List&lt;? extends T&gt; src)</code>.",
      why: "PECS: source produces, target consumes. Use <code>extends</code> for the producer list, <code>super</code> for the consumer list.",
    },
    {
      wrong: "<code>public &lt;T&gt; T find(List&lt;T&gt; list, Object key) { ... }</code> — the caller must supply <code>T</code>.",
      correct: "Usually the compiler infers <code>T</code> from <code>list</code>. If you need the type at runtime, pass <code>Class&lt;T&gt; cls</code>.",
      why: "Type parameters are for <i>compile-time</i> linking of types; they vanish at runtime. If you need the class object, pass it explicitly.",
    },
    {
      wrong: "<code>List rawList = getList(); rawList.add(\"hi\"); List&lt;Integer&gt; ints = rawList;</code>",
      correct: "Don't mix raw and parameterised types. Assign to <code>List&lt;?&gt;</code> if you truly don't know the element type.",
      why: "Using a raw type poisons type checking — you'll get <code>ClassCastException</code> at an unrelated <code>get()</code>.",
    },
    {
      wrong: "Placing <code>&lt;T&gt;</code> <b>after</b> the return type: <code>static T &lt;T&gt; first(T[] a)</code>.",
      correct: "<code>static &lt;T&gt; T first(T[] a)</code> — the parameter list comes <b>before</b> the return type.",
      why: "The compiler reads modifiers, then the generic parameter list, then the return type. Wrong order is a syntax error.",
    },
    {
      wrong: "<code>class MyException&lt;T&gt; extends Exception { T context; }</code>",
      correct: "Make the class non-generic. If you must carry context, use <code>Object</code> or a tagged field.",
      why: "Generic throwables are illegal — the JVM matches exceptions by runtime type, and erasure removes the parameter.",
    },
    {
      wrong: "Writing <code>add(Integer i)</code> to a <code>List&lt;? extends Number&gt;</code>.",
      correct: "Use <code>List&lt;? super Integer&gt;</code> (or plain <code>List&lt;Integer&gt;</code>).",
      why: "<code>? extends Number</code> could be <code>List&lt;Double&gt;</code>. The compiler can't prove your <code>Integer</code> fits, so it blocks all writes except <code>null</code>.",
    },
    {
      wrong: "Using a type parameter where you meant <code>Class&lt;T&gt;</code>: <code>T.class</code>, <code>T.forName(...)</code>.",
      correct: "Pass <code>Class&lt;T&gt; clazz</code> as a parameter, then call <code>clazz.newInstance()</code> or <code>clazz.getConstructor(...).newInstance(...)</code>.",
      why: "<code>T.class</code> is meaningless at runtime — erasure removed <code>T</code>. Carrying a <code>Class</code> object restores the type info.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Two problems generics solve",
      back:  "1) Compile-time type safety (no mixed types in a collection). 2) No explicit casts when reading out." },
    { front: "Type parameter vs type argument",
      back:  "Parameter = the <code>T</code> in the declaration <code>Gen&lt;T&gt;</code>. Argument = the concrete type you supply, e.g. <code>Integer</code> in <code>Gen&lt;Integer&gt;</code>." },
    { front: "Why is <code>List&lt;int&gt;</code> illegal?",
      back:  "Type arguments must be reference types. Primitives don't extend <code>Object</code>, and erasure replaces <code>T</code> with <code>Object</code> (or its bound)." },
    { front: "Is <code>List&lt;Integer&gt;</code> a subtype of <code>List&lt;Number&gt;</code>?",
      back:  "No — generics are invariant. Use <code>List&lt;? extends Number&gt;</code> for read access across <code>Number</code> subtypes." },
    { front: "Syntax: bounded type parameter where T must be Number or below",
      back:  "<code>class Stats&lt;T extends Number&gt; { ... }</code>" },
    { front: "Multiple bounds syntax",
      back:  "<code>&lt;T extends Number &amp; Comparable&lt;T&gt; &amp; Serializable&gt;</code> — class bound first, interfaces after, joined by <code>&amp;</code>." },
    { front: "PECS mnemonic",
      back:  "<b>P</b>roducer <b>E</b>xtends, <b>C</b>onsumer <b>S</b>uper. Use <code>? extends T</code> when you read T's out; <code>? super T</code> when you write T's in." },
    { front: "What can you write into <code>List&lt;? extends Number&gt;</code>?",
      back:  "Only <code>null</code>. The exact element type is unknown to the compiler." },
    { front: "What does reading from <code>List&lt;? super Integer&gt;</code> return?",
      back:  "<code>Object</code> — the lower bound lets you know <i>Integer</i> or wider was inside, but not exactly what." },
    { front: "Generic method parameter list — where?",
      back:  "Before the return type: <code>&lt;T&gt; T first(T[] a) { ... }</code>." },
    { front: "Can a constructor be generic without the class being generic?",
      back:  "Yes — <code>class C { &lt;T extends Number&gt; C(T arg) { ... } }</code>." },
    { front: "Raw type",
      back:  "A generic class used without any type argument — <code>List list = ...</code>. Legal for legacy compat; breaks type safety; emits unchecked warnings." },
    { front: "Erasure",
      back:  "At compile time, type parameters are replaced by their bound (or <code>Object</code>) and casts are inserted at call sites. Runtime has no type-argument info." },
    { front: "Bridge method",
      back:  "A synthetic method the compiler inserts so that, after erasure, an overriding method still dispatches correctly through the erased-signature supertype reference." },
    { front: "Can you write <code>new T()</code>?",
      back:  "No. Erasure leaves the JVM no constructor. Workaround: pass a <code>Supplier&lt;T&gt;</code> or <code>Class&lt;T&gt;</code>." },
    { front: "Can static fields/methods reference the class's <code>T</code>?",
      back:  "No — statics are per-class, <code>T</code> is per-instance. A <b>static method</b> may declare its <i>own</i> generic parameter list." },
    { front: "Can you make an array of a parameterised type?",
      back:  "No — <code>new Gen&lt;Integer&gt;[10]</code> is illegal. Either wrap in <code>List&lt;Gen&lt;Integer&gt;&gt;</code> or use an unchecked cast from <code>new Gen&lt;?&gt;[10]</code>." },
    { front: "Can a class extend <code>Throwable</code> generically?",
      back:  "No. Generic exception classes are forbidden because <code>catch</code> matches by runtime type, which erasure strips." },
    { front: "Diamond operator",
      back:  "<code>&lt;&gt;</code> — JDK 7 shorthand. Compiler infers the type arguments from the target type: <code>List&lt;String&gt; s = new ArrayList&lt;&gt;();</code>." },
    { front: "<code>var x = new ArrayList&lt;&gt;();</code> — what type is x?",
      back:  "<code>ArrayList&lt;Object&gt;</code>. With <code>var</code> there's no target type, so the diamond falls back to <code>Object</code>. Prefer explicit types." },
    { front: "<code>instanceof</code> with parameterised types",
      back:  "Illegal except with unbounded wildcards — <code>o instanceof List&lt;?&gt;</code>. Type arguments are erased; the JVM can't check them." },
    { front: "Ambiguity error — classic case",
      back:  "Overloading <code>set(T)</code> and <code>set(V)</code> in <code>Gen&lt;T,V&gt;</code>: both erase to <code>set(Object)</code>." },
    { front: "Self-bounded Comparable pattern",
      back:  "<code>&lt;T extends Comparable&lt;T&gt;&gt;</code> — T is comparable with its own kind. Lets generic code call <code>compareTo</code> without casts." },
  ],

  /* ---------- 8. Exam questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "What is the output?<pre><code>Gen&lt;Integer&gt; g = new Gen&lt;&gt;(42);\nSystem.out.println(g.getob() + 1);</code></pre> (assume <code>Gen</code> is the standard one-param class)",
        options: ["<code>42</code>", "<code>43</code>", "<code>421</code>", "Compile error — casts needed"],
        answer: 1,
        why: "<code>getob()</code> returns <code>Integer</code>; autoboxing + unboxing makes the addition valid. No explicit cast needed.",
      },
      {
        q: "Which of these is a valid <b>bounded</b> type parameter?",
        options: [
          "<code>&lt;T implements Comparable&gt;</code>",
          "<code>&lt;T extends Comparable&gt;</code>",
          "<code>&lt;T : Comparable&gt;</code>",
          "<code>&lt;T super Comparable&gt;</code>",
        ],
        answer: 1,
        why: "Bounds always use <code>extends</code>, even for interfaces. There is no <code>implements</code> or <code>super</code> in a <i>parameter</i> bound (only in wildcards).",
      },
      {
        q: "<code>List&lt;? extends Number&gt; list = new ArrayList&lt;Integer&gt;();</code><br>Which call compiles?",
        options: [
          "<code>list.add(1);</code>",
          "<code>list.add(null);</code>",
          "<code>list.add(Integer.valueOf(1));</code>",
          "<code>list.add((Number) 1);</code>",
        ],
        answer: 1,
        why: "<code>? extends Number</code> is write-restricted. Only <code>null</code> is assignable to every possible element type.",
      },
      {
        q: "Which is <b>illegal</b> inside <code>class Gen&lt;T&gt;</code>?",
        options: [
          "<code>T field;</code>",
          "<code>void set(T x) { field = x; }</code>",
          "<code>static T staticField;</code>",
          "<code>static &lt;U&gt; U pick(U[] a) { return a[0]; }</code>",
        ],
        answer: 2,
        why: "Static fields cannot use the class's type parameter. The fourth line is fine — the method declares its <i>own</i> parameter <code>U</code>.",
      },
      {
        q: "After erasure, <code>class Box&lt;T extends Comparable&lt;T&gt;&gt; { T v; T get(){return v;} }</code> becomes roughly:",
        options: [
          "<code>class Box { Object v; Object get(){...} }</code>",
          "<code>class Box { Comparable v; Comparable get(){...} }</code>",
          "<code>class Box&lt;Comparable&gt; { ... }</code>",
          "Compiler keeps T as a runtime marker.",
        ],
        answer: 1,
        why: "Erasure replaces T with its bound. Here the bound is <code>Comparable</code>, not <code>Object</code>.",
      },
      {
        q: "Which statement about <code>List&lt;?&gt;</code> is <b>true</b>?",
        options: [
          "You can add any <code>Object</code> to it.",
          "You can only add <code>null</code>; reads return <code>Object</code>.",
          "It is the same as the raw type <code>List</code>.",
          "It is illegal — you must supply a concrete type.",
        ],
        answer: 1,
        why: "Unbounded wildcard: element type is unknown, so writes are disallowed (except null); reads widen to <code>Object</code>.",
      },
      {
        q: "Which declaration is a correctly-formed generic method?",
        options: [
          "<code>public T &lt;T&gt; first(List&lt;T&gt; l) { ... }</code>",
          "<code>public &lt;T&gt; T first(List&lt;T&gt; l) { ... }</code>",
          "<code>public &lt;T first(List&lt;T&gt; l) { ... }</code>",
          "<code>public first&lt;T&gt;(List&lt;T&gt; l) : T { ... }</code>",
        ],
        answer: 1,
        why: "The parameter list <code>&lt;T&gt;</code> precedes the return type, which precedes the method name.",
      },
      {
        q: "Which is legal?",
        options: [
          "<code>new ArrayList&lt;String&gt;[10]</code>",
          "<code>new ArrayList&lt;?&gt;[10]</code>",
          "<code>new String&lt;&gt;[10]</code>",
          "<code>new List&lt;Integer&gt;[10]</code>",
        ],
        answer: 1,
        why: "Only unbounded-wildcard parameterisations are reifiable enough for array creation. Concrete parameterised arrays are banned.",
      },
      {
        q: "Why must enum constructors be implicitly private? (Applied to generics: why can't <code>T</code> appear in a generic exception?)",
        options: [
          "JVM has no runtime type info for <code>T</code>, so <code>catch</code> can't match.",
          "<code>Exception</code> is final.",
          "Throwables must have a no-arg constructor.",
          "It would break serialization.",
        ],
        answer: 0,
        why: "<code>catch</code> matches on runtime type; erasure removes <code>T</code>. Hence <code>class MyEx&lt;T&gt; extends Exception</code> is a compile error.",
      },
      {
        q: "Given <code>static &lt;T extends Comparable&lt;T&gt;&gt; T max(List&lt;T&gt; l)</code>, which call does <b>not</b> compile?",
        options: [
          "<code>max(List.of(1,2,3))</code>",
          "<code>max(List.of(\"a\",\"b\"))</code>",
          "<code>max(List.of(1,\"a\"))</code>",
          "<code>max(List.of(1.0,2.0))</code>",
        ],
        answer: 2,
        why: "Mixed <code>Integer</code> + <code>String</code> inference gives a list of <code>Object</code>, and <code>Object</code> doesn't extend <code>Comparable&lt;Object&gt;</code>.",
      },
      {
        q: "Which of these would the compiler insert as a <b>bridge method</b>?",
        options: [
          "A synthetic <code>Object getob()</code> in a subclass of <code>Gen&lt;String&gt;</code> that overrode <code>String getob()</code>.",
          "A synthetic constructor for every type argument.",
          "A static method to register the class at load time.",
          "An override of <code>equals()</code> for each type parameter.",
        ],
        answer: 0,
        why: "The subclass's <code>String getob()</code> must also exist under the erased <code>Object getob()</code> signature so polymorphic dispatch still works via a <code>Gen</code> reference.",
      },
      {
        q: "What does <code>var m = new HashMap&lt;&gt;();</code> infer?",
        options: [
          "<code>HashMap&lt;String, String&gt;</code>",
          "<code>HashMap&lt;Object, Object&gt;</code>",
          "Compile error — diamond needs a target type",
          "<code>HashMap</code> (raw)",
        ],
        answer: 1,
        why: "<code>var</code> has no target type for the diamond to match, so the inference falls back to <code>Object</code> for both parameters.",
      },
    ],
    short: [
      {
        q: "Explain what <b>type erasure</b> is and give one consequence for each of: (a) runtime type checks, (b) static members, (c) arrays.",
        model: "Type erasure replaces every type parameter with its bound (or <code>Object</code>) at compile time, and the compiler inserts casts at usage sites. (a) <code>instanceof Gen&lt;String&gt;</code> is illegal — runtime has no type arg, only <code>Gen&lt;?&gt;</code> or raw <code>Gen</code>. (b) A static field cannot reference the class's <code>T</code> because statics are per-class but <code>T</code> is per-instance. (c) You cannot write <code>new Gen&lt;String&gt;[n]</code> because arrays check their element type at runtime and erasure removes it.",
      },
      {
        q: "State the PECS rule and give a one-line example of each form.",
        model: "Producer Extends, Consumer Super. Use <code>? extends T</code> when the parameterised container <i>produces</i> T for you (you read out): e.g. <code>double sum(List&lt;? extends Number&gt; l)</code>. Use <code>? super T</code> when it <i>consumes</i> T (you write in): e.g. <code>void fillWithInts(List&lt;? super Integer&gt; l)</code>. When you both read and write, use the invariant <code>List&lt;T&gt;</code>.",
      },
      {
        q: "Why is <code>Gen&lt;Integer&gt;</code> not a subtype of <code>Gen&lt;Number&gt;</code>? Illustrate the unsafety if it were.",
        model: "Generics are invariant. If <code>Gen&lt;Integer&gt; ⊆ Gen&lt;Number&gt;</code> then via a <code>Gen&lt;Number&gt;</code> reference you could <code>set(Double.valueOf(1.0))</code>; later the <code>Gen&lt;Integer&gt;</code> alias would <code>get()</code> and produce a <code>ClassCastException</code> far from the bug. The language forbids the assignment outright to keep <code>get()</code> safe.",
      },
      {
        q: "Explain the difference between a generic class and a generic method. Why can a static method be generic when a static field cannot use T?",
        model: "A generic class declares its parameter list after the class name and can use <code>T</code> in every non-static member. A generic method declares its <i>own</i> parameter list before the return type; that parameter is scoped to the method body only. A static field is shared by every instantiation of the class, but <code>T</code> varies per instantiation — so the compiler forbids it. A static method can declare its own type parameter <code>U</code>, which is independent of any class parameter and scoped to each call.",
      },
      {
        q: "List the five main generics restrictions and explain why each one is imposed by erasure.",
        model: "1) <code>new T()</code> — JVM has no constructor after erasure. 2) <code>new T[n]</code> — arrays track the element type at runtime; erasure loses it. 3) Static members using class's T — statics are per-class, T is per-instantiation. 4) <code>instanceof</code> with a parameterised type — runtime has no type argument. 5) Generic Throwables / <code>catch (T e)</code> / <code>throws T</code> — catch matches by runtime type. Every restriction traces to the fact that the JVM bytecode has no record of the type arguments.",
      },
      {
        q: "What is a bridge method and why does the compiler insert one?",
        model: "After erasure, an overriding method in a subclass of a generic class may have a different signature than the erased supertype method. To keep polymorphism working via a supertype reference, the compiler emits a synthetic method (the bridge) with the supertype's erased signature that delegates to the real override. You don't see it in source; <code>javap</code> reveals it.",
      },
      {
        q: "A developer writes a custom annotation-like framework and calls <code>clazz.getAnnotation(MyAnno.class)</code> but it returns null even though <code>@MyAnno</code> is on the class. Suggest the generics parallel: why a generic-carrying framework might \"see nothing\" at runtime.",
        model: "Same cause — runtime has less information than source. Annotations without <code>@Retention(RUNTIME)</code> are invisible to reflection; generic type arguments without reified types (erasure) are invisible at runtime. The framework must either (a) keep <code>RUNTIME</code> retention and (b) for generics pass an explicit <code>Class&lt;T&gt;</code> or <code>TypeToken</code>. Otherwise the JVM simply cannot recover the missing information.",
      },
    ],
    past: [
      {
        source: "Schildt Ch.14 — check slide set",
        q: "Write a generic class <code>Pair&lt;K, V&gt;</code> with a constructor taking a key and value, getters <code>getKey()</code> and <code>getValue()</code>, and a <code>toString()</code> returning <code>\"(K=…, V=…)\"</code>. Then instantiate it with <code>&lt;String, Integer&gt;</code>.",
        hint: "<pre><code>class Pair&lt;K,V&gt; {\n    private final K key; private final V value;\n    Pair(K k, V v){ key=k; value=v; }\n    K getKey(){ return key; }\n    V getValue(){ return value; }\n    public String toString(){ return \"(K=\"+key+\", V=\"+value+\")\"; }\n}\nPair&lt;String,Integer&gt; p = new Pair&lt;&gt;(\"age\", 21);</code></pre>",
      },
      {
        source: "Schildt Ch.14 — check slide set",
        q: "Write a generic method <code>isIn</code> that returns <code>true</code> if an element is contained in an array. Show a call that compiles and one that fails to compile, and explain why.",
        hint: "<pre><code>static &lt;T, V extends T&gt; boolean isIn(T x, V[] y){\n    for (V v : y) if (x.equals(v)) return true;\n    return false;\n}\nInteger[] ns = {1,2,3};\nisIn(2, ns);       // OK — V=Integer, T=Integer\nisIn(\"a\", ns);     // compile error — V must extend T, String doesn't extend Integer</code></pre>",
      },
      {
        source: "Schildt Ch.14 — check slide set",
        q: "Using bounded wildcards, write a method <code>sumOfList</code> that accepts any list of <code>Number</code> or its subclasses and returns the sum as a <code>double</code>.",
        hint: "<pre><code>static double sumOfList(List&lt;? extends Number&gt; list){\n    double s = 0;\n    for (Number n : list) s += n.doubleValue();\n    return s;\n}\n// callers may pass List&lt;Integer&gt;, List&lt;Double&gt;, List&lt;Number&gt; etc.\n// You cannot list.add(1) inside — write access is blocked.</code></pre>",
      },
      {
        source: "Schildt Ch.14 — check slide set",
        q: "Declare a generic interface <code>MinMax&lt;T extends Comparable&lt;T&gt;&gt;</code> with methods <code>min()</code> and <code>max()</code>, then write a class <code>MyClass&lt;T extends Comparable&lt;T&gt;&gt;</code> that implements it over an internal array <code>T[]</code>.",
        hint: "<pre><code>interface MinMax&lt;T extends Comparable&lt;T&gt;&gt; { T min(); T max(); }\nclass MyClass&lt;T extends Comparable&lt;T&gt;&gt; implements MinMax&lt;T&gt; {\n    T[] vals;\n    MyClass(T[] o){ vals = o; }\n    public T min(){ T v=vals[0]; for (T x:vals) if (x.compareTo(v)&lt;0) v=x; return v; }\n    public T max(){ T v=vals[0]; for (T x:vals) if (x.compareTo(v)&gt;0) v=x; return v; }\n}</code></pre>",
      },
      {
        source: "Schildt Ch.14 — check slide set",
        q: "Explain, with a short example, what <b>type erasure</b> is and how it causes the restriction that you cannot write <code>if (obj instanceof Gen&lt;Integer&gt;)</code>.",
        hint: "Erasure replaces every <code>T</code> with its bound (or <code>Object</code>) at compile time. After compilation there is only one <code>Gen</code> class, not <code>Gen&lt;Integer&gt;</code> vs <code>Gen&lt;String&gt;</code>. <code>instanceof</code> runs at runtime, where only the raw type exists. So the compiler rejects the check — only <code>obj instanceof Gen&lt;?&gt;</code> or raw <code>obj instanceof Gen</code> is allowed.",
      },
    ],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Syntax you must be able to write",
      items: [
        "<code>class Gen&lt;T&gt; { T ob; }</code> — single parameter.",
        "<code>class TwoGen&lt;T, V&gt; { ... }</code> — multiple parameters.",
        "<code>class Stats&lt;T extends Number&gt; { ... }</code> — upper bound.",
        "<code>&lt;T extends A &amp; B &amp; C&gt;</code> — multiple bounds (class first, interfaces after).",
        "<code>&lt;T&gt; T first(T[] a) { ... }</code> — generic method (params before return type).",
        "<code>&lt;T extends Number&gt; C(T x) { ... }</code> — generic constructor.",
        "<code>interface MinMax&lt;T extends Comparable&lt;T&gt;&gt; { T min(); T max(); }</code>",
      ],
    },
    {
      title: "Wildcards cheat",
      items: [
        "<code>?</code> — any type. Read gives <code>Object</code>; cannot write (except null).",
        "<code>? extends T</code> — producer. Read gives <code>T</code>; cannot write.",
        "<code>? super T</code> — consumer. Write accepts <code>T</code> and subtypes; read gives <code>Object</code>.",
        "PECS: Producer Extends, Consumer Super. Both → invariant <code>List&lt;T&gt;</code>.",
      ],
    },
    {
      title: "Erasure rules",
      items: [
        "Unbounded <code>T</code> → <code>Object</code>.",
        "Bounded <code>T extends X</code> → <code>X</code>.",
        "Compiler inserts casts at usage sites.",
        "One <code>.class</code> file per generic class (not per instantiation).",
        "Bridge methods keep polymorphism working after erasure.",
      ],
    },
    {
      title: "Things you cannot do",
      items: [
        "<code>new T()</code> or <code>new T[n]</code>.",
        "<code>static T field</code> or class-T in any static.",
        "<code>obj instanceof Gen&lt;String&gt;</code> (use <code>Gen&lt;?&gt;</code>).",
        "<code>class MyEx&lt;T&gt; extends Throwable</code>, <code>catch (T e)</code>, <code>throws T</code>.",
        "Implicit conversion between <code>Gen&lt;Integer&gt;</code> and <code>Gen&lt;Number&gt;</code>.",
        "Two overloads whose type parameters erase to the same signature.",
      ],
    },
    {
      title: "Inference & diamond",
      items: [
        "<code>List&lt;String&gt; s = new ArrayList&lt;&gt;();</code> — diamond infers from target type.",
        "<code>var list = new ArrayList&lt;String&gt;();</code> — full type taken from RHS.",
        "<code>var list = new ArrayList&lt;&gt;();</code> — falls back to <code>ArrayList&lt;Object&gt;</code>.",
        "Generic method calls usually infer the type parameter from the argument — you rarely write <code>Class.&lt;T&gt;method(…)</code>.",
      ],
    },
    {
      title: "Useful idioms",
      items: [
        "Pass <code>Class&lt;T&gt; cls</code> when you need the runtime type inside a generic.",
        "Pass <code>Supplier&lt;T&gt;</code> as a workaround for <code>new T()</code>.",
        "Self-bounded Comparable: <code>&lt;T extends Comparable&lt;T&gt;&gt;</code>.",
        "For library APIs, prefer <code>? extends T</code> / <code>? super T</code> (max flexibility). For implementation code, use concrete <code>T</code>.",
      ],
    },
  ],
};

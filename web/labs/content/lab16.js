window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[16] = {
  n: 16,
  title: "Reflection & Generics",
  subtitle: "Lab 16 · pairs with Chapter 14",
  pairsWith: 14,
  topicSummary: "<p>Lab 16 splits into Reflection (runtime introspection via <code>Class&lt;?&gt;</code>, <code>getDeclaredMethods</code>, <code>getDeclaredFields</code>, <code>Modifier</code>) and Generics (type parameters, diamond operator, <strong>type erasure</strong>, bounded type params <code>&lt;T extends Number&gt;</code>, multiple bounds <code>&lt;T extends A &amp; X&gt;</code>, generic methods).</p>",

  files: [
    {
      id: "file-Lab16",
      filename: "Lab16.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab16/Lab16.java",
      language: "java",
      source: `import java.lang.reflect.*;

class A {}
class B extends A {
    int i;
    static int j;
    public void m(int x) {}
    private static void m() {}
}

public class Lab16 {
    public static void main(String[] args) {
        Class<?> c = B.class;
        IO.println(c.getName());
        IO.println(Modifier.toString(c.getModifiers()));
        IO.println(c.isInterface());
        IO.println(c.getSuperclass().getName());
        for (Method m : c.getDeclaredMethods()) {
            IO.println(m.getName() + ", " + Modifier.toString(m.getModifiers()));
        }
        for (Field f : c.getDeclaredFields()) {
            IO.println(f.getName() + ", " + Modifier.toString(f.getModifiers()));
        }
    }
}`,
      whatItDoes: "Reflection on class B: name, modifiers, interface check, superclass, declared methods/fields with their modifier strings.",
      whyItMatters: "Three ways to obtain Class: <code>X.class</code> (literal), <code>obj.getClass()</code> (runtime), <code>Class.forName(\"FQN\")</code> (string). <code>getDeclaredMethods</code> = own only (all access). <code>getMethods</code> = all public including inherited.",
      walkthrough: "<p><code>B.class</code> compile-time literal returns Class object. Modifier.toString converts the bitmask. Methods/fields iterated via reflection arrays.</p>",
      expectedOutput: "B\n(empty/none)\nfalse\nA\nm, public\nm, private static\ni, \nj, static"
    },
    {
      id: "file-Lab16-part2",
      filename: "Lab16_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab16/Lab16_part2.java",
      language: "java",
      source: `package Lab16;

class Lab16_part2 {
}`,
      whatItDoes: "5-line stub. No executable content. Placeholder file in the lab.",
      whyItMatters: "Documents that some lab parts are intentionally empty.",
      walkthrough: "<p>Empty class. No main, no behavior to trace.</p>",
      expectedOutput: null
    },
    {
      id: "file-Lab16-part3",
      filename: "Lab16_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab16/Lab16_part3.java",
      language: "java",
      source: `class A<T> {
    // static T t; // error: non-static type variable T cannot be referenced from static context
    T t;
    A(T t) { this.t = t; }
    T m1() { return t; }
    void m2() { IO.println("T:" + t.getClass().getName()); }
    void m3() {
        // T[] ta = new T[10]; // error: generic array creation
    }
}
class B {}
public class Lab16_part3 {
    public static void main(String[] args) {
        A<Integer> ai = new A<>(10);
        IO.println(ai.m1());
        ai.m2();
        A<String> as = new A<>("AA");
        IO.println(as.m1());
        as.m2();
        A<B> ab = new A<>(new B());
        ab.m2();
    }
}`,
      whatItDoes: "Generic class <code>A&lt;T&gt;</code> — type parameter, diamond operator, type erasure visible via <code>getClass().getName()</code>. Generic arrays are forbidden.",
      whyItMatters: "Erasure means <code>A&lt;Integer&gt;.getClass() == A&lt;String&gt;.getClass()</code> at runtime. Static fields cannot be of type T.",
      walkthrough: "<p>A&lt;Integer&gt; with 10, then A&lt;String&gt; with \"AA\", then A&lt;B&gt;. Each <code>m2()</code> prints the boxed/wrapper class name showing what T was at the call site.</p>",
      expectedOutput: "10\nT:java.lang.Integer\nAA\nT:java.lang.String\nT:B"
    },
    {
      id: "file-Lab16-part4",
      filename: "Lab16_part4.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab16/Lab16_part4.java",
      language: "java",
      source: `class A<T extends Number> {
    void m(T[] ar) {
        double sum = 0;
        for (T x : ar) sum += x.doubleValue();
        IO.println("Sum: " + sum);
    }
}
class C { int i = 10; }
class D extends C { int i = 20; }
class E extends D { int i = 30; }
class B<T extends C> {
    void m(T[] t) {
        int sum = 0;
        for (T x : t) sum += x.i;
        IO.println(sum);
    }
}
public class Lab16_part4 {
    public static void main(String[] args) {
        A<Integer> a1 = new A<>();
        a1.m(new Integer[]{1,2,3,4,5});
        A<Double> a2 = new A<>();
        a2.m(new Double[]{1.5, 2.5, 3.5});
        // A<String> a3; // error: not within bounds
        B<C> b1 = new B<>();
        b1.m(new C[]{new C(), new C(), new C()});
        B<E> b3 = new B<>();
        b3.m(new E[]{new E(), new E(), new E()});
    }
}`,
      whatItDoes: "Bounded type params: <code>&lt;T extends Number&gt;</code> guarantees <code>doubleValue()</code>; <code>&lt;T extends C&gt;</code> guarantees field <code>i</code>. Subclass substitutability: B&lt;E&gt; works because E is-a C.",
      whyItMatters: "Bounds let generic methods call methods/fields on T. Without bound, T is just Object.",
      walkthrough: "<p>A&lt;Integer&gt; sums to 15.0; A&lt;Double&gt; to 7.5. B&lt;C&gt; reads C.i=10 three times → 30. B&lt;E&gt; reads E.i=30 three times → 90. Note: in B's method <code>x.i</code> resolves at compile-time to C.i (the bound) — field hiding kicks in here.</p>",
      expectedOutput: "Sum: 15.0\nSum: 7.5\n30\n30"
    },
    {
      id: "file-Lab16-part5",
      filename: "Lab16_part5.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab16/Lab16_part5.java",
      language: "java",
      source: `interface X {} interface Y {}
class A {}
class B extends A {}
class C implements X {}
class D extends A implements X {}
class E extends A implements X, Y {}

class GA<T extends A & X> {} // class first, then interfaces
// class GB<T extends X & A> {} // error: class must be first
// class GD<T extends A & B> {} // error: only one class allowed
class GB<T extends X & Y> {}

class M {
    <T> void m() {} // type param unused
    <T> void m(T t) { IO.println("m: " + t); }
    <T> T m2(T t) { return t; }
    <T, V> void m(T t, V v) { IO.println(t + ", " + v); }
}

public class Lab16_part5 {
    public static void main(String[] args) {
        GA<D> g1 = new GA<>();
        // GA<B> g2; // error: B doesn't implement X
        // GA<C> g3; // error: C doesn't extend A
        GB<E> g4 = new GB<>();
        M m = new M();
        m.<Integer>m();
        m.m(42);
        m.m("a", 1);
        IO.println(m.m2("hello"));
    }
}`,
      whatItDoes: "Multiple bounds (<code>&lt;T extends A &amp; X&gt;</code>) with class first; generic methods (own type params on methods); explicit type witness <code>m.&lt;Integer&gt;m()</code>.",
      whyItMatters: "Bound order matters: class FIRST, then interfaces. Multiple class bounds illegal. Generic methods declare their own &lt;T&gt; before the return type.",
      walkthrough: "<p>D extends A and implements X → matches <code>&lt;T extends A &amp; X&gt;</code>. E extends A and implements both X, Y → matches <code>&lt;T extends X &amp; Y&gt;</code>. Generic method <code>m</code> infers T from arg or accepts explicit type witness.</p>",
      expectedOutput: "m: 42\na, 1\nhello"
    }
  ],

  edgeCases: [
    { fact: "Three ways to obtain <code>Class&lt;?&gt;</code>: <code>X.class</code>, <code>obj.getClass()</code>, <code>Class.forName(\"FQN\")</code>.", explain: "<p><code>forName</code> throws checked <code>ClassNotFoundException</code>; the others don't.</p>", link: "file-Lab16" },
    { fact: "<code>getDeclaredMethods</code> = own only (all access). <code>getMethods</code> = public + inherited.", explain: "<p>Same distinction for fields. Pick based on whether you need ancestors and visibility.</p>", link: "file-Lab16" },
    { fact: "Type erasure: <code>Box&lt;String&gt;.getClass() == Box&lt;Integer&gt;.getClass()</code>.", explain: "<p>Generics live only at compile time. At runtime, all parameterizations share one Class.</p>", link: "file-Lab16-part3" },
    { fact: "Cannot create generic arrays: <code>new T[n]</code>.", explain: "<p>Erasure prevents runtime size/type tracking. Workaround: <code>(T[]) new Object[n]</code> with unchecked warning.</p>", link: "file-Lab16-part3" },
    { fact: "Cannot have static fields of type T.", explain: "<p>Static is class-level; T is per-instance. <code>static T t;</code> is a compile error.</p>", link: "file-Lab16-part3" },
    { fact: "Bounded type params: <code>&lt;T extends Number&gt;</code> grants Number methods on T.", explain: "<p>Without a bound, T is just Object.</p>", link: "file-Lab16-part4" },
    { fact: "Multiple bounds: class FIRST, then interfaces. Only ONE class.", explain: "<p><code>&lt;T extends A &amp; X &amp; Y&gt;</code> is fine. <code>&lt;T extends X &amp; A&gt;</code> is a compile error (class second). <code>&lt;T extends A &amp; B&gt;</code> with two classes is illegal.</p>", link: "file-Lab16-part5" },
    { fact: "<code>instanceof Box&lt;String&gt;</code> illegal due to erasure.", explain: "<p>Use <code>instanceof Box&lt;?&gt;</code> then cast carefully.</p>", link: "file-Lab16-part3" },
    { fact: "Cannot use primitives as type args: <code>Box&lt;int&gt;</code> illegal.", explain: "<p>Use wrappers: <code>Box&lt;Integer&gt;</code>. Autoboxing applies at use sites.</p>", link: "file-Lab16-part3" },
    { fact: "Wildcards: <code>?</code> unbounded, <code>? extends T</code> covariant (read), <code>? super T</code> contravariant (write).", explain: "<p>PECS: Producer Extends, Consumer Super.</p>", link: "file-Lab16-part4" },
    { fact: "Generic methods declare their own <code>&lt;T&gt;</code> before the return type.", explain: "<p>T is inferred from arguments or supplied explicitly: <code>m.&lt;Integer&gt;m()</code>.</p>", link: "file-Lab16-part5" },
    { fact: "Diamond <code>&lt;&gt;</code> infers from context.", explain: "<p>Requires sufficient context: assignment target, method param type, etc.</p>", link: "file-Lab16-part3" },
    { fact: "Reflection: <code>Method.invoke</code> wraps target exceptions in <code>InvocationTargetException</code>.", explain: "<p>Unwrap via <code>e.getCause()</code> to inspect the real exception.</p>", link: "file-Lab16" }
  ],

  commonMistakes: [
    { wrong: "<code>new T()</code> or <code>new T[size]</code>", correct: "Pass a factory <code>Supplier&lt;T&gt;</code> or <code>Class&lt;T&gt;</code>", why: "<p>Erasure prevents allocation by type variable.</p>" },
    { wrong: "Confusing <code>getDeclaredMethods</code> vs <code>getMethods</code>", correct: "Pick by intent: own-only or all-public-inherited", why: "<p>Different scopes; mixing leads to surprise misses.</p>" },
    { wrong: "Suppressing unchecked-cast warnings without checking", correct: "Verify the runtime type before suppressing", why: "<p>Suppression hides real type-violations leading to ClassCastException later.</p>" },
    { wrong: "Assuming <code>Box&lt;A&gt;.class != Box&lt;B&gt;.class</code>", correct: "Erasure: same Class for all parameterizations", why: "<p>Don't rely on class identity to differentiate generic args.</p>" },
    { wrong: "<code>&lt;T extends A &amp; B&gt;</code> with two classes", correct: "One class only; the rest interfaces", why: "<p>Multiple class bounds violate single-class inheritance.</p>" },
    { wrong: "<code>instanceof Box&lt;String&gt;</code>", correct: "<code>instanceof Box&lt;?&gt;</code>", why: "<p>Type parameter is invisible at runtime.</p>" },
    { wrong: "<code>static T t;</code>", correct: "Make field non-static or use a concrete type", why: "<p>Static can't reference instance type variable.</p>" },
    { wrong: "<code>List&lt;? extends Number&gt;</code> then <code>add(1)</code>", correct: "Use <code>List&lt;? super Integer&gt;</code> to consume", why: "<p>PECS: extends is read-only, super is write-only.</p>" }
  ]
};

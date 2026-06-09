window.LAB_CONTENT = window.LAB_CONTENT || {};
window.LAB_CONTENT[17] = {
  n: 17,
  title: "Lambdas & Method References",
  subtitle: "Lab 17 · pairs with Chapter 15",
  pairsWith: 15,
  topicSummary: "<p>Lab 17 covers lambda expressions (concise functional-interface implementations), variable capture (effectively-final rule for locals; static/instance fields are unrestricted), method references (static, bound instance, unbound instance, constructor), Collections-API integration, and the <code>java.util.function</code> standard library (<code>Predicate</code>, <code>Consumer</code>, <code>Supplier</code>, <code>Function</code>, <code>UnaryOperator</code>, <code>BinaryOperator</code>).</p>",

  files: [
    {
      id: "file-Lab17",
      filename: "Lab17.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab17/Lab17.java",
      language: "java",
      source: `interface F{ int m(); }
interface F2{ double m(); }
interface G{ boolean m(int n); }
interface H{int m(int i, int j);}
public class Lab17 {
    public static void main(String[] args) {
        H h = (i, j) -> i + j;
        IO.println(h.m(3, 4));
        // h = (int i, j) -> i + j; // error: cannot mix typed and untyped
        H h2 = (i, j) -> {
            int sum = 0;
            for (int k = i; k <= j; k++) {
                sum += k;
            }
            return sum;
        };
        IO.println(h2.m(1, 5));
    }
}`,
      whatItDoes: "Lambda syntax variations: single-expression auto-return vs block body with explicit return; rules on parens and parameter typing.",
      whyItMatters: "Single-param without type can omit parens. Multi-param or typed param requires parens. Cannot mix typed and untyped in same lambda.",
      walkthrough: "<p><code>(i, j) -> i + j</code> auto-returns. Block body needs explicit <code>return</code>. Mixing <code>(int i, j)</code> is illegal.</p>",
      expectedOutput: "7\n15"
    },
    {
      id: "file-Lab17-part2",
      filename: "Lab17_part2.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab17/Lab17_part2.java",
      language: "java",
      source: `interface F{int m();}
class A {
    static int x = 10;
    int y = 5;
    static void m() {
        F f = () -> x * 2;
        IO.println(f.m()); // 20
        x = 20;
        IO.println(f.m()); // 40 (field captured by reference)
    }
    void m2() {
        F f = () -> y * 2;
        IO.println(f.m()); // 10
        y = 10;
        IO.println(f.m()); // 20
    }
}
class B {
    static void m() {
        int x = 10;
        F f = () -> x * 2;
        IO.println(f.m()); // 20
        // x = 20; // error: must be effectively final
    }
}
public class Lab17_part2 {
    public static void main(String[] args) {
        A.m();
        A a = new A();
        a.m2();
        B.m();
    }
}`,
      whatItDoes: "Variable capture: static and instance fields are unrestricted (lambda sees current value). Local variables must be effectively final.",
      whyItMatters: "Lambdas capture local variables BY VALUE; reassignment after capture would create a stale snapshot.",
      walkthrough: "<p>Class A's static <code>x</code>: lambda re-reads each call; reassignment changes future invocations. Same for instance field y. Local <code>x</code> in B: captured snapshot — reassignment is forbidden.</p>",
      expectedOutput: "20\n40\n10\n20\n20"
    },
    {
      id: "file-Lab17-part3",
      filename: "Lab17_part3.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab17/Lab17_part3.java",
      language: "java",
      source: `class A { static int m(int n) { return n*n; }
    int m2(int n) { return n*n*2; }
    A() {}
}
class B { static <T> T m(T t) { return t; }}
interface F {int m(int n);}
interface G {int m(A a, int n);}
interface H { A m();}
interface I<T> {T m(T t);}
public class Lab17_part3 {
    public static void main(String[] args) {
        F f = A::m; // static method ref
        IO.println(f.m(5));
        A a = new A();
        f = a::m2; // bound instance method ref
        IO.println(f.m(5));
        G g = A::m2; // unbound: receiver is first param
        IO.println(g.m(new A(), 5));
        H h = A::new; // constructor ref
        IO.println(h.m());
        I<Integer> i = B::m;
        IO.println(i.m(5));
    }
}`,
      whatItDoes: "All four method-reference forms: static (<code>Class::m</code>), bound instance (<code>obj::m</code>), unbound instance (<code>Class::m</code>), constructor (<code>Class::new</code>).",
      whyItMatters: "Bound captures the instance NOW; unbound treats the receiver as first lambda param. Choosing the right form depends on the target functional interface signature.",
      walkthrough: "<p>F = (int)→int matches A::m and a::m2. G = (A,int)→int matches A::m2 (unbound). H = ()→A matches A::new. Generic method ref B::m matches I&lt;Integer&gt;.</p>",
      expectedOutput: "25\n50\n50\n(A@hash)\n5"
    },
    {
      id: "file-Lab17-part4",
      filename: "Lab17_part4.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab17/Lab17_part4.java",
      language: "java",
      source: `import java.util.*;
class C {
    private int i;
    C(int i) { this.i = i; }
    int getI() { return i; }
}
class D{static int m(C c1, C c2) {
    return c2.getI() - c1.getI();
}}
public class Lab17_part4 {
    public static void main(String[] args) {
        ArrayList<C> list = new ArrayList<>();
        list.add(new C(5));
        list.add(new C(3));
        list.add(new C(8));
        C cmin = Collections.min(list, D::m);
        IO.println(cmin.getI());
        C cmax = Collections.max(list, D::m);
        IO.println(cmax.getI());
    }
}`,
      whatItDoes: "Method reference as a Comparator. <code>D::m</code> matches <code>Comparator&lt;C&gt;</code>'s <code>compare(C, C)</code> signature.",
      whyItMatters: "Collections API methods take functional-interface arguments — method refs slot in cleanly without anonymous-class boilerplate.",
      walkthrough: "<p><code>D.m(c1, c2)</code> returns positive when <code>c2.i &gt; c1.i</code>, so the comparator orders DESCENDING by <code>i</code>. <code>min</code> picks the smallest in that ordering = largest <code>i</code>? Actually, with descending comparator, <code>min</code> returns the element that compares LEAST (= last in descending order = smallest <code>i</code>). Correctly: min returns the element with smallest <code>getI()</code> = 3; max returns 8.</p>",
      expectedOutput: "3\n8"
    },
    {
      id: "file-Lab17-part5",
      filename: "Lab17_part5.java",
      diskPath: "d:/Versity/OOP/LAB codes/Lab17/Lab17_part5.java",
      language: "java",
      source: `import java.util.function.*;
public class Lab17_part5 {
    public static void main(String[] args) {
        UnaryOperator<Integer> u = x -> x * x;
        IO.println(u.apply(5));
        BinaryOperator<Integer> b = (x, y) -> x + y;
        IO.println(b.apply(3, 4));
        Consumer<String> c = s -> IO.println("Hello, " + s + "!");
        c.accept("Bob");
        Supplier<Double> s = () -> Math.random();
        IO.println(s.get());
        Function<Integer, Integer> f = x -> x * 2;
        IO.println(f.apply(10));
        Predicate<String> p = z -> z.length() > 5;
        IO.println(p.test("Hello"));
    }
}`,
      whatItDoes: "<code>java.util.function</code> standard interfaces: UnaryOperator, BinaryOperator, Consumer, Supplier, Function, Predicate.",
      whyItMatters: "These are the building blocks of stream pipelines and the Collections forEach/removeIf APIs.",
      walkthrough: "<p>UnaryOperator extends Function&lt;T,T&gt;. BinaryOperator extends BiFunction&lt;T,T,T&gt;. Consumer = void return. Supplier = no input. Predicate = boolean test.</p>",
      expectedOutput: "25\n7\nHello, Bob!\n(random double)\n20\nfalse"
    }
  ],

  edgeCases: [
    { fact: "Single-expression lambda auto-returns.", explain: "<p><code>(i, j) -> i + j</code>. Block body requires explicit <code>return</code>.</p>", link: "file-Lab17" },
    { fact: "Parens optional only for ONE untyped param.", explain: "<p><code>n -> ...</code> OK. Multiple params or typed params require parens.</p>", link: "file-Lab17" },
    { fact: "Cannot mix typed/untyped params.", explain: "<p><code>(int i, j) -> ...</code> illegal. All-or-nothing.</p>", link: "file-Lab17" },
    { fact: "Local variables captured by lambda must be effectively final.", explain: "<p>Assigned once and never reassigned afterwards.</p>", link: "file-Lab17-part2" },
    { fact: "Static and instance fields have no effectively-final restriction.", explain: "<p>Lambdas capture the field reference; reassignment is visible at next invocation.</p>", link: "file-Lab17-part2" },
    { fact: "<code>this</code> inside a lambda refers to the enclosing instance.", explain: "<p>Different from anonymous classes (which have their own <code>this</code>).</p>", link: "file-Lab17-part2" },
    { fact: "Bound method ref captures the instance at reference creation.", explain: "<p><code>a::m2</code> binds <code>a</code> now; subsequent reassignment of <code>a</code> doesn't change the captured target.</p>", link: "file-Lab17-part3" },
    { fact: "Unbound method ref treats receiver as first param.", explain: "<p><code>Class::method</code> matches <code>(Receiver, ...) -> ...</code>.</p>", link: "file-Lab17-part3" },
    { fact: "Constructor reference: <code>Class::new</code>.", explain: "<p>Matches a functional interface whose abstract method returns the class.</p>", link: "file-Lab17-part3" },
    { fact: "Functional interface = exactly ONE abstract method.", explain: "<p>Default and static methods don't count; redeclared Object methods don't count.</p>", link: "file-Lab17-part5" },
    { fact: "Predicate, Consumer, etc. are parameterized.", explain: "<p>Type arguments enforce contract: <code>Predicate&lt;String&gt;</code> tests strings.</p>", link: "file-Lab17-part5" },
    { fact: "<code>UnaryOperator&lt;T&gt; extends Function&lt;T,T&gt;</code>; <code>BinaryOperator&lt;T&gt; extends BiFunction&lt;T,T,T&gt;</code>.", explain: "<p>Used when input and output share the same type.</p>", link: "file-Lab17-part5" },
    { fact: "<code>@FunctionalInterface</code> is optional but enforces SAM contract.", explain: "<p>Without it, accidental second abstract method silently breaks lambda compatibility.</p>", link: "file-Lab17" }
  ],

  commonMistakes: [
    { wrong: "Reassigning a captured local inside lambda", correct: "Assign once before capture", why: "<p>Compiler enforces effectively-final.</p>" },
    { wrong: "Confusing <code>obj::m</code> (bound) with <code>Class::m</code> (unbound)", correct: "Pick form that matches functional interface signature", why: "<p>Bound takes 1 fewer arg; unbound expects receiver as first arg.</p>" },
    { wrong: "Missing parens for typed/multi-param lambda", correct: "<code>(int n) -> ...</code>, <code>(a, b) -> ...</code>", why: "<p>Parens required.</p>" },
    { wrong: "Calling <code>System.out.println(s)</code> instead of <code>System.out::println</code>", correct: "Use <code>::</code> to defer execution", why: "<p>Method call is immediate; method ref is the pass-through value.</p>" },
    { wrong: "Mixing typed/untyped params", correct: "All typed or all untyped", why: "<p>Compiler rejects mixed forms.</p>" },
    { wrong: "Functional interface with two abstract methods used as lambda target", correct: "Single abstract method", why: "<p>Lambda target requires SAM. <code>@FunctionalInterface</code> annotation catches violations.</p>" },
    { wrong: "Assuming <code>this</code> in lambda = the lambda", correct: "<code>this</code> = enclosing instance", why: "<p>Lambdas don't have their own <code>this</code> like anonymous classes do.</p>" },
    { wrong: "Reassign before capture making variable non-effectively-final", correct: "Capture before any reassignment", why: "<p>Effectively-final means assigned exactly once before capture.</p>" }
  ]
};

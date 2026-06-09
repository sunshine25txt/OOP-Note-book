/* =============================================================
   Chapter 15 — Lambda Expressions
   Source: L15_CH15 slides + Schildt Ch.15.
   Lambdas (JDK 8) = concise representation of a single-method
   interface's implementation. They enable functional-style APIs
   (Streams, Comparator chains) and method references. The three
   hard spots: what "functional interface" means, the "effectively
   final" capture rule, and method-reference syntax.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[15] = {
  n: 15,
  title: "Lambda Expressions",
  subtitle: "Chapter 15 · Lecture 15",
  pdfPath: "../assets/pdfs/L15_CH15_Lambda_Expressions.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Define <b>functional interface</b> and explain why lambdas need one.",
    "Write the three lambda shapes: <code>() -> expr</code>, <code>x -> expr</code>, <code>(a, b) -> { block; return …; }</code>.",
    "Explain <b>target typing</b> — how the compiler resolves a lambda to a specific interface.",
    "Use <code>@FunctionalInterface</code> and state what it does (and what it does not do).",
    "Contrast a lambda with an anonymous inner class — what each can and cannot do.",
    "State the <b>effectively final</b> rule for captured local variables and why it exists.",
    "Know that <code>this</code> inside a lambda refers to the enclosing instance, <b>not</b> the lambda.",
    "Write a <b>generic</b> functional interface and use it with different type arguments.",
    "Pass a lambda as a method argument (e.g. <code>Collections.sort</code>, <code>Stream</code> pipelines).",
    "Write the four kinds of method reference: <code>Class::staticM</code>, <code>obj::instanceM</code>, <code>Class::instanceM</code>, <code>Class::new</code>.",
    "Name and use the core <code>java.util.function</code> interfaces: <code>Predicate</code>, <code>Function</code>, <code>Consumer</code>, <code>Supplier</code>, <code>BiFunction</code>, <code>UnaryOperator</code>, <code>BinaryOperator</code>.",
    "Handle checked exceptions inside a lambda (or explain why you can't, with most predefined interfaces).",
  ],

  /* ---------- 2. Pre-quiz ---------- */
  preQuiz: [
    {
      q: "A lambda expression can only be assigned to what kind of type?",
      options: [
        "Any interface",
        "Any abstract class",
        "A functional interface (exactly one abstract method)",
        "Any class with a single constructor",
      ],
      answer: 2,
      why: "A lambda is shorthand for implementing a single method. The target type must be a functional interface — exactly one abstract method (default/static methods don't count).",
    },
    {
      q: "Inside <code>Runnable r = () -> System.out.println(this);</code>, what does <code>this</code> print?",
      options: [
        "The Runnable lambda instance",
        "The enclosing class's instance",
        "<code>null</code>",
        "Compile error",
      ],
      answer: 1,
      why: "Lambdas do <b>not</b> introduce a new scope for <code>this</code>. <code>this</code> is the enclosing instance — unlike an anonymous inner class where <code>this</code> would be the inner-class object.",
    },
    {
      q: "Which local variable is legal to reference inside a lambda?",
      options: [
        "A local modified after the lambda is defined",
        "A local assigned exactly once and never changed (effectively final)",
        "A local declared <code>volatile</code>",
        "Any local — Java captures by copy",
      ],
      answer: 1,
      why: "Captured locals must be <b>final or effectively final</b>. The compiler needs their value stable so the lambda can close over it safely.",
    },
    {
      q: "<code>Function&lt;String, Integer&gt; f = String::length;</code> — what kind of method reference is this?",
      options: [
        "Static method reference",
        "Reference to an instance method of a specific object",
        "Reference to an instance method of an arbitrary object of a particular type",
        "Constructor reference",
      ],
      answer: 2,
      why: "<code>Class::instanceMethod</code> — the receiver is supplied at call time as the lambda's first argument. Here the argument <code>s</code> becomes the receiver for <code>s.length()</code>.",
    },
    {
      q: "Which of these is <b>not</b> a functional interface?",
      options: [
        "<code>interface A { void f(); default void g(){} }</code>",
        "<code>interface B { void f(); void h(); }</code>",
        "<code>interface C { void f(); static void s(){} }</code>",
        "<code>interface D { void f(); }</code>",
      ],
      answer: 1,
      why: "B has <b>two</b> abstract methods. Default/static methods don't count against the single-abstract-method rule.",
    },
    {
      q: "Given <code>Predicate&lt;Integer&gt; p = n -> n &gt; 0;</code>, what does <code>p.test(5)</code> return?",
      options: ["true", "false", "5", "compile error — argument type"],
      answer: 0,
      why: "<code>Predicate&lt;T&gt;</code> has <code>boolean test(T t)</code>. Autoboxing converts <code>5</code> to <code>Integer</code>, the lambda evaluates <code>5 &gt; 0</code> → <code>true</code>.",
    },
  ],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "why-lambdas",
      title: "Why lambdas — the pre-JDK 8 pain",
      body: `
        <p>Before JDK 8, passing behaviour to a method meant writing an <b>anonymous inner
        class</b> — eight lines for one idea:</p>

<pre><code>button.addActionListener(new ActionListener() {
    @Override
    public void actionPerformed(ActionEvent e) {
        System.out.println("clicked");
    }
});
</code></pre>

        <p>A <b>lambda expression</b> collapses that to the behaviour itself:</p>

<pre><code>button.addActionListener(e -> System.out.println("clicked"));
</code></pre>

        <p><b>Two wins:</b></p>
        <ol>
          <li><b>Syntax</b> — the noise of declaring an anonymous class disappears.</li>
          <li><b>Enabling feature</b> — concise behaviour-as-data is the foundation of the
            Streams API, <code>Comparator</code> combinators, and functional collection
            methods like <code>List.forEach</code>.</li>
        </ol>

        <p>A lambda is <b>not</b> a new kind of object — it's still an instance of some
        interface. Specifically, a <b>functional interface</b>.</p>
      `,
      why: "Every intro question: what's the point of lambdas? Answer both syntax and streams enablement.",
    },

    {
      id: "functional-interface",
      title: "Functional interfaces — the one-abstract-method rule",
      body: `
        <p>A <b>functional interface</b> is an interface with <b>exactly one abstract
        method</b>. Default methods, static methods, and <code>Object</code>'s public
        methods (<code>equals</code>, <code>hashCode</code>, <code>toString</code>) do
        <b>not</b> count.</p>

<pre><code>@FunctionalInterface
interface MyFunc {
    int func(int n);                    // the one abstract method
    default int twice(int n){ return func(n) * 2; }  // OK — default
    static MyFunc identity(){ return x -&gt; x; }       // OK — static
}
</code></pre>

        <p><code>@FunctionalInterface</code> is <b>optional</b>. Its only job is to tell the
        compiler "error if this stops being a functional interface". The interface works
        with lambdas either way.</p>

        <p>Examples from the JDK:</p>
        <ul>
          <li><code>Runnable</code> — <code>void run()</code>.</li>
          <li><code>Callable&lt;V&gt;</code> — <code>V call() throws Exception</code>.</li>
          <li><code>Comparator&lt;T&gt;</code> — <code>int compare(T,T)</code>.</li>
          <li><code>Predicate&lt;T&gt;, Function&lt;T,R&gt;, Consumer&lt;T&gt;, Supplier&lt;T&gt;</code> —
            the whole <code>java.util.function</code> package.</li>
        </ul>
      `,
      why: "Definitional question on every paper: 'What makes an interface functional?'.",
    },

    {
      id: "lambda-forms",
      title: "The three lambda shapes",
      body: `
        <p>Every lambda has three parts: <b>parameters</b>, the arrow <code>-&gt;</code>,
        and a <b>body</b>. Three shapes, picked by parameter count and body length:</p>

<pre><code>// 1. No parameters
Supplier&lt;String&gt; s = () -&gt; "hello";

// 2. One parameter — parentheses optional
Function&lt;Integer, Integer&gt; sq = n -&gt; n * n;
Function&lt;Integer, Integer&gt; sq2 = (n) -&gt; n * n;     // equivalent

// 3. Multiple parameters — parentheses required
BiFunction&lt;Integer, Integer, Integer&gt; add = (a, b) -&gt; a + b;

// Expression body (no braces, no return, no semicolon)
Function&lt;Integer, Integer&gt; inc = n -&gt; n + 1;

// Block body (braces, explicit return if non-void, semicolons)
Function&lt;Integer, Integer&gt; abs = n -&gt; {
    if (n &lt; 0) return -n;
    return n;
};
</code></pre>

        <p><b>Parameter types</b> are usually inferred from the target type. You can write
        them explicitly if you want — but then you must write <i>all</i> of them:</p>

<pre><code>BiFunction&lt;Integer, Integer, Integer&gt; add = (Integer a, Integer b) -&gt; a + b;
// BiFunction&lt;...&gt; bad = (Integer a, b) -&gt; a + b;     // illegal — mix
</code></pre>
      `,
      why: "Most MCQs hinge on the syntax: when are parentheses needed, when are braces needed.",
    },

    {
      id: "target-typing",
      title: "Target typing — how a lambda gets a type",
      body: `
        <p>A lambda has <b>no intrinsic type</b>. Its type is determined by the
        <b>target</b> — the context in which it is used. Four common targets:</p>

        <ol>
          <li>Variable declaration:
<pre><code>Predicate&lt;Integer&gt; positive = n -&gt; n &gt; 0;
</code></pre></li>
          <li>Method argument:
<pre><code>list.removeIf(n -&gt; n % 2 == 0);
</code></pre></li>
          <li>Return statement:
<pre><code>Function&lt;Integer, Integer&gt; mul(int k) { return n -&gt; n * k; }
</code></pre></li>
          <li>Cast (when the context is ambiguous):
<pre><code>Object o = (Runnable) () -&gt; System.out.println("x");
</code></pre></li>
        </ol>

        <p>The same lambda can represent <i>different</i> functional interfaces depending on
        target:</p>

<pre><code>Runnable r = () -&gt; System.out.println("hi");     // void run()
Callable&lt;Void&gt; c = () -&gt; { System.out.println("hi"); return null; };
</code></pre>

        <p><code>var x = n -&gt; n + 1;</code> is <b>illegal</b> — <code>var</code> takes its
        type from the initialiser, but the lambda has no type until a target is known.
        Chicken-and-egg.</p>
      `,
      why: "\"Why can't you assign a lambda to <code>var</code>?\" — target typing answers it.",
    },

    {
      id: "lambda-vs-inner",
      title: "Lambda vs anonymous inner class",
      body: `
        <p>Both produce an object implementing an interface. Key differences:</p>

        <table class="mini-table">
          <thead><tr><th></th><th>Anonymous inner class</th><th>Lambda</th></tr></thead>
          <tbody>
            <tr><td>Target types</td><td>Any interface or abstract class</td><td><b>Only</b> functional interface</td></tr>
            <tr><td><code>this</code></td><td>The anonymous object</td><td>The <b>enclosing</b> instance</td></tr>
            <tr><td>New scope?</td><td>Yes — like a nested class</td><td>No — same scope as surrounding code</td></tr>
            <tr><td>Can have fields / state?</td><td>Yes</td><td>No</td></tr>
            <tr><td>Generated class file</td><td>Always (<code>Enclosing$1.class</code>)</td><td>No separate .class — uses <code>invokedynamic</code></td></tr>
            <tr><td>Overloaded methods in interface?</td><td>You pick which to override</td><td>Must have exactly one abstract</td></tr>
          </tbody>
        </table>

        <p><b>Example of the <code>this</code> trap:</b></p>

<pre><code>class MyBtn {
    String name = "outer";

    Runnable r1 = new Runnable() {          // anonymous class
        String name = "inner";
        public void run() {
            System.out.println(this.name);  // "inner"
        }
    };

    Runnable r2 = () -&gt; {                   // lambda
        System.out.println(this.name);      // "outer" — enclosing this
    };
}
</code></pre>
      `,
      why: "\"What does <code>this</code> refer to inside a lambda?\" is the #1 tricky question.",
    },

    {
      id: "capture",
      title: "Variable capture — effectively final",
      body: `
        <p>A lambda can read local variables from its enclosing scope — but only if they
        are <b>final</b> or <b>effectively final</b> (assigned once and never reassigned).</p>

<pre><code>int factor = 3;                        // effectively final
Function&lt;Integer, Integer&gt; mul = n -&gt; n * factor;  // OK

int count = 0;
Runnable r = () -&gt; count++;            // compile error — count is modified
</code></pre>

        <p><b>Why the restriction?</b> Lambdas may outlive the method that created them
        (e.g. a listener fired much later). The JVM captures the variable's value at the
        moment of creation. Allowing reassignment would create a data race between the
        captor and the enclosing method.</p>

        <p><b>Fields</b> of the enclosing class are <b>not</b> subject to this rule — only
        local variables and method parameters. Fields can be mutated freely:</p>

<pre><code>class Counter {
    private int count = 0;
    Runnable inc = () -&gt; count++;      // FINE — field, not local
}
</code></pre>

        <p><b>Workarounds</b> when you really need a mutable local counter:</p>
        <ul>
          <li>Wrap in an array: <code>int[] c = {0}; r = () -&gt; c[0]++;</code>.</li>
          <li>Use <code>AtomicInteger</code> — thread-safe and the natural fit.</li>
          <li>Promote the variable to a field.</li>
        </ul>
      `,
      why: "Direct short-answer question: \"Why must captured locals be effectively final?\".",
    },

    {
      id: "generic-fi",
      title: "Generic functional interfaces",
      body: `
        <p>A functional interface can be generic. One declaration, many lambdas:</p>

<pre><code>interface SomeFunc&lt;T&gt; {
    T func(T t);
}

SomeFunc&lt;String&gt;  reverse = s -&gt; new StringBuilder(s).reverse().toString();
SomeFunc&lt;Integer&gt; square  = n -&gt; n * n;

reverse.func("abc");    // "cba"
square.func(5);         // 25
</code></pre>

        <p>Most predefined functional interfaces in <code>java.util.function</code> are
        generic: <code>Predicate&lt;T&gt;</code>, <code>Function&lt;T, R&gt;</code>,
        <code>BiFunction&lt;T, U, R&gt;</code>, <code>Consumer&lt;T&gt;</code>,
        <code>Supplier&lt;T&gt;</code>.</p>

        <p>Type-parameter rules from Ch.14 apply — you can bound the parameters,
        use wildcards at use sites (<code>Function&lt;? super T, ? extends R&gt;</code>),
        etc.</p>
      `,
      why: "Builds the bridge from Ch.14 to the <code>java.util.function</code> catalogue.",
    },

    {
      id: "predefined-fi",
      title: "Predefined functional interfaces (java.util.function)",
      body: `
        <p>Six shapes cover almost every behaviour you'll pass around:</p>

        <table class="mini-table">
          <thead><tr><th>Interface</th><th>Abstract method</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><code>Predicate&lt;T&gt;</code></td><td><code>boolean test(T)</code></td><td>Test a value (<code>filter</code>)</td></tr>
            <tr><td><code>Function&lt;T,R&gt;</code></td><td><code>R apply(T)</code></td><td>Map a value</td></tr>
            <tr><td><code>Consumer&lt;T&gt;</code></td><td><code>void accept(T)</code></td><td>Side effect on a value (<code>forEach</code>)</td></tr>
            <tr><td><code>Supplier&lt;T&gt;</code></td><td><code>T get()</code></td><td>Produce a value</td></tr>
            <tr><td><code>UnaryOperator&lt;T&gt;</code></td><td><code>T apply(T)</code></td><td><code>Function&lt;T,T&gt;</code> specialised</td></tr>
            <tr><td><code>BinaryOperator&lt;T&gt;</code></td><td><code>T apply(T,T)</code></td><td><code>BiFunction&lt;T,T,T&gt;</code> specialised (used by <code>reduce</code>)</td></tr>
            <tr><td><code>BiFunction&lt;T,U,R&gt;</code></td><td><code>R apply(T,U)</code></td><td>Two-arg map</td></tr>
            <tr><td><code>BiPredicate&lt;T,U&gt;</code></td><td><code>boolean test(T,U)</code></td><td>Two-arg predicate</td></tr>
            <tr><td><code>BiConsumer&lt;T,U&gt;</code></td><td><code>void accept(T,U)</code></td><td>Two-arg consumer (e.g. <code>Map.forEach</code>)</td></tr>
          </tbody>
        </table>

        <p>Primitive-specialised variants avoid boxing in hot paths: <code>IntPredicate</code>,
        <code>IntFunction&lt;R&gt;</code>, <code>ToIntFunction&lt;T&gt;</code>,
        <code>IntUnaryOperator</code>, etc. Same for <code>Long</code> and
        <code>Double</code>.</p>

<pre><code>Predicate&lt;String&gt; nonEmpty = s -&gt; !s.isEmpty();
Function&lt;String,Integer&gt; len = String::length;
Consumer&lt;String&gt; print     = System.out::println;
Supplier&lt;LocalDate&gt; today  = LocalDate::now;
BinaryOperator&lt;Integer&gt; add = Integer::sum;
</code></pre>

        <p>Most of these have helpful default methods: <code>Predicate.and/or/negate</code>,
        <code>Function.andThen/compose</code>, <code>Consumer.andThen</code>.</p>
      `,
      why: "Exam: match the signature to the correct interface. Memorise the six core shapes.",
    },

    {
      id: "lambdas-as-args",
      title: "Passing lambdas as method arguments",
      body: `
        <p>The payoff of functional interfaces: APIs take behaviour as a parameter.</p>

<pre><code>// Sort a list of strings by length
List&lt;String&gt; words = new ArrayList&lt;&gt;(List.of("pear","kiwi","strawberry"));
words.sort((a, b) -&gt; a.length() - b.length());

// Filter with Streams
long evens = IntStream.rangeClosed(1, 10)
                      .filter(n -&gt; n % 2 == 0)
                      .count();       // 5

// Event listener
button.addActionListener(e -&gt; System.out.println("clicked"));

// Thread
new Thread(() -&gt; System.out.println("bg")).start();
</code></pre>

        <p>The compiler matches the lambda to the parameter's functional-interface type and
        supplies an instance for you. There is no <code>new</code> and no anonymous class
        declaration.</p>
      `,
      why: "Every lab and every term test asks you to pass at least one lambda to a library method.",
    },

    {
      id: "method-references",
      title: "Method references — :: syntax",
      body: `
        <p>When a lambda just calls an existing method, use a <b>method reference</b>
        instead. <code>ClassOrObject::methodName</code>.</p>

        <p><b>Four kinds:</b></p>

        <table class="mini-table">
          <thead><tr><th>Kind</th><th>Syntax</th><th>Equivalent lambda</th></tr></thead>
          <tbody>
            <tr><td>Static method</td>
                <td><code>Math::abs</code></td>
                <td><code>x -&gt; Math.abs(x)</code></td></tr>
            <tr><td>Instance method of a <b>specific</b> object</td>
                <td><code>out::println</code></td>
                <td><code>s -&gt; out.println(s)</code></td></tr>
            <tr><td>Instance method of an <b>arbitrary</b> object of a particular type</td>
                <td><code>String::length</code></td>
                <td><code>s -&gt; s.length()</code></td></tr>
            <tr><td>Constructor</td>
                <td><code>ArrayList::new</code></td>
                <td><code>() -&gt; new ArrayList&lt;&gt;()</code></td></tr>
          </tbody>
        </table>

        <p><b>The trickiest pair:</b> bound (<code>obj::m</code>) vs unbound
        (<code>Class::m</code>). Same spelling pattern, different semantics:</p>

<pre><code>String hello = "hello";
Supplier&lt;Integer&gt; bound   = hello::length;      // receiver fixed to "hello"
Function&lt;String, Integer&gt; unbound = String::length; // receiver = argument
bound.get();                // 5
unbound.apply("hi");        // 2
</code></pre>

        <p>Constructor references are extremely handy with streams:</p>

<pre><code>List&lt;Integer&gt; nums = Stream.of("1","2","3").map(Integer::parseInt).toList();
List&lt;Point&gt;   pts  = stream.map(Point::new).toList();   // constructor reference
</code></pre>
      `,
      why: "Trickiest exam topic: distinguishing <code>obj::m</code> from <code>Class::m</code>. Expect at least one MCQ.",
    },

    {
      id: "this-in-lambda",
      title: "this, super, and shadowing inside a lambda",
      body: `
        <p>Lambdas do not introduce a new lexical scope. So:</p>

        <ul>
          <li><code>this</code> = the enclosing class's instance.</li>
          <li><code>super</code> = that instance's superclass — unchanged.</li>
          <li>A lambda parameter <b>cannot shadow</b> a variable already in scope. This is
            a compile error:
<pre><code>int x = 10;
Function&lt;Integer, Integer&gt; f = x -&gt; x + 1;    // ERROR — x already in scope
</code></pre>
          </li>
          <li>Anonymous inner classes <i>do</i> introduce a new scope, so they allow the
            same shadowing freely.</li>
        </ul>

        <p>Consequences for event handlers that call <code>this</code> methods:</p>

<pre><code>class Svc {
    String greet() { return "hi"; }
    Runnable r = () -&gt; System.out.println(greet());   // calls this.greet()
}
</code></pre>

        <p>No <code>Svc.this</code> dance needed — that pattern was only required inside
        anonymous inner classes.</p>
      `,
      why: "Scope question: \"Does this lambda compile?\" hinges on shadowing.",
    },

    {
      id: "exceptions",
      title: "Exceptions inside lambdas",
      body: `
        <p>The lambda must satisfy the <code>throws</code> clause of the target method. Two
        consequences:</p>

        <ol>
          <li>Most <code>java.util.function</code> interfaces declare no <code>throws</code>.
            So a lambda body that throws a <b>checked</b> exception does not compile:
<pre><code>Function&lt;String, String&gt; f = path -&gt; Files.readString(Path.of(path));
// compile error — IOException is checked
</code></pre>
            Workarounds:
            <ul>
              <li>Wrap: <code>try { ... } catch (IOException e) { throw new UncheckedIOException(e); }</code>.</li>
              <li>Use a functional interface that declares the exception — e.g.
                <code>Callable&lt;V&gt;</code> throws <code>Exception</code>.</li>
              <li>Write your own <code>@FunctionalInterface</code> that declares
                <code>throws IOException</code>.</li>
            </ul>
          </li>
          <li><b>Unchecked</b> exceptions propagate normally — no wrapping required.</li>
        </ol>

<pre><code>List&lt;String&gt; paths = ...;
paths.forEach(p -&gt; {
    try { System.out.println(Files.readString(Path.of(p))); }
    catch (IOException e) { throw new UncheckedIOException(e); }
});
</code></pre>
      `,
      why: "Stream pipelines constantly hit this. Trainers love to ask for the workaround.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "lambda-vs-anon",
      title: "Lambda vs anonymous inner class",
      headers: ["Aspect", "Anonymous inner class", "Lambda"],
      rows: [
        ["Target type",
          "Any interface or class (abstract or concrete)",
          "<b>Functional</b> interface only"],
        ["<code>this</code>",
          "The anonymous instance",
          "The enclosing instance"],
        ["Own state (fields)",
          "Yes",
          "No"],
        ["Multiple methods",
          "Yes",
          "No — one abstract only"],
        ["Separate <code>.class</code>?",
          "Yes (<code>Outer$1.class</code>)",
          "No — uses <code>invokedynamic</code>"],
        ["Capture rule",
          "Effectively final",
          "Effectively final"],
        ["Shadowing param name in scope",
          "Allowed — new scope",
          "Error — same scope"],
      ],
    },
    {
      id: "fi-catalog",
      title: "Core java.util.function interfaces",
      headers: ["Interface", "Abstract method", "Typical use"],
      rows: [
        ["<code>Predicate&lt;T&gt;</code>",         "<code>boolean test(T)</code>",       "<code>filter</code>, <code>anyMatch</code>"],
        ["<code>Function&lt;T,R&gt;</code>",        "<code>R apply(T)</code>",            "<code>map</code>"],
        ["<code>Consumer&lt;T&gt;</code>",          "<code>void accept(T)</code>",        "<code>forEach</code>"],
        ["<code>Supplier&lt;T&gt;</code>",          "<code>T get()</code>",               "Lazy factory / default value"],
        ["<code>UnaryOperator&lt;T&gt;</code>",     "<code>T apply(T)</code>",            "Self-type transform"],
        ["<code>BinaryOperator&lt;T&gt;</code>",    "<code>T apply(T,T)</code>",          "<code>reduce</code>"],
        ["<code>BiFunction&lt;T,U,R&gt;</code>",    "<code>R apply(T,U)</code>",          "Combine two inputs"],
        ["<code>Runnable</code>",                    "<code>void run()</code>",            "Thread / no-arg action"],
        ["<code>Callable&lt;V&gt;</code>",          "<code>V call() throws Exception</code>", "Executor tasks that may throw"],
        ["<code>Comparator&lt;T&gt;</code>",        "<code>int compare(T,T)</code>",      "Sort order"],
      ],
    },
    {
      id: "method-ref-kinds",
      title: "Four kinds of method reference",
      headers: ["Kind", "Syntax", "Equivalent lambda"],
      rows: [
        ["Static method",
          "<code>Math::abs</code>",
          "<code>x -&gt; Math.abs(x)</code>"],
        ["Bound instance method",
          "<code>obj::m</code> — receiver fixed",
          "<code>(args) -&gt; obj.m(args)</code>"],
        ["Unbound instance method",
          "<code>Class::m</code> — receiver = first arg",
          "<code>(a, args) -&gt; a.m(args)</code>"],
        ["Constructor",
          "<code>Class::new</code>",
          "<code>(args) -&gt; new Class(args)</code>"],
      ],
    },
    {
      id: "when-not-lambda",
      title: "Lambda vs inner class — which to use",
      headers: ["Need", "Pick"],
      rows: [
        ["Single-abstract-method interface", "Lambda (or method ref)"],
        ["Multiple methods to implement",    "Anonymous inner class"],
        ["Needs own fields/state",           "Anonymous inner class (or named class)"],
        ["<code>this</code> must mean the implementation instance", "Anonymous inner class"],
        ["Short behaviour passed to an API", "Lambda"],
        ["Calling an existing method with the same signature", "Method reference"],
      ],
    },
  ],

  /* ---------- 5. Edge cases ---------- */
  edgeCases: [
    {
      fact: "<code>@FunctionalInterface</code> is optional — lambdas work without it.",
      explain: "The annotation only asks the compiler to fail if the interface stops having exactly one abstract method. Any interface with one abstract method is functional — annotation or not.",
      link: "functional-interface",
    },
    {
      fact: "An interface can redeclare <code>Object</code> methods and still be functional.",
      explain: "<code>equals</code>, <code>hashCode</code>, <code>toString</code> are public on <code>Object</code>; redeclaring them as abstract doesn't add an <i>extra</i> abstract method. Famous example: <code>Comparator</code> declares <code>equals</code> and is still functional.",
      link: "functional-interface",
    },
    {
      fact: "Inside a lambda, <code>this</code> is the enclosing instance, never the lambda.",
      explain: "Lambdas don't create a new scope for <code>this</code>. Print <code>this.getClass()</code> inside one and you get the enclosing class.",
      link: "this-in-lambda",
    },
    {
      fact: "A lambda parameter cannot shadow an enclosing local.",
      explain: "<code>int x = 1; Function&lt;Integer,Integer&gt; f = x -&gt; x + 1;</code> is a compile error. Anonymous inner classes allow this because they open a new scope.",
      link: "this-in-lambda",
    },
    {
      fact: "Capture is by <b>value</b>, not reference — even for objects.",
      explain: "The object's reference is copied at capture. You can still mutate the object through that reference (<code>list.add(x)</code>), just not reassign the local to a new object.",
      link: "capture",
    },
    {
      fact: "<code>var f = x -&gt; x + 1;</code> is illegal.",
      explain: "Lambdas have no type until the target is known. <code>var</code> asks the compiler to read the type from the initializer, but the lambda's initializer has no type. Assign to a specific functional-interface type instead.",
      link: "target-typing",
    },
    {
      fact: "A lambda cannot be <code>Serializable</code> just because its target interface is.",
      explain: "It works if the target interface extends <code>Serializable</code>, but the captured values must themselves be serializable. Failing to check either throws <code>NotSerializableException</code> at runtime.",
      link: "lambda-vs-inner",
    },
    {
      fact: "A lambda targeting two overloaded methods is ambiguous.",
      explain: "If both overloads accept compatible functional interfaces, the call fails to resolve. Fix by casting: <code>submit((Runnable) () -&gt; task());</code>.",
      link: "target-typing",
    },
    {
      fact: "Method references capture the receiver at the <b>creation</b> site.",
      explain: "<code>String s = \"a\"; Supplier&lt;Integer&gt; sup = s::length;</code> — later assigning <code>s = \"bb\"</code> does not change <code>sup.get()</code>; it still returns 1. The receiver is captured exactly like an effectively-final local.",
      link: "method-references",
    },
    {
      fact: "Lambdas don't produce a new <code>.class</code> file.",
      explain: "Each lambda compiles to a synthetic <code>private static</code> method plus an <code>invokedynamic</code> callsite. That's why lambda-heavy code doesn't create <code>Outer$1.class</code>, <code>Outer$2.class</code>, etc.",
      link: "lambda-vs-inner",
    },
    {
      fact: "Two lambdas with identical behaviour may or may not be the same object.",
      explain: "The JVM is free to return cached instances for stateless lambdas. You cannot rely on <code>==</code> or <code>equals</code> comparisons to distinguish lambdas reliably.",
      link: "lambda-vs-inner",
    },
    {
      fact: "Checked exceptions inside a <code>java.util.function</code> lambda do not compile.",
      explain: "None of the predefined FIs declare <code>throws</code>. You must wrap (<code>UncheckedIOException</code>) or switch to a FI that allows it (e.g. <code>Callable</code>, or a custom <code>@FunctionalInterface</code> with <code>throws</code>).",
      link: "exceptions",
    },
  ],

  /* ---------- 6. Common mistakes ---------- */
  commonMistakes: [
    {
      wrong: "<code>interface F { void a(); void b(); } F f = () -&gt; System.out.println(\"hi\");</code>",
      correct: "Either remove one abstract method or implement both methods via an anonymous class.",
      why: "A functional interface has <b>exactly one</b> abstract method. <code>F</code> has two, so lambda assignment fails.",
    },
    {
      wrong: "<code>int count = 0; Runnable r = () -&gt; count++;</code>",
      correct: "Promote to a field, or use <code>AtomicInteger count = new AtomicInteger();</code> with <code>count.incrementAndGet()</code>.",
      why: "Captured locals must be effectively final. <code>count++</code> reassigns <code>count</code>, violating the rule.",
    },
    {
      wrong: "<code>(Integer a, b) -&gt; a + b</code>",
      correct: "Either omit all types (<code>(a, b) -&gt; a + b</code>) or write them all (<code>(Integer a, Integer b) -&gt; a + b</code>).",
      why: "Parameter-type annotation is all-or-nothing within a single lambda.",
    },
    {
      wrong: "Using <code>this</code> inside a lambda expecting to refer to the lambda itself.",
      correct: "Refactor: either use a named class / inner class, or keep the lambda and reference the enclosing instance directly.",
      why: "<code>this</code> in a lambda is the enclosing instance. There is no \"lambda this\".",
    },
    {
      wrong: "<code>var f = (Integer n) -&gt; n * 2;</code>",
      correct: "<code>Function&lt;Integer, Integer&gt; f = n -&gt; n * 2;</code>",
      why: "<code>var</code> needs a type from the initialiser; a lambda has no type without a target.",
    },
    {
      wrong: "Wrapping a lambda body that calls a checked-exception method and leaving it unhandled: <code>Function&lt;String,String&gt; f = p -&gt; Files.readString(Path.of(p));</code>",
      correct: "<code>p -&gt; { try { return Files.readString(Path.of(p)); } catch (IOException e) { throw new UncheckedIOException(e); } }</code> — or use a custom FI that throws <code>IOException</code>.",
      why: "<code>Function</code> declares no <code>throws</code>. The body must not let a checked exception escape.",
    },
    {
      wrong: "<code>Function&lt;String, Integer&gt; f = String.length;</code>",
      correct: "<code>Function&lt;String, Integer&gt; f = String::length;</code>",
      why: "Method references use <code>::</code>, not <code>.</code>. <code>String.length</code> would be a static field access (and doesn't exist).",
    },
    {
      wrong: "Confusing <code>obj::m</code> (bound) with <code>Class::m</code> (unbound).",
      correct: "<code>\"hello\"::length</code> is a <code>Supplier&lt;Integer&gt;</code> (receiver fixed). <code>String::length</code> is a <code>Function&lt;String,Integer&gt;</code> (receiver supplied at call).",
      why: "Bound form fixes the receiver now; unbound form treats the first lambda argument as the receiver.",
    },
    {
      wrong: "Attempting to shadow an outer local: <code>int x = 5; IntUnaryOperator f = x -&gt; x * 2;</code>",
      correct: "Rename the lambda parameter: <code>IntUnaryOperator f = n -&gt; n * 2;</code>",
      why: "Lambda parameters share their scope with the enclosing code. The outer <code>x</code> is still visible.",
    },
    {
      wrong: "Using a lambda to implement <code>Thread</code> (the class).",
      correct: "Pass the lambda to the <code>Thread</code> constructor, which takes a <code>Runnable</code>: <code>new Thread(() -&gt; ...)</code>.",
      why: "<code>Thread</code> is a class, not a functional interface. Lambdas only target functional interfaces. The target here is the <code>Runnable</code> parameter.",
    },
    {
      wrong: "<code>list.forEach(x -&gt; { return x.toUpperCase(); });</code>",
      correct: "<code>list.forEach(x -&gt; System.out.println(x.toUpperCase()));</code> — or use <code>stream().map(...).toList()</code> if you need the result.",
      why: "<code>Consumer.accept</code> returns <code>void</code>. Returning a value from a void-typed lambda is a compile error.",
    },
    {
      wrong: "<code>submit(() -&gt; doThing());</code> when <code>submit</code> is overloaded for both <code>Runnable</code> and <code>Callable&lt;T&gt;</code>.",
      correct: "Disambiguate with a cast: <code>submit((Runnable) () -&gt; doThing());</code> or return something to force <code>Callable</code>.",
      why: "Both overloads accept the lambda's shape; the compiler can't pick without help.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Definition of a lambda expression",
      back:  "A concise implementation of a <b>functional interface</b>'s single abstract method. Syntax: <code>(params) -&gt; body</code>." },
    { front: "Functional interface",
      back:  "An interface with <b>exactly one</b> abstract method. Default and static methods don't count; <code>Object</code>'s public methods don't count." },
    { front: "Does <code>@FunctionalInterface</code> make an interface functional?",
      back:  "No. It only asks the compiler to verify the one-abstract-method rule. The interface is functional based on its contents, not the annotation." },
    { front: "Three lambda syntactic shapes",
      back:  "<code>() -&gt; expr</code> (no params), <code>x -&gt; expr</code> (single param — parens optional), <code>(a, b) -&gt; { block; return …; }</code> (multi-param or block body)." },
    { front: "Target typing",
      back:  "A lambda has no intrinsic type; the compiler derives it from the <b>target</b> — variable declaration, method argument, return, or cast. Same lambda can target different FIs." },
    { front: "Effectively final",
      back:  "A local variable that's assigned exactly once and never reassigned. Lambdas can only capture locals that are final or effectively final." },
    { front: "Can a lambda mutate a field of the enclosing class?",
      back:  "Yes. The 'effectively final' rule applies only to captured <b>local</b> variables and parameters, not fields." },
    { front: "What does <code>this</code> refer to inside a lambda?",
      back:  "The <b>enclosing instance</b> — same as outside the lambda. Unlike an anonymous inner class, which has its own <code>this</code>." },
    { front: "Can a lambda parameter shadow an enclosing local?",
      back:  "No — compile error. The lambda and its enclosing method share a scope. Anonymous inner classes allow shadowing because they start a new scope." },
    { front: "<code>Predicate&lt;T&gt;</code>",
      back:  "<code>boolean test(T t)</code> — returns true/false. Used by <code>filter</code>, <code>anyMatch</code>, <code>removeIf</code>. Has <code>and/or/negate</code> defaults." },
    { front: "<code>Function&lt;T, R&gt;</code>",
      back:  "<code>R apply(T t)</code> — maps T to R. Used by <code>map</code>. Has <code>andThen</code> and <code>compose</code> defaults." },
    { front: "<code>Consumer&lt;T&gt;</code>",
      back:  "<code>void accept(T t)</code> — side effect. Used by <code>forEach</code>." },
    { front: "<code>Supplier&lt;T&gt;</code>",
      back:  "<code>T get()</code> — zero-arg factory. Useful for lazy defaults and <code>Optional.orElseGet</code>." },
    { front: "<code>BinaryOperator&lt;T&gt;</code>",
      back:  "<code>T apply(T, T)</code> — combine two Ts into one T. Used by <code>reduce</code>." },
    { front: "Static method reference",
      back:  "<code>Class::staticMethod</code> — e.g. <code>Math::abs</code>. Equivalent to <code>x -&gt; Math.abs(x)</code>." },
    { front: "Bound instance method reference",
      back:  "<code>object::instanceMethod</code> — receiver fixed. e.g. <code>System.out::println</code>, equivalent to <code>x -&gt; System.out.println(x)</code>." },
    { front: "Unbound instance method reference",
      back:  "<code>Class::instanceMethod</code> — the first argument at call becomes the receiver. e.g. <code>String::length</code> = <code>s -&gt; s.length()</code>." },
    { front: "Constructor reference",
      back:  "<code>Class::new</code> — e.g. <code>ArrayList::new</code> as a <code>Supplier</code>, or <code>Point::new</code> as a <code>BiFunction&lt;Integer, Integer, Point&gt;</code>." },
    { front: "Why can't <code>var f = x -&gt; x + 1;</code> compile?",
      back:  "Lambdas are target-typed. Without a declared target, there's nothing for the compiler to match the lambda to, and <code>var</code> can't infer it." },
    { front: "Can a lambda throw a checked exception?",
      back:  "Only if its target functional interface declares that exception in its <code>throws</code> clause. Most <code>java.util.function</code> FIs don't — so you wrap it in an unchecked exception." },
    { front: "Difference between <code>Comparator&lt;T&gt; c = (a,b) -&gt; a.compareTo(b)</code> and <code>Comparator.naturalOrder()</code>",
      back:  "Identical behaviour for <code>Comparable</code> types. Prefer the static factory for clarity, or <code>Comparator.comparing(Item::getName)</code> for field-based sorts." },
    { front: "Why don't lambdas produce a new .class file?",
      back:  "They are compiled to synthetic <code>private static</code> methods plus an <code>invokedynamic</code> callsite. Anonymous inner classes <i>do</i> produce <code>Outer$1.class</code>." },
    { front: "How to share a mutable counter with a lambda without violating 'effectively final'?",
      back:  "Use an <code>AtomicInteger</code>, a single-element array (<code>int[]{0}</code>), or promote the counter to a field of the enclosing class." },
  ],

  /* ---------- 8. Exam questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Which of the following interfaces is <b>not</b> functional?",
        options: [
          "<code>interface A { void f(); default void g(){} }</code>",
          "<code>interface B { void f(); static void s(){} }</code>",
          "<code>interface C { int compare(Object a, Object b); boolean equals(Object o); }</code>",
          "<code>interface D { void f(); void g(); }</code>",
        ],
        answer: 3,
        why: "D has two abstract methods. A and B have one (default/static don't count); C has one — <code>equals</code> is inherited from <code>Object</code>.",
      },
      {
        q: "What does this print?<pre><code>class X { String name = \"outer\"; Runnable r = () -&gt; System.out.println(this.name); }\nnew X().r.run();</code></pre>",
        options: ["outer", "null", "Compile error", "The lambda's toString"],
        answer: 0,
        why: "<code>this</code> inside a lambda refers to the enclosing <code>X</code> instance, whose <code>name</code> is \"outer\".",
      },
      {
        q: "Which compiles?",
        options: [
          "<code>int c = 0; Runnable r = () -&gt; c++;</code>",
          "<code>int c = 0; Runnable r = () -&gt; System.out.println(c);</code> (c is never reassigned)",
          "<code>int c; Runnable r = () -&gt; System.out.println(c);</code> (c is uninitialised)",
          "<code>int c = 0; c = 1; Runnable r = () -&gt; System.out.println(c);</code>",
        ],
        answer: 1,
        why: "B captures an effectively-final local. A mutates it. C captures an uninitialised local. D reassigns after declaration.",
      },
      {
        q: "<code>BiFunction&lt;Integer, Integer, Integer&gt; f = Integer::sum;</code><br>What is <code>f.apply(3, 4)</code>?",
        options: ["7", "12", "Compile error", "Runtime error"],
        answer: 0,
        why: "<code>Integer::sum</code> is a static method reference to <code>Integer.sum(int,int)</code>. <code>f.apply(3,4) = 3 + 4 = 7</code>.",
      },
      {
        q: "Which lambda is equivalent to <code>String::length</code>?",
        options: [
          "<code>() -&gt; String.length()</code>",
          "<code>s -&gt; s.length()</code>",
          "<code>(s, t) -&gt; s.length()</code>",
          "<code>s -&gt; String.length(s)</code>",
        ],
        answer: 1,
        why: "<code>Class::instanceMethod</code> is the <i>unbound</i> form: the first argument becomes the receiver.",
      },
      {
        q: "Which lambda can legally be assigned to <code>Predicate&lt;String&gt;</code>?",
        options: [
          "<code>s -&gt; s.length()</code>",
          "<code>s -&gt; s.isEmpty()</code>",
          "<code>() -&gt; true</code>",
          "<code>(a, b) -&gt; a.equals(b)</code>",
        ],
        answer: 1,
        why: "<code>Predicate&lt;String&gt;</code>'s method is <code>boolean test(String)</code>. Only B has one String input and a boolean body.",
      },
      {
        q: "Why is <code>var f = (Integer n) -&gt; n + 1;</code> illegal?",
        options: [
          "Lambdas must use expression syntax only",
          "<code>var</code> cannot hold functional-interface types",
          "A lambda has no type without a target — <code>var</code> has nothing to infer from",
          "The parameter must be lowercase <code>integer</code>",
        ],
        answer: 2,
        why: "Lambdas are target-typed. <code>var</code> takes its type from the RHS, but the RHS lambda has no type until a target is known. Chicken-and-egg.",
      },
      {
        q: "What does <code>Function&lt;Integer, Integer&gt; f = n -&gt; n; f.apply(5)</code> return?",
        options: ["0", "5", "null", "Compile error"],
        answer: 1,
        why: "Identity function — returns its argument.",
      },
      {
        q: "Given <code>Consumer&lt;String&gt; c = System.out::println;</code>, which type of method reference is this?",
        options: [
          "Static",
          "Bound instance method",
          "Unbound instance method",
          "Constructor",
        ],
        answer: 1,
        why: "<code>System.out</code> is a specific object. The reference binds the receiver to <code>System.out</code>.",
      },
      {
        q: "Which compiles?",
        options: [
          "<code>Runnable r = -&gt; System.out.println(\"hi\");</code>",
          "<code>Runnable r = () =&gt; System.out.println(\"hi\");</code>",
          "<code>Runnable r = () -&gt; System.out.println(\"hi\");</code>",
          "<code>Runnable r = () -&gt; { return \"hi\"; };</code>",
        ],
        answer: 2,
        why: "A misses the <code>()</code>. B uses <code>=&gt;</code> (that's C#/JS). D returns a String, but Runnable.run is void.",
      },
      {
        q: "Inside a lambda parameter, can you shadow a name that already exists in the enclosing scope?",
        options: [
          "Yes — lambdas create a new scope",
          "Yes — only in block-bodied lambdas",
          "No — same scope as the enclosing code",
          "Only if the outer variable is final",
        ],
        answer: 2,
        why: "Lambdas do not open a new scope. Re-using an outer name is a compile error.",
      },
      {
        q: "Which is the best reason a lambda is preferred over an anonymous inner class when both work?",
        options: [
          "Lambdas are faster at runtime",
          "Lambdas can declare fields",
          "Lambdas are more concise and support target-typing for API ergonomics",
          "Lambdas can throw checked exceptions without declaration",
        ],
        answer: 2,
        why: "Concision + seamless target-typing is the everyday win. Performance is about the same; lambdas cannot declare fields; checked-exception rules are identical.",
      },
    ],
    short: [
      {
        q: "Define a functional interface. Give two examples from the JDK, and explain why <code>Comparator&lt;T&gt;</code> qualifies even though it declares <code>equals</code>.",
        model: "A functional interface has <b>exactly one abstract method</b>; defaults, statics, and redeclarations of <code>Object</code>'s public methods (<code>equals</code>, <code>hashCode</code>, <code>toString</code>) do not count. JDK examples: <code>Runnable</code> (<code>void run()</code>), <code>Supplier&lt;T&gt;</code> (<code>T get()</code>). <code>Comparator&lt;T&gt;</code> has one real abstract method <code>compare</code>; <code>equals</code> is inherited from <code>Object</code> so redeclaring it doesn't add an abstract method.",
      },
      {
        q: "Explain the 'effectively final' rule for captured locals and give one workaround when you need a mutable counter.",
        model: "A lambda may only capture local variables that are never reassigned after their declaration. The compiler checks this and rejects any capture of a reassigned local. The rule exists because the lambda may be invoked on a different thread or after the method exits — the JVM copies the captured value, so a later mutation would be invisible and races would be undetectable. Workaround: use <code>AtomicInteger</code> (thread-safe), a single-element array (<code>int[]{0}</code>), or promote the counter to a field of the enclosing class.",
      },
      {
        q: "Contrast <code>String::length</code> (unbound) with <code>\"hello\"::length</code> (bound). Which functional-interface shapes does each fit?",
        model: "<code>String::length</code> is an unbound instance-method reference — the receiver is supplied at call time as the first argument. It fits <code>Function&lt;String, Integer&gt;</code> (or <code>ToIntFunction&lt;String&gt;</code>). <code>\"hello\"::length</code> binds the receiver to the string \"hello\" now — it takes no arguments and fits <code>Supplier&lt;Integer&gt;</code> (or <code>IntSupplier</code>). The spelling is similar; the semantics differ fundamentally.",
      },
      {
        q: "A developer writes <code>Function&lt;String, String&gt; f = p -&gt; Files.readString(Path.of(p));</code> and gets a compile error. Explain and give two fixes.",
        model: "<code>Files.readString</code> throws <code>IOException</code> (checked). <code>Function.apply</code> declares no <code>throws</code>, so the body cannot let the exception escape. Fix 1: wrap — <code>try { return ... } catch (IOException e) { throw new UncheckedIOException(e); }</code>. Fix 2: declare your own FI that throws IOException — <code>@FunctionalInterface interface IOFn&lt;T,R&gt; { R apply(T t) throws IOException; }</code> — and target that instead.",
      },
      {
        q: "Why does <code>this</code> inside a lambda refer to the enclosing instance, and what subtle bug does this prevent compared with the anonymous-inner-class alternative?",
        model: "Lambdas do not introduce a new <code>this</code>-scope — they compile to a synthetic method of the enclosing class. Before lambdas, many developers wrote <code>MyClass.this</code> inside anonymous inner classes to reach enclosing fields/methods; forgetting the <code>MyClass.</code> silently referred to the inner class and produced subtle bugs. With lambdas, plain <code>this</code> <i>is</i> the enclosing instance, which is almost always what you want.",
      },
      {
        q: "Write a generic functional interface <code>SomeFunc&lt;T&gt;</code> with method <code>T func(T)</code>, then assign two lambdas: one that squares an Integer and one that reverses a String.",
        model: "<pre><code>@FunctionalInterface\ninterface SomeFunc&lt;T&gt; { T func(T t); }\n\nSomeFunc&lt;Integer&gt; square  = n -&gt; n * n;\nSomeFunc&lt;String&gt;  reverse = s -&gt; new StringBuilder(s).reverse().toString();\nSystem.out.println(square.func(6));      // 36\nSystem.out.println(reverse.func(\"abc\")); // cba</code></pre>",
      },
      {
        q: "Give the signatures of <code>Predicate&lt;T&gt;</code>, <code>Function&lt;T,R&gt;</code>, <code>Consumer&lt;T&gt;</code>, and <code>Supplier&lt;T&gt;</code>, and for each, name one Stream API method that expects it.",
        model: "<code>Predicate&lt;T&gt;: boolean test(T)</code> — <code>Stream.filter</code>. <code>Function&lt;T,R&gt;: R apply(T)</code> — <code>Stream.map</code>. <code>Consumer&lt;T&gt;: void accept(T)</code> — <code>Stream.forEach</code> / <code>peek</code>. <code>Supplier&lt;T&gt;: T get()</code> — <code>Stream.generate</code>, <code>Optional.orElseGet</code>.",
      },
    ],
    past: [
      {
        source: "Schildt Ch.15 — check slide set",
        q: "Define a functional interface <code>NumericTest</code> with method <code>boolean test(int n)</code> and use it to test \"is factor of 10\", \"is even\", and \"is negative\". Demonstrate by passing each lambda to a method that applies the test to a given int.",
        hint: "<pre><code>@FunctionalInterface\ninterface NumericTest { boolean test(int n); }\n\nstatic void check(String label, int n, NumericTest t) {\n    System.out.println(n + (t.test(n) ? \" IS \" : \" is NOT \") + label);\n}\n\nNumericTest factor10 = n -&gt; n % 10 == 0;\nNumericTest even     = n -&gt; (n &amp; 1) == 0;\nNumericTest negative = n -&gt; n &lt; 0;\n\ncheck(\"a factor of 10\", 20, factor10);\ncheck(\"even\", 7, even);\ncheck(\"negative\", -3, negative);</code></pre>",
      },
      {
        source: "Schildt Ch.15 — check slide set",
        q: "Write a generic functional interface <code>SomeFunc&lt;T&gt;</code> and assign two lambdas of different type arguments. Call each.",
        hint: "<pre><code>@FunctionalInterface\ninterface SomeFunc&lt;T&gt; { T func(T t); }\n\nSomeFunc&lt;String&gt;  reverse = s -&gt; new StringBuilder(s).reverse().toString();\nSomeFunc&lt;Integer&gt; square  = n -&gt; n * n;\nSystem.out.println(reverse.func(\"Lambda\"));  // adbmaL\nSystem.out.println(square.func(9));            // 81</code></pre>",
      },
      {
        source: "Schildt Ch.15 — check slide set",
        q: "Demonstrate lambda variable capture: show one lambda that correctly captures an effectively-final local, and one that fails to compile because it mutates the local.",
        hint: "<pre><code>int n = 10;                                // effectively final\nIntSupplier ok = () -&gt; n + 1;              // OK\n\nint c = 0;\nIntSupplier bad = () -&gt; ++c;               // compile error — c modified\n\n// Fix with AtomicInteger:\nAtomicInteger ac = new AtomicInteger();\nIntSupplier good = ac::incrementAndGet;     // returns next value each call</code></pre>",
      },
      {
        source: "Schildt Ch.15 — check slide set",
        q: "Use method references with a <code>Function</code> and a <code>Supplier</code>. Show one static reference, one bound instance reference, one unbound instance reference, and one constructor reference.",
        hint: "<pre><code>Function&lt;Integer, Integer&gt; abs       = Math::abs;           // static\nConsumer&lt;String&gt;          println   = System.out::println;  // bound instance\nFunction&lt;String, Integer&gt; length    = String::length;       // unbound instance\nSupplier&lt;ArrayList&lt;String&gt;&gt; newList = ArrayList::new;        // constructor</code></pre>",
      },
      {
        source: "Schildt Ch.15 — check slide set",
        q: "Write a block-bodied lambda that returns the greatest common divisor (GCD) of two ints. Target a suitable functional interface.",
        hint: "<pre><code>BinaryOperator&lt;Integer&gt; gcd = (a, b) -&gt; {\n    while (b != 0) { int t = b; b = a % b; a = t; }\n    return a;\n};\ngcd.apply(24, 36);   // 12</code></pre>",
      },
    ],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Lambda syntax",
      items: [
        "<code>() -&gt; expr</code> — no params.",
        "<code>x -&gt; expr</code> — single param, no parens needed.",
        "<code>(a, b) -&gt; expr</code> — multi param, parens required.",
        "<code>(a, b) -&gt; { block; return x; }</code> — block body needs explicit <code>return</code> for non-void.",
        "Parameter types all-or-nothing: either write every type or none.",
      ],
    },
    {
      title: "Functional interface rules",
      items: [
        "Exactly one abstract method.",
        "Default, static, and redeclared <code>Object</code> methods don't count.",
        "<code>@FunctionalInterface</code> is optional but recommended — it enforces the rule.",
        "Can be generic (<code>interface F&lt;T&gt; { T f(T); }</code>).",
      ],
    },
    {
      title: "Scope and capture",
      items: [
        "<code>this</code> = enclosing instance (never the lambda).",
        "Captured locals must be final / effectively final.",
        "Fields of the enclosing class may be mutated.",
        "Cannot shadow names from the enclosing scope.",
        "Workaround for mutable capture: <code>AtomicInteger</code>, 1-element array, or field.",
      ],
    },
    {
      title: "java.util.function core",
      items: [
        "<code>Predicate&lt;T&gt;.test(T) -&gt; boolean</code> — filter, match.",
        "<code>Function&lt;T,R&gt;.apply(T) -&gt; R</code> — map.",
        "<code>Consumer&lt;T&gt;.accept(T) -&gt; void</code> — forEach.",
        "<code>Supplier&lt;T&gt;.get() -&gt; T</code> — factory.",
        "<code>UnaryOperator&lt;T&gt;</code>, <code>BinaryOperator&lt;T&gt;</code> — self-type transforms.",
        "<code>BiFunction&lt;T,U,R&gt;</code>, <code>BiPredicate</code>, <code>BiConsumer</code>.",
        "Primitive-specialised: <code>IntPredicate</code>, <code>ToIntFunction</code>, etc.",
      ],
    },
    {
      title: "Method references",
      items: [
        "<code>Class::static</code> — <code>Math::abs</code>.",
        "<code>obj::instance</code> — receiver bound (<code>System.out::println</code>).",
        "<code>Class::instance</code> — receiver = first arg (<code>String::length</code>).",
        "<code>Class::new</code> — constructor (<code>ArrayList::new</code>).",
        "Use them whenever the lambda body is just a single method call.",
      ],
    },
    {
      title: "Gotchas",
      items: [
        "<code>var f = x -&gt; x;</code> illegal — no target type.",
        "Checked exceptions don't escape <code>java.util.function</code> — wrap them.",
        "Overload ambiguity: cast the lambda to pick the intended FI.",
        "A lambda is not a separate <code>.class</code> — uses <code>invokedynamic</code>.",
        "Two lambdas with identical behaviour are not guaranteed <code>==</code>.",
      ],
    },
  ],
};

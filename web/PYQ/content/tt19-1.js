/* =============================================================
   TT — Term Test 01, Session 2019 batch
   Course: CSE 233 — Object-Oriented Programming
   Total: 20 marks · 35 minutes
   Source: PYQ/TT/19-1.jpg (1 page)
   ============================================================= */

window.PYQ = {
  id:    "tt19-1",
  year:  "2019",
  label: "Term Test 01 · 2019 batch",
  course:"CSE 233 — Object-Oriented Programming · SUST",
  marks: 20,
  durationHours: 35/60,
  sources: [
    { kind: "image", src: "TT/19-1.jpg", label: "Original paper (1 page)" },
  ],
  questions: [

  { n: "1", marks: 2, topic: "OOP vs Structured Programming",
    questionHtml: `<p>Write the basic difference between the concepts of Object-Oriented Programming and Structured Programming.</p>`,
    solutionHtml: `
      <table class="pyq-table">
        <thead><tr><th>Dimension</th><th>Structured Programming</th><th>Object-Oriented Programming</th></tr></thead>
        <tbody>
          <tr><td>Unit of decomposition</td>
              <td>Functions / procedures.</td>
              <td>Classes &amp; objects.</td></tr>
          <tr><td>Data &amp; behaviour</td>
              <td>Data and the functions that act on it are <em>separate</em>; data is passed around explicitly.</td>
              <td><em>Encapsulated</em> together — a class bundles state and the methods operating on that state.</td></tr>
          <tr><td>Access to state</td>
              <td>Typically global or passed as parameters; easy to mutate from anywhere.</td>
              <td>Hidden behind the object's public interface (<code>private</code>, getters/setters).</td></tr>
          <tr><td>Reuse mechanism</td>
              <td>Function libraries, copy/paste, modules.</td>
              <td>Inheritance, polymorphism, composition, generics.</td></tr>
          <tr><td>Flow of control</td>
              <td>Top-down: <code>main</code> calls functions which call other functions.</td>
              <td>Message-passing: objects send messages (method calls) to collaborating objects.</td></tr>
          <tr><td>Languages</td>
              <td>C, Pascal, FORTRAN.</td>
              <td>Java, C++, C#, Python, Kotlin.</td></tr>
        </tbody>
      </table>
      <p>In short: <strong>structured programming organises code around <em>actions</em> (functions), OOP organises it around <em>things</em> (objects)</strong> that own their data and behaviour. OOP adds four pillars on top: abstraction, encapsulation, inheritance, polymorphism.</p>`,
    explanationHtml: `
      <p><strong>Why the shift.</strong> Structured programs scale badly because any function can touch any data. Encapsulation confines change — if the internals of a class change, only that class needs fixing, not every caller.</p>`,
  },

  { n: "2", marks: 2.5, topic: "Special for loop in Java",
    questionHtml: `<p>Which special version of <strong>for loop</strong> is found in Java? Explain its use with a suitable example.</p>`,
    solutionHtml: `
      <p>Java's special form is the <strong>for-each</strong> loop (also called the <em>enhanced for</em> loop), introduced in Java 5. It iterates over any array or any object implementing <code>Iterable&lt;T&gt;</code> without an explicit index or iterator.</p>

      <p><strong>Syntax</strong></p>
<pre><code>for (Type element : collectionOrArray) {
    // use element
}</code></pre>

      <p><strong>Example — array</strong></p>
<pre><code>int[] nums = {10, 20, 30, 40};
int total = 0;
for (int n : nums) {
    total += n;
}
System.out.println(total);   // 100</code></pre>

      <p><strong>Example — collection</strong></p>
<pre><code>List&lt;String&gt; names = List.of("Alice", "Bob", "Eve");
for (String name : names) {
    System.out.println("Hello, " + name);
}</code></pre>

      <p><strong>When to prefer it</strong></p>
      <ul>
        <li>You only need the element, not its index.</li>
        <li>You are not modifying the collection structure (adds/removes) during iteration.</li>
        <li>You want the code to read as <em>"for each element do …"</em> without the off-by-one risk of an index loop.</li>
      </ul>

      <p><strong>Limits</strong></p>
      <ul>
        <li>No access to the current index (use the classic <code>for</code>).</li>
        <li>Cannot remove or add to the underlying collection — use an <code>Iterator</code> explicitly if you need to.</li>
        <li>Iterates forward only.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Under the hood.</strong> For arrays, the compiler rewrites the for-each to an indexed loop. For <code>Iterable</code>, it rewrites to calls on <code>iterator()</code>, <code>hasNext()</code>, <code>next()</code>. Same machinery — just less code to write and less to get wrong.</p>`,
  },

  { n: "3", marks: 2, topic: "&gt;&gt; vs &gt;&gt;&gt; (signed vs unsigned right shift)",
    questionHtml: `<p>Show the difference between <strong>&gt;&gt; (shift right)</strong> and <strong>&gt;&gt;&gt; (shift right zero fill)</strong> operators using an example.</p>`,
    solutionHtml: `
      <p><code>&gt;&gt;</code> is the <strong>signed</strong> (arithmetic) right shift: it shifts bits right and fills the vacated high-order bits with copies of the <em>sign bit</em>. Negative numbers stay negative.</p>
      <p><code>&gt;&gt;&gt;</code> is the <strong>unsigned</strong> (logical) right shift: it always fills the vacated high-order bits with <em>0</em>. Negative numbers become large positive numbers.</p>

      <p><strong>Example — positive operand</strong> (<code>&gt;&gt;</code> and <code>&gt;&gt;&gt;</code> behave identically):</p>
<pre><code>int x =  20;                 //  0000 0000 … 0001 0100
System.out.println(x  &gt;&gt;  2);  //  5   (00…00101)
System.out.println(x  &gt;&gt;&gt; 2);  //  5   (same — sign bit was 0)</code></pre>

      <p><strong>Example — negative operand</strong> (they diverge):</p>
<pre><code>int y = -8;                  //  1111 1111 1111 1111 1111 1111 1111 1000

System.out.println(y  &gt;&gt;  2);
// 1111 1111 1111 1111 1111 1111 1111 1110  =  -2

System.out.println(y  &gt;&gt;&gt; 2);
// 0011 1111 1111 1111 1111 1111 1111 1110  =  1073741822</code></pre>

      <p><strong>Rule of thumb:</strong> <code>&gt;&gt;</code> preserves sign (divide by 2<sup>n</sup>); <code>&gt;&gt;&gt;</code> is a pure bit operation useful when treating the operand as an unsigned pattern (hashes, network frames, packed flags).</p>`,
    explanationHtml: `
      <p><strong>Gotcha on <code>byte</code> / <code>short</code>.</strong> Both <code>&gt;&gt;</code> and <code>&gt;&gt;&gt;</code> first promote their operand to <code>int</code> (binary numeric promotion). So for a <code>byte b = -8</code>, <code>b &gt;&gt;&gt; 2</code> still operates on a 32-bit representation — you won't get an 8-bit result.</p>`,
  },

  { n: "4", marks: 2.5, topic: "Labeled break — Java's extra facility over C",
    questionHtml: `<p>What kind of extra facility can we get while using <code>break</code> in a nested loop in Java which was <em>not</em> available in C language?</p>`,
    solutionHtml: `
      <p>Java allows a <strong>labeled <code>break</code></strong> (and labeled <code>continue</code>). You can attach a label to any loop or block and <em>break out of it by name</em> — including an outer loop from inside a deeply nested one. C's <code>break</code> only exits the <em>innermost</em> loop/switch.</p>

      <p><strong>Example — exit both loops at once</strong></p>
<pre><code>outer:
for (int i = 0; i &lt; 5; i++) {
    for (int j = 0; j &lt; 5; j++) {
        if (i + j == 6) {
            break outer;        // jumps completely out of BOTH loops
        }
        System.out.println(i + "," + j);
    }
}
System.out.println("done");</code></pre>

      <p>In C, the equivalent requires one of:</p>
      <ul>
        <li>A <code>bool found</code> flag + checking it after the inner loop.</li>
        <li>A <code>goto</code> (frowned upon).</li>
        <li>Extracting the pair of loops into a function and using <code>return</code>.</li>
      </ul>
      <p>All three are awkward; Java's labeled break replaces them with one clean statement.</p>

      <p><strong>Labeled <code>continue</code></strong> works the same way — skip to the next iteration of a named <em>outer</em> loop:</p>
<pre><code>outer:
for (int i = 0; i &lt; 3; i++) {
    for (int j = 0; j &lt; 3; j++) {
        if (j == 1) continue outer;  // jumps to next i, skipping the rest of j
        System.out.println(i + "," + j);
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Note.</strong> Java deliberately omitted <code>goto</code> as a general jump — but it kept labeled break/continue because they express a <em>structured</em> jump: always forward, always out of the labeled block. The label must refer to an enclosing statement; you cannot jump into a loop or forward to unrelated code.</p>`,
  },

  { n: "5", marks: 3, topic: "OOP principles fulfilled by a Java class",
    questionHtml: `<p>Which principle(s) of OOP is fulfilled through the usage of <strong>Class</strong> in Java? Explain in brief.</p>`,
    solutionHtml: `
      <p>A class is the fundamental building block of Java OOP. By itself it delivers two pillars directly, and enables the other two.</p>

      <h4>1. Encapsulation (directly)</h4>
      <p>A class bundles <em>data</em> (fields) and the <em>operations</em> on that data (methods) into one unit, and controls outside access via modifiers (<code>private</code>, <code>protected</code>, <code>public</code>). Clients interact with the object through its public API; internal state stays hidden and protected from inconsistent modification.</p>
<pre><code>class BankAccount {
    private double balance;                 // state hidden
    public void deposit(double amt) {       // the only legal way to change it
        if (amt &lt;= 0) throw new IllegalArgumentException();
        balance += amt;
    }
    public double getBalance() { return balance; }
}</code></pre>

      <h4>2. Abstraction (directly)</h4>
      <p>The class exposes a clean contract (method signatures) while hiding the implementation. A caller knows <em>what</em> <code>deposit()</code> does, not <em>how</em>. You can swap the storage from a <code>double</code> to a <code>BigDecimal</code> without any caller change.</p>

      <h4>3. Inheritance (enabled)</h4>
      <p>Classes form the <code>extends</code> hierarchy. A subclass inherits fields and non-private methods of its parent, so shared behaviour lives in one place.</p>

      <h4>4. Polymorphism (enabled)</h4>
      <p>Because classes form a type hierarchy, the same method call on a parent-typed reference can dispatch to different subclass implementations at runtime.</p>
<pre><code>Animal a = new Dog();
a.sound();        // Dog's sound — resolved at runtime</code></pre>

      <p><strong>Summary.</strong> A class is the <em>primary unit of encapsulation and abstraction</em>, and it is the scaffolding on which inheritance and polymorphism are built.</p>`,
    explanationHtml: `
      <p><strong>Phrasing tip for the exam.</strong> If the question asks for the principle(s) fulfilled "through the usage of Class", the two you must name are <strong>encapsulation</strong> and <strong>abstraction</strong>. If you have room, add a line noting that classes also provide the type mechanism that enables inheritance and polymorphism.</p>`,
  },

  { n: "6", marks: 2, topic: "Purpose of constructor & why no return type",
    questionHtml: `<p>What is the purpose of <code>"constructor"</code>? Why does a constructor not have any return type?</p>`,
    solutionHtml: `
      <p><strong>Purpose.</strong> A constructor's job is to <em>initialise</em> a newly-created object so it is in a valid, usable state from the moment <code>new</code> returns. It runs exactly once per object, right after the JVM allocates memory and zero-initialises fields, and before the reference is handed back to the caller.</p>

      <p>Typical duties:</p>
      <ul>
        <li>Assign mandatory fields from constructor parameters.</li>
        <li>Validate input and throw if the object would be invalid.</li>
        <li>Call <code>super(...)</code> to initialise the inherited state.</li>
        <li>Acquire resources (open files, database handles) that the object needs.</li>
      </ul>

<pre><code>class Point {
    private final int x, y;
    Point(int x, int y) {
        this.x = x;   // initialise
        this.y = y;
    }
}</code></pre>

      <p><strong>Why no return type.</strong> A constructor implicitly "returns" the newly-built object — that reference is the result of the <code>new</code> expression, not of the constructor itself. The language was designed so the <em>syntactic shape</em> of a constructor is distinct from a method:</p>
      <ul>
        <li>Same name as the class.</li>
        <li>No return type (not even <code>void</code>).</li>
      </ul>
      <p>This lets the compiler distinguish the two unambiguously. If you write <code>void Point() { ... }</code>, the compiler treats it as a <em>method</em> that happens to share the class's name — it is never called by <code>new</code>. The "no return type" rule is therefore how the compiler separates constructors from same-named methods.</p>

      <p><strong>Consequence.</strong> Declaring any return type (including <code>void</code>) is a silent mistake: the code compiles, but the declared thing is a regular method and your "constructor" never runs on <code>new Point(...)</code>.</p>`,
    explanationHtml: `
      <p><strong>Trap.</strong> "Constructor returns the object" is loose talk — syntactically it returns nothing; the <code>new</code> expression is what evaluates to the reference. That's also why you cannot use <code>return someValue;</code> from a constructor — only bare <code>return;</code> to exit early.</p>`,
  },

  { n: "7", marks: 3, topic: "'Class is the template of an object'",
    questionHtml: `<p>"Class is the template of an object" — explain in brief.</p>`,
    solutionHtml: `
      <p>A class is a <strong>blueprint</strong>: it declares what every object of that type will look like — which fields it carries (state) and which methods it responds to (behaviour) — without itself being an object.</p>
      <p>The class is written once. From it, the JVM can manufacture any number of objects, each with its own independent copy of the instance state but all sharing the same method code.</p>

<pre><code>class Car {
    String model;        // every Car will have a model
    int speed;           // and a speed
    void accelerate(int delta) { speed += delta; }
}

Car a = new Car();       // one object — own model, own speed
Car b = new Car();       // another object — independent state
a.model = "Corolla";  a.speed = 30;
b.model = "Tesla";    b.speed = 60;
a.accelerate(10);        // only a.speed changes</code></pre>

      <p><strong>What "template" means, concretely:</strong></p>
      <ul>
        <li><strong>Structure</strong> — the class fixes the set and types of instance fields; every instance has the exact same layout.</li>
        <li><strong>Behaviour</strong> — methods are defined once in the class and shared by all instances; each call carries an implicit <code>this</code> identifying which instance it acts on.</li>
        <li><strong>Contract</strong> — the class also fixes the type; any object created from <code>Car</code> is-a <code>Car</code> and can be used anywhere a <code>Car</code> is expected.</li>
      </ul>

      <p><strong>Analogy.</strong> A class is the cookie cutter; objects are the individual cookies. The cutter defines the shape; the cookies are distinct physical things, each with its own weight and flavour.</p>`,
    explanationHtml: `
      <p><strong>Two common confusions to head off.</strong></p>
      <ul>
        <li>A class is not <em>one</em> object — it is the factory / plan for objects.</li>
        <li>Static fields belong to the class itself (not to the template) — one copy shared across all instances. Instance fields follow the template.</li>
      </ul>`,
  },

  { n: "8", marks: 2, topic: "Why is the main method static?",
    questionHtml: `<p>Why is the <code>main</code> method <code>static</code>?</p>`,
    solutionHtml: `
      <p>Because <code>main</code> is the very first user-code the JVM runs, it must be callable <strong>without an object existing</strong>. <code>static</code> means "belongs to the class, not to any instance" — the JVM can invoke it directly by the class name:</p>
<pre><code>java MyProgram            // JVM does the equivalent of:
MyProgram.main(args);      // class-level call, no instance needed</code></pre>
      <p>If <code>main</code> were non-static, the JVM would have to first create an instance of the class to call it — but:</p>
      <ul>
        <li>It doesn't know which constructor to call.</li>
        <li>It doesn't know which arguments to pass.</li>
        <li>That would impose instantiability on every runnable class (even ones whose constructor is private or has side effects).</li>
      </ul>
      <p>Making <code>main</code> static neatly sidesteps the chicken-and-egg: the class is <em>loaded</em> but nothing is <em>instantiated</em> before <code>main</code> runs.</p>

      <p><strong>The full signature breakdown:</strong></p>
      <table class="pyq-table">
        <thead><tr><th>Modifier / Part</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td><code>public</code></td><td>JVM is outside the class — it needs world-visible access.</td></tr>
          <tr><td><code>static</code></td><td>Callable without an instance (no chicken-and-egg).</td></tr>
          <tr><td><code>void</code></td><td>JVM does not use any return value from main. Exit status is set via <code>System.exit</code> or normal return.</td></tr>
          <tr><td><code>String[] args</code></td><td>Command-line arguments, as an array of strings.</td></tr>
        </tbody>
      </table>`,
    explanationHtml: `
      <p><strong>Trivia.</strong> Some languages (e.g. C#) allow an instance <code>Main</code>; the runtime does the instantiation for you. Java's designers chose the simpler "static only" rule to keep the startup contract trivial and uniform.</p>`,
  },

  { n: "9", marks: 1, topic: "Can a class be declared private?",
    questionHtml: `<p>Can a class be defined as <code>private</code>?</p>`,
    solutionHtml: `
      <p><strong>It depends on where the class is declared.</strong></p>
      <ul>
        <li><strong>Top-level class — NO.</strong> A top-level class may be only <code>public</code> or package-private (no modifier). Writing <code>private class Foo { }</code> at the top level is a compile error: <em>"modifier private not allowed here"</em>. A private top-level class would be useless anyway — nothing outside itself could reference it.</li>
        <li><strong>Nested / inner class — YES.</strong> A class nested inside another class may take any access modifier (<code>public</code>, <code>protected</code>, package-private, <code>private</code>). <code>private</code> makes the nested class visible only within the enclosing class.</li>
      </ul>

<pre><code>// Top level — illegal
// private class Foo { }     // COMPILE ERROR

class Outer {
    private static class Helper {       // OK — nested private class
        void work() { }
    }
    private class Inner {               // OK — private inner class
        void greet() { }
    }
}</code></pre>

      <p>Private nested classes are useful to hide implementation details — iterators, node types of a linked list, strategy objects used only inside the enclosing class.</p>`,
    explanationHtml: `
      <p><strong>Short answer for the exam:</strong> "No for a top-level class; yes for a nested/inner class."</p>`,
  },

  ],
};

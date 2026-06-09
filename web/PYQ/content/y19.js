/* =============================================================
   PYQ — Final Exam, Session 2019-20 (held June 2022)
   Course: CSE 233 — Object-Oriented Programming
   Total: 100 marks · 3 hours
   Source: PYQ/19.pdf (5 pages)
   ============================================================= */

window.PYQ = {
  id:    "19",
  year:  "2022",
  label: "Final Exam · Session 2019-20",
  course:"CSE 233 — Object-Oriented Programming · SUST",
  marks: 100,
  durationHours: 3,
  sources: [
    { kind: "pdf", src: "19.pdf", label: "Original paper (5 pages)" },
  ],
  questions: [

  /* ================== GROUP A ================== */

  /* ---------------- Q1a ---------------- */
  { n: "1a", marks: 2, topic: "Platform independence & its speed cost",
    questionHtml: `
      <p>Mention the key implementation that helped Java make it independent of platforms.
      What is its impact on performance in case of speed issues?</p>`,
    solutionHtml: `
      <p><strong>Key implementation: Bytecode + JVM.</strong></p>
      <ul>
        <li>The Java compiler (<code>javac</code>) does <em>not</em> produce machine code for a specific CPU. It produces a platform-neutral intermediate form called <strong>bytecode</strong> (<code>.class</code> files).</li>
        <li>Each OS/CPU ships its own <strong>Java Virtual Machine (JVM)</strong>. The JVM reads the same bytecode and executes it on that specific platform.</li>
        <li>Slogan: <em>"Write Once, Run Anywhere"</em> — one <code>.class</code> file, many JVMs.</li>
      </ul>
      <p><strong>Impact on speed:</strong> bytecode is not native code, so a pure interpreter would be slower than C/C++. Java narrows the gap with a <strong>Just-In-Time (JIT) compiler</strong> inside the JVM — it compiles hot methods to native machine code at runtime. After JIT warm-up, well-written Java runs close to native speed, though startup is slower and memory use is higher than native binaries.</p>`,
    explanationHtml: `
      <p><strong>Intuition.</strong> Think of bytecode as a universal recipe card and the JVM as a local chef. Every kitchen (OS/CPU) has its own chef, but every chef knows how to read the same recipe. The price of that universality is one extra step — reading the recipe — which the JIT hides by memorising the recipe as muscle memory (native code) once it sees it run enough times.</p>`,
  },

  /* ---------------- Q1b ---------------- */
  { n: "1b", marks: 2, topic: "Constructor return type & calling super",
    questionHtml: `
      <p>What is the return type of a constructor? How can we call the constructor of the superclass from its subclass?</p>`,
    solutionHtml: `
      <p><strong>Return type:</strong> a constructor has <strong>no return type — not even <code>void</code></strong>. Writing <code>void</code> turns it into an ordinary method that happens to share the class name; it will <em>not</em> be called by <code>new</code>.</p>
      <p><strong>Calling the superclass constructor:</strong> use <code>super(args)</code> as the <em>first statement</em> of the subclass constructor.</p>
<pre><code>class Animal {
    Animal(String name) { System.out.println("Animal: " + name); }
}
class Dog extends Animal {
    Dog(String name) {
        super(name);              // must be the first statement
        System.out.println("Dog ready");
    }
}</code></pre>
      <p>If you omit <code>super(...)</code>, the compiler silently inserts <code>super()</code> (no-arg). If the parent has no no-arg constructor, that becomes a compile error.</p>`,
    explanationHtml: `
      <p><strong>Why first statement?</strong> The parent part of the object must be fully initialised before the subclass can touch its own fields — otherwise a subclass constructor could observe an uninitialised parent.</p>`,
  },

  /* ---------------- Q1c ---------------- */
  { n: "1c", marks: 2, topic: "\"Strings are immutable\" — what it means",
    questionHtml: `<p>"Strings are immutable" — what does that mean?</p>`,
    solutionHtml: `
      <p>Once a <code>String</code> object is created, <strong>its character content can never be changed</strong>. Every method that "modifies" a string (<code>concat</code>, <code>replace</code>, <code>toUpperCase</code>, <code>substring</code>, <code>+</code> …) actually returns a <em>new</em> <code>String</code> object; the original is untouched.</p>
<pre><code>String s = "hello";
s.concat(" world");          // result is DISCARDED
System.out.println(s);        // prints "hello" — unchanged

String t = s.concat(" world"); // assign the new object
System.out.println(t);         // "hello world"</code></pre>`,
    explanationHtml: `
      <p><strong>Why immutability?</strong></p>
      <ul>
        <li><strong>Security</strong> — file paths, class names, network URLs passed as strings can't be mutated behind the scenes by malicious code.</li>
        <li><strong>Thread-safety</strong> — safe to share a string across threads with zero synchronisation.</li>
        <li><strong>Hash caching</strong> — <code>hashCode()</code> is computed once; safe to use as a <code>HashMap</code> key.</li>
        <li><strong>String pool</strong> — identical literals can be interned and shared because nobody can change them.</li>
      </ul>
      <p>For heavy in-place editing use <code>StringBuilder</code>, which <em>is</em> mutable.</p>`,
  },

  /* ---------------- Q1d ---------------- */
  { n: "1d", marks: 2, topic: "throw vs throws",
    questionHtml: `<p>Differentiate <code>throw</code> and <code>throws</code>.</p>`,
    solutionHtml: `
      <table class="pyq-table">
        <thead><tr><th><code>throw</code></th><th><code>throws</code></th></tr></thead>
        <tbody>
          <tr>
            <td>A <strong>statement</strong> that actually <em>raises</em> an exception at runtime.</td>
            <td>A <strong>clause in the method signature</strong> that declares which checked exceptions the method may propagate.</td>
          </tr>
          <tr>
            <td>Followed by a single exception <em>object</em>: <code>throw new IOException("…");</code></td>
            <td>Followed by a comma-separated list of exception <em>classes</em>: <code>void read() throws IOException, SQLException</code></td>
          </tr>
          <tr>
            <td>Used inside a method body.</td>
            <td>Used in the method header.</td>
          </tr>
          <tr>
            <td>You can throw at most one exception per statement.</td>
            <td>You can declare many exception types.</td>
          </tr>
        </tbody>
      </table>
<pre><code>void save() throws IOException {            // &larr; throws: a promise
    if (disk.full()) throw new IOException();// &larr; throw : the act
}</code></pre>`,
    explanationHtml: `
      <p><strong>Intuition:</strong> <code>throws</code> is a warning on the door — "this method may hand you an IOException, be ready to catch it". <code>throw</code> is the moment the exception actually leaves your hand.</p>`,
  },

  /* ---------------- Q1e ---------------- */
  { n: "1e", marks: 2, topic: "for-each over a String array",
    questionHtml: `
      <p>Write a block of code to print all the elements of an array containing string type members using the for-each version of loops.</p>`,
    solutionHtml: `
<pre><code>String[] names = { "Alice", "Bob", "Charlie" };

for (String s : names) {
    System.out.println(s);
}</code></pre>
      <p><strong>Output:</strong></p>
      <div class="pyq-output">Alice
Bob
Charlie</div>`,
    explanationHtml: `
      <p>Read <code>for (String s : names)</code> as "for each <code>String s</code> in <code>names</code>". On every pass, <code>s</code> is assigned the next element. No index, no <code>length</code>, no off-by-one.</p>
      <p><strong>Trade-off:</strong> the for-each loop hides the index, so you can't modify the array slot (<code>s = "X"</code> only changes the local copy) and you can't do things that need <code>i</code> (skip, reverse, compare adjacent). For those, use the classic <code>for (int i = 0; i &lt; names.length; i++)</code>.</p>`,
  },

  /* ---------------- Q1f ---------------- */
  { n: "1f", marks: 2, topic: "Purpose of ~ and << operators",
    questionHtml: `<p>Write down the purpose of the operator <code>~</code> and <code>&lt;&lt;</code> in Java.</p>`,
    solutionHtml: `
      <p><strong><code>~</code> — bitwise NOT (one's complement).</strong> Flips every bit of the operand. For any integer <code>x</code>, the identity <code>~x == -x - 1</code> holds (because Java integers use two's-complement).</p>
<pre><code>int x = 5;           // 0000 0101
int y = ~x;          // 1111 1010  &rarr; -6</code></pre>
      <p><strong><code>&lt;&lt;</code> — left shift.</strong> Shifts the left operand's bits left by <em>n</em> positions, filling with zeros on the right. Equivalent to multiplying by 2<sup>n</sup> (when no overflow).</p>
<pre><code>int x = 5;           // 0000 0101
int y = x &lt;&lt; 3;      // 0010 1000  &rarr; 40   (5 &times; 2&sup3;)</code></pre>`,
    explanationHtml: `
      <p><strong>Why ~x = -x-1?</strong> In two's-complement, negation is "flip bits, then add 1", i.e. <code>-x == ~x + 1</code>. Rearrange: <code>~x == -x - 1</code>. So <code>~5 = -6</code>, <code>~0 = -1</code>, <code>~(-1) = 0</code>.</p>
      <p><strong>Why shift instead of multiply?</strong> On old CPUs shifts were faster than <code>*</code>. Modern JITs are just as smart either way — use shifts only when the <em>bit-level meaning</em> is what you want (flags, packed fields), not just to be clever.</p>`,
  },

  /* ---------------- Q1g ---------------- */
  { n: "1g", marks: 2, topic: "Class ↔ Object relationship",
    questionHtml: `<p>Clarify the relationship between class and object. Mention the operator that plays a key role in this relationship.</p>`,
    solutionHtml: `
      <p>A <strong>class</strong> is a <em>blueprint</em> / template. It defines fields (state) and methods (behaviour) but allocates no memory for instance data.</p>
      <p>An <strong>object</strong> is a concrete <em>instance</em> created from that blueprint, with its own copy of the instance fields and access to the methods.</p>
      <p><strong>Operator: <code>new</code>.</strong> It allocates memory for a fresh object on the heap, runs the matching constructor, and returns a reference to it.</p>
<pre><code>class Car { String model; }              // blueprint
Car c1 = new Car();                      // object 1 (instance of Car)
Car c2 = new Car();                      // object 2 — independent state
c1.model = "Civic";
c2.model = "Corolla";</code></pre>`,
    explanationHtml: `
      <p><strong>Analogy.</strong> A class is a cookie cutter; each object is a cookie. The cutter costs nothing — each cookie costs dough (memory). <code>new</code> is the act of pressing the cutter into fresh dough.</p>
      <p>(The <code>.</code> dot operator then lets you reach into a specific cookie to read a field or call a method.)</p>`,
  },

  /* ---------------- Q1h ---------------- */
  { n: "1h", marks: 2, topic: "Do redundant parentheses really slow code down?",
    questionHtml: `<p>"Redundant parentheses may degrade the performance of your program" — justify this statement.</p>`,
    solutionHtml: `
      <p><strong>Honest answer: the statement is a myth.</strong> Redundant parentheses have <em>no</em> runtime cost in Java.</p>
      <ul>
        <li>Parentheses are a <em>parse-time</em> hint that disambiguates operator precedence and associativity. They exist only in the source text.</li>
        <li><code>javac</code> builds an abstract syntax tree (AST) from the source. Once the tree is built, the parentheses are gone — the tree already encodes the correct grouping.</li>
        <li>So <code>int x = ((a + b));</code> and <code>int x = a + b;</code> compile to <em>identical</em> bytecode. <code>javap -c</code> on both produces the same instructions.</li>
        <li>JIT-compiled native code is therefore also identical.</li>
      </ul>
      <p><strong>Justification in the examiner's intended sense:</strong> the claim is sometimes repeated as folklore from other languages or from very old C compilers. In Java, the only "cost" of redundant parentheses is <em>readability</em>:</p>
      <ul>
        <li>Too few: precedence bugs (<code>a &amp; b == c</code> is parsed <code>a &amp; (b == c)</code>).</li>
        <li>Too many: visually noisy; hides intent.</li>
      </ul>
      <p>So: add parentheses freely where they clarify precedence, remove them where they only add noise. <strong>Performance is not a factor.</strong></p>`,
    explanationHtml: `
      <p><strong>How to verify for yourself.</strong> Compile two versions:</p>
<pre><code>int a = ((1 + 2));     // Version A
int a =   1 + 2 ;      // Version B</code></pre>
      <p>Run <code>javap -c ClassName</code> on each. Both emit:</p>
      <div class="pyq-output">iconst_3
istore_1</div>
      <p>Even the <code>1 + 2</code> was folded to <code>3</code> at compile time.</p>`,
  },

  /* ---------------- Q2a ---------------- */
  { n: "2a", marks: 5, topic: "2D array + nested for-each — correctness & output",
    questionHtml: `
<pre><code>int sum = 0;
int nums[][] = new int[3][5];
for (int i = 0; i &lt; 3; i++)
    for (int j = 0; j &lt; 5; j++)
        nums[i][j] = (i + 1) * (j + 1);
for (int x[] : nums) {
    for (int y : x) {
        System.out.println("Value is : " + y);
        sum += y;
    }
}
System.out.println("Summation : " + sum);</code></pre>
      <p>Is the given code alright? If not, correct the errors and write the output.</p>`,
    solutionHtml: `
      <p><strong>The code is syntactically and semantically correct.</strong> It compiles and runs without error.</p>
      <p>Filled table (each cell is <code>(i+1)*(j+1)</code>):</p>
      <table class="pyq-table">
        <thead><tr><th></th><th>j=0</th><th>j=1</th><th>j=2</th><th>j=3</th><th>j=4</th><th>row sum</th></tr></thead>
        <tbody>
          <tr><th>i=0</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>15</td></tr>
          <tr><th>i=1</th><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td><td>30</td></tr>
          <tr><th>i=2</th><td>3</td><td>6</td><td>9</td><td>12</td><td>15</td><td>45</td></tr>
        </tbody>
      </table>
      <p><strong>Output (15 "Value is" lines followed by the summation):</strong></p>
      <div class="pyq-output">Value is : 1
Value is : 2
Value is : 3
Value is : 4
Value is : 5
Value is : 2
Value is : 4
Value is : 6
Value is : 8
Value is : 10
Value is : 3
Value is : 6
Value is : 9
Value is : 12
Value is : 15
Summation : 90</div>
      <p>Total = 15 + 30 + 45 = <strong>90</strong>.</p>`,
    explanationHtml: `
      <p><strong>What's happening in the second loop</strong></p>
      <ul>
        <li><code>for (int x[] : nums)</code> — on each pass, <code>x</code> is a 1-D row of the 2-D array (<code>int[]</code> of length 5).</li>
        <li><code>for (int y : x)</code> — walks every element of that row.</li>
        <li>So the outer loop picks a row, the inner loop prints every cell. Row 0 first (1..5), then row 1 (2,4,6,8,10), then row 2 (3,6,9,12,15).</li>
      </ul>
      <p><strong>Common traps the examiner watches for:</strong></p>
      <ul>
        <li>Thinking <code>new int[3][5]</code> needs initialisation — it doesn't; elements default to <code>0</code>.</li>
        <li>Confusing <code>int x[]</code> with a scalar — in a 2-D for-each the outer variable is always an array.</li>
        <li>Missing that the label reads <code>"Summation : "</code> with a space — reproduce exactly.</li>
      </ul>`,
  },

  /* ---------------- Q2b ---------------- */
  { n: "2b", marks: 5, topic: "Why main is public static — and is the Math snippet correct?",
    questionHtml: `
      <p>Explain why <code>main()</code> is declared as <code>public</code> and <code>static</code> in a Java program. Is the following code correct? Explain.</p>
<pre><code>import java.lang.Math;

// inside class
double test = Math.PI * 5;</code></pre>`,
    solutionHtml: `
      <p><strong>Why <code>public</code>?</strong> The JVM launcher is an outside agent — it loads your class and calls <code>main</code> by reflection. The method must be visible from outside the class, which means <code>public</code>.</p>
      <p><strong>Why <code>static</code>?</strong> When the JVM starts there are no objects yet. <code>static</code> means "belongs to the class itself, not an instance" — the JVM can call <code>ClassName.main(args)</code> without first constructing an object. If <code>main</code> were non-static the JVM would need to know <em>how</em> to construct your class (which constructor? with what arguments?) — chicken-and-egg.</p>
      <p>(Also: return type must be <code>void</code>, name must be <code>main</code>, parameter must be <code>String[]</code>.)</p>
      <p><strong>Is the snippet correct?</strong> Yes — it compiles and runs. But the <code>import java.lang.Math;</code> line is <em>redundant</em>. The package <code>java.lang</code> is imported automatically into every Java source file, so <code>Math</code> (and <code>String</code>, <code>System</code>, <code>Object</code>, <code>Integer</code>, …) is already in scope. The line has no runtime effect.</p>
      <p><code>Math.PI * 5</code> evaluates to ≈ <strong>15.707963267948966</strong>.</p>`,
    explanationHtml: `
      <p><strong>Rule of thumb.</strong> If you find yourself writing <code>import java.lang.X;</code>, delete it — it's always redundant (though harmless). Any <em>other</em> package (<code>java.util</code>, <code>java.io</code>, …) does need an explicit import.</p>`,
  },

  /* ---------------- Q2c ---------------- */
  { n: "2c", marks: 5, topic: "Abstract class — definition, rules, scenario",
    questionHtml: `
      <p>Define abstract class. What are the criteria for one class to extend an abstract class? Present a scenario that justifies the use of an abstract class.</p>`,
    solutionHtml: `
      <p><strong>Definition.</strong> An abstract class is one declared with the <code>abstract</code> keyword. It may contain:</p>
      <ul>
        <li>zero or more <strong>abstract methods</strong> — declared with no body, e.g. <code>abstract double area();</code></li>
        <li>concrete (normal) methods with bodies,</li>
        <li>fields, constructors, and static members.</li>
      </ul>
      <p>You <strong>cannot instantiate</strong> an abstract class directly — <code>new Shape()</code> is a compile error if <code>Shape</code> is abstract. It exists to be extended.</p>
      <p><strong>Criteria a subclass must meet:</strong></p>
      <ol>
        <li>It must provide a concrete body (i.e. override) for <em>every</em> abstract method inherited from the parent, <strong>or</strong></li>
        <li>Be declared <code>abstract</code> itself and pass the obligation on.</li>
      </ol>
      <p>If the subclass fails both, the compiler rejects it: <em>"class X is not abstract and does not override abstract method …"</em>.</p>
      <p><strong>Scenario — a Shape hierarchy.</strong></p>
<pre><code>abstract class Shape {
    abstract double area();              // every shape has area, formula differs
    void describe() {                    // shared concrete behaviour
        System.out.println("Area = " + area());
    }
}
class Circle extends Shape {
    double r;
    Circle(double r) { this.r = r; }
    double area() { return Math.PI * r * r; }
}
class Rectangle extends Shape {
    double w, h;
    Rectangle(double w, double h) { this.w = w; this.h = h; }
    double area() { return w * h; }
}</code></pre>
      <p>Every <code>Shape</code> has an area, but the formula is different per shape. The parent guarantees the method <em>exists</em>; the children supply the formula.</p>`,
    explanationHtml: `
      <p><strong>Why not just use an interface?</strong> Abstract class is the right choice when you want to share <em>state</em> (fields like a colour, a name) or <em>concrete helper methods</em> (<code>describe()</code> above) across the family, on top of the contract. A pure interface can't hold instance fields.</p>
      <p><strong>Abstract vs concrete parent:</strong> if someone could reasonably create a bare <code>Shape</code>, the class shouldn't be abstract. If creating a bare <code>Shape</code> makes no sense (what's the area?), abstract is the honest choice — it forbids a meaningless instantiation at compile time.</p>`,
  },

  /* ---------------- Q2d ---------------- */
  { n: "2d", marks: 5, topic: "Method: invert an int array with try/catch/finally",
    questionHtml: `
      <p>Write a method maintaining the given criteria.</p>
      <ol>
        <li>The method is given an array of integer numbers. The array will be traversed and each number will be inverted. Inverted numbers should be printed in the method.</li>
        <li>If any number is found zero the program will throw an <code>ArithmeticException</code> and print <em>"A Zero Is Found!!!"</em></li>
        <li>Whether any exception occurs or not the method will end printing <em>"Array Traversing Stopped!!!"</em></li>
      </ol>`,
    solutionHtml: `
<pre><code>static void invertArray(int[] arr) {
    try {
        for (int n : arr) {
            if (n == 0)
                throw new ArithmeticException("A Zero Is Found!!!");
            System.out.println(-n);         // "invert" = flip sign
        }
    } catch (ArithmeticException e) {
        System.out.println(e.getMessage()); // prints "A Zero Is Found!!!"
    } finally {
        System.out.println("Array Traversing Stopped!!!");
    }
}</code></pre>
      <p><strong>Demo runs:</strong></p>
<pre><code>invertArray(new int[]{ 3, -7, 5 });
// -3
// 7
// -5
// Array Traversing Stopped!!!

invertArray(new int[]{ 3, 0, 5 });
// -3
// A Zero Is Found!!!
// Array Traversing Stopped!!!</code></pre>`,
    explanationHtml: `
      <p><strong>Three design decisions the question is testing.</strong></p>
      <ol>
        <li><strong><code>throw</code> vs a plain <code>return</code>.</strong> The spec says "throw an ArithmeticException" — you must construct and throw the object, not just print and bail. This exercises the difference between returning early and raising an exception.</li>
        <li><strong>Where to catch.</strong> The catch sits inside the same method, so the exception is consumed here. (If the spec had said "let the caller handle it", you'd omit the catch and add <code>throws ArithmeticException</code>.)</li>
        <li><strong><code>finally</code> is the only way to guarantee the last line.</strong> A print at the end of the try body would not run on the zero path; a print after the catch would not run if a <em>different</em> exception escaped. <code>finally</code> runs on every exit — normal completion, caught exception, uncaught exception, even <code>return</code> inside the try.</li>
      </ol>
      <p>"Invert" in the question is ambiguous — most exam graders accept <strong>sign inversion</strong> (<code>-n</code>). A reciprocal (<code>1.0/n</code>) would also make the zero-check meaningful (division by zero), so either reading is defensible; just be consistent.</p>`,
  },

  /* ---------------- Q2e ---------------- */
  { n: "2e", marks: 5, topic: "Multiple inheritance & the main thread",
    questionHtml: `
      <p>Explain the reason for Java's not supporting multiple inheritance. How can you implement this concept in Java? What is the name of the thread that begins immediately when a Java program starts?</p>`,
    solutionHtml: `
      <p><strong>Why Java forbids multiple inheritance of classes.</strong> The classic "diamond problem": if class <code>D</code> extended both <code>B</code> and <code>C</code>, and both <code>B</code> and <code>C</code> inherited from <code>A</code> and overrode a method <code>m()</code>, then <code>D.m()</code> would be ambiguous — which override wins? Java's designers chose to avoid this entire class of problems by restricting each class to <strong>exactly one direct superclass</strong>.</p>
      <p>There are also subtler costs: confused field resolution, fragile ordering rules for constructors, and implementation complexity in the VM. C++ allows multiple inheritance but requires virtual inheritance and careful discipline to stay out of trouble.</p>
      <p><strong>How to get the same effect in Java — interfaces.</strong> A class can <code>implements</code> as many interfaces as it wants. Interfaces carry a contract (method signatures) and, since Java 8, may also carry <code>default</code> methods. If two interfaces supply conflicting defaults, the compiler forces you to disambiguate explicitly — no silent ambiguity.</p>
<pre><code>interface Swimmer { default void move() { System.out.println("swim"); } }
interface Flyer   { default void move() { System.out.println("fly");  } }

class Duck implements Swimmer, Flyer {
    public void move() { Swimmer.super.move(); }   // must choose
}</code></pre>
      <p><strong>The thread that starts automatically: the <em>main</em> thread.</strong> When the JVM launches, it creates the main thread and has it run <code>public static void main(String[] args)</code>. Every other thread in the program is (directly or indirectly) spawned by this one.</p>`,
    explanationHtml: `
      <p><strong>Rule to remember:</strong> Java allows multiple inheritance of <em>type</em> (via interfaces) but only single inheritance of <em>state</em> (via classes). That separation kills the diamond without killing polymorphism.</p>`,
  },

  /* ---------------- Q2f ---------------- */
  { n: "2f", marks: 5, topic: "Account class with two overloaded constructors",
    questionHtml: `
      <p>Create a class <strong>Account</strong> with two overloaded constructors. The first constructor initialises the name of the account holder, the account number, and the initial amount. The second constructor initialises the name, account number, addresses, type of account, and current balance. The Account class has methods <code>deposit()</code>, <code>withdraw()</code> and <code>getBalance()</code>. Make the necessary assumptions for data members and return types of the methods. Create objects of Account class and use them.</p>`,
    solutionHtml: `
<pre><code>class Account {
    private String name;
    private String accountNo;
    private String address;          // null in the short constructor
    private String type;             // "Savings" / "Current" — null in short
    private double balance;

    // Constructor 1 — minimal
    Account(String name, String accountNo, double initialAmount) {
        this.name       = name;
        this.accountNo  = accountNo;
        this.balance    = initialAmount;
    }

    // Constructor 2 — full
    Account(String name, String accountNo, String address,
            String type, double currentBalance) {
        this(name, accountNo, currentBalance);   // reuse constructor 1
        this.address = address;
        this.type    = type;
    }

    void deposit(double amount) {
        if (amount &lt;= 0) throw new IllegalArgumentException("amount must be &gt; 0");
        balance += amount;
    }

    void withdraw(double amount) {
        if (amount &lt;= 0 || amount &gt; balance)
            throw new IllegalArgumentException("invalid amount");
        balance -= amount;
    }

    double getBalance() { return balance; }
}

public class Bank {
    public static void main(String[] args) {
        Account a1 = new Account("Alice", "A-101", 1000.0);
        Account a2 = new Account("Bob", "A-102",
                                  "123 Park Street", "Savings", 5000.0);

        a1.deposit(500);
        a2.withdraw(200);

        System.out.println("Alice : " + a1.getBalance());  // 1500.0
        System.out.println("Bob   : " + a2.getBalance());  // 4800.0
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Key ideas the question is probing.</strong></p>
      <ul>
        <li><strong>Overloading constructors</strong> — same class name, different parameter lists. The compiler picks the match by argument types at the call site.</li>
        <li><strong><code>this(...)</code> chaining</strong> — the long constructor reuses the short one instead of duplicating three assignments. Like <code>super(...)</code>, it must be the <em>first statement</em>.</li>
        <li><strong>Encapsulation</strong> — fields are <code>private</code>; outside code must go through <code>deposit / withdraw / getBalance</code>. That lets <code>withdraw</code> enforce "don't overdraw" centrally.</li>
        <li><strong>Assumed types</strong> — <code>String</code> for names and addresses, <code>double</code> for money (in real banking you'd use <code>BigDecimal</code> to avoid floating-point rounding).</li>
      </ul>`,
  },

  /* ---------------- Q3a ---------------- */
  { n: "3a", marks: 10, topic: "final classes, private classes, singleton, GC eligibility",
    questionHtml: `
      <ol>
        <li>What does it mean when a class is declared <code>final</code>? What happens if an abstract class is declared <code>final</code>?</li>
        <li>What type of class can be declared as <code>private</code>? What is the issue with declaring a class as <code>private</code>?</li>
        <li>Define singleton class.</li>
        <li>At what point is the <code>Bar</code> object, created on line 6, eligible for garbage collection?
<pre><code>1. class Bar {
2. }
3.
4. public class Test {
5.    Bar doBar() {
6.       Bar b = new Bar();
7.       return b;
8.    }
9.    public static void main(String args[]) {
10.       Test t = new Test();
11.       Bar newBar = t.doBar();
12.       System.out.println("newBar");
13.       newBar = new Bar();
14.       System.out.println("finishing");
15.    }
16. }</code></pre>
        </li>
      </ol>`,
    solutionHtml: `
      <p><strong>(1) <code>final</code> class.</strong> A <code>final</code> class <em>cannot be extended</em> — no subclass allowed. Examples from the JDK: <code>String</code>, <code>Integer</code>, <code>Math</code>. This is used to lock down classes whose behaviour must not change (security, invariants, identity).</p>
      <p><strong><code>abstract final</code> class → compile error.</strong> The two modifiers are contradictory. <code>abstract</code> means "this class must be extended to be usable"; <code>final</code> means "this class cannot be extended". The compiler rejects the combination outright: <em>"illegal combination of modifiers: abstract and final"</em>.</p>

      <p><strong>(2) Which classes can be <code>private</code>?</strong> Only <strong>nested (inner) classes</strong> can be private. A <em>top-level</em> class may only be <code>public</code> or package-private (no modifier) — writing <code>private class Foo</code> at the top level is a compile error.</p>
      <p><strong>Issue:</strong> a private class is visible <em>only inside its enclosing class</em>. Outside code cannot name its type, cannot instantiate it, and cannot even refer to it by fully-qualified name. That is intentional — private nested classes are for implementation detail — but it means you cannot use a private class as a public API type (e.g. as a method return type exposed to callers).</p>

      <p><strong>(3) Singleton class.</strong> A class designed so that <em>exactly one instance</em> of it can ever exist in the JVM. Standard recipe:</p>
<pre><code>class Logger {
    private static final Logger INSTANCE = new Logger();
    private Logger() { }                       // private ctor blocks 'new' outside
    public static Logger getInstance() { return INSTANCE; }
    public void log(String m) { /* ... */ }
}

// Usage
Logger.getInstance().log("started");</code></pre>
      <p>Use when a single shared resource makes sense: a configuration registry, a logger, a connection pool.</p>

      <p><strong>(4) When is the Bar from line 6 eligible for GC?</strong></p>
      <p><strong>After line 13 executes.</strong></p>
      <p>Trace of references:</p>
      <ul>
        <li>Line 6 creates the <code>Bar</code>. Local <code>b</code> inside <code>doBar</code> points to it.</li>
        <li>Line 7 returns <code>b</code>; line 11 stores that reference into <code>newBar</code>. The original <code>b</code> goes out of scope when <code>doBar</code> exits, but <code>newBar</code> still refers to the same object.</li>
        <li>Line 12 only prints the literal string <code>"newBar"</code>; the reference is untouched.</li>
        <li>Line 13 does <code>newBar = new Bar()</code>. Now <code>newBar</code> points to a <em>different</em>, freshly created Bar. <strong>No reference remains to the original Bar</strong> — it becomes unreachable and therefore eligible for garbage collection.</li>
      </ul>
      <p>(Eligible ≠ collected. The JVM will collect it whenever the GC next runs; the object could survive in memory a long time. "Eligible" is strictly about reachability.)</p>`,
    explanationHtml: `
      <p><strong>Why line 13, not line 14?</strong> On line 13, the right-hand side <code>new Bar()</code> is evaluated <em>first</em> (that's when the new Bar is born), and only then is <code>newBar</code> reassigned. At the moment of assignment, the old Bar loses its last reference. From line 13's completion onward, it's GC-eligible.</p>
      <p><strong>Common trap.</strong> Students sometimes say "after line 14" because they read <code>newBar = new Bar()</code> as happening "at" the next statement. The reassignment happens on line 13.</p>`,
  },

  /* ---------------- Q3b ---------------- */
  { n: "3b", marks: 10, topic: "Person / Teacher — overload vs override calls",
    questionHtml: `
<pre><code>public class Person {
    public void work()  { System.out.println("Working"); }
    public void sleep() { System.out.println("Sleeping"); }
}

public class Teacher extends Person {
    public void work()              { System.out.println("Teaching"); }
    public void work(String course) { System.out.println("Teaching courses"); }
}</code></pre>
      <p>Now write the output of the following codes with the explanation to your answer. If there is an error, specify it with reason.</p>
<pre><code>i.   Person p = new Person();
ii.  p.work();
iii. p.sleep();
iv.  Teacher t = new Teacher();
v.   t.work("OOP");</code></pre>`,
    solutionHtml: `
      <p><strong>Output</strong> (assuming the paper's typo <code>system.out.println</code> → <code>System.out.println</code> is fixed — with lowercase <code>system</code> the code would not compile at all):</p>
      <div class="pyq-output">Working
Sleeping
Teaching courses</div>
      <p>Line-by-line:</p>
      <ul>
        <li><strong>ii. <code>p.work()</code></strong> — <code>p</code> is a <code>Person</code> referring to a <code>Person</code> object. <code>Person.work()</code> runs → <code>Working</code>.</li>
        <li><strong>iii. <code>p.sleep()</code></strong> — <code>Person.sleep()</code> → <code>Sleeping</code>.</li>
        <li><strong>iv. <code>new Teacher()</code></strong> — just constructs the object, no output.</li>
        <li><strong>v. <code>t.work("OOP")</code></strong> — overload resolution picks <code>Teacher.work(String)</code> (the one that takes a <code>String</code>). It prints literally <code>"Teaching courses"</code> — the argument <code>"OOP"</code> is never used inside the method.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Overriding vs overloading — the two shapes at play here.</strong></p>
      <ul>
        <li><code>Teacher.work()</code> (no args) <strong>overrides</strong> <code>Person.work()</code> — same signature, subclass gives new behaviour.</li>
        <li><code>Teacher.work(String)</code> <strong>overloads</strong> — same name, different parameter list. It is a separate method, not a replacement of <code>Person.work()</code>.</li>
      </ul>
      <p><strong>Why is the argument ignored?</strong> The method body as written just prints a literal string. In real code you'd expect <code>System.out.println("Teaching " + course)</code>. Mirror what the question says; it's a trap testing whether you <em>read</em> the body or assume it uses the parameter.</p>
      <p><strong>Lowercase <code>system</code> in the paper.</strong> Java is case-sensitive. <code>system.out.println(...)</code> is a compile error — <code>system</code> is not a known symbol. Treat that as a printing typo for the exam answer.</p>`,
  },

  /* ---------------- Q3c ---------------- */
  { n: "3c", marks: 10, topic: "Multithreading — advantage, creation, synchronization",
    questionHtml: `
      <ol>
        <li>What is the key advantage of using multithreading? How can multiple threads be created in Java?</li>
        <li>How is synchronization accomplished in a multithreading environment?</li>
      </ol>`,
    solutionHtml: `
      <p><strong>(1) Advantage.</strong> Multithreading lets a single program do several things at the same time. Concretely:</p>
      <ul>
        <li><strong>Parallelism on multi-core CPUs</strong> — real speed-up for CPU-bound work.</li>
        <li><strong>Responsive I/O</strong> — while one thread waits on disk/network, another keeps the UI alive.</li>
        <li><strong>Better hardware utilisation</strong> — a single-threaded program leaves cores idle whenever it blocks.</li>
      </ul>
      <p><strong>Two ways to create a thread in Java.</strong></p>
      <p><em>(a) Extend <code>Thread</code>.</em></p>
<pre><code>class Worker extends Thread {
    public void run() { System.out.println("running on " + getName()); }
}
new Worker().start();            // note: start(), not run()</code></pre>
      <p><em>(b) Implement <code>Runnable</code> (preferred — keeps your inheritance slot free).</em></p>
<pre><code>Runnable job = () -&gt; System.out.println("doing work");
Thread t = new Thread(job);
t.start();</code></pre>
      <p>Always call <code>start()</code>. Calling <code>run()</code> directly just runs the code on the current thread — no new thread is spawned.</p>

      <p><strong>(2) Synchronization.</strong> When multiple threads share mutable state (a bank balance, a counter, a list), unsynchronised access causes <em>race conditions</em> — lost updates and corrupted state. Java's primary tool is the <code>synchronized</code> keyword, which acquires the object's built-in <em>monitor lock</em>.</p>
      <p><em>Synchronized method (locks <code>this</code>):</em></p>
<pre><code>class Counter {
    private int n = 0;
    public synchronized void inc() { n++; }
    public synchronized int get() { return n; }
}</code></pre>
      <p><em>Synchronized block (locks any chosen object, finer-grained):</em></p>
<pre><code>private final Object lock = new Object();
void transfer(int amount) {
    synchronized (lock) {
        // only one thread at a time inside this block
        balance -= amount;
    }
}</code></pre>
      <p>Other tools for the same job: <code>volatile</code> (visibility only, no mutual exclusion), <code>java.util.concurrent.locks.ReentrantLock</code> (explicit lock/unlock, try-lock, fairness), atomic classes (<code>AtomicInteger</code>), and thread-safe collections (<code>ConcurrentHashMap</code>).</p>`,
    explanationHtml: `
      <p><strong>Why a lock at all?</strong> <code>n++</code> is not one CPU instruction — it's read, add, write. Without synchronisation, two threads can read <code>n=5</code>, both write <code>n=6</code>, and one increment is lost. <code>synchronized</code> forces one thread to complete all three steps before the other starts.</p>
      <p><strong>See:</strong> <a href="../lectures/lecture.html?n=11">Chapter 11 — Multithreaded Programming</a>.</p>`,
  },

  /* ================== GROUP B ================== */

  /* ---------------- Q4a ---------------- */
  { n: "4a", marks: 2, topic: "JVM / JRE / JDK relationship",
    questionHtml: `<p>Draw a block diagram to illustrate the relationships among JVM, JRE, and JDK.</p>`,
    solutionHtml: `
      <p>The three are nested: <strong>JVM ⊂ JRE ⊂ JDK</strong>.</p>
<pre><code>+------------------------------------------------------------+
|                            JDK                             |
|  (developer kit: tools + everything below)                 |
|                                                            |
|   javac     jar     javadoc     jdb     jshell             |
|                                                            |
|   +-------------------------------------------------+      |
|   |                       JRE                       |      |
|   |   (runtime: libraries + everything below)       |      |
|   |                                                 |      |
|   |   java.lang  java.util  java.io  java.net  ...  |      |
|   |                                                 |      |
|   |   +---------------------------------------+     |      |
|   |   |                 JVM                   |     |      |
|   |   |  class loader | bytecode verifier |   |     |      |
|   |   |  interpreter  | JIT compiler      |   |     |      |
|   |   |  garbage collector                    |     |      |
|   |   +---------------------------------------+     |      |
|   +-------------------------------------------------+      |
+------------------------------------------------------------+</code></pre>
      <ul>
        <li><strong>JVM</strong> — the engine that executes bytecode.</li>
        <li><strong>JRE</strong> = JVM + the core class libraries (<code>java.*</code>). Enough to <em>run</em> Java programs.</li>
        <li><strong>JDK</strong> = JRE + compiler, debugger, doc tool, etc. Enough to <em>build</em> Java programs.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>One-line rule:</strong> end users need a JRE; developers need a JDK.</p>
      <p>(Historical note — from Java 9 onwards, the standalone JRE download was phased out in favour of <code>jlink</code>-built custom runtimes, but the conceptual hierarchy still holds.)</p>`,
  },

  /* ---------------- Q4b ---------------- */
  { n: "4b", marks: 2, topic: "Prevent method overriding",
    questionHtml: `<p>How can you prevent a method from being overridden?</p>`,
    solutionHtml: `
      <p>Declare the method <code>final</code>.</p>
<pre><code>class Parent {
    public final void identity() { System.out.println("I am Parent"); }
}
class Child extends Parent {
    // public void identity() { ... }  // COMPILE ERROR: cannot override final
}</code></pre>
      <p>Any attempt by a subclass to redefine the method with the same signature is rejected by the compiler: <em>"identity() in Child cannot override identity() in Parent; overridden method is final"</em>.</p>
      <p><strong>Other ways to block overriding (indirectly):</strong></p>
      <ul>
        <li>Declare the whole <em>class</em> <code>final</code> — no subclasses exist, so no overrides are possible.</li>
        <li>Declare the method <code>private</code> — it isn't visible to the subclass. A same-signature method in the subclass is a <em>new</em> method, not an override. (Strictly this isn't preventing "overriding"; there was no inheritance of that method to begin with.)</li>
        <li>Declare the method <code>static</code> — static methods aren't overridden; a same-signature static in the subclass only <em>hides</em> the parent's, resolved by declared type.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>When to use <code>final</code> methods.</strong> When the method enforces an invariant the class depends on (<code>equals</code>, <code>hashCode</code> pairings, template-method steps) and a subclass overriding it would break the invariant.</p>`,
  },

  /* ---------------- Q4c ---------------- */
  { n: "4c", marks: 2, topic: "Box class — two references, one object",
    questionHtml: `
      <p>The figure shows two references <code>b1</code> and <code>b2</code> both pointing at a <code>Box</code> object with fields <em>Width</em>, <em>Height</em>, and <em>Depth</em>. Design the class named <code>Box</code> and write suitable instructions relevant to the image.</p>`,
    solutionHtml: `
<pre><code>class Box {
    double width, height, depth;

    Box(double w, double h, double d) {
        width  = w;
        height = h;
        depth  = d;
    }

    double volume() { return width * height * depth; }
}

public class BoxDemo {
    public static void main(String[] args) {
        Box b1 = new Box(5, 10, 3);      // fresh object on the heap
        Box b2 = b1;                      // b2 points to the SAME object

        System.out.println(b1.volume()); // 150.0
        System.out.println(b2.volume()); // 150.0

        b2.width = 7;                     // mutate via b2
        System.out.println(b1.width);     // 7.0 — b1 sees it too
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>The lesson of the picture.</strong> <code>b1</code> and <code>b2</code> are two <em>references</em> (arrows) sharing a single Box <em>object</em> (the heap cell with width/height/depth). Changing the object through one reference is visible through the other — they are aliases. This is different from assigning a primitive (<code>int y = x</code>) where <code>y</code> is an independent copy.</p>
      <p><strong>How to make them independent:</strong> clone — <code>Box b2 = new Box(b1.width, b1.height, b1.depth);</code>. Now two arrows point to two separate objects.</p>`,
  },

  /* ---------------- Q4d ---------------- */
  { n: "4d", marks: 2, topic: "Unreachable catch — superclass caught before subclass",
    questionHtml: `
<pre><code>try {
    ...
} catch (ArrayIndexOutOfBoundsException ex1) { ... }
  catch (Exception                        ex2) { ... }
  catch (ArithmeticException               ex3) { ... }</code></pre>
      <p>What type of issue may arise in this try-catch block? Why?</p>`,
    solutionHtml: `
      <p><strong>Compile error: <em>"exception ArithmeticException has already been caught"</em></strong> on the third <code>catch</code>.</p>
      <p><strong>Why.</strong> <code>ArithmeticException</code> is a subclass of <code>Exception</code>. Once the second catch declares <code>Exception ex2</code>, <em>every</em> exception that makes it past the first catch matches the second — including any ArithmeticException. Control can never reach the third catch. Java forbids unreachable catch clauses.</p>
      <p><strong>Fix.</strong> Reorder so that the more-specific subclasses come first, the general <code>Exception</code> last:</p>
<pre><code>try {
    ...
} catch (ArrayIndexOutOfBoundsException ex1) { ... }
  catch (ArithmeticException               ex3) { ... }  // specific first
  catch (Exception                        ex2) { ... }  // general last</code></pre>`,
    explanationHtml: `
      <p><strong>Rule of thumb.</strong> "Most specific to most general." The JVM walks catches top-to-bottom and runs the first one whose declared type is a supertype of the thrown exception. Putting a broad net (<code>Exception</code>) before a narrow one (<code>ArithmeticException</code>) means the narrow one is dead code — and the compiler refuses to let you ship dead code.</p>`,
  },

  /* ---------------- Q4e ---------------- */
  { n: "4e", marks: 2, topic: "Declaring a constant",
    questionHtml: `<p>How is a constant declared in Java?</p>`,
    solutionHtml: `
      <p>Use the combination <code>static final</code> on a field, with a value assigned at declaration (or in a static initialiser).</p>
<pre><code>class Circle {
    public static final double PI = 3.14159265358979323846;
    public static final int    MAX_SIDES = 10_000;
}

// usage
double c = 2 * Circle.PI * r;</code></pre>
      <p>Breakdown:</p>
      <ul>
        <li><code>final</code> — value cannot be reassigned after initialisation.</li>
        <li><code>static</code> — one copy shared by the class, not one per instance (you don't want every Circle to carry its own PI).</li>
        <li><strong>Convention:</strong> name in <code>UPPER_SNAKE_CASE</code> to flag "this is a constant".</li>
      </ul>
      <p>For a per-instance immutable value (known only when the object is built — e.g. a person's date of birth), <code>final</code> alone is enough; you don't want <code>static</code> there.</p>`,
    explanationHtml: `
      <p><strong>Why <code>static final</code> is so strict.</strong> Compile-time constants — <code>final</code> primitives and <code>String</code>s initialised with a constant expression — are inlined by <code>javac</code> at every usage site. That's great for speed but also means if you change the value later and recompile only one class, the old value may linger in any caller that wasn't recompiled. For values that truly never change, inlining is a win.</p>`,
  },

  /* ---------------- Q4f ---------------- */
  { n: "4f", marks: 2, topic: "default vs public access",
    questionHtml: `
      <p>If both the access specifiers "default" and "public" make members and methods of a class accessible from outside the class then what is the difference between them?</p>`,
    solutionHtml: `
      <p>The key word is <strong>package</strong>. Both allow access from <em>some</em> code outside the class, but the boundary is different:</p>
      <table class="pyq-table">
        <thead><tr><th>Specifier</th><th>Who can see it?</th></tr></thead>
        <tbody>
          <tr><td><strong>default</strong> (no keyword; a.k.a. package-private)</td><td>Only classes in the <strong>same package</strong>. Classes in a different package — even subclasses — cannot see it.</td></tr>
          <tr><td><strong>public</strong></td><td>Every class in every package, anywhere in the program.</td></tr>
        </tbody>
      </table>
<pre><code>// in package auth
class TokenHelper {                  // default (package-private)
    void grant() { ... }              // default
}
public class Session {                // public
    public void open() { ... }         // public
}

// in package web
import auth.Session;
import auth.TokenHelper;   // compile error: TokenHelper is not public</code></pre>`,
    explanationHtml: `
      <p><strong>Intuition.</strong> default access = "friends only" (same package = same team). public = "open to the whole world". Use default for helper/internal classes that shouldn't leak out of the package; use public for the documented API of the package.</p>`,
  },

  /* ---------------- Q4g ---------------- */
  { n: "4g", marks: 2, topic: "int → byte narrowing error",
    questionHtml: `
<pre><code>int a = 13;
byte b;
b = a;</code></pre>
      <p>What type of error may this code create and why? Rewrite it to solve the issue.</p>`,
    solutionHtml: `
      <p><strong>Compile error: <em>"incompatible types: possible lossy conversion from int to byte"</em>.</strong></p>
      <p><strong>Why.</strong> <code>int</code> is 32 bits and spans roughly ±2.1 billion; <code>byte</code> is 8 bits and spans −128..127. Assigning an arbitrary <code>int</code> to a <code>byte</code> could lose data — Java requires you to say <em>"yes, I know, truncate it"</em> explicitly with a cast. (Even though 13 fits in a byte, the compiler refuses to prove that at the general <code>int</code> level; a <em>literal</em> 13 would be fine, but once the value is behind a variable the compiler gives up.)</p>
      <p><strong>Fix — explicit cast:</strong></p>
<pre><code>int a = 13;
byte b;
b = (byte) a;            // narrowing cast — 13 fits in a byte, so b == 13</code></pre>
      <p>(For out-of-range values the cast silently keeps the low 8 bits, wrapping mod 256. <code>(byte) 200</code> gives <code>-56</code>.)</p>`,
    explanationHtml: `
      <p><strong>Rule of thumb.</strong> Widening (<code>byte → int → long → float → double</code>) is automatic; narrowing the other way requires a cast. Even implicit narrowing would be dangerous — silently losing the upper bits of a value is exactly the kind of bug Java wants to prevent.</p>`,
  },

  /* ---------------- Q4h ---------------- */
  { n: "4h", marks: 2, topic: "Two packages expose the same class name via *",
    questionHtml: `
      <p>Suppose packages <strong>A</strong> and <strong>B</strong> both have classes named <strong>C</strong>. Now, what will happen if both packages are imported using the <code>*</code> form?</p>`,
    solutionHtml: `
<pre><code>import A.*;
import B.*;

public class Test {
    public static void main(String[] args) {
        C obj = new C();           // &larr; ambiguous
    }
}</code></pre>
      <p><strong>Compile error</strong> on the first line that mentions <code>C</code> unqualified: <em>"reference to C is ambiguous; both class A.C in A and class B.C in B match"</em>.</p>
      <p><strong>The <code>import</code> lines themselves do <em>not</em> fail</strong> — they just bring names into scope. The failure happens only when you actually use the ambiguous name.</p>
      <p><strong>Resolutions:</strong></p>
      <ul>
        <li>Use the fully-qualified name for the one you want: <code>A.C obj = new A.C();</code></li>
        <li>Or replace the wildcard with an explicit single-type import of the one you want, making that the unambiguous default:
<pre><code>import A.C;          // explicit wins over wildcard
import B.*;          // still covers other classes in B
C obj = new C();     // resolves to A.C</code></pre>
        </li>
      </ul>`,
    explanationHtml: `
      <p><strong>Why wildcard imports don't conflict by themselves.</strong> Java defers name resolution — <code>import A.*</code> just says "if I see an unqualified name, <em>one</em> candidate place to look is package A". Only when a use site actually demands the name does the compiler enumerate matches. If there's exactly one, fine; if there are two or more, the compiler refuses to guess and reports the ambiguity.</p>`,
  },

  /* ---------------- Q5a ---------------- */
  { n: "5a", marks: 5, topic: "static block referencing instance fields — compile error",
    questionHtml: `
<pre><code>public class MyClass {
    int a = 3, b;
    void meth(int x) {
        System.out.println("x = " + x + " a = " + a + " b = " + b);
    }
    static {
        System.out.println("Static block initialized.");
        b = a * 4;
    }
    public static void main(String args[]) {
        meth(42);
    }
}</code></pre>
      <p>Write the output of the given code. If you think it has bug(s) then rewrite it, fixing the bug and mentioning the causes.</p>`,
    solutionHtml: `
      <p><strong>As written, the code does not compile.</strong> Two bugs:</p>
      <ol>
        <li><strong>Static block uses instance fields.</strong> Inside <code>static { ... }</code> there is no <code>this</code>, yet <code>a</code> and <code>b</code> are instance fields. The compiler reports <em>"non-static variable a cannot be referenced from a static context"</em>.</li>
        <li><strong><code>main</code> calls an instance method without an instance.</strong> <code>main</code> is static, so <code>meth(42)</code> is a direct call with an implicit receiver — but <code>meth</code> is non-static. Same error class.</li>
      </ol>
      <p><strong>Fix.</strong> Make <code>a</code>, <code>b</code>, and <code>meth</code> static (they genuinely belong to the class in this example — there is no per-object state being modelled):</p>
<pre><code>public class MyClass {
    static int a = 3, b;
    static void meth(int x) {
        System.out.println("x = " + x + " a = " + a + " b = " + b);
    }
    static {
        System.out.println("Static block initialized.");
        b = a * 4;
    }
    public static void main(String[] args) {
        meth(42);
    }
}</code></pre>
      <p><strong>Output after the fix:</strong></p>
      <div class="pyq-output">Static block initialized.
x = 42 a = 3 b = 12</div>`,
    explanationHtml: `
      <p><strong>Order of execution.</strong> When the JVM loads <code>MyClass</code>, it runs <em>static initialisation</em> first (static field initialisers + static blocks, in source order). Only after that does it call <code>main</code>. So the <em>"Static block initialized."</em> line is printed before anything inside <code>main</code>.</p>
      <p><strong>Alternative fix.</strong> If <code>a</code> and <code>b</code> really must be instance fields, the only way to exercise them is to construct an object inside <code>main</code>:</p>
<pre><code>public static void main(String[] args) {
    new MyClass().meth(42);
}</code></pre>
      <p>…but the static block still can't touch <code>a</code>/<code>b</code>; you'd move that logic into a constructor or an instance initialiser.</p>`,
  },

  /* ---------------- Q5b ---------------- */
  { n: "5b", marks: 5, topic: "Method overriding — definition & subtleties",
    questionHtml: `
      <p>What is method overriding? What happens if we change the arguments of the overriding method? How do you refer to the superclass version of the overridden method in the sub-class? Can we override a private method?</p>`,
    solutionHtml: `
      <p><strong>Definition.</strong> Method overriding is when a <em>subclass</em> provides its own implementation of an instance method already defined in the <em>superclass</em>, using the <strong>same name, same parameter list, and compatible return type</strong>. At runtime, a call through a superclass reference dispatches to the subclass's version (this is <em>dynamic dispatch</em> / polymorphism).</p>
<pre><code>class Animal {
    void sound() { System.out.println("some sound"); }
}
class Dog extends Animal {
    @Override
    void sound() { System.out.println("bark"); }
}

Animal a = new Dog();
a.sound();                // "bark" — Dog's version runs
</code></pre>

      <p><strong>If you change the arguments, it's no longer overriding — it becomes overloading.</strong> Same name + different parameter list = a brand-new method that lives <em>alongside</em> the inherited one. The superclass's version is still inherited intact. That's usually a bug when you meant to override; using the <code>@Override</code> annotation catches it at compile time:</p>
<pre><code>class Dog extends Animal {
    @Override
    void sound(int times) { ... }   // compile error: no method to override
}</code></pre>

      <p><strong>Calling the superclass version from inside the override:</strong> use <code>super.method(...)</code>.</p>
<pre><code>class Dog extends Animal {
    @Override
    void sound() {
        super.sound();                 // "some sound"
        System.out.println("bark");
    }
}</code></pre>

      <p><strong>Can we override a <code>private</code> method?</strong> <strong>No.</strong> A private method is not visible to subclasses — it simply isn't inherited. A method with the same signature in the subclass is a <em>new, independent</em> method, not an override. You can prove this: the <code>@Override</code> annotation on such a method triggers a compile error.</p>`,
    explanationHtml: `
      <p><strong>Three rules that together define "an override":</strong></p>
      <ol>
        <li>Same method name.</li>
        <li>Same parameter list (types, order, count).</li>
        <li>Return type is the same, or a subtype (covariant return).</li>
      </ol>
      <p>Break rule 2 → overloading. Break rule 1 or 3 → compile error. Private method → there was nothing to override in the first place, because privates don't cross class boundaries.</p>
      <p><strong>Bonus subtleties.</strong> You also cannot override <code>static</code> methods (you <em>hide</em> them instead), and you cannot override <code>final</code> methods at all. Access modifiers may only become <em>less</em> restrictive in the override (e.g. protected → public is OK; public → protected is a compile error).</p>`,
  },

  /* ---------------- Q5c ---------------- */
  { n: "5c", marks: 5, topic: "Superclass reference to subclass object — upcasting",
    questionHtml: `
      <p>What happens when a superclass variable refers to a subclass object? Explain the concept with suitable code blocks.</p>`,
    solutionHtml: `
      <p>This is called <strong>upcasting</strong> and is the mechanism behind runtime polymorphism. Two things happen:</p>
      <ol>
        <li><strong>The reference sees only the superclass's API.</strong> Through the superclass reference you can invoke only methods/fields declared in the superclass (and inherited methods the subclass didn't add). Subclass-only methods are invisible.</li>
        <li><strong>For overridden <em>instance methods</em>, the subclass's version runs.</strong> Dispatch is decided by the <em>actual runtime type</em> of the object, not the declared reference type.</li>
      </ol>
<pre><code>class Shape {
    void draw()  { System.out.println("drawing shape"); }
    void hello() { System.out.println("hi from Shape"); }
}
class Circle extends Shape {
    @Override
    void draw() { System.out.println("drawing CIRCLE"); }
    void spin() { System.out.println("spinning");        }
}

public class Demo {
    public static void main(String[] a) {
        Shape s = new Circle();      // upcast — allowed implicitly
        s.draw();                     // "drawing CIRCLE"  (dynamic dispatch)
        s.hello();                    // "hi from Shape"   (not overridden)
        // s.spin();                  // COMPILE ERROR: Shape has no spin()

        if (s instanceof Circle) {
            Circle c = (Circle) s;    // downcast to use Circle-only API
            c.spin();                 // "spinning"
        }
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Why it's useful.</strong> Write code against the superclass type and handle any subclass uniformly. A method <code>void render(Shape s)</code> works for Circle, Square, Triangle, … with no changes. Adding a new shape is as simple as a new subclass.</p>
      <p><strong>Static vs dynamic binding cheat sheet.</strong></p>
      <ul>
        <li>Instance methods → <em>dynamic</em> (runtime type wins).</li>
        <li>Static methods → <em>static</em> (declared type wins — method hiding, not overriding).</li>
        <li>Fields → <em>static</em> (declared type wins — same class of surprise).</li>
      </ul>
      <p><strong>Downcasting</strong> (<code>(Circle) s</code>) is the inverse and is <em>not</em> implicit; you must write the cast, and it may throw <code>ClassCastException</code> at runtime if the object isn't actually of that type. Guard with <code>instanceof</code>.</p>`,
  },

  /* ---------------- Q5d ---------------- */
  { n: "5d", marks: 5, topic: "Design an Invoice class from a main() usage",
    questionHtml: `
<pre><code>class Main {
    public static void main(String[] args) {
        Invoice inv = new Invoice("2034", 2, 325.50);
        System.out.println(inv.getPartNo() + " " + inv.getQuantity()
                                            + " " + inv.printPerItem());
    }
}</code></pre>
      <p>Define the <code>Invoice</code> class for the above program.</p>`,
    solutionHtml: `
<pre><code>class Invoice {
    private String partNo;
    private int    quantity;
    private double pricePerItem;

    Invoice(String partNo, int quantity, double pricePerItem) {
        this.partNo        = partNo;
        this.quantity      = quantity;
        this.pricePerItem  = pricePerItem;
    }

    public String getPartNo()    { return partNo; }
    public int    getQuantity()  { return quantity; }
    public double printPerItem() { return pricePerItem; }
}</code></pre>
      <p><strong>Expected output:</strong></p>
      <div class="pyq-output">2034 2 325.5</div>`,
    explanationHtml: `
      <p><strong>How to read signatures off a <code>main</code> method.</strong></p>
      <ol>
        <li><code>new Invoice("2034", 2, 325.50)</code> → constructor takes <code>(String, int, double)</code>.</li>
        <li><code>inv.getPartNo()</code> concatenated in a <code>println</code> with <code>+</code> — any return type works, but the argument type <code>"2034"</code> suggests <code>String</code>.</li>
        <li><code>inv.getQuantity()</code> stored an <code>int</code> (from <code>2</code>) — return <code>int</code>.</li>
        <li><code>inv.printPerItem()</code> — named like a printer but used with <code>+</code> as a concatenation operand, so it must return a value, not <code>void</code>. The stored value was a <code>double</code>, so return <code>double</code>.</li>
      </ol>
      <p><strong>Note the misleading name.</strong> <code>printPerItem()</code> sounds like it should print — but the surrounding code shows its return value being concatenated, which proves it must be a getter-like method. Mirror what the code demands, not what the name suggests.</p>`,
  },

  /* ---------------- Q5e ---------------- */
  { n: "5e", marks: 5, topic: "Override on field-only use — trace output",
    questionHtml: `
<pre><code>class A {
    int i;
    void display() { System.out.println(i); }
}
class B extends A {
    int j;
    void display() { System.out.println(j); }
}
class Test {
    public static void main(String args[]) {
        B obj = new B();
        obj.i = 1;
        obj.j = 2;
        obj.display();
    }
}</code></pre>
      <p>What is the output of the program and give the logic behind your answer.</p>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">2</div>
      <p><strong>Logic.</strong></p>
      <ul>
        <li><code>B</code> inherits <code>i</code> from <code>A</code> and adds its own field <code>j</code>. After the three lines, the object has <code>i = 1</code> and <code>j = 2</code>.</li>
        <li><code>B.display()</code> <strong>overrides</strong> <code>A.display()</code> with the same signature (<code>void display()</code>, no args). Inside <code>B.display()</code> the body is <code>System.out.println(j)</code>.</li>
        <li><code>obj</code> is declared as <code>B</code> referring to a <code>B</code>. The call <code>obj.display()</code> runs <code>B.display()</code>, which prints <code>j</code> — <code>2</code>.</li>
      </ul>
      <p>The inherited field <code>i = 1</code> is set but never read. <code>A.display()</code> is hidden behind the override and is never called.</p>`,
    explanationHtml: `
      <p><strong>What if we had typed the reference as <code>A</code> instead?</strong></p>
<pre><code>A obj = new B();
obj.i = 1;
// obj.j = 2;           // compile error — A has no j
obj.display();            // still prints 2 — dispatch is on the object, not the reference</code></pre>
      <p>Method dispatch is decided by the object's runtime class; field access is decided by the declared type of the expression. So even <code>A obj = new B()</code> would print <code>2</code> (dynamic dispatch on <code>display</code>), but <code>obj.j</code> would be rejected at compile time.</p>
      <p><strong>Want to call A's version from within B?</strong> <code>super.display()</code> inside <code>B.display()</code> would print <code>i</code>.</p>`,
  },

  /* ---------------- Q5f ---------------- */
  { n: "5f", marks: 5, topic: "Purpose of five keywords / methods",
    questionHtml: `
      <p>Write down the purposes of the keywords and methods given below:</p>
      <ol>
        <li><code>synchronized</code></li>
        <li><code>protected</code></li>
        <li><code>finally</code></li>
        <li><code>notify()</code></li>
        <li><code>static</code></li>
      </ol>`,
    solutionHtml: `
      <ul>
        <li><strong><code>synchronized</code></strong> — a keyword used on methods or blocks to grant the executing thread <em>exclusive access</em> to a monitor lock. Only one thread at a time can hold the same lock, so shared mutable state inside the synchronized region is safe from race conditions.</li>
        <li><strong><code>protected</code></strong> — an access modifier. A <code>protected</code> member is visible to (a) every class in the <em>same package</em>, and (b) <em>subclasses</em> in any package (with a subtlety: cross-package subclass access must be through the subclass's own type). Looser than default, stricter than public.</li>
        <li><strong><code>finally</code></strong> — a clause attached to <code>try</code> whose body runs on <em>every</em> exit path from the try: normal completion, caught exception, uncaught (propagating) exception, and even <code>return</code> inside the try or catch. Used to release resources (close files, unlock, disconnect) that must not leak.</li>
        <li><strong><code>notify()</code></strong> — an <code>Object</code> method. Called on an object while the current thread holds that object's monitor, it wakes <em>one</em> thread that is currently blocked in <code>wait()</code> on the same object. (See <code>notifyAll()</code> to wake all waiters.) Used for inter-thread coordination, typically in a producer-consumer pattern.</li>
        <li><strong><code>static</code></strong> — a modifier that binds a field or method to the <em>class</em> rather than to any individual instance. A static field has one copy shared by the class; a static method can be called without creating an object and has no implicit <code>this</code>.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Mental shelf they sit on:</strong></p>
      <ul>
        <li>Concurrency bucket → <code>synchronized</code>, <code>notify()</code> (also <code>wait</code>, <code>notifyAll</code>, <code>volatile</code>).</li>
        <li>Access control bucket → <code>protected</code> (also <code>public</code>, <code>private</code>, default).</li>
        <li>Control flow bucket → <code>finally</code> (also <code>try</code>, <code>catch</code>, <code>throw</code>, <code>throws</code>).</li>
        <li>Binding/scope bucket → <code>static</code> (also <code>final</code>, <code>abstract</code>).</li>
      </ul>`,
  },

  /* ---------------- Q6a1 ---------------- */
  { n: "6a.1", marks: 5, topic: "Generic method minimum — three calls",
    questionHtml: `
      <p>Write a generic method <code>minimum</code> that finds the minimum for the following three cases.</p>
<pre><code>public static void main(String args[]) {
    System.out.println("Min: " + minimum(-3, 40, 15));
    System.out.println("Min: " + minimum(16.6, 8.8, 7.7));
    System.out.println("Min: " + minimum("mango", "guava", "orange"));
}</code></pre>`,
    solutionHtml: `
<pre><code>public static &lt;T extends Comparable&lt;T&gt;&gt; T minimum(T x, T y, T z) {
    T min = x;
    if (y.compareTo(min) &lt; 0) min = y;
    if (z.compareTo(min) &lt; 0) min = z;
    return min;
}</code></pre>
      <p><strong>Output:</strong></p>
      <div class="pyq-output">Min: -3
Min: 7.7
Min: guava</div>
      <ul>
        <li>Integers — numeric compare.</li>
        <li>Doubles — numeric compare.</li>
        <li>Strings — lexicographic compare via <code>String.compareTo</code>; "guava" &lt; "mango" &lt; "orange".</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Why <code>&lt;T extends Comparable&lt;T&gt;&gt;</code>?</strong> The method needs to compare its arguments, so the type parameter must have <code>compareTo</code>. Bounding by <code>Comparable&lt;T&gt;</code> tells the compiler "any T that knows how to compare with itself". That includes <code>Integer</code>, <code>Double</code>, <code>String</code>, and any user type that implements <code>Comparable</code>. Without the bound, the compiler sees no <code>compareTo</code> on a bare <code>T</code> and rejects the method.</p>
      <p><strong>What about auto-boxing?</strong> The call <code>minimum(-3, 40, 15)</code> passes <code>int</code>s. The compiler auto-boxes them to <code>Integer</code>, which implements <code>Comparable&lt;Integer&gt;</code>. Same for <code>double</code> → <code>Double</code>.</p>`,
  },

  /* ---------------- Q6a2 ---------------- */
  { n: "6a.2", marks: 5, topic: "Deadlock, inter-thread communication, thread states",
    questionHtml: `
      <p>Define deadlock. Why is inter-thread communication necessary? What are the different possible states of a thread?</p>`,
    solutionHtml: `
      <p><strong>Deadlock.</strong> A deadlock is a situation where two or more threads are each waiting on a lock the other holds, and none can proceed. The classic recipe:</p>
<pre><code>Thread 1 holds lock A, waits for lock B
Thread 2 holds lock B, waits for lock A
&rarr; neither ever moves.</code></pre>
      <p>Typical cause: acquiring multiple locks in <em>different orders</em> in different code paths. Classic fix: impose a global lock-acquisition order.</p>

      <p><strong>Why inter-thread communication is necessary.</strong> Threads often cooperate rather than compete. Example: a producer thread fills a buffer, a consumer thread drains it. The consumer must <em>wait</em> when the buffer is empty and be <em>woken</em> when the producer adds an item — otherwise it either busy-waits (burning CPU) or misses the update. The <code>wait()</code>/<code>notify()</code>/<code>notifyAll()</code> trio (on <code>Object</code>) lets threads signal each other while holding shared locks, so they can sleep efficiently and coordinate without races.</p>

      <p><strong>Thread states</strong> (as defined by <code>java.lang.Thread.State</code>):</p>
      <ol>
        <li><strong>NEW</strong> — created with <code>new Thread()</code> but <code>start()</code> not yet called.</li>
        <li><strong>RUNNABLE</strong> — <code>start()</code> has been called; the thread is either currently running on a CPU or ready to run and waiting for a core.</li>
        <li><strong>BLOCKED</strong> — trying to enter a <code>synchronized</code> region but another thread holds the lock.</li>
        <li><strong>WAITING</strong> — parked indefinitely by <code>wait()</code>, <code>join()</code>, or <code>LockSupport.park()</code> with no timeout. Leaves only when another thread signals it.</li>
        <li><strong>TIMED_WAITING</strong> — same as WAITING but with a deadline: <code>sleep(ms)</code>, <code>wait(ms)</code>, <code>join(ms)</code>.</li>
        <li><strong>TERMINATED</strong> — <code>run()</code> has returned (or thrown). The thread is done; cannot be restarted.</li>
      </ol>`,
    explanationHtml: `
      <p><strong>Deadlock's four necessary conditions</strong> (Coffman). Break any one to kill deadlock:</p>
      <ol>
        <li>Mutual exclusion — locks are non-shareable.</li>
        <li>Hold and wait — a thread holds one lock while asking for another.</li>
        <li>No preemption — locks can't be forcibly taken.</li>
        <li>Circular wait — a cycle in the "waiting for" graph.</li>
      </ol>
      <p>In Java you usually attack #4: always acquire locks in the same global order. If every thread takes locks in order <code>A</code> then <code>B</code>, no cycle can form.</p>`,
  },

  /* ---------------- Q6b ---------------- */
  { n: "6b", marks: 10, topic: "Wrappers, boxing, generics, wait/notify placement",
    questionHtml: `
      <ol>
        <li>What is Type Wrapper in Java?</li>
        <li>Define boxing and unboxing with examples.</li>
        <li>Write statements to show autoboxing and autounboxing.</li>
        <li>What is Generics? What flexibility does it provide while programming in Java?</li>
        <li><code>wait()</code>, <code>notify()</code> and <code>notifyAll()</code> — these three methods are available in every class. Why?</li>
      </ol>`,
    solutionHtml: `
      <p><strong>(1) Type Wrapper.</strong> A class in <code>java.lang</code> that wraps a primitive value as an object, so primitives can be used where an object is required (collections, generics, reflection, nullability). The set: <code>Byte, Short, Integer, Long, Float, Double, Character, Boolean</code>.</p>
<pre><code>Integer boxed = Integer.valueOf(42);   // wraps int in an Integer object
int unboxed   = boxed.intValue();      // extracts the primitive</code></pre>

      <p><strong>(2) Boxing and unboxing.</strong></p>
      <ul>
        <li><strong>Boxing</strong> — converting a primitive into its wrapper object: <code>Integer i = Integer.valueOf(5);</code></li>
        <li><strong>Unboxing</strong> — converting the wrapper back to a primitive: <code>int x = i.intValue();</code></li>
      </ul>

      <p><strong>(3) Autoboxing / autounboxing.</strong> Since Java 5 the compiler inserts the boxing/unboxing calls for you:</p>
<pre><code>Integer i = 5;                 // autoboxing:  5 &rarr; Integer.valueOf(5)
int     x = i;                 // autounboxing: i.intValue()

List&lt;Integer&gt; list = new ArrayList&lt;&gt;();
list.add(10);                  // autoboxed
int n = list.get(0);           // autounboxed</code></pre>

      <p><strong>(4) Generics.</strong> A mechanism (introduced in Java 5) that lets classes, interfaces, and methods take <em>type parameters</em>. You write the algorithm once, parameterised over the element type; the compiler enforces type safety per use.</p>
<pre><code>class Box&lt;T&gt; {
    private T value;
    void set(T v) { value = v; }
    T get()       { return value; }
}

Box&lt;String&gt;  s = new Box&lt;&gt;();  s.set("hi");
Box&lt;Integer&gt; n = new Box&lt;&gt;();  n.set(42);</code></pre>
      <p><strong>Flexibility generics provide:</strong></p>
      <ul>
        <li><em>Type safety at compile time</em> — mixing a <code>Box&lt;String&gt;</code> with an <code>Integer</code> is caught by <code>javac</code>, not at runtime as a <code>ClassCastException</code>.</li>
        <li><em>Code reuse</em> — one class/method across many element types. No need for separate <code>IntList</code>, <code>StringList</code>, ….</li>
        <li><em>No casts in user code</em> — <code>list.get(0)</code> already returns the right type.</li>
        <li><em>Clearer APIs</em> — <code>Map&lt;String, User&gt;</code> self-documents what keys and values are.</li>
      </ul>

      <p><strong>(5) Why <code>wait</code> / <code>notify</code> / <code>notifyAll</code> live on <code>Object</code>.</strong> In Java, <strong>every</strong> object has a built-in monitor lock — it isn't a special property of "thread-aware" classes. The wait/notify mechanism operates on that per-object monitor: a thread calls <code>obj.wait()</code> to sleep on <code>obj</code>'s monitor and <code>obj.notify()</code> to wake a sleeper on the same monitor. Since every class extends <code>Object</code>, these methods are inherited everywhere — which lets any object (a queue, a latch, a shared list, even <code>new Object()</code> used as a bare lock) serve as a coordination point.</p>`,
    explanationHtml: `
      <p><strong>Integer cache gotcha.</strong> Autoboxed <code>Integer</code>s in range −128..127 are cached and return the same object, so <code>Integer a = 100; Integer b = 100; a == b</code> is true — but <code>Integer a = 200; Integer b = 200; a == b</code> is <em>false</em>. Always compare wrappers with <code>.equals()</code>.</p>
      <p><strong>Where does <code>wait</code>/<code>notify</code> differ from <code>Thread.sleep</code>?</strong> <code>sleep</code> doesn't release any lock and isn't tied to inter-thread signalling. <code>wait</code> releases the monitor while waiting, and resumes only when signalled (or on spurious wake-up) — you <em>must</em> hold the object's monitor (be inside a <code>synchronized</code> block on the same object) to call either <code>wait</code> or <code>notify</code>; otherwise you get <code>IllegalMonitorStateException</code>.</p>`,
  },

  /* ---------------- Q6c1 ---------------- */
  { n: "6c.1", marks: 5, topic: "Method signature & overloading",
    questionHtml: `
      <p>What is the signature of a method? Define method overloading. Write a sample code that exemplifies method overloading.</p>`,
    solutionHtml: `
      <p><strong>Signature.</strong> In the JLS sense, a method's signature is its <strong>name + ordered list of parameter types</strong>. Crucially, the signature does <em>not</em> include:</p>
      <ul>
        <li>the return type,</li>
        <li>access modifiers (<code>public</code>, <code>private</code>, …),</li>
        <li>the <code>throws</code> clause,</li>
        <li>parameter <em>names</em> (only types matter).</li>
      </ul>
      <p>Two methods in the same class must have different signatures (different names or different parameter type lists) — otherwise the compiler sees them as duplicate declarations.</p>

      <p><strong>Method overloading.</strong> Having two or more methods with the <em>same name</em> but <em>different parameter lists</em> in the same class (or inherited together). At a call site, the compiler picks which one to run by matching the argument types against the parameter lists — this is static, compile-time dispatch.</p>

      <p><strong>Sample:</strong></p>
<pre><code>class Printer {
    void print(int n)    { System.out.println("int: "    + n); }
    void print(double d) { System.out.println("double: " + d); }
    void print(String s) { System.out.println("string: " + s); }
    void print(int a, int b) { System.out.println("two ints: " + a + ", " + b); }
}

Printer p = new Printer();
p.print(5);          // int:    5
p.print(5.5);        // double: 5.5
p.print("hi");       // string: hi
p.print(1, 2);       // two ints: 1, 2</code></pre>`,
    explanationHtml: `
      <p><strong>How the compiler picks an overload.</strong> It prefers exact matches, then widening conversions (<code>int → long</code>, <code>int → double</code>), then autoboxing, then varargs. If two candidates tie, it's a compile error (<em>"reference is ambiguous"</em>). Good overload design avoids forcing the compiler into tie-breaks.</p>
      <p><strong>Common trap.</strong> Return type alone cannot distinguish overloads:</p>
<pre><code>int    foo(int x) { return x; }
double foo(int x) { return x; }    // COMPILE ERROR: same signature</code></pre>
      <p>Because both take <code>(int)</code>, they have the same signature regardless of return type.</p>`,
  },

  /* ---------------- Q6c2 ---------------- */
  { n: "6c.2", marks: 5, topic: "procA / procB — finally interacts with return and exception",
    questionHtml: `
<pre><code>static void procA() {
    try {
        System.out.println("inside procA");
        return;
    } finally {
        System.out.println("ProcA's finally");
    }
}
static void procB() {
    try {
        System.out.println("inside procB");
        throw new RuntimeException("Demo");
    } finally {
        System.out.println("ProcB's finally");
    }
}
public static void main(String[] args) {
    procA();
    try {
        procB();
    } catch (Exception e) {
        System.out.println("Exception handled");
    }
}</code></pre>
      <p>Write down the output of the above program.</p>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">inside procA
ProcA's finally
inside procB
ProcB's finally
Exception handled</div>
      <p>Line-by-line:</p>
      <ol>
        <li><code>procA()</code> is called → prints <code>"inside procA"</code>, reaches <code>return</code>.</li>
        <li>Before <code>procA</code> actually returns, its <code>finally</code> runs → prints <code>"ProcA's finally"</code>. Control then leaves <code>procA</code> normally.</li>
        <li>Back in <code>main</code>, <code>procB()</code> is called inside a try.</li>
        <li>Inside <code>procB</code> → prints <code>"inside procB"</code>, then throws <code>RuntimeException("Demo")</code>.</li>
        <li>The exception is in flight, but <code>procB</code>'s <code>finally</code> still runs → prints <code>"ProcB's finally"</code>. The exception then propagates out of <code>procB</code>.</li>
        <li><code>main</code>'s surrounding <code>catch (Exception e)</code> captures it → prints <code>"Exception handled"</code>.</li>
      </ol>`,
    explanationHtml: `
      <p><strong>The two lessons of this question.</strong></p>
      <ol>
        <li><strong>finally runs on <code>return</code></strong> (from procA). A <code>return</code> inside a try does <em>not</em> skip the <code>finally</code> — the JVM suspends the return, executes the finally, then completes the return.</li>
        <li><strong>finally runs on a propagating exception</strong> (from procB). Even though nothing catches the exception inside <code>procB</code>, the finally executes before the exception continues up the call stack. The caller's catch runs afterwards.</li>
      </ol>
      <p><strong>Order is important.</strong> All <code>procA</code> output is printed before any <code>procB</code> output, because <code>procA()</code> fully completes (finally included) before control returns to <code>main</code>'s next statement.</p>
      <p><strong>Edge case:</strong> if the finally itself <code>return</code>s or throws, it will <em>swallow</em> the original exception/return. That's almost always a bug. Keep finally bodies boring — release resources, nothing else.</p>`,
  },

  ],
};

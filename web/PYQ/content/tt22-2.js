/* =============================================================
   TT — Term Test 02, Session 2022 batch
   Course: CSE 06132133 — Object-Oriented Programming
   Total: 10 marks · 30 minutes
   Source: PYQ/TT/22-2.jpeg (1 page)
   ============================================================= */

window.PYQ = {
  id:    "tt22-2",
  year:  "2022",
  label: "Term Test 02 · 2022 batch",
  course:"CSE 06132133 — Object-Oriented Programming · SUST",
  marks: 10,
  durationHours: 0.5,
  sources: [
    { kind: "image", src: "TT/22-2.jpeg", label: "Original paper (1 page)" },
  ],
  questions: [

  { n: "1", marks: 3, topic: "Private method + inheritance — no dynamic dispatch",
    questionHtml: `
      <p>Consider the following Java program,</p>
<pre><code>01. public class B {
02.     private void m()  { System.out.println("B main"); }
03.     public static void main(String[] args) {
04.         B b = new A();
05.         b.m();
06.     }
07. }
08. class A extends B {
09.     public void m() { System.out.println("A main"); }
10. }</code></pre>
      <p><strong>I)</strong> What would be the output if we ran the <code>main</code> method in the <code>B</code> class?</p>
      <p><strong>II)</strong> What would be the output if we put the same <code>main</code> method inside the <code>A</code> class and ran it from the <code>A</code> class?</p>`,
    solutionHtml: `
      <h4>I) main inside B, run B.main</h4>
      <p><strong>Output: <code>B main</code></strong></p>
      <p><strong>Why.</strong> <code>B.m()</code> is <code>private</code>. Private methods are <em>not inherited</em> by subclasses and they do <em>not</em> participate in dynamic method dispatch — the JVM resolves <code>b.m()</code> <strong>statically</strong> to the declaring class of the method chosen at compile time.</p>
      <ul>
        <li>At the call site (<code>b.m();</code> inside <code>B.main</code>) the compiler looks at the <em>static type</em> of <code>b</code>: <code>B</code>.</li>
        <li>It finds <code>B.m()</code>. Because <code>B.m()</code> is private, access is granted only to code inside class <code>B</code> — which is where we are. Access check passes.</li>
        <li>The call is statically bound to <code>B.m()</code>. No vtable lookup happens. Even though the object behind <code>b</code> is actually an <code>A</code>, the runtime calls <code>B.m()</code>.</li>
      </ul>
      <p>The <code>public void m()</code> in class <code>A</code> is a <em>completely independent method</em>; it is not an override of <code>B.m()</code> because private methods can't be overridden. If you added <code>@Override</code> to <code>A.m()</code>, the compiler would reject it.</p>

      <h4>II) main inside A, run A.main</h4>
      <p>Rewritten program for context:</p>
<pre><code>01. public class B {
02.     private void m() { System.out.println("B main"); }
03. }
04. class A extends B {
05.     public void m() { System.out.println("A main"); }
06.     public static void main(String[] args) {
07.         B b = new A();
08.         b.m();
09.     }
10. }</code></pre>

      <p><strong>Output: compile error.</strong></p>
      <p>The call is <code>b.m()</code> where <code>b</code>'s static type is <code>B</code>, so the compiler looks up <code>m()</code> in class <code>B</code>. It finds <code>B.m()</code>, but <code>B.m()</code> is <code>private</code> — accessible only inside class <code>B</code>. Our call lives inside class <code>A</code>, not inside <code>B</code>, so the access check fails:</p>
<pre><code>error: m() has private access in B
        b.m();
         ^</code></pre>
      <p>Two additional subtleties worth naming:</p>
      <ul>
        <li><em>A.m()</em> exists and is public — but the compiler does not look at it because the static type of <code>b</code> is <code>B</code>. Method lookup starts from the reference's declared type, not from the object's actual class.</li>
        <li>Even if the access check somehow passed, <code>private</code> still defeats dynamic dispatch: the call would statically bind to <code>B.m()</code>, not to <code>A.m()</code>. Private is invisible and immovable.</li>
      </ul>

      <h4>What if <code>B.m()</code> were not private?</h4>
      <p>If <code>B.m()</code> were <code>public</code> (or <code>protected</code>, or package-private), <code>A.m()</code> would be a real override and dynamic dispatch would kick in:</p>
<pre><code>// B.m() public → A.m() is an override
B b = new A();
b.m();     // prints "A main" — dispatched on the object's actual class</code></pre>
      <p>That single change — removing <code>private</code> — flips the output in <strong>both</strong> (I) and (II) from <code>"B main"</code> (or a compile error) to <code>"A main"</code>.</p>`,
    explanationHtml: `
      <p><strong>The rule to memorise.</strong> Private methods are bound statically and cannot be overridden. A same-signature private method in a subclass is just a different method that happens to share the name.</p>
      <p><strong>Why the language behaves this way.</strong> Private means "implementation detail". If subclasses could silently replace it, the owning class's internal logic (which relies on <em>its</em> version) would become wrong the moment someone extended it.</p>`,
  },

  { n: "2", marks: 7, topic: "Reverse-engineer class A to match expected output",
    questionHtml: `
      <p>Consider the following class <code>Test</code> and interface <code>B</code>. <strong>You cannot change this class or interface.</strong></p>
<pre><code>01. interface B { int m(int i); }
02. public class Test {
03.     public static void main(String[] args) {
04.         System.out.print(A.a);                A a = new A(20);
05.         System.out.println(" " + a);          System.out.print(a.a);
06.         System.out.print(" " + a.m(30));      System.out.print(" " + a.m(15));
07.         B b = a;                              System.out.println(" " + b.m(40));
08.         A.C c = a.new C();                    System.out.println(c.m("Welcome"));
09.         System.out.println(c.m("Java"));
10.     }
11. }</code></pre>
      <p>Now write a Java class named <code>"A"</code> such that running <code>Test.main</code> produces the following output:</p>
<pre><code>10 A class
20 50 35 60
Welcome C class
Java C class</code></pre>`,
    solutionHtml: `
      <h4>Step 1 — break the expected output into individual print calls</h4>
      <p>Line up each <code>print</code> / <code>println</code> from <code>Test.main</code> with the exact piece of output it must produce:</p>
      <table class="pyq-table">
        <thead><tr><th>#</th><th>Call site</th><th>Must emit</th></tr></thead>
        <tbody>
          <tr><td>1</td><td><code>System.out.print(A.a);</code></td><td><code>10</code></td></tr>
          <tr><td>2</td><td><code>System.out.println(" " + a);</code></td><td><code> A class\\n</code></td></tr>
          <tr><td>3</td><td><code>System.out.print(a.a);</code></td><td><code>20</code></td></tr>
          <tr><td>4</td><td><code>System.out.print(" " + a.m(30));</code></td><td><code> 50</code></td></tr>
          <tr><td>5</td><td><code>System.out.print(" " + a.m(15));</code></td><td><code> 35</code></td></tr>
          <tr><td>6</td><td><code>System.out.println(" " + b.m(40));</code></td><td><code> 60\\n</code></td></tr>
          <tr><td>7</td><td><code>System.out.println(c.m("Welcome"));</code></td><td><code>Welcome C class\\n</code></td></tr>
          <tr><td>8</td><td><code>System.out.println(c.m("Java"));</code></td><td><code>Java C class\\n</code></td></tr>
        </tbody>
      </table>
      <p>Concatenating: <code>10</code> + <code> A class\\n</code> + <code>20</code> + <code> 50</code> + <code> 35</code> + <code> 60\\n</code> + <code>Welcome C class\\n</code> + <code>Java C class\\n</code> — which is exactly the required block.</p>

      <h4>Step 2 — derive what class A must contain</h4>
      <ol>
        <li><strong><code>A.a</code> must be <code>10</code> before any instance is created.</strong> So <code>A</code> has a <code>static int a = 10;</code>.</li>
        <li><strong><code>new A(20)</code> then makes <code>a.a</code> read as <code>20</code>.</strong> You cannot declare both <code>static int a</code> and an instance <code>int a</code> in the same class (two fields with the same name is a compile error, regardless of <code>static</code>-ness). So the constructor must <em>mutate</em> the static <code>a</code>: <code>A(int x) { a = x; }</code> sets <code>A.a = 20</code>. Both <code>A.a</code> and <code>anyInstance.a</code> now read as <code>20</code>.</li>
        <li><strong><code>" " + a</code> must print <code> A class</code></strong>, so <code>a.toString()</code> returns <code>"A class"</code>.</li>
        <li><strong><code>a.m(30) = 50</code>, <code>a.m(15) = 35</code>, <code>b.m(40) = 60</code></strong>. After step 2 the static <code>a</code> = 20, and <code>20+30 = 50</code>, <code>20+15 = 35</code>, <code>20+40 = 60</code>. So <code>m(int i)</code> returns <code>a + i</code>.</li>
        <li><strong><code>B b = a;</code></strong> compiles only if class <code>A</code> implements interface <code>B</code>. So <code>class A implements B</code>, and the method satisfies the contract <code>int m(int i)</code>.</li>
        <li><strong><code>A.C c = a.new C();</code></strong> needs <code>A</code> to declare a <em>non-static inner class</em> <code>C</code>, so it is referenced as <code>A.C</code> and instantiated with the enclosing-instance syntax <code>a.new C()</code>. Note <code>a.new C()</code> is mandatory for a non-static inner class — plain <code>new A.C()</code> wouldn't compile.</li>
        <li><strong><code>c.m("Welcome")</code> must return <code>"Welcome C class"</code>; <code>c.m("Java")</code> must return <code>"Java C class"</code>.</strong> So <code>C</code> has <code>String m(String s) { return s + " C class"; }</code>.</li>
      </ol>
      <p>Note that <code>C.m(String)</code> and <code>A.m(int)</code> live on different classes and take different parameter types, so there is no signature clash.</p>

      <h4>Step 3 — the class</h4>
<pre><code>class A implements B {
    static int a = 10;                  // A.a starts at 10

    public A(int x) {
        a = x;                          // new A(20) ⇒ A.a becomes 20
    }

    @Override
    public int m(int i) {               // interface B's contract
        return a + i;
    }

    @Override
    public String toString() {
        return "A class";               // println(" " + a) prints " A class"
    }

    class C {                           // non-static inner class — A.C
        String m(String s) {
            return s + " C class";
        }
    }
}</code></pre>

      <h4>Step 4 — verification trace</h4>
      <table class="pyq-table">
        <thead><tr><th>Line</th><th>State after line</th><th>Emitted</th></tr></thead>
        <tbody>
          <tr><td><code>print(A.a)</code></td><td>A.a = 10 (static init)</td><td><code>10</code></td></tr>
          <tr><td><code>A a = new A(20)</code></td><td>A.a = 20 (ctor assigned)</td><td>—</td></tr>
          <tr><td><code>println(" " + a)</code></td><td>calls <code>a.toString()</code> → <code>"A class"</code></td><td><code> A class\\n</code></td></tr>
          <tr><td><code>print(a.a)</code></td><td>static <code>a</code> accessed via instance = 20</td><td><code>20</code></td></tr>
          <tr><td><code>print(" " + a.m(30))</code></td><td>20 + 30 = 50</td><td><code> 50</code></td></tr>
          <tr><td><code>print(" " + a.m(15))</code></td><td>20 + 15 = 35</td><td><code> 35</code></td></tr>
          <tr><td><code>B b = a</code></td><td>A implements B ⇒ legal</td><td>—</td></tr>
          <tr><td><code>println(" " + b.m(40))</code></td><td>dynamic dispatch → A.m(40) = 60</td><td><code> 60\\n</code></td></tr>
          <tr><td><code>A.C c = a.new C()</code></td><td>Inner-class instance bound to a</td><td>—</td></tr>
          <tr><td><code>println(c.m("Welcome"))</code></td><td>returns "Welcome C class"</td><td><code>Welcome C class\\n</code></td></tr>
          <tr><td><code>println(c.m("Java"))</code></td><td>returns "Java C class"</td><td><code>Java C class\\n</code></td></tr>
        </tbody>
      </table>

      <p>Concatenated stdout:</p>
<pre><code>10 A class
20 50 35 60
Welcome C class
Java C class</code></pre>
      <p>Matches the required output exactly. ✓</p>

      <h4>Why the pieces had to be this way</h4>
      <ul>
        <li><strong>Why static <code>a</code> and not instance <code>a</code>:</strong> <code>A.a</code> requires a <em>static</em> field. Instance <code>a</code> with the same name in the same class is a duplicate declaration — compile error.</li>
        <li><strong>Why the constructor mutates the static:</strong> This is the only way to keep <code>a.a</code> reading as 20 while <code>A.a</code> also reads as 20 (because instance-qualified access to a static field resolves to the same static).</li>
        <li><strong>Why <code>class C</code> is not <code>static</code>:</strong> <code>a.new C()</code> is the instantiation syntax for a <em>non-static</em> inner class, which requires an enclosing <code>A</code> instance. <code>new A.C()</code> would work only if <code>C</code> were <code>static</code>, and the given <code>Test</code> uses the <code>a.new C()</code> form, which you are not allowed to change.</li>
        <li><strong>Why <code>implements B</code>:</strong> <code>B b = a;</code> requires <code>A</code> to be assignable to <code>B</code>. A class-to-interface assignment is legal only if the class implements the interface.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Unusual idiom to note.</strong> Mutating a static field from a constructor is normally a code smell — but the problem's output forces it: <code>A.a</code> must be 10 before the first <code>new</code> and 20 after it, and a name collision with an instance field of the same name is illegal. The constructor that writes to the static is the only shape of class that satisfies both reads.</p>
      <p><strong>Gotcha on inner class syntax.</strong> If <code>Test</code> used <code>A.C c = new A.C();</code> you would have to declare <code>C</code> as <code>static</code>. Because <code>Test</code> uses <code>a.new C()</code>, <code>C</code> must be non-static. Read the <code>Test</code> side carefully before deciding the modifier on <code>C</code>.</p>`,
  },

  ],
};

/* =============================================================
   PYQ — Final Exam, Session 2021-22 (held Jun 2023)
   Course: CSE 06132133 — Object Oriented Programming Language
   Total: 100 marks · 3 hours
   Source: PYQ/21/Screenshot*.png (4 pages)
   ============================================================= */

window.PYQ = {
  id:    "21",
  year:  "2023",
  label: "Final Exam · Session 2021-22",
  course:"CSE 06132133 — Object Oriented Programming Language · SUST",
  marks: 100,
  durationHours: 3,
  sources: [
    { kind: "image", src: "21/Screenshot 2026-04-22 154401.png", label: "Page 1" },
    { kind: "image", src: "21/Screenshot 2026-04-22 154409.png", label: "Page 2" },
    { kind: "image", src: "21/Screenshot 2026-04-22 154434.png", label: "Page 3" },
    { kind: "image", src: "21/Screenshot 2026-04-22 154440.png", label: "Page 4" },
  ],
  questions: [

  /* ===================================================================
     GROUP A
     =================================================================== */

  /* ---------------- Q1 ---------------- */
  { n: "1", marks: 10, topic: "Short answers — five from eight",
    questionHtml: `
      <p><strong>Answer any FIVE (5×2 = 10)</strong></p>
      <ol type="a">
        <li>Can we overload the <code>main()</code> method? Explain.</li>
        <li>What gives Java the Platform Independence property?</li>
        <li>Are these valid Java identifiers: i) <code>finally</code>, ii) <code>$50</code>, iii) <code>n-value</code>, iv) <code>data%20</code>?</li>
        <li>Is it possible to create a private constructor or inherit a constructor?</li>
        <li>How can we prevent a class from being inherited or a method from being overridden?</li>
        <li>Write a SAM as a target for the lambda expression: <code>n -&gt; n*2.0</code>.</li>
        <li>Write down the two restrictions that apply to enumerations.</li>
        <li>Are <code>ArrayIndexOutOfBoundsException</code> and <code>ClassNotFoundException</code> checked or unchecked exceptions?</li>
      </ol>`,
    solutionHtml: `
      <p><strong>a) Overloading <code>main</code>.</strong> Yes — <code>main</code> is just a method, so any number of overloads (different parameter lists) are legal. But the JVM only invokes the canonical signature <code>public static void main(String[] args)</code> as entry point; all other overloads must be called by you. Example:</p>
<pre><code>public static void main(String[] args) { main(42); }
public static void main(int x) { System.out.println(x); }</code></pre>

      <p><strong>b) Platform independence.</strong> The Java compiler (<code>javac</code>) emits <em>bytecode</em> — an architecture-neutral intermediate representation — into <code>.class</code> files. Each target platform ships its own JVM that reads the same bytecode. So the <em>same</em> <code>.class</code> runs on any OS/CPU that has a JVM. Tagline: <em>"Write Once, Run Anywhere."</em></p>

      <p><strong>c) Identifiers</strong></p>
      <ul>
        <li>i) <code>finally</code> — <strong>Invalid</strong>. Reserved keyword.</li>
        <li>ii) <code>$50</code> — <strong>Valid</strong>. Java identifiers may start with <code>$</code>.</li>
        <li>iii) <code>n-value</code> — <strong>Invalid</strong>. Hyphen is the subtraction operator, not an identifier character.</li>
        <li>iv) <code>data%20</code> — <strong>Invalid</strong>. <code>%</code> is the remainder operator.</li>
      </ul>

      <p><strong>d) Private constructors &amp; constructor inheritance.</strong></p>
      <ul>
        <li><em>Private constructor:</em> <strong>yes</strong> — used for singletons, utility classes, factory-only creation (e.g., <code>new Foo()</code> blocked, only <code>Foo.of()</code> works).</li>
        <li><em>Inheriting a constructor:</em> <strong>no</strong> — constructors are not inherited. A subclass must declare its own and call <code>super(...)</code> (implicitly or explicitly).</li>
      </ul>

      <p><strong>e) Prevent inheritance / override.</strong></p>
      <ul>
        <li>Declare the <strong>class</strong> <code>final</code> → no subclass can extend it (e.g., <code>String</code>).</li>
        <li>Declare a <strong>method</strong> <code>final</code> → no subclass can override it.</li>
        <li>Bonus: <code>private</code> methods and <code>static</code> methods also can't be overridden (they're hidden, not dispatched).</li>
      </ul>

      <p><strong>f) SAM for <code>n -&gt; n*2.0</code>.</strong> The lambda takes one number and returns a <code>double</code>. A Single-Abstract-Method interface:</p>
<pre><code>@FunctionalInterface
interface Doubler {
    double apply(int n);
}
Doubler d = n -&gt; n * 2.0;
System.out.println(d.apply(5));   // 10.0</code></pre>
      <p>Built-in alternatives: <code>java.util.function.IntToDoubleFunction</code>, or <code>Function&lt;Integer,Double&gt;</code>.</p>

      <p><strong>g) Two restrictions on enumerations.</strong></p>
      <ol>
        <li>An enum <strong>cannot <code>extend</code></strong> another class — it implicitly extends <code>java.lang.Enum</code>.</li>
        <li>An enum <strong>cannot be instantiated</strong> with <code>new</code> — its constants are the only permitted instances.</li>
      </ol>

      <p><strong>h) Checked vs unchecked.</strong></p>
      <ul>
        <li><code>ArrayIndexOutOfBoundsException</code> — <strong>unchecked</strong> (extends <code>IndexOutOfBoundsException</code> → <code>RuntimeException</code>).</li>
        <li><code>ClassNotFoundException</code> — <strong>checked</strong> (extends <code>ReflectiveOperationException</code> → <code>Exception</code>, not RuntimeException). Must be caught or declared.</li>
      </ul>`,
  },

  /* ---------------- Q2 ---------------- */
  { n: "2", marks: 20, topic: "Four from six — operators, overloading, erasure, JDK/JRE/JVM, enums, annotations",
    questionHtml: `
      <p><strong>Answer any FOUR (4×5 = 20)</strong></p>

      <h4>(a) OpExam — fill in the operators</h4>
<pre><code>01. public class OpExam {
02.     public static void main(String[] args) {
03.         int a = 125, b = 76, c = 31;
04.         a = --b ▢ 70 + c++ ▢ 3;
05.         System.out.println(a + " " + b + " " + c);
06.         a = 41; b = 9;
07.         System.out.println(a + " " + b + " " + "=" + (a ▢ b));
08.         byte i = 10; a = i ▢ 3;
09.         System.out.println(i + " 3 = " + a);
10.         System.out.println(" " + a + " = " + ▢a);
11.     }
12. }</code></pre>
      <p>Fill the <code>▢</code> with suitable operators so the output is (only write the statements with line numbers that are affected, not the full program):</p>
      <div class="pyq-output">98 75 32
41 9 = 9
10 3 = 80
 80 = -81</div>

      <h4>(b) Method overloading with type promotion</h4>
      <p>What is meant by method overloading with type promotion? Show with a code snippet.</p>

      <h4>(c) Erasure</h4>
      <p>What is <em>Erasure</em>? Explain the four restrictions when using generics.</p>

      <h4>(d) JDK vs JRE vs JVM</h4>
      <p>Explain the function and distinguish between JDK, JRE, and JVM.</p>

      <h4>(e) EnumExam — write enum <code>E</code></h4>
<pre><code>01. public class EnumExam {
02.     public static void main(String[] args) {
03.         for(E a : E.values()) System.out.println("Position: " + a.ordinal()
04.             + ", Name: " + a + ", Value: " + a.m() + " Value2: " + a.m2());
05.     }
06. }</code></pre>
      <p>Write an enum <code>E</code> such that the output is:</p>
      <div class="pyq-output">Position: 0, Name: A, Value: 20 Value2: AAA
Position: 1, Name: B, Value: 10 Value2: BBB
Position: 2, Name: C, Value: 20 Value2: KKK
Position: 3, Name: D, Value: 70 Value2: MMM
Position: 4, Name: E, Value: 30 Value2: XXX
Position: 5, Name: F, Value: 5 Value2: FFF</div>

      <h4>(f) AnnotationExam — write <code>Meta</code> with annotations</h4>
<pre><code>01. class AnnotationExam {
02.     public static void main(String[] args) { Meta ob = new Meta();
03.         try { Annotation[] annos = ob.getClass().getAnnotations();
04.             System.out.println("All annotations for Meta:");
05.             for(Annotation a : annos) System.out.println(a);
06.             annos = ob.getClass().getMethod("m").getAnnotations();
07.             System.out.println("All annotations for m:");
08.             for(Annotation a : annos) System.out.println(a);
09.         } catch(NoSuchMethodException exc) {
10.             System.out.println("Method Not Found."); }
11.     }
12. }</code></pre>
      <p>Write class <code>Meta</code> with its method <code>m</code> and all annotations so the output is:</p>
      <div class="pyq-output">All annotations for Meta:
@What(description="An annotation test class")
@MyAnno(str="Meta", val=50)
All annotations for m:
@What(description="An annotation test method")
@MyAnno(str="Method M", val=25)</div>`,
    solutionHtml: `
      <p><strong>(a) Operators</strong></p>
      <p>Only lines 04, 07, 08, 10 need operators filled in. Only those lines go on the answer script:</p>
      <ul>
        <li><strong>Line 04</strong> — <code>a = --b <strong>%</strong> 70 + c++ <strong>*</strong> 3;</code>
          <ul>
            <li><code>--b</code> pre-decrements: <code>b</code> goes 76 → 75, expression uses 75.</li>
            <li><code>75 % 70</code> = 5.</li>
            <li><code>c++</code> uses 31 (post-increment); c becomes 32.</li>
            <li><code>*</code> has higher precedence than <code>+</code>, so <code>c++ * 3</code> = <code>31 * 3</code> = 93 binds first.</li>
            <li>Final: <code>5 + 93</code> = <strong>98</strong>. <code>a = 98, b = 75, c = 32</code> → prints <code>"98 75 32"</code> ✓</li>
          </ul>
        </li>
        <li><strong>Line 07</strong> — <code>(a <strong>&amp;</strong> b)</code>: <code>41 = 0b101001</code>, <code>9 = 0b001001</code>, AND = <code>0b001001 = 9</code> → prints <code>"41 9 = 9"</code> ✓</li>
        <li><strong>Line 08</strong> — <code>a = i <strong>&lt;&lt;</strong> 3</code>: <code>10 &lt;&lt; 3 = 10 * 2³ = 80</code> → prints <code>"10 3 = 80"</code> ✓</li>
        <li><strong>Line 10</strong> — <code>▢a</code> where <code>a = 80</code> must give <code>-81</code>. <code>~80 = -(80+1) = -81</code> (two's complement identity: <code>~x = -x - 1</code>). So <code>▢</code> = <strong><code>~</code></strong> → prints <code>" 80 = -81"</code> ✓</li>
      </ul>

      <p><strong>(b) Overloading with type promotion.</strong> When no overload exactly matches the argument types, Java widens primitives (type promotion) to find a compatible one. Example:</p>
<pre><code>class PromoDemo {
    static void f(int x)    { System.out.println("int");    }
    static void f(double x) { System.out.println("double"); }
    public static void main(String[] a) {
        byte b = 5;
        f(b);        // no f(byte) — promotes byte → int, calls f(int)
        float fv = 1f;
        f(fv);       // no f(float) — promotes float → double, calls f(double)
    }
}</code></pre>
      <p>Promotion order: <code>byte/short/char → int → long → float → double</code>. Compiler picks the <em>most specific</em> matching overload.</p>

      <p><strong>(c) Erasure.</strong> Generics are a compile-time feature. After type-checking, the compiler <em>erases</em> type parameters: unbounded <code>T</code> becomes <code>Object</code>; bounded <code>T extends Number</code> becomes <code>Number</code>. Casts are inserted where needed. Result: at runtime, <code>List&lt;String&gt;</code> and <code>List&lt;Integer&gt;</code> have the same <code>Class</code>.</p>
      <p><strong>Four restrictions caused by erasure:</strong></p>
      <ol>
        <li><strong>No primitives as type arguments</strong> — must use wrappers (<code>List&lt;Integer&gt;</code>, not <code>List&lt;int&gt;</code>).</li>
        <li><strong>Cannot create an instance of a type parameter</strong> — <code>new T()</code> is illegal (erased type, no constructor known).</li>
        <li><strong>Static members cannot use the class's type parameter</strong> — <code>static T field;</code> illegal. Statics are class-level, but <code>T</code> is instance-level.</li>
        <li><strong>No generic arrays</strong> — <code>new T[10]</code> and <code>new List&lt;String&gt;[10]</code> are illegal (array covariance + erasure = unsafe).</li>
      </ol>
      <p>Bonus: can't throw/catch a generic exception type, and <code>instanceof T</code> is rejected.</p>

      <p><strong>(d) JDK / JRE / JVM.</strong></p>
      <ul>
        <li><strong>JVM</strong> (Java Virtual Machine): the runtime engine that loads <code>.class</code> files, verifies bytecode, JIT-compiles and executes it. Platform-specific. Ships inside the JRE.</li>
        <li><strong>JRE</strong> (Java Runtime Environment): JVM + core class libraries + supporting files. Enough to <em>run</em> Java programs; not enough to <em>compile</em> them.</li>
        <li><strong>JDK</strong> (Java Development Kit): JRE + dev tools (<code>javac</code>, <code>javadoc</code>, <code>jdb</code>, <code>jar</code>, …). Needed to compile and run.</li>
      </ul>
      <p>Containment: <code>JDK ⊃ JRE ⊃ JVM</code>. Since Java 11, the standalone JRE is no longer shipped separately — the JDK itself is the minimum runtime too.</p>

      <p><strong>(e) Enum <code>E</code>.</strong> The per-constant <code>m()</code> and <code>m2()</code> values differ arbitrarily, so use <strong>constant-specific class bodies</strong> with an abstract method pair:</p>
<pre><code>public enum E {
    A { public int m() { return 20; } public String m2() { return "AAA"; } },
    B { public int m() { return 10; } public String m2() { return "BBB"; } },
    C { public int m() { return 20; } public String m2() { return "KKK"; } },
    D { public int m() { return 70; } public String m2() { return "MMM"; } },
    E { public int m() { return 30; } public String m2() { return "XXX"; } },
    F { public int m() { return  5; } public String m2() { return "FFF"; } };

    public abstract int m();
    public abstract String m2();
}</code></pre>
      <p><em>Note:</em> having a constant literally named <code>E</code> inside enum <code>E</code> is legal — <code>E.E</code> is unambiguous.</p>

      <p><strong>(f) <code>Meta</code> class with annotations.</strong> Two annotation types are needed — <code>What</code> (one String element <code>description</code>) and <code>MyAnno</code> (String <code>str</code> + int <code>val</code>). Both need <code>RUNTIME</code> retention so reflection can see them.</p>
<pre><code>import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@interface What   { String description(); }

@Retention(RetentionPolicy.RUNTIME)
@interface MyAnno { String str(); int val(); }

@What(description = "An annotation test class")
@MyAnno(str = "Meta", val = 50)
class Meta {
    @What(description = "An annotation test method")
    @MyAnno(str = "Method M", val = 25)
    public void m() { }
}</code></pre>
      <p>Also add <code>import java.lang.annotation.Annotation;</code> at the top of <code>AnnotationExam</code> — it uses the unqualified <code>Annotation</code> type.</p>`,
    explanationHtml: `
      <p><strong>Traps to watch</strong></p>
      <ul>
        <li><strong>(a)</strong> The trick on line 04 is the <code>--b</code>: students miss that <code>b</code> is pre-decremented and stays at 75, which is what line 05 prints. The op pair is <code>%</code> and <code>*</code> — not additive — because 75 % 70 = 5 is the only small number that combines with <code>31 * 3 = 93</code> to give 98.</li>
        <li><strong>(c)</strong> Every one of the four restrictions is a direct consequence of <em>erasure</em>, not a separate rule. If a student can't connect the two, they haven't learned generics.</li>
        <li><strong>(e)</strong> If you wrote a single pair of fields (<code>int value; String value2;</code>) and filled them via the enum constructor, the output still works — but it's more boilerplate than constant-specific bodies and loses the "per-constant behavior can differ arbitrarily" idiom.</li>
        <li><strong>(f)</strong> If you forget <code>@Retention(RUNTIME)</code>, <code>getAnnotations()</code> returns an empty array and the program prints only the two headers with no annotations underneath. This is the single most common mistake on this question type.</li>
        <li>Annotation declaration order matters for the printed order — put <code>@What</code> above <code>@MyAnno</code> to match the expected first/second lines.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, Annotations</a> and <a href="../lectures/lecture.html?n=14">Chapter 14 — Generics</a>.</p>`,
  },

  /* ---------------- Q3a ---------------- */
  { n: "3a", marks: 10, topic: "Animal class — write it so MainApp prints the given 7 lines",
    questionHtml: `
<pre><code>01. interface Action { public String move(); }
02. class Fish extends Animal {
03.     public Fish(double weight, String movementType)
04.     { super(weight, movementType); }
05.     public double getPrice(double pricePerKg)
06.     { return getWeight()*pricePerKg; }
07. }
08. class MainApp { static int line = 0;
09.     static void p(String msg) { System.out.println(line++ +": "+ msg); }
10.     public static void main(String[] args) {
11.         Fish shark = new Fish(350.0, "Swimming"); p(shark.eat("Tuna"));
12.         p(shark.sleep(120)); p(""+shark.getPrice(200));
13.         Action action = shark; p(action.move());
14.         Animal lion = new Fish(250.0, "Running"); p(lion.eat("Deer"));
15.         p(lion.sleep(240)); action = lion; p(action.move());
16.     }
17. }</code></pre>
      <p>Write a class <code>Animal</code> (<strong>only private instance variables</strong>) so running <code>MainApp</code> produces:</p>
      <div class="pyq-output">0: Eating Tuna...
1: Sleeping for 120 min...
2: 70000.0
3: Swimming
4: Eating Deer...
5: Sleeping for 240 min...
6: Running</div>`,
    solutionHtml: `
<pre><code>class Animal implements Action {
    private double weight;
    private String movementType;

    public Animal(double weight, String movementType) {
        this.weight = weight;
        this.movementType = movementType;
    }

    public String eat(String food)   { return "Eating " + food + "..."; }
    public String sleep(int min)     { return "Sleeping for " + min + " min..."; }
    public double getWeight()        { return weight; }

    @Override
    public String move()             { return movementType; }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Five constraints decoded from the skeleton:</strong></p>
      <ol>
        <li><strong>Constructor</strong>: Fish does <code>super(weight, movementType)</code> → Animal needs <code>Animal(double, String)</code>.</li>
        <li><strong>Implements <code>Action</code></strong>: Line 13 does <code>Action action = shark;</code>. Cleanest path — Animal implements Action, Fish inherits the contract. Putting <code>implements Action</code> on Fish alone would break line 15, where <code>action = lion</code> (lion is Animal) — Animal itself wouldn't satisfy Action.</li>
        <li><strong><code>move()</code></strong> returns the stored <code>movementType</code> — that's how shark prints "Swimming" and lion prints "Running".</li>
        <li><strong><code>getWeight()</code> public</strong>: Fish.getPrice() calls it on <code>this</code>, so it must be accessible from a subclass — <code>public</code> (or at minimum <code>protected</code>) works. <em>Spec forbids non-private fields</em>, so the getter is the only path out.</li>
        <li><strong>Exact string formats</strong>: <code>"Eating " + food + "..."</code> (three dots) and <code>"Sleeping for " + min + " min..."</code>. The <code>N: </code> prefix comes from <code>MainApp.p()</code>, not from Animal.</li>
      </ol>

      <p><strong>Verification — trace every line:</strong></p>
      <ul>
        <li>Line 11 → <code>shark.eat("Tuna")</code> = <code>"Eating Tuna..."</code> → printed as <code>0: Eating Tuna...</code> ✓</li>
        <li>Line 12a → <code>shark.sleep(120)</code> = <code>"Sleeping for 120 min..."</code> → <code>1: Sleeping for 120 min...</code> ✓</li>
        <li>Line 12b → <code>""+shark.getPrice(200)</code> = <code>""+(350.0*200)</code> = <code>"70000.0"</code> → <code>2: 70000.0</code> ✓</li>
        <li>Line 13 → <code>action.move()</code> on shark = <code>"Swimming"</code> → <code>3: Swimming</code> ✓</li>
        <li>Line 14 → <code>Animal lion = new Fish(250.0, "Running")</code> — lion's declared type is Animal, runtime object is Fish (polymorphism; Fish.move() is inherited from Animal). <code>lion.eat("Deer")</code> = <code>"Eating Deer..."</code> → <code>4: Eating Deer...</code> ✓</li>
        <li>Line 15a → <code>lion.sleep(240)</code> = <code>"Sleeping for 240 min..."</code> → <code>5: ...</code> ✓</li>
        <li>Line 15b → reassign <code>action = lion</code>, then <code>action.move()</code> = <code>"Running"</code> → <code>6: Running</code> ✓</li>
      </ul>

      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  /* ---------------- Q3b ---------------- */
  { n: "3b", marks: 10, topic: "InheritExam — compile check + trace",
    questionHtml: `
<pre><code>01. abstract class P {     int p = 70;
02.    P(int p) {           this.p = p;
03.       System.out.println("Const: P ="+p); }
04.    void pm() { System.out.println("PM : "+p); }
05.    abstract void d();
06. }
07. class Q extends P {     int q = 60;
08.    Q(int p, int q) { super(p); this.q = q;
09.       System.out.println("Const: Q ="+q++); }
10.    void d() { p++; System.out.println("QD : "+p); }
11.    class R extends P {  int p = 50;
12.       R(int p, int r) { super(p);
13.          System.out.println("Const: R ="+q); }
14.       void d() { p--; System.out.println("RD : "+p); }
15. }}
16.
17. class InheritExam {
18.    public static void main(String args[]) {
19.       Q q = new Q(11,22); q.p = 300; q.d();
20.       Q.R r = q.new R(30,10); r.pm(); r.d();
21.       P p = r; p.pm(); p.p = 200; r.d();
22.    }
23. }</code></pre>
      <p>Any compilation error? If yes — fix it with the line number (no adding/deleting lines). Then write the output. If no error, just the output.</p>`,
    solutionHtml: `
      <p><strong>No compilation errors.</strong> Legal points to notice:</p>
      <ul>
        <li>Abstract class <code>P</code> can have a constructor — it just can't be instantiated directly.</li>
        <li><code>R</code> is a non-static inner class of <code>Q</code> and also extends <code>P</code> — perfectly allowed. <code>q.new R(...)</code> is the correct syntax for an inner-class instance bound to outer instance <code>q</code>.</li>
        <li>Line 13's unqualified <code>q</code> inside R resolves to the enclosing <code>Q</code> instance's field <code>q</code> (legal because R is non-static).</li>
        <li>Each concrete subclass supplies <code>d()</code> — abstract contract satisfied.</li>
      </ul>

      <p><strong>Output:</strong></p>
      <div class="pyq-output">Const: P =11
Const: Q =22
QD : 301
Const: P =30
Const: R =22
PM : 30
RD : 49
PM : 30
RD : 48</div>`,
    explanationHtml: `
      <p><strong>Trace — line 19: <code>Q q = new Q(11, 22)</code></strong></p>
      <ol>
        <li><code>super(11)</code> → <code>P(11)</code>:
          <ul>
            <li>P's instance init runs — <code>q.p</code> (P's field) = 70.</li>
            <li><code>this.p = p</code> (parameter 11) → q's P.p = 11.</li>
            <li>println uses parameter <code>p</code> (not <code>this.p</code>) — still 11 either way. Prints <strong>"Const: P =11"</strong>.</li>
          </ul>
        </li>
        <li>Back in Q: instance init — q's Q.q = 60. Constructor body: <code>this.q = q</code> (param 22) → q.q = 22.</li>
        <li>println uses <em>parameter</em> <code>q</code> with post-increment: prints 22, local param → 23 (field <code>this.q</code> stays 22). Prints <strong>"Const: Q =22"</strong>.</li>
      </ol>

      <p><strong>Line 19 cont. — <code>q.p = 300; q.d();</code></strong></p>
      <ul>
        <li><code>q.p = 300</code> sets P's field on q (Q doesn't shadow <code>p</code>).</li>
        <li><code>q.d()</code> → Q.d(): <code>p++</code> → 300→301. Prints <strong>"QD : 301"</strong>.</li>
      </ul>

      <p><strong>Line 20 — <code>Q.R r = q.new R(30, 10)</code></strong></p>
      <ol>
        <li><code>super(30)</code> → <code>P(30)</code>:
          <ul>
            <li>P init — r's P.p = 70.</li>
            <li><code>this.p = 30</code> → r's P.p = 30.</li>
            <li>Prints <strong>"Const: P =30"</strong>.</li>
          </ul>
        </li>
        <li>R's init — r's <strong>R.p = 50</strong> (R shadows P's <code>p</code> field). R has no <code>q</code>.</li>
        <li>R's body: println uses unqualified <code>q</code> — resolves to enclosing <code>Q</code> instance's q field = <strong>22</strong>. Prints <strong>"Const: R =22"</strong>.</li>
      </ol>

      <p><strong>Line 20 cont. — <code>r.pm(); r.d();</code></strong></p>
      <ul>
        <li><code>r.pm()</code> runs P.pm(): <code>p</code> is P's field (non-overridden by methods), = 30 in r. Prints <strong>"PM : 30"</strong>.</li>
        <li><code>r.d()</code> runs R.d(): <code>p--</code> hits <strong>R's own p</strong> (due to shadow): 50→49. Prints <strong>"RD : 49"</strong>.</li>
      </ul>

      <p><strong>Line 21 — <code>P p = r; p.pm(); p.p = 200; r.d();</code></strong></p>
      <ul>
        <li><code>p.pm()</code> on r → P's field p = 30 (unchanged since constructor). Prints <strong>"PM : 30"</strong>.</li>
        <li><code>p.p = 200</code> — <strong>field access is by declared type</strong> (reference type P). Sets P's field to 200 (touches P.p, <em>not</em> R.p).</li>
        <li><code>r.d()</code> runs R.d(): R's p still 49, decrements → 48. P.p = 200 was not used. Prints <strong>"RD : 48"</strong>.</li>
      </ul>

      <p><strong>Four traps this question hides</strong></p>
      <ol>
        <li><strong>Parameter shadows field</strong> on line 09 — <code>q++</code> mutates the parameter, leaving <code>this.q</code> at 22.</li>
        <li><strong>Field shadowing</strong> — R declares its own <code>p</code>. Inside R, unqualified <code>p</code> is R.p; inherited <code>P.p</code> is separate and still reachable via <code>super.p</code>.</li>
        <li><strong>Fields are not polymorphic</strong> — <code>p.p = 200</code> on a P-typed reference sets P's field, ignoring R's shadow.</li>
        <li><strong>Inner-class access to enclosing instance</strong> — unqualified <code>q</code> in R resolves to <code>Q.this.q</code>, not a local.</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=8">Chapter 8 — Inheritance</a> and <a href="../lectures/lecture.html?n=7">Chapter 7 — Methods &amp; Classes</a>.</p>`,
  },

  /* ---------------- Q3c ---------------- */
  { n: "3c", marks: 10, topic: "ExceptionExam — trace outputs for five argument counts",
    questionHtml: `
<pre><code>01. class ExceptionExam {
02.    public static void m() {
03.       class A extends NullPointerException
04.          { A() { super("NewExc"); } }
05.       throw new A();
06.    }
07.    public static void m(int e) {
08.       try { System.out.println("e = " + e); return; }
09.       finally { System.out.println("not-reachable!"); }
10.    }
11.    public static void main(String exc[]) { int e = exc.length;
12.       System.out.println("Total Exceptions: " + e);
13.       if (e == 0) e = 10 / e;
14.       try { if (e == 1) e = e / (e - e);
15.          try { if (e == 2) { int a[] = {1}; a[1] = 99;
16.             } else if (e == 3) m(); else m(e);
17.          } catch (ArrayIndexOutOfBoundsException ex) {
18.             System.out.println("Divide by 0");
19.          } finally { System.out.println("Un-reachable code"); }
20.       } catch (ArithmeticException ex) {
21.             System.out.println("Array index out-of-bounds");
22.       } catch (Exception ex) { System.out.println("Exception:"+ex);
23.       } finally { System.out.println("Program Completed"); }
24.       System.out.println("Exam Ended");
25.    }
26. }</code></pre>
      <p>Write the output for each command:</p>
      <p>i) <code>java ExceptionExam</code><br/>
         ii) <code>java ExceptionExam a1</code><br/>
         iii) <code>java ExceptionExam a1 a2</code><br/>
         iv) <code>java ExceptionExam a1 a2 a3</code><br/>
         v) <code>java ExceptionExam a1 a2 a3 a4</code></p>`,
    solutionHtml: `
      <p><strong>i) <code>java ExceptionExam</code> — e = 0</strong></p>
      <div class="pyq-output">Total Exceptions: 0
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at ExceptionExam.main(ExceptionExam.java:13)</div>
      <p><em>Why:</em> <code>10 / 0</code> at line 13 is <strong>before</strong> the outer try starts. Uncaught — neither inner nor outer <code>finally</code> runs; <code>"Exam Ended"</code> never prints.</p>

      <p><strong>ii) <code>java ExceptionExam a1</code> — e = 1</strong></p>
      <div class="pyq-output">Total Exceptions: 1
Array index out-of-bounds
Program Completed
Exam Ended</div>
      <p><em>Why:</em> <code>e / (e - e)</code> = 1/0 throws <code>ArithmeticException</code> <strong>before</strong> the inner try opens. Inner finally does <em>not</em> run. Outer <code>catch(ArithmeticException)</code> catches (note the intentionally misleading message "Array index out-of-bounds"). Outer finally runs.</p>

      <p><strong>iii) <code>java ExceptionExam a1 a2</code> — e = 2</strong></p>
      <div class="pyq-output">Total Exceptions: 2
Divide by 0
Un-reachable code
Program Completed
Exam Ended</div>
      <p><em>Why:</em> <code>a[1] = 99</code> on a length-1 array throws <code>ArrayIndexOutOfBoundsException</code>. Inner catch prints <code>"Divide by 0"</code> (again misleadingly labeled). Inner finally, outer finally, final print — all run.</p>

      <p><strong>iv) <code>java ExceptionExam a1 a2 a3</code> — e = 3</strong></p>
      <div class="pyq-output">Total Exceptions: 3
Un-reachable code
Exception:ExceptionExam$1A: NewExc
Program Completed
Exam Ended</div>
      <p><em>Why:</em> <code>m()</code> throws a local-class <code>A</code> extending <code>NullPointerException</code> (a <code>RuntimeException</code>). Inner <code>catch(ArrayIndexOutOfBoundsException)</code> — no match. Inner finally still runs → "Un-reachable code". A propagates: outer <code>catch(ArithmeticException)</code> — no; outer <code>catch(Exception)</code> — matches. <code>Throwable.toString()</code> = <em>fully-qualified class name</em> + <code>": "</code> + message. The local class compiles to a synthetic name like <code>ExceptionExam$1A</code> (exact digit depends on compiler).</p>

      <p><strong>v) <code>java ExceptionExam a1 a2 a3 a4</code> — e = 4</strong></p>
      <div class="pyq-output">Total Exceptions: 4
e = 4
not-reachable!
Un-reachable code
Program Completed
Exam Ended</div>
      <p><em>Why:</em> Falls to the <code>else</code> — calls <code>m(e)</code> (the <code>int</code> overload). Inside <code>m(int)</code>: prints "e = 4", queues <code>return</code>, but <code>finally</code> still runs first → "not-reachable!" (name is a red herring). Back in main: no exception — inner finally "Un-reachable code", outer finally "Program Completed", then "Exam Ended".</p>`,
    explanationHtml: `
      <p><strong>Five principles this question tests</strong></p>
      <ol>
        <li><strong>Where the exception originates matters.</strong> Case (i)'s <code>10/0</code> at line 13 is <em>outside</em> the outer try — so no <code>finally</code> in <code>main</code> runs. Compare case (ii) where the ArithmeticException is thrown <em>inside</em> the outer try.</li>
        <li><strong><code>finally</code> always runs</strong> when its <code>try</code> body has begun — even through <code>return</code> (case v) and even as an exception propagates (case iv's inner finally).</li>
        <li><strong>Inner try's finally runs only if that try was entered.</strong> Case (ii) throws <em>before</em> the inner try body, so the inner finally is skipped.</li>
        <li><strong>Catch order = first match wins.</strong> <code>catch(Exception)</code> is last — it only sees what the earlier <code>catch(ArithmeticException)</code> rejects.</li>
        <li><strong>Local classes get synthetic names.</strong> For a class <code>A</code> defined inside method <code>m()</code>, the binary name is typically <code>ExceptionExam$1A</code>. Different compilers may use <code>ExceptionExam$A$1</code> etc. — the pattern, not the exact digit, is what's graded.</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ===================================================================
     GROUP B
     =================================================================== */

  /* ---------------- Q4 ---------------- */
  { n: "4", marks: 10, topic: "Short answers — five from eight",
    questionHtml: `
      <p><strong>Answer any FIVE (5×2 = 10)</strong></p>
      <ol type="a">
        <li>What is Java <em>HotSpot</em> technology?</li>
        <li>What is the purpose of using enumeration in Java?</li>
        <li>How can you prevent a method from being overridden?</li>
        <li>What are bytecode and sandbox?</li>
        <li><code>var myArray = new int[10];</code> — Is this a valid statement in Java?</li>
        <li>How does Java represent negative numbers? Show the encoding/decoding process with numbers between 61 and -61.</li>
        <li>What are the default constructor and unnamed package in Java?</li>
        <li>Where is the location of <code>RetentionPolicy</code> in Java packages? What are the policies available in Java?</li>
      </ol>`,
    solutionHtml: `
      <p><strong>a) HotSpot.</strong> The name of Oracle's JVM implementation. It starts by interpreting bytecode, <em>profiles</em> what's executed most (the "hot spots"), then <strong>Just-In-Time (JIT) compiles</strong> those methods to native code — giving near-C performance for hot paths while keeping cold code small. Also does adaptive deoptimization if assumptions break.</p>

      <p><strong>b) Purpose of enumerations.</strong> A type-safe way to represent a <em>fixed set of named constants</em>. Alternatives (<code>int</code> constants or Strings) lose type safety — any int value compiles. Enums give compile-time checking, work in <code>switch</code>, carry methods and fields, and auto-generate <code>values()</code> / <code>valueOf()</code> / <code>ordinal()</code>.</p>

      <p><strong>c) Preventing override.</strong> Mark the method <code>final</code>. Also blocked automatically: <code>private</code> methods (not visible to subclasses) and <code>static</code> methods (hidden, not dispatched).</p>

      <p><strong>d) Bytecode &amp; sandbox.</strong></p>
      <ul>
        <li><strong>Bytecode</strong> — the architecture-independent instruction set emitted by <code>javac</code> into <code>.class</code> files, executed by any JVM.</li>
        <li><strong>Sandbox</strong> — the JVM's execution environment that restricts what untrusted code (notably old browser applets) could do: no filesystem/network access beyond a whitelist, no arbitrary native calls, bytecode verifier guarantees memory safety. Goal: run code from an untrusted source without compromising the host.</li>
      </ul>

      <p><strong>e) <code>var myArray = new int[10];</code></strong> — <strong>Valid</strong> (Java 10+). Local-variable type inference (<code>var</code>) resolves to <code>int[]</code> because the initializer is an explicit array creation. Restrictions: <code>var</code> works only for local variables, not fields/parameters/return types, and the initializer may not be <code>null</code> or an array-literal without <code>new</code>.</p>

      <p><strong>f) Negative numbers — two's complement.</strong> For an <em>n</em>-bit signed integer, <code>-x = ~x + 1</code>. Steps for <code>-61</code> in 8-bit:</p>
<pre><code>+61  = 0011 1101
invert = 1100 0010     (one's complement)
add 1  = 1100 0011  = -61   (two's complement)</code></pre>
      <p>Decoding: if the top bit is 1, invert all bits and add 1 to get the magnitude. Check: <code>1100 0011</code> → invert <code>0011 1100</code> + 1 = <code>0011 1101</code> = 61. So the byte represents −61. Bonus: adding <code>+61 + (-61)</code> yields <code>1 0000 0000</code> — the carry out is discarded, giving 0 as required.</p>

      <p><strong>g) Default constructor &amp; unnamed package.</strong></p>
      <ul>
        <li><strong>Default constructor</strong> — if a class declares <em>no</em> constructor, the compiler inserts a public no-arg constructor that just calls <code>super()</code>. Goes away as soon as you declare any constructor yourself.</li>
        <li><strong>Unnamed package</strong> — a class without a <code>package</code> statement lives in the "default" / unnamed package. Convenient for tiny throw-away programs, but classes there can't be <code>import</code>ed by named-package code. Production code should always sit in a named package.</li>
      </ul>

      <p><strong>h) <code>RetentionPolicy</code> location.</strong> <code>java.lang.annotation.RetentionPolicy</code> — an <em>enum</em> with three constants:</p>
      <ul>
        <li><code>SOURCE</code> — kept only in source, discarded by the compiler (e.g., <code>@Override</code>, <code>@SuppressWarnings</code>).</li>
        <li><code>CLASS</code> — written into <code>.class</code> but discarded by the classloader. Invisible to reflection. <em>Default.</em></li>
        <li><code>RUNTIME</code> — retained in the class file <em>and</em> available via reflection (<code>getAnnotations()</code>).</li>
      </ul>`,
  },

  /* ---------------- Q5 ---------------- */
  { n: "5", marks: 20, topic: "Four from six — generics, conversions, access, wildcards, threads, producer/consumer",
    questionHtml: `
      <p><strong>Answer any FOUR (4×5 = 20)</strong></p>

      <h4>(a) Advantages of generics over casting; type bounding</h4>
      <p>What are the advantages of using generics over simple type-casting? Show how type bounding is useful in using generics.</p>

      <h4>(b) ConversionExam — find the compilation errors</h4>
<pre><code>01. class ConversionExam {
02.     public static void main (String[] args) {
03.         byte bt = 0;
04.         bt += 1;
05.         bt = bt-1;
06.         boolean bl = false;
07.         bl = (boolean) bt;
08.         float f = 112.53;
09.         f = f+3.2;
10.     }
11. }</code></pre>

      <h4>(c) Access table</h4>
      <p>Summarize in a table how class members are accessed under the same class, subclass, or package vs. a different class/subclass/package.</p>

      <h4>(d) Wildcard argument + fix the program</h4>
<pre><code>01. class A&lt;T extends Number&gt; { T n; A(T o) { n = o; }
02.    boolean isSame(A&lt;T&gt; ob) { if(n == ob.n) return true;
03.       return false; }
04. }
05. public class GenericsExam {
06.    public static void main(String[] args) {
07.       Integer i = 5; Double d = 1.1;
08.       A&lt;Integer&gt; iob = new A&lt;Integer&gt;(i);
09.       A&lt;Double&gt; dob = new A&lt;Double&gt;(d);
10.       if(iob.isSame(dob)) System.out.println("Same.");
11.       else System.out.println("Differ.");
12.    }
13. }</code></pre>
      <p>What is <em>Wildcard Argument</em>? The program has an error — explain the reason. How can we fix it?</p>

      <h4>(e) Thread state diagram</h4>
      <p>Draw a diagram showing all the Thread states and how they relate to each other.</p>

      <h4>(f) Producer / Consumer — change <code>Q</code></h4>
<pre><code>01. class Q { int n;
02.    synchronized int get()       { return n; }
03.    synchronized void put(int n) { this.n = n; }
04. }
05. class Producer implements Runnable {
06.    Q q; Thread t;
07.    Producer(Q q) { this.q = q;
08.       t = new Thread(this, "Producer"); }
09.    public void run() { int i = 0;
10.       while(true) { q.put(i++); } }
11. }
12. class Consumer implements Runnable {
13.    Q q; Thread t;
14.    Consumer(Q q) { this.q = q;
15.       t = new Thread(this, "Consumer"); }
16.    public void run() { while(true) { q.get(); } }
17. }</code></pre>
      <p>Change <strong>only</strong> the <code>Q</code> class so that Consumer waits until Producer puts a new value, and Producer waits until Consumer gets the previously put value.</p>`,
    solutionHtml: `
      <p><strong>(a) Generics vs casting.</strong> Before generics, collections held <code>Object</code>: you downcast on retrieval, caught <code>ClassCastException</code> at runtime. Generics move that check to <em>compile time</em>, with zero runtime overhead (erasure).</p>
      <ul>
        <li><strong>Type safety</strong> — wrong-type <code>add</code> is a compile error, not a runtime crash.</li>
        <li><strong>No cast noise</strong> at read sites (<code>String s = list.get(0)</code>, not <code>(String) list.get(0)</code>).</li>
        <li><strong>Generic algorithms</strong> — one method works on any element type while preserving that type.</li>
        <li><strong>Self-documenting APIs</strong> — <code>Map&lt;String, List&lt;User&gt;&gt;</code> says what's inside without reading the code.</li>
      </ul>
      <p><strong>Type bounding</strong> lets a generic method constrain what it accepts so it can call methods on the type:</p>
<pre><code>// Without a bound: T is Object — .doubleValue() doesn't compile.
static &lt;T extends Number&gt; double sum(List&lt;T&gt; xs) {
    double s = 0;
    for (T x : xs) s += x.doubleValue();   // OK: T IS-A Number
    return s;
}
sum(List.of(1, 2, 3));          // T = Integer
sum(List.of(1.5, 2.5));         // T = Double
// sum(List.of("a", "b"));      // compile error — String isn't Number</code></pre>

      <p><strong>(b) ConversionExam errors.</strong> Lines 03, 04, 06 compile; lines 05, 07, 08, 09 don't.</p>
      <ul class="pyq-errors">
        <li><strong>Line 05</strong> — <code>error: incompatible types: possible lossy conversion from int to byte</code>. <code>bt - 1</code> binary-promotes to <code>int</code>; the result can't go back into <code>byte</code> without a cast. <em>Fix:</em> <code>bt = (byte)(bt - 1);</code>.</li>
        <li><strong>Line 07</strong> — <code>error: inconvertible types; cannot cast byte to boolean</code>. Java has <em>no</em> conversion between numeric primitives and <code>boolean</code> — not even with an explicit cast. <em>Fix:</em> use a comparison — <code>bl = (bt != 0);</code>.</li>
        <li><strong>Line 08</strong> — <code>error: incompatible types: possible lossy conversion from double to float</code>. <code>112.53</code> is a <code>double</code> literal. <em>Fix:</em> suffix it — <code>float f = 112.53f;</code>.</li>
        <li><strong>Line 09</strong> — same <code>double → float</code> issue. <code>f + 3.2</code> binary-promotes to <code>double</code> (because <code>3.2</code> is a double literal). <em>Fix:</em> <code>f = (float)(f + 3.2);</code> or <code>f = f + 3.2f;</code>.</li>
      </ul>
      <p><em>Why lines 03/04/06 are fine:</em> (03) assigns an int literal <code>0</code>, which fits in <code>byte</code> — special-case allowed. (04) Compound assignment <code>+=</code> has a built-in implicit narrowing cast (JLS §15.26.2), so <code>bt += 1</code> works even though <code>bt = bt + 1</code> wouldn't. (06) <code>boolean bl = false</code> is a trivial match, no conversion.</p>

      <p><strong>(c) Access table.</strong></p>
<table>
  <thead>
    <tr><th>Modifier</th><th>Same class</th><th>Same package (non-subclass)</th><th>Subclass (any package)</th><th>Different package (non-subclass)</th></tr>
  </thead>
  <tbody>
    <tr><td><code>private</code></td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
    <tr><td><em>default</em> (package-private)</td><td>Yes</td><td>Yes</td><td>No *</td><td>No</td></tr>
    <tr><td><code>protected</code></td><td>Yes</td><td>Yes</td><td>Yes (via own subclass)</td><td>No</td></tr>
    <tr><td><code>public</code></td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
  </tbody>
</table>
      <p>* Package-private is visible to a subclass in the <em>same</em> package, just not via cross-package subclassing.</p>

      <p><strong>(d) Wildcard + fix.</strong> A <em>wildcard argument</em> (<code>?</code>) represents an unknown type. Variants: <code>A&lt;?&gt;</code> (any type), <code>A&lt;? extends Number&gt;</code> (upper-bounded — any subtype of Number), <code>A&lt;? super Integer&gt;</code> (lower-bounded — Integer or any supertype).</p>
      <p><strong>Error in the program:</strong> <code>iob.isSame(dob)</code> — iob's method is <code>isSame(A&lt;Integer&gt;)</code>, but <code>dob</code> is <code>A&lt;Double&gt;</code>. Parameterized types are <em>invariant</em>: <code>A&lt;Integer&gt;</code> and <code>A&lt;Double&gt;</code> are unrelated even though both are <code>A&lt;? extends Number&gt;</code>.</p>
      <p><strong>Fix — use a wildcard in the parameter:</strong></p>
<pre><code>boolean isSame(A&lt;?&gt; ob) { return n == ob.n; }
// Or, to keep the Number bound:
boolean isSame(A&lt;? extends Number&gt; ob) { return n == ob.n; }</code></pre>
      <p>Runtime result: <code>5 (Integer) == 1.1 (Double)</code> — comparing two object references, always false → prints <code>Differ.</code></p>

      <p><strong>(e) Thread state diagram.</strong> Six states in <code>Thread.State</code>:</p>
<pre><code>      new Thread(r)
NEW ─────────────────► RUNNABLE ◄─────── (scheduler picks)
                         │    ▲
                         │    │ notify() / notifyAll() / timeout
                         │    │ I/O completes / lock released
    synchronized(lock)   │    ├────────── WAITING  (wait() w/o timeout, join())
    waits for monitor    │    ├────────── TIMED_WAITING (sleep(ms), wait(ms), join(ms))
                         ▼    │
                      BLOCKED ─┘
                         │
                   run() returns
                         ▼
                    TERMINATED</code></pre>

      <p><strong>(f) Q class — add wait/notify.</strong> Keep <code>synchronized</code>, add a <code>valueSet</code> flag, and use <code>wait()</code> / <code>notify()</code> on the <em>same</em> monitor.</p>
<pre><code>class Q {
    int n;
    boolean valueSet = false;

    synchronized int get() {
        while (!valueSet) {
            try { wait(); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        }
        System.out.println("Got: " + n);
        valueSet = false;
        notify();
        return n;
    }

    synchronized void put(int n) {
        while (valueSet) {
            try { wait(); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        }
        this.n = n;
        valueSet = true;
        System.out.println("Put: " + n);
        notify();
    }
}</code></pre>
      <p><em>Why <code>while</code> not <code>if</code>:</em> spurious wake-ups and multiple waiters — always re-check the condition. <em>Why on the same monitor:</em> <code>wait()</code>/<code>notify()</code> must be called on an object whose lock you hold — here, <code>this</code>, via <code>synchronized</code>.</p>`,
  },

  /* ---------------- Q6a ---------------- */
  { n: "6a", marks: 10, topic: "BlockExam — static/instance init order (source order vs. appearance)",
    questionHtml: `
<pre><code>01. class BlockExam {
02.    { System.out.println("B1: First Block!"); }
03.    int a;   static int s = 10;
04.    BlockExam(int a) {   this.a = a;
05.       System.out.println("B2: Constructor: a = "+a+",s = "+s); }
06.    { a = 20; s = 30; }
07.    { System.out.println("B3: a = "+a+",s = "+s); }
08.    { s = 50; }
09.    static { System.out.println("B4: s = "+s); }
10.    public static void main(String args[]) {
11.       System.out.println("Starting Exam!");
12.       new BlockExam(100); new BlockExam(60); }
13.    { System.out.println("B5: a = "+a+",s = "+s); s++; }
14.    static { System.out.println("B6: s = "+s); } }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">B4: s = 10
B6: s = 10
Starting Exam!
B1: First Block!
B3: a = 20,s = 30
B5: a = 20,s = 50
B2: Constructor: a = 100,s = 51
B1: First Block!
B3: a = 20,s = 30
B5: a = 20,s = 50
B2: Constructor: a = 60,s = 51</div>`,
    explanationHtml: `
      <p><strong>Rules.</strong></p>
      <ul>
        <li>Static field initializers and static blocks run <strong>once</strong>, in source order, the first time the class is referenced.</li>
        <li>Instance field initializers and instance blocks run <strong>each time</strong> <code>new</code> is called, in source order, <em>before</em> the constructor body.</li>
      </ul>

      <p><strong>Phase 1 — class loading (runs once, before <code>main</code>):</strong></p>
      <ol>
        <li>Line 3: <code>static int s = 10</code> → s = 10.</li>
        <li>Line 9 (B4 static block): <code>println("B4: s = 10")</code>.</li>
        <li>Line 14 (B6 static block): <code>println("B6: s = 10")</code>.</li>
      </ol>
      <p>(Both static prints happen <em>before</em> <code>main</code> even starts.)</p>

      <p><strong>Phase 2 — <code>main</code> starts:</strong> prints <code>"Starting Exam!"</code>.</p>

      <p><strong>Phase 3 — <code>new BlockExam(100)</code></strong> (s = 10 going in):</p>
      <ol>
        <li>Instance init runs <em>in source order</em>:
          <ul>
            <li>Line 2 (B1): print "B1: First Block!".</li>
            <li>Line 3 (instance field <code>a</code>): no initializer → a = 0.</li>
            <li>Line 6: <code>a = 20; s = 30</code>. (s: 10→30)</li>
            <li>Line 7 (B3): print "B3: a = 20,s = 30". <strong>No <code>s++</code> here</strong> — s stays 30.</li>
            <li>Line 8: <code>s = 50</code>. (s: 30→50)</li>
            <li>Line 13 (B5): print "B5: a = 20,s = 50"; <code>s++</code> → s = 51.</li>
          </ul>
        </li>
        <li>Constructor body: <code>this.a = 100</code>; print "B2: Constructor: a = 100,s = 51".</li>
      </ol>

      <p><strong>Phase 4 — <code>new BlockExam(60)</code></strong> (s = 51 carried over):</p>
      <ol>
        <li>Init block re-runs (instance state resets):
          <ul>
            <li>B1: "B1: First Block!".</li>
            <li>Line 6: <code>a = 20; s = 30</code> — <strong>static <code>s</code> gets overwritten back to 30</strong> even though it already had 51.</li>
            <li>B3: "B3: a = 20,s = 30" — no s++.</li>
            <li>Line 8: s = 50.</li>
            <li>B5: "B5: a = 20,s = 50"; s++ → 51.</li>
          </ul>
        </li>
        <li>Constructor: <code>this.a = 60</code>; print "B2: Constructor: a = 60,s = 51".</li>
      </ol>

      <p>(Main has no more statements after the two <code>new</code> calls — execution ends.)</p>

      <p><strong>Three traps</strong></p>
      <ul>
        <li><strong>Source order, not textual-below-or-above order.</strong> The B5 block (line 13) runs <em>after</em> B3 (line 7) because it appears later in source — even though it's textually below the constructor body (line 04-05).</li>
        <li><strong>Static <code>s</code> is rewritten every instance init</strong> because line 6 assigns <code>s = 30</code> inside an instance block. This wipes any previous value — that's why the second construction's B3 sees s = 30, not s = 51.</li>
        <li><strong>B3 has no <code>s++</code>.</strong> Easy to miss-read as "all three numbered blocks increment s". Only B5 does.</li>
      </ul>`,
  },

  /* ---------------- Q6b ---------------- */
  { n: "6b", marks: 10, topic: "InterfaceExam — write interfaces A, B, C to produce expected output",
    questionHtml: `
<pre><code>01. class InterfaceExam implements B, C { int a = 20;
02.    public static void main(String args[]) {
03.       System.out.println("Start");
04.       InterfaceExam t = new InterfaceExam(); t.am(1); t.bm();
05.       System.out.println("2: "+t.cm());   B b = t;   B.C c = t;
06.       A a = b; System.out.println("3: "+A.bm());
07.       a.am(2);   b.am(3);   b.bm();   c.bm();
08.       System.out.println("4: "+c.cm());
09.       System.out.println(A.a+" "+B.a+" "+B.b+" "+B.c+" "+C.a);
10.    }
11.    public void am(int i) { System.out.println("5. AM: = "+c); }
12.    public void bm()      { System.out.println("6. BM: = "+a); }
13. }</code></pre>
      <p>Write interfaces <code>A</code>, <code>B</code>, and <code>C</code> so <code>InterfaceExam</code>'s <code>main</code> produces:</p>
      <div class="pyq-output">Start
5. AM: = 55
6. BM: = 20
2: C.cm()
3: A.bm()
5. AM: = 55
5. AM: = 55
6. BM: = 20
6. BM: = 20
4: C.cm()
11 11 33 55 44</div>`,
    solutionHtml: `
<pre><code>interface A {
    int a = 11;
    void am(int i);
    static String bm() { return "A.bm()"; }
}

interface B extends A {
    int a = 11, b = 33, c = 55;
    void bm();                                   // instance bm — distinct from A's static bm()

    interface C {                                // nested B.C
        void bm();
        default String cm() { return "C.cm()"; }
    }
}

interface C extends B.C {                        // top-level C extends nested B.C
    int a = 44;
}</code></pre>`,
    explanationHtml: `
      <p><strong>What each clue in the snippet forces:</strong></p>
      <ol>
        <li><strong><code>implements B, C</code></strong> — InterfaceExam must satisfy top-level <code>B</code> and top-level <code>C</code>.</li>
        <li><strong><code>B.C c = t;</code></strong> — a <em>nested</em> interface <code>C</code> inside <code>B</code> exists, distinct from top-level <code>C</code>, and InterfaceExam must be assignable to it. Cleanest trick: top-level <code>C extends B.C</code> — then <code>implements C</code> automatically pulls in <code>B.C</code>.</li>
        <li><strong>Constants from line 09's output <code>"11 11 33 55 44"</code>:</strong> A.a=11, B.a=11 (B shadows A.a), B.b=33, B.c=55, C.a=44. Redeclaring a field in a subinterface is legal and independent of the superinterface's.</li>
        <li><strong>Inside <code>am()</code> (line 11):</strong> unqualified <code>c</code> resolves to <code>B.c = 55</code> (InterfaceExam doesn't declare <code>c</code>; it inherits constants from B and from top-level C; only B has a <code>c</code>). → "5. AM: = 55".</li>
        <li><strong>Inside <code>bm()</code> (line 12):</strong> InterfaceExam's own field <code>a = 20</code> (line 01) shadows every inherited <code>a</code>. → "6. BM: = 20".</li>
        <li><strong><code>A.bm()</code> static</strong> returns the literal <code>"A.bm()"</code>. Static interface methods are <em>not inherited</em>, so the static <code>A.bm()</code> and the instance <code>B.bm()</code> / <code>InterfaceExam.bm()</code> coexist peacefully.</li>
        <li><strong><code>cm()</code> default in <code>B.C</code></strong> returns <code>"C.cm()"</code>. Both <code>t.cm()</code> and <code>c.cm()</code> reach this default.</li>
      </ol>

      <p><strong>Verification — trace every output line</strong></p>
      <ol>
        <li><code>"Start"</code> ✓</li>
        <li><code>t.am(1)</code> → InterfaceExam.am() → "5. AM: = 55" ✓</li>
        <li><code>t.bm()</code> → InterfaceExam.bm() → "6. BM: = 20" ✓</li>
        <li><code>t.cm()</code> → B.C default → "C.cm()" → "2: C.cm()" ✓</li>
        <li><code>A.bm()</code> static → "A.bm()" → "3: A.bm()" ✓</li>
        <li><code>a.am(2)</code>, <code>b.am(3)</code> — both dispatch dynamically to InterfaceExam.am → "5. AM: = 55" twice ✓</li>
        <li><code>b.bm()</code>, <code>c.bm()</code> — both dispatch to InterfaceExam.bm → "6. BM: = 20" twice ✓</li>
        <li><code>c.cm()</code> → B.C default → "4: C.cm()" ✓</li>
        <li><code>A.a+" "+B.a+" "+B.b+" "+B.c+" "+C.a</code> → "11 11 33 55 44" ✓</li>
      </ol>

      <p><strong>Three interface rules this quietly tests</strong></p>
      <ul>
        <li><strong>Subinterface fields shadow superinterface fields</strong> with the same name — they're independent constants.</li>
        <li><strong>Static interface methods are not inherited</strong>, so <code>A.bm()</code> (static) and <code>B.bm()</code> (instance) don't clash.</li>
        <li><strong>Nested interfaces are independent types</strong> — <code>B.C</code> ≠ top-level <code>C</code> unless you explicitly extend.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  /* ---------------- Q7 ---------------- */
  { n: "7", marks: 10, topic: "Lambda purpose + block lambda for factorial; equals vs ==",
    questionHtml: `
      <p><strong>i)</strong> What is the purpose of using lambda expressions in Java? Write a block lambda expression for finding the factorial of an integer number n.</p>
      <p><strong>ii)</strong> What is the difference between <code>equals()</code> method and the equality operator <code>==</code> in Java? Show with a code example.</p>`,
    solutionHtml: `
      <p><strong>i) Purpose of lambdas.</strong> A lambda is an anonymous implementation of a functional interface. Before lambdas, passing behavior meant writing verbose anonymous classes. Lambdas give you:</p>
      <ul>
        <li><strong>Conciseness</strong> — <code>list.forEach(x -&gt; print(x))</code> vs a 4-line <code>new Consumer&lt;T&gt;() { ... }</code>.</li>
        <li><strong>Functional-style APIs</strong> — enables the whole Streams API (<code>map</code>, <code>filter</code>, <code>reduce</code>).</li>
        <li><strong>Deferred execution</strong> — compute only when the functional target fires.</li>
        <li><strong>Better type inference</strong> — parameter types come from the target type.</li>
      </ul>
      <p><strong>Block lambda for factorial</strong> (a <em>block</em> lambda has <code>{ ... }</code> with an explicit <code>return</code>):</p>
<pre><code>@FunctionalInterface
interface Factorial {
    long of(int n);
}

public class FactDemo {
    public static void main(String[] args) {
        Factorial fact = (int n) -&gt; {
            long result = 1;
            for (int i = 2; i &lt;= n; i++) result *= i;
            return result;
        };
        System.out.println(fact.of(5));   // 120
        System.out.println(fact.of(10));  // 3628800
    }
}</code></pre>

      <p><strong>ii) <code>equals()</code> vs <code>==</code>.</strong></p>
      <ul>
        <li><strong><code>==</code></strong> — for primitives, value comparison. For references, identity comparison (same object in memory — same <code>this</code>).</li>
        <li><strong><code>.equals()</code></strong> — calls an overridable method on the object. <code>Object</code>'s default is <code>this == other</code>, but <code>String</code>, wrapper classes, collections, records, and most value-like classes override it to compare contents.</li>
      </ul>
      <p><strong>Example:</strong></p>
<pre><code>public class EqDemo {
    public static void main(String[] args) {
        String a = new String("hello");
        String b = new String("hello");

        System.out.println(a == b);         // false — two distinct objects
        System.out.println(a.equals(b));    // true  — same character sequence

        String c = "hello";
        String d = "hello";
        System.out.println(c == d);         // true  — both interned to the same pool entry
        System.out.println(c.equals(d));    // true
    }
}</code></pre>
      <p><strong>Rule of thumb:</strong> use <code>==</code> for primitives and intentional identity checks; use <code>.equals()</code> for every content/value comparison on reference types (especially Strings — <code>==</code> on Strings is a classic bug).</p>`,
  },

  ],
};

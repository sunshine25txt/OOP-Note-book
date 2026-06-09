/* =============================================================
   PYQ — Final Exam, Session 2020-21 (held Jun 2022)
   Course: CSE 233 — Object Oriented Programming Language
   Total: 100 marks · 3 hours
   Source: PYQ/20/Screenshot*.png (5 pages)
   ============================================================= */

window.PYQ = {
  id:    "20",
  year:  "2022",
  label: "Final Exam · Session 2020-21",
  course:"CSE 233 — Object Oriented Programming Language · SUST",
  marks: 100,
  durationHours: 3,
  sources: [
    { kind: "image", src: "20/Screenshot 2026-04-22 154709.png", label: "Page 1" },
    { kind: "image", src: "20/Screenshot 2026-04-22 154713.png", label: "Page 2" },
    { kind: "image", src: "20/Screenshot 2026-04-22 154717.png", label: "Page 3" },
    { kind: "image", src: "20/Screenshot 2026-04-22 154722.png", label: "Page 4" },
    { kind: "image", src: "20/Screenshot 2026-04-22 154740.png", label: "Page 5" },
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
        <li>Are these valid integer literals for Java:
          i) <code>060_0__2</code>, ii) <code>0x000</code>, iii) <code>0101010b</code>, iv) <code>123456789L</code> ?</li>
        <li>Are these valid floating point literals for Java:
          i) <code>000.332</code>, ii) <code>3.1416E+12</code>, iii) <code>0x6.35E+7</code>, iv) <code>12_03_.14_16</code> ?</li>
        <li>Are these valid identifiers for Java:
          i) <code>synchronized</code>, ii) <code>$1115</code>, iii) <code>implement</code>, iv) <code>value#32</code> ?</li>
        <li>Is it possible to create a private constructor or inherit a constructor?</li>
        <li>How can we prevent a class from being inherited or a method from being overridden?</li>
        <li>Write a SAM as a target for the lambda expression: <code>n -&gt; n%2==0</code>.</li>
        <li>Write down the two restrictions that apply to enumerations.</li>
        <li>Are <code>NullPointerException</code> and <code>IllegalAccessException</code> checked or unchecked exceptions?</li>
      </ol>`,
    solutionHtml: `
      <p><strong>a) Integer literals</strong></p>
      <ul>
        <li>i) <code>060_0__2</code> — <strong>Valid</strong>. Octal literal (leading <code>0</code>). Underscores between digits are allowed; consecutive underscores are fine too.</li>
        <li>ii) <code>0x000</code> — <strong>Valid</strong>. Hex literal for 0.</li>
        <li>iii) <code>0101010b</code> — <strong>Invalid</strong>. There is no <code>b</code> suffix for binary. Java's binary literal uses the <em>prefix</em> <code>0b</code> (e.g. <code>0b0101010</code>). Trailing <code>b</code> makes it a bad identifier, not a literal.</li>
        <li>iv) <code>123456789L</code> — <strong>Valid</strong>. <code>L</code> suffix marks a <code>long</code> literal.</li>
      </ul>

      <p><strong>b) Floating point literals</strong></p>
      <ul>
        <li>i) <code>000.332</code> — <strong>Valid</strong>. Decimal FP; leading zeros on a float are harmless (octal only applies to integer literals).</li>
        <li>ii) <code>3.1416E+12</code> — <strong>Valid</strong>. Decimal FP with decimal exponent.</li>
        <li>iii) <code>0x6.35E+7</code> — <strong>Invalid</strong>. Hex floats require the <em>binary</em> exponent marker <code>p</code>, not <code>E</code>. Also, <code>E</code> inside a hex FP would be a hex digit, not the exponent. Legal form: <code>0x6.35Ep7</code>.</li>
        <li>iv) <code>12_03_.14_16</code> — <strong>Invalid</strong>. The underscore rule is "between two digits". The <code>_</code> immediately before the <code>.</code> is not between two digits.</li>
      </ul>

      <p><strong>c) Identifiers</strong></p>
      <ul>
        <li>i) <code>synchronized</code> — <strong>Invalid</strong>. Reserved keyword.</li>
        <li>ii) <code>$1115</code> — <strong>Valid</strong>. Identifiers may start with <code>$</code>.</li>
        <li>iii) <code>implement</code> — <strong>Valid</strong>. <code>implements</code> is the keyword; <code>implement</code> (no <code>s</code>) is not reserved.</li>
        <li>iv) <code>value#32</code> — <strong>Invalid</strong>. <code>#</code> is not a Java identifier character.</li>
      </ul>

      <p><strong>d) Private ctor / inherit ctor.</strong> Private constructor — <strong>yes</strong> (singletons, factory-only creation). Inheriting a constructor — <strong>no</strong>, constructors are never inherited. Subclasses must declare their own and chain up with <code>super(...)</code>.</p>

      <p><strong>e) Prevent inheritance / override.</strong> Mark the class <code>final</code> to block <code>extends</code>. Mark a method <code>final</code> to block override. <code>private</code> and <code>static</code> methods are also non-overridable (hidden, not dispatched).</p>

      <p><strong>f) SAM target for <code>n -&gt; n%2==0</code>.</strong> The lambda takes an integer, returns <code>boolean</code>. Matching SAM:</p>
<pre><code>@FunctionalInterface
interface IsEven {
    boolean test(int n);
}
IsEven even = n -&gt; n % 2 == 0;
System.out.println(even.test(6));   // true</code></pre>
      <p>Built-in alternative: <code>java.util.function.IntPredicate</code> or <code>Predicate&lt;Integer&gt;</code>.</p>

      <p><strong>g) Two enum restrictions.</strong> (1) Can't <code>extend</code> another class — enum implicitly extends <code>java.lang.Enum</code>. (2) Can't be instantiated with <code>new</code> — constants are the only instances.</p>

      <p><strong>h) Checked vs unchecked.</strong></p>
      <ul>
        <li><code>NullPointerException</code> — <strong>unchecked</strong> (extends <code>RuntimeException</code>).</li>
        <li><code>IllegalAccessException</code> — <strong>checked</strong> (extends <code>ReflectiveOperationException</code> → <code>Exception</code>, NOT <code>RuntimeException</code>). Must be caught or declared with <code>throws</code>.</li>
      </ul>`,
  },

  /* ---------------- Q2a ---------------- */
  { n: "2a", marks: 5, topic: "OpExam — fill in the operators",
    questionHtml: `
<pre><code>01. public class OpExam {
02.     public static void main(String[] args) {
03.         int a = 125, b = 76, c = 31;
04.         a = ▢b + c▢;
05.         System.out.println(a + " " + b + " " + c);
06.         a = 41; b = 9;
07.         System.out.println(a + " " + b + " " + "=" + (a▢b));
08.         byte i = -10; a = i ▢ 23;
09.         System.out.println(i + " 23 = " + a);
10.         a = i ▢ 20; System.out.println(i + " 20 = " + a);
11.     }
12. }</code></pre>
      <p>Fill the <code>▢</code> with suitable operators so the output is (only write the affected statements with line numbers):</p>
      <div class="pyq-output">106 75 32
41 9 = 32
-10 23 = -1
-10 20 = 4095</div>`,
    solutionHtml: `
      <ul>
        <li><strong>Line 04</strong> — <code>a = <strong>--</strong>b + c<strong>++</strong>;</code>
          <ul>
            <li><code>--b</code> pre-decrements: b goes 76 → 75, expression uses 75.</li>
            <li><code>c++</code> post-increments: expression uses 31, c becomes 32.</li>
            <li>Sum: <code>75 + 31 = 106</code>. Prints <code>"106 75 32"</code> ✓</li>
          </ul>
        </li>
        <li><strong>Line 07</strong> — <code>(a <strong>^</strong> b)</code> (XOR): <code>41 = 0b101001</code>, <code>9 = 0b001001</code>, XOR = <code>0b100000 = 32</code> → <code>"41 9 = 32"</code> ✓</li>
        <li><strong>Line 08</strong> — <code>a = i <strong>&gt;&gt;</strong> 23</code>: <code>-10 = 0xFFFFFFF6</code>. Arithmetic right-shift by 23 preserves the sign bit. All remaining bits become 1 → <code>0xFFFFFFFF = -1</code> → <code>"-10 23 = -1"</code> ✓</li>
        <li><strong>Line 10</strong> — <code>a = i <strong>&gt;&gt;&gt;</strong> 20</code>: <code>-10 = 0xFFFFFFF6</code>. <em>Unsigned</em> right-shift by 20 fills the top 20 bits with 0. The remaining lower 12 bits are <code>0xFFF = 4095</code> → <code>"-10 20 = 4095"</code> ✓</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Key distinctions</strong></p>
      <ul>
        <li><code>&gt;&gt;</code> (signed / arithmetic) preserves the sign bit — negative stays negative.</li>
        <li><code>&gt;&gt;&gt;</code> (unsigned / logical) always shifts in zeros from the top — negatives become large positives.</li>
        <li>For an <code>int</code> (32 bits), shifting <code>-1</code> by any amount &lt; 32 with <code>&gt;&gt;&gt;</code> yields <code>2^(32-n) - 1</code>. Here <code>-10 &gt;&gt;&gt; 20 = 2^12 - 1 = 4095</code> (close enough since the low 4 bits of -10 differ from -1 only by 6 positions already shifted out).</li>
        <li><code>XOR (^)</code> equals <code>(a|b) - (a&amp;b)</code> — bits where they differ. Easy check: <code>41 ⊕ 9</code>, only bit 5 (= 32) differs.</li>
      </ul>`,
  },

  /* ---------------- Q2b ---------------- */
  { n: "2b", marks: 5, topic: "LambdaExam — output trace",
    questionHtml: `
<pre><code>01. interface MyFunc&lt;T&gt; { T func(T t); }
02. class MyArrayOps {
03.     static &lt;T&gt; T val(T v) { return v; }
04. }
05. public class LambdaExam {
06.     static &lt;T&gt; T myOp(MyFunc&lt;T&gt; f, T v) { return f.func(v); }
07.     public static void main(String[] args) { int i = 10;
08.         MyFunc&lt;String&gt; d = str -&gt; str+str;
09.         System.out.println(d.func("Lambda"));
10.         MyFunc&lt;Integer&gt; f = n -&gt; {System.out.println(n+i); return n*n*i;};
11.         System.out.println(f.func(3));
12.         var value = myOp(MyArrayOps::&lt;Integer&gt;val, 4);
13.         System.out.println(value);
14.         System.out.println(myOp(MyArrayOps::&lt;String&gt;val, "Two"));
15.     }
16. }</code></pre>
      <p>Write the output.</p>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">LambdaLambda
13
90
4
Two</div>`,
    explanationHtml: `
      <p><strong>Trace:</strong></p>
      <ol>
        <li>Line 09 — <code>d.func("Lambda")</code> runs the expression lambda <code>str -&gt; str+str</code> → <code>"Lambda" + "Lambda"</code> = <code>"LambdaLambda"</code>.</li>
        <li>Line 11 — <code>f.func(3)</code> runs the <em>block</em> lambda. <code>n = 3, i = 10</code> (captured from the enclosing scope — <code>i</code> is effectively final). First <code>println(n+i)</code> prints <code>13</code>. Then returns <code>3*3*10 = 90</code>. Outer <code>println</code> prints <code>90</code>.</li>
        <li>Line 12-13 — <code>myOp(MyArrayOps::&lt;Integer&gt;val, 4)</code> applies the explicit generic method reference to 4. <code>val(4)</code> returns 4. <code>println(value)</code> → <code>4</code>.</li>
        <li>Line 14 — <code>myOp(MyArrayOps::&lt;String&gt;val, "Two")</code> → <code>val("Two")</code> → <code>"Two"</code>. Printed directly.</li>
      </ol>
      <p><strong>Watch-outs.</strong></p>
      <ul>
        <li>Captured local <code>i</code> must be <em>effectively final</em> — line 07 declares <code>int i = 10</code> and never reassigns it, so the lambda compiles.</li>
        <li>A <strong>block lambda</strong> needs <code>{...}</code> and an explicit <code>return</code>. Missing the <code>return</code> would make it <code>void</code> — incompatible with <code>MyFunc&lt;Integer&gt;</code>.</li>
        <li><code>MyArrayOps::&lt;T&gt;val</code> is a <em>method reference with an explicit type argument</em> — the <code>&lt;Integer&gt;</code> / <code>&lt;String&gt;</code> sits between <code>::</code> and the method name.</li>
      </ul>`,
  },

  /* ---------------- Q2c ---------------- */
  { n: "2c", marks: 5, topic: "AutoboxExam — mark where autoboxing / unboxing occurs",
    questionHtml: `
<pre><code>01. public class AutoboxExam {
02.     static int m(Integer v) { return v; }
03.     public static void main(String[] args) {
04.         Integer iOb = 100, iOb2; int i = iOb;
05.         iOb2 = m(100); ++iOb; iOb2 = iOb + (iOb / 3);
06.         i = iOb + (iOb / 3); Double dOb = 98.6;
07.         dOb = dOb + iOb; Boolean b = true;
08.         if (b) b = !b; Character ch = 'x';
09.         char ch2 = ch.charValue();
10.     }
11. }</code></pre>
      <p>Identify every expression where auto-boxing or auto-unboxing takes place, and mark which one.</p>`,
    solutionHtml: `
      <table>
        <thead>
          <tr><th>Line</th><th>Expression</th><th>What happens</th></tr>
        </thead>
        <tbody>
          <tr><td>02</td><td><code>return v;</code></td><td><strong>Unbox</strong> <code>Integer v</code> → <code>int</code> (return type is <code>int</code>).</td></tr>
          <tr><td>04</td><td><code>Integer iOb = 100</code></td><td><strong>Autobox</strong> <code>100</code> (int) → <code>Integer</code>.</td></tr>
          <tr><td>04</td><td><code>int i = iOb</code></td><td><strong>Unbox</strong> <code>Integer</code> → <code>int</code>.</td></tr>
          <tr><td>05</td><td><code>m(100)</code></td><td><strong>Autobox</strong> <code>100</code> → <code>Integer</code> (method param is <code>Integer</code>). Also returns <code>int</code>, then <strong>autoboxed</strong> back to <code>Integer iOb2</code>.</td></tr>
          <tr><td>05</td><td><code>++iOb</code></td><td><strong>Unbox</strong> <code>iOb</code> → <code>int</code>, increment, <strong>autobox</strong> back to <code>Integer</code>.</td></tr>
          <tr><td>05</td><td><code>iOb2 = iOb + (iOb / 3)</code></td><td><strong>Unbox</strong> both <code>iOb</code>s → <code>int</code>, compute, <strong>autobox</strong> result → <code>Integer iOb2</code>.</td></tr>
          <tr><td>06</td><td><code>i = iOb + (iOb / 3)</code></td><td><strong>Unbox</strong> both <code>iOb</code>s → <code>int</code>; result assigned to <code>int i</code> (no box needed).</td></tr>
          <tr><td>06</td><td><code>Double dOb = 98.6</code></td><td><strong>Autobox</strong> <code>double</code> → <code>Double</code>.</td></tr>
          <tr><td>07</td><td><code>dOb = dOb + iOb</code></td><td><strong>Unbox</strong> <code>dOb</code> → <code>double</code>; <strong>unbox</strong> <code>iOb</code> → <code>int</code>, widened to <code>double</code>; add; <strong>autobox</strong> → <code>Double</code>.</td></tr>
          <tr><td>07</td><td><code>Boolean b = true</code></td><td><strong>Autobox</strong> <code>boolean</code> → <code>Boolean</code>.</td></tr>
          <tr><td>08</td><td><code>if (b)</code></td><td><strong>Unbox</strong> <code>Boolean</code> → <code>boolean</code>.</td></tr>
          <tr><td>08</td><td><code>b = !b</code></td><td><strong>Unbox</strong> <code>b</code> → <code>boolean</code>, negate, <strong>autobox</strong> → <code>Boolean</code>.</td></tr>
          <tr><td>08</td><td><code>Character ch = 'x'</code></td><td><strong>Autobox</strong> <code>char</code> → <code>Character</code>.</td></tr>
          <tr><td>09</td><td><code>char ch2 = ch.charValue()</code></td><td><em>No autoboxing</em> — explicit method call returns primitive. (Had you written <code>char ch2 = ch;</code> that would be an unbox.)</td></tr>
        </tbody>
      </table>`,
    explanationHtml: `
      <p><strong>Rule of thumb.</strong> Autoboxing/unboxing happens whenever a primitive and its wrapper sit on opposite sides of a boundary — assignment, method argument, return value, cast, or an arithmetic/logical operator.</p>
      <p><strong>Operator pitfall.</strong> Binary arithmetic and comparison operators don't work on wrappers directly — they always unbox first. So <code>iOb + iOb</code> unboxes both sides; <code>==</code> on two <code>Integer</code>s compares references (no unbox), but <code>iOb == 100</code> unboxes <code>iOb</code>.</p>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, Annotations</a>.</p>`,
  },

  /* ---------------- Q2d ---------------- */
  { n: "2d", marks: 5, topic: "IterationExam — nested labeled loops",
    questionHtml: `
<pre><code>01. class IterationExam {
02.     public static void main(String[] args) {
03.         int i = 2;
04.         First: while (i &lt;= 7) {
05.             int sum = 100; i++;
06.             Second: for (int j = 1; j &lt;= i; j++) {
07.                 sum = sum + j++;
08.                 for (int k = 0; k &lt;= j; k += 3) {
09.                     if (k%2 != k-k) continue;
10.                     sum = sum + k;
11.                     if (sum &gt; 200) break Second;
12.                 }
13.             }
14.             if (i == 3) continue First;
15.             System.out.print(sum + " ");
16.         }
17.     }
18. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">104 115 128 128 128 </div>`,
    explanationHtml: `
      <p><strong>Reading the loops:</strong></p>
      <ul>
        <li><code>k%2 != k-k</code> — <code>k-k</code> is always <code>0</code>, so this is "<em>skip when k is odd</em>".</li>
        <li>The middle <code>for</code> body does <code>sum = sum + j++</code>, then the inner <code>for</code> runs — so each outer iteration increments <code>j</code> <strong>twice</strong> (once by <code>j++</code> in the body, once by <code>j++</code> in the <code>for</code> header). Body sees odd values: 1, 3, 5, 7, 9, …</li>
        <li>Outer while body starts with <code>i++</code> — so entry-<code>i</code> differs from loop-<code>i</code>.</li>
      </ul>

      <p><strong>Trace (entry <em>i</em> → body <em>i</em>):</strong></p>
      <ol>
        <li><strong>i=2 → 3.</strong> sum=100. For j=1: sum=100+1=101, j=2; inner k=0 add → 101, k=3 skip (odd), k=6 exit (6&gt;2). For j=3: sum=101+3=104, j=4; inner k=0→104, k=3 skip, k=6 exit. j=5 fails (5&gt;3). <em>if(i==3) continue First</em> — fires. Nothing printed.</li>
        <li><strong>i=3 → 4.</strong> Same j=1 and j=3 paths as before → sum=104. j=5 fails. Print <code>"104 "</code>.</li>
        <li><strong>i=4 → 5.</strong> j=1 → sum=101; j=3 → sum=104; j=5 → sum=109, j=6; inner k=0→109, k=3 skip, k=6→115. j=7 fails. Print <code>"115 "</code>.</li>
        <li><strong>i=5 → 6.</strong> Same through j=5 as above → sum=115. j=7 → sum=115+7=122, j=8; inner k=0→122, k=3 skip, k=6→128, k=9 exit (9&gt;8). j=9 fails. Print <code>"128 "</code>.</li>
        <li><strong>i=6 → 7.</strong> Identical to previous iteration's inner chain → sum=128 at j=7, then j=9 fails (9&gt;7). Print <code>"128 "</code>.</li>
        <li><strong>i=7 → 8.</strong> Same pattern, j goes 1,3,5,7 — same sum=128; j=9 fails. Print <code>"128 "</code>.</li>
        <li><strong>i=8.</strong> while fails (8 &gt; 7). Exit.</li>
      </ol>

      <p><strong>Traps</strong></p>
      <ul>
        <li><code>continue First</code> skips the <code>print(sum)</code> call — so iteration 1 produces no output.</li>
        <li><code>sum &gt; 200</code> never fires in this run — so <code>break Second</code> is dead. Easy to assume it triggers and get a wrong trace.</li>
        <li>The <em>double-increment</em> of <code>j</code> is the hard part. Missing it makes every iteration go up to larger <code>j</code> and inflates <code>sum</code>.</li>
      </ul>`,
  },

  /* ---------------- Q2e ---------------- */
  { n: "2e", marks: 5, topic: "EnumExam — write enum Mango",
    questionHtml: `
<pre><code>01. public class EnumExam {
02.     public static void main(String[] args) {
03.         for (Mango a : Mango.values())
04.             System.out.println("Position: " + a.ordinal()
05.                 + ", Name: " + a + ", Price: " + a.getPrice() + " Tk.");
06.     }
07. }</code></pre>
      <p>Write enum <code>Mango</code> so the output is:</p>
      <div class="pyq-output">Setting default price 50Tk.
Setting default price 50Tk.
Setting default price 50Tk.
Position: 0, Name: Fazlee, Price: 150 Tk.
Position: 1, Name: Langda, Price: 120 Tk.
Position: 2, Name: Gopalbogh, Price: 50 Tk.
Position: 3, Name: Himsagar, Price: 70 Tk.
Position: 4, Name: Khirsapat, Price: 50 Tk.
Position: 5, Name: Mohanbhog, Price: 50 Tk.</div>`,
    solutionHtml: `
<pre><code>public enum Mango {
    Fazlee(150), Langda(120), Gopalbogh, Himsagar(70), Khirsapat, Mohanbhog;

    private final int price;

    Mango(int price) { this.price = price; }
    Mango() {
        this.price = 50;
        System.out.println("Setting default price 50Tk.");
    }

    public int getPrice() { return price; }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Why this shape.</strong></p>
      <ul>
        <li>The three "default price" lines appear <strong>before</strong> the six Position lines — they are printed during <em>class initialization</em>, when all constants are constructed. So the no-arg constructor does the printing.</li>
        <li>Only three constants use the no-arg constructor (<code>Gopalbogh</code>, <code>Khirsapat</code>, <code>Mohanbhog</code>) — 3 messages match 3 constants.</li>
        <li>The three with non-default prices (Fazlee 150, Langda 120, Himsagar 70) use the <code>int</code>-arg constructor which is silent.</li>
        <li>Enum constants are constructed in the order they appear — which is <em>also</em> their ordinal. So Gopalbogh, Khirsapat, Mohanbhog being at ordinals 2, 4, 5 is why the 3 bootstrap messages come <em>before</em> the main output rather than interleaved.</li>
        <li><code>price</code> is <code>final</code> — enums are effectively immutable by convention.</li>
      </ul>`,
  },

  /* ---------------- Q2f ---------------- */
  { n: "2f", marks: 5, topic: "AnnotationExam — write the AnnotationExam class",
    questionHtml: `
<pre><code>01. import java.lang.annotation.*;
02. import java.lang.reflect.*;
03. @Retention(RetentionPolicy.RUNTIME)
04. @interface MyAnno { String str(); int val(); }
05. @Retention(RetentionPolicy.RUNTIME)
06. @interface What  { String description(); }
07. @What(description = "An annotation test class")
08. @MyAnno(str = "Meta", val = 99)
09. class Meta {
10.     @What(description = "An annotation test method")
11.     @MyAnno(str = "Testing", val = 100)
12.     public static void myMeth() { }
13. }</code></pre>
      <p>Write a Java class named <strong>AnnotationExam</strong> with a <code>main</code> method that prints all annotations of the <code>Meta</code> class and its <code>myMeth</code> method. The output should be:</p>
      <div class="pyq-output">All annotations for Meta:
@What(description="An annotation test class")
@MyAnno(str="Meta", val=99)
All annotations for myMeth:
@What(description="An annotation test method")
@MyAnno(str="Testing", val=100)</div>`,
    solutionHtml: `
<pre><code>import java.lang.annotation.Annotation;
import java.lang.reflect.Method;

public class AnnotationExam {
    public static void main(String[] args) throws NoSuchMethodException {
        Annotation[] classAnnos = Meta.class.getAnnotations();
        System.out.println("All annotations for Meta:");
        for (Annotation a : classAnnos) System.out.println(a);

        Method m = Meta.class.getMethod("myMeth");
        Annotation[] methAnnos = m.getAnnotations();
        System.out.println("All annotations for myMeth:");
        for (Annotation a : methAnnos) System.out.println(a);
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Three things to get right:</strong></p>
      <ol>
        <li><strong>Annotations already have <code>@Retention(RUNTIME)</code>.</strong> That's why <code>getAnnotations()</code> can see them at all. Without this the arrays come back empty.</li>
        <li><strong>Use <code>Class.getAnnotations()</code> and <code>Method.getAnnotations()</code>.</strong> The singular forms (<code>getAnnotation(Class)</code>) would need to be called per annotation type; the plural returns an array of everything and plays well with the foreach loop in the expected output.</li>
        <li><strong><code>getMethod("myMeth")</code> throws <code>NoSuchMethodException</code>.</strong> Declare it or wrap it in a try/catch — otherwise the code won't compile.</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, Annotations</a>.</p>`,
  },

  /* ---------------- Q3a ---------------- */
  { n: "3a", marks: 10, topic: "Animal class — write it so MainApp prints the 7 lines",
    questionHtml: `
<pre><code>01. interface Action { public void move(); }
02. class Fish extends Animal {
03.     public Fish(double weight, String movementType)
04.     { super(weight, movementType); }
05.     public void printPrice(double pricePerKg)
06.     { System.out.println(getWeight()*pricePerKg); }
07. }
08. class MainApp {
09.     public static void main(String[] args) {
10.         Fish shark = new Fish(350.0, "Swimming"); shark.eat("Tuna");
11.         shark.sleep(120); shark.printPrice(200);
12.         Action action = shark; action.move();
13.         Animal lion = new Fish(250.0, "Running"); lion.eat("Deer");
14.         lion.sleep(240); action = lion; action.move();
15.     }
16. }</code></pre>
      <p>Write a <code>Animal</code> class (<strong>only private instance variables</strong>) so running <code>MainApp</code> prints:</p>
      <div class="pyq-output">Eating Tuna...
Sleeping for 120 min...
70000.0
Swimming
Eating Deer...
Sleeping for 240 min...
Running</div>`,
    solutionHtml: `
<pre><code>class Animal implements Action {
    private double weight;
    private String movementType;

    public Animal(double weight, String movementType) {
        this.weight = weight;
        this.movementType = movementType;
    }

    public void eat(String food)  { System.out.println("Eating " + food + "..."); }
    public void sleep(int min)    { System.out.println("Sleeping for " + min + " min..."); }
    public double getWeight()     { return weight; }

    @Override
    public void move() { System.out.println(movementType); }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Difference from the 2022/2021 variant:</strong> <code>eat</code>, <code>sleep</code>, <code>move</code> now return <code>void</code> and print directly (no <code>MainApp.p()</code> helper, no "N: " prefix). Watch for this so you don't accidentally output <code>0: Eating Tuna...</code> etc.</p>

      <p><strong>Verification:</strong></p>
      <ul>
        <li><code>shark.eat("Tuna")</code> → "Eating Tuna..." ✓</li>
        <li><code>shark.sleep(120)</code> → "Sleeping for 120 min..." ✓</li>
        <li><code>shark.printPrice(200)</code> → <code>350.0*200 = 70000.0</code> ✓</li>
        <li><code>action.move()</code> on shark → "Swimming" ✓</li>
        <li><code>lion.eat("Deer")</code> → "Eating Deer..." (lion is Fish at runtime, inherits Animal.eat) ✓</li>
        <li><code>lion.sleep(240)</code> → "Sleeping for 240 min..." ✓</li>
        <li><code>action.move()</code> on lion → "Running" ✓</li>
      </ul>

      <p><strong>Must go on Animal (not Fish):</strong> <code>implements Action</code>. Line 14 assigns <code>action = lion</code> where <code>lion</code>'s declared type is <code>Animal</code> — if <code>Fish</code> implements Action instead, that assignment won't compile.</p>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  /* ---------------- Q3b ---------------- */
  { n: "3b", marks: 10, topic: "InheritExam — compile-error hunt + trace",
    questionHtml: `
<pre><code>01. abstract class P {     int p = 70;
02.    P(int p) { this.p = p;
03.       System.out.println("Const: P ="+p); }
04.    }
05.    void pm() { System.out.println("PM : "+p); }
06.    abstract void d();
07. }
08. class Q extends P {    int q = 60;
09.    Q(int p, int q) { super(p); this.q = q;
10.       System.out.println("Const: Q ="+q);
11.    }
12.    void d() { p++; System.out.println("QD : "+p); }
13. }
14. class R extends P {    int p = 50, r = 40;
15.    R(int p, int q, int r) { super(p,q); this.r = r;
16.       System.out.println("Const: R ="+q);
17.    }
18.    void d() { p--; System.out.println("RD : "+p); }
19. }
20. class InheritExam {
21.    public static void main(String args[]) {
22.       R r = new R(30,20,10); r.pm(); r.d();
23.       P p = r; p.d(); p.pm(); p.p = 200; r.d();
24.       Q q = new Q(30); q.d();
25.    }
26. }</code></pre>
      <p>Any compile error? Fix with the line number (no inserting / deleting). Then output.</p>`,
    solutionHtml: `
      <p><strong>Three compile errors.</strong></p>
      <ul class="pyq-errors">
        <li><strong>Line 04</strong> — stray <code>}</code>. It closes class P prematurely, making <code>pm()</code> and <code>abstract void d()</code> free-floating at the top level. <em>Fix:</em> delete the <code>}</code> on line 04 — but the problem forbids deleting. Alternative: turn it into a no-op <code>;</code> or absorb it: merge so <code>P(int p)</code>'s body closes with a single <code>}</code> already on line 03 — write line 04 as a blank or a <code>{}</code> init block.
          <br/><em>Minimal legal rewrite of line 04:</em> <code>{ /* empty */ }</code> (an instance-initializer block — legal filler, compiles, does nothing).</li>
        <li><strong>Line 15</strong> — <code>super(p, q)</code>. P has only <code>P(int)</code>. <em>Fix:</em> rewrite line 15 as <code>R(int p, int q, int r) { super(p); this.r = r;</code> (drop the second arg).</li>
        <li><strong>Line 24</strong> — <code>new Q(30)</code>. Q's only constructor is <code>Q(int, int)</code>. <em>Fix:</em> rewrite line 24 as <code>Q q = new Q(30,50); q.d();</code> (supply the missing second arg — any int works; the value chosen here is arbitrary).</li>
      </ul>

      <p>Assuming the fixes above (and picking <code>new Q(30, 50)</code> for line 24), <strong>output:</strong></p>
      <div class="pyq-output">Const: P =30
Const: R =20
PM : 30
RD : 49
RD : 48
PM : 30
RD : 47
Const: P =30
Const: Q =50
QD : 31</div>`,
    explanationHtml: `
      <p><strong>Trace (with fixes applied):</strong></p>
      <ol>
        <li><code>R r = new R(30,20,10)</code>:
          <ul>
            <li><code>super(30)</code> → P(30): P init p=70 then this.p=30. Prints <code>"Const: P =30"</code>.</li>
            <li>R init: r's R.p=50, r.r=40. Body: <code>this.r = 10</code> → r.r=10. Println uses parameter <code>q</code> = 20. Prints <code>"Const: R =20"</code>.</li>
          </ul>
        </li>
        <li><code>r.pm()</code> → P.pm(): P.p of r = 30 → <code>"PM : 30"</code>.</li>
        <li><code>r.d()</code> → R.d(): <code>p--</code> hits R.p (shadowed): 50→49 → <code>"RD : 49"</code>.</li>
        <li><code>P p = r; p.d();</code> — dynamic dispatch → R.d(): 49→48 → <code>"RD : 48"</code>.</li>
        <li><code>p.pm()</code> → P.pm(): P.p in r is still 30 → <code>"PM : 30"</code>.</li>
        <li><code>p.p = 200</code> — field access by reference type P — sets r's P.p to 200. (R.p, now 48, is untouched.)</li>
        <li><code>r.d()</code> → R.d(): R.p: 48→47 → <code>"RD : 47"</code>. P.p = 200 is set but never printed.</li>
        <li><code>Q q = new Q(30,50)</code>:
          <ul>
            <li><code>super(30)</code> → P(30): this.p=30 in q. <code>"Const: P =30"</code>.</li>
            <li>Q init: q.q=60. Body: this.q=50. Println uses parameter q = 50 → <code>"Const: Q =50"</code>.</li>
          </ul>
        </li>
        <li><code>q.d()</code> → Q.d(): <code>p++</code> on P.p of q: 30→31 → <code>"QD : 31"</code>.</li>
      </ol>

      <p><strong>Three traps</strong></p>
      <ul>
        <li><strong>Fields are not polymorphic</strong> — <code>p.p = 200</code> on a P-typed reference targets P.p, not R.p. So R.d() still decrements R.p = 48 to 47.</li>
        <li><strong>Shadowing vs override</strong> — R declares its own <code>p</code>, so R.d() works on R.p. The inherited P.p sits alongside and stays separate.</li>
        <li><strong>Constructor chains to P</strong> — R's <code>super(p, q)</code> doesn't match any P constructor. Always check that the matching supertype constructor exists before reading output.</li>
      </ul>`,
  },

  /* ---------------- Q3c ---------------- */
  { n: "3c", marks: 10, topic: "ExceptionExam — trace for five argument counts",
    questionHtml: `
<pre><code>01. class ExceptionExam {
02.    public static void m() {
03.       throw new NullPointerException("Null");
04.    }
05.    public static void m(int e) {
06.       try { System.out.println("e = " + e); return; }
07.       finally { System.out.println("not-reachable!"); }
08.    }
09.    public static void main(String exc[]) { int e = exc.length;
10.       System.out.println("Total Exceptions: " + e);
11.       if (e == 0) e = 10 / e;
12.       try { if (e == 1) e = e / (e - e);
13.          try { if (e == 2) { int a[] = {1};
14.             a[1] = 99; System.out.println("a[1] = " + a[1]);
15.             } else if (e == 3) m();
16.             else m(e);
17.          } catch (ArrayIndexOutOfBoundsException | NullPointerException ex) {
18.             System.out.println("Divide by 0");
19.          } finally { System.out.println("Un-reachable code"); }
20.       } catch (ArithmeticException ex) {
21.          System.out.println("Array index out-of-bounds or Null");
22.       } catch (Exception ex) { System.out.println("Any Exception");
23.       } finally { System.out.println("Program Completed"); }
24.       System.out.println("Exam Ended");
25.    }
26. }</code></pre>
      <p>Write the output for:</p>
      <p>i) <code>java ExceptionExam</code><br/>
         ii) <code>java ExceptionExam e1</code><br/>
         iii) <code>java ExceptionExam e1 e2</code><br/>
         iv) <code>java ExceptionExam e1 e2 e3</code><br/>
         v) <code>java ExceptionExam e1 e2 e3 e4</code></p>`,
    solutionHtml: `
      <p><strong>i) e = 0</strong></p>
      <div class="pyq-output">Total Exceptions: 0
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at ExceptionExam.main(ExceptionExam.java:11)</div>
      <p><em>Why:</em> Line 11's <code>10/0</code> is outside the outer try. Uncaught — no finally runs, <code>"Exam Ended"</code> never prints.</p>

      <p><strong>ii) e = 1</strong></p>
      <div class="pyq-output">Total Exceptions: 1
Array index out-of-bounds or Null
Program Completed
Exam Ended</div>
      <p><em>Why:</em> Line 12 throws <code>ArithmeticException</code> (1/0) before the inner try body. Inner finally doesn't run. Outer <code>catch(ArithmeticException)</code> catches.</p>

      <p><strong>iii) e = 2</strong></p>
      <div class="pyq-output">Total Exceptions: 2
Divide by 0
Un-reachable code
Program Completed
Exam Ended</div>
      <p><em>Why:</em> <code>a[1]=99</code> on a length-1 array throws <code>ArrayIndexOutOfBoundsException</code> — caught by the inner multi-catch. Line 14's <code>println("a[1] = …")</code> never runs.</p>

      <p><strong>iv) e = 3</strong></p>
      <div class="pyq-output">Total Exceptions: 3
Divide by 0
Un-reachable code
Program Completed
Exam Ended</div>
      <p><em>Why:</em> <code>m()</code> throws <code>NullPointerException("Null")</code>. The inner multi-catch <code>AIOOBE | NPE</code> catches it too — prints <code>"Divide by 0"</code>.</p>

      <p><strong>v) e = 4</strong></p>
      <div class="pyq-output">Total Exceptions: 4
e = 4
not-reachable!
Un-reachable code
Program Completed
Exam Ended</div>
      <p><em>Why:</em> Falls to the <code>else</code> → <code>m(4)</code>. Inside <code>m(int)</code>: prints "e = 4", queues return, finally runs first ("not-reachable!"), then return. No exception propagates. Inner catch doesn't fire; inner/outer finally both run.</p>`,
    explanationHtml: `
      <p><strong>Key observations.</strong></p>
      <ul>
        <li><strong>Multi-catch <code>AIOOBE | NPE</code>.</strong> Both case iii (AIOOBE) and case iv (NPE) hit the same catch block. The label "Divide by 0" is deliberately misleading — it still catches both.</li>
        <li><strong>Exception originates outside the outer try in case i.</strong> Line 11 is unprotected — <code>finally</code> never runs.</li>
        <li><strong>Arithmetic in case ii never enters inner try.</strong> Inner finally is skipped; outer finally still runs.</li>
        <li><strong>finally runs through <code>return</code>.</strong> Case v's "not-reachable!" prints despite the name and despite the queued <code>return</code>.</li>
      </ul>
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
        <li>What is Applet and Servlet?</li>
        <li>How many Java Platforms are there? Write their names.</li>
        <li>What is the difference between <code>&gt;&gt;</code> and <code>&gt;&gt;&gt;</code> operators in Java?</li>
        <li>What gives Java its 'write once and run anywhere' nature?</li>
        <li>How does Java represent negative numbers? Show the encoding/decoding process with numbers between 63 and -63.</li>
        <li>What are the default constructor and unnamed package in Java?</li>
        <li>Where is the location of <code>RetentionPolicy</code> in Java packages? What are the policies available in Java?</li>
      </ol>`,
    solutionHtml: `
      <p><strong>a) HotSpot.</strong> Oracle's JVM implementation. Starts interpreting bytecode, profiles hot methods, and Just-In-Time compiles them to native code for near-C performance. Also supports adaptive de-optimization if assumptions break.</p>

      <p><strong>b) Applet &amp; Servlet.</strong></p>
      <ul>
        <li><strong>Applet</strong> — a Java program embedded in a web page, ran inside the browser's JVM sandbox. Deprecated/removed from modern browsers, but part of the legacy Java spec.</li>
        <li><strong>Servlet</strong> — a Java class that runs on a web <em>server</em> (Tomcat/Jetty) and handles HTTP requests. The basis of JSP and the Java EE / Jakarta EE web stack.</li>
      </ul>

      <p><strong>c) Four Java Platforms.</strong></p>
      <ol>
        <li><strong>Java SE</strong> (Standard Edition) — core language + libraries, desktop/server apps.</li>
        <li><strong>Java EE / Jakarta EE</strong> (Enterprise Edition) — Servlets, JSP, JPA, EJB; server-side enterprise apps.</li>
        <li><strong>Java ME</strong> (Micro Edition) — resource-constrained devices (feature phones, embedded).</li>
        <li><strong>JavaFX</strong> — rich desktop/GUI framework (formerly bundled, now separate).</li>
      </ol>

      <p><strong>d) <code>&gt;&gt;</code> vs <code>&gt;&gt;&gt;</code>.</strong> Both shift right. <code>&gt;&gt;</code> is <em>signed / arithmetic</em> — fills the top with the sign bit (preserves negative). <code>&gt;&gt;&gt;</code> is <em>unsigned / logical</em> — always fills with 0, so <code>-1 &gt;&gt;&gt; 1</code> = <code>2147483647</code>, the largest positive int.</p>

      <p><strong>e) Write Once, Run Anywhere.</strong> The Java compiler emits platform-neutral <strong>bytecode</strong>. Each platform supplies its own JVM that reads the same <code>.class</code> files. So the same compiled artifact runs on any OS/CPU combination that has a JVM.</p>

      <p><strong>f) Negative numbers — two's complement.</strong> Encode <code>-x</code> as <code>~x + 1</code> on <em>n</em> bits. Example with <code>-63</code> in 8-bit:</p>
<pre><code>+63  = 0011 1111
~63  = 1100 0000   (one's complement)
+1   = 1100 0001  = -63   (two's complement)</code></pre>
      <p>Decoding: top bit is 1 → negative. Invert all bits, add 1, get magnitude. Check: <code>1100 0001</code> → invert <code>0011 1110</code> + 1 = <code>0011 1111</code> = 63. Sign check done: the byte encodes -63.</p>

      <p><strong>g) Default constructor / unnamed package.</strong></p>
      <ul>
        <li><strong>Default constructor</strong> — auto-inserted by the compiler when a class declares <em>no</em> constructor. It's public, no-arg, calls <code>super()</code>. Disappears as soon as you declare any constructor.</li>
        <li><strong>Unnamed package</strong> — the "default" package for classes without a <code>package</code> declaration. Fine for tiny test code; unusable from named packages (can't be imported).</li>
      </ul>

      <p><strong>h) <code>RetentionPolicy</code>.</strong> Lives in <code>java.lang.annotation.RetentionPolicy</code>. It's an <em>enum</em> with three values:</p>
      <ul>
        <li><code>SOURCE</code> — kept only in source, stripped by compiler (e.g. <code>@Override</code>).</li>
        <li><code>CLASS</code> — kept in the <code>.class</code> but dropped by the classloader. Invisible to reflection. <em>Default.</em></li>
        <li><code>RUNTIME</code> — kept in the <code>.class</code> and visible via reflection (<code>getAnnotations()</code>).</li>
      </ul>`,
  },

  /* ---------------- Q5 ---------------- */
  { n: "5", marks: 20, topic: "Four from six — sync, conversions, access, erasure/bridge, threads, producer/consumer",
    questionHtml: `
      <p><strong>Answer any FOUR (4×5 = 20)</strong></p>

      <h4>(a) Synchronization in multithreading</h4>
      <p>How is synchronization accomplished in a multi-threading environment?</p>

      <h4>(b) ConversionExam — compilation errors</h4>
<pre><code>01. class ConversionExam {
02.     public static void main (String[] args) {
03.         byte b = 0;
04.         b += 1;
05.         b = b-1;
06.         boolean bn = true;
07.         bn = (boolean) b;
08.         float f = 123.35;
09.         f = f+2.3;
10.     }
11. }</code></pre>

      <h4>(c) Access table</h4>
      <p>Summarize in a table how the class members are accessed under the same or different class / subclass / package.</p>

      <h4>(d) Erasure &amp; bridge methods</h4>
      <p>What is <em>Erasure</em>? When does type erasure require a bridge method? Explain with an example.</p>

      <h4>(e) Thread states</h4>
      <p>Draw a diagram showing all the Thread states and how they relate to each other.</p>

      <h4>(f) Producer / Consumer — change <code>Q</code></h4>
<pre><code>01. class Q { int n;
02.     synchronized int get()       { return n; }
03.     synchronized void put(int n) { this.n = n; }
04. }
05. class Producer implements Runnable {
06.     Q q; Thread t;
07.     Producer(Q q) { this.q = q;
08.         t = new Thread(this, "Producer"); }
09.     public void run() { int i = 0;
10.         while(true) { q.put(i++); } }
11. }
12. class Consumer implements Runnable {
13.     Q q; Thread t;
14.     Consumer(Q q) { this.q = q;
15.         t = new Thread(this, "Consumer"); }
16.     public void run() { while(true) { q.get(); } }
17. }</code></pre>
      <p>Change <strong>only</strong> the <code>Q</code> class so Consumer waits until Producer puts a new value, and Producer waits until Consumer gets the previous value.</p>`,
    solutionHtml: `
      <p><strong>(a) Synchronization.</strong> Java uses an <em>intrinsic monitor lock</em> (one per object) to coordinate threads. Three ways to use it:</p>
      <ol>
        <li><strong><code>synchronized</code> method</strong> — lock is <code>this</code> (or the Class for static). Only one thread holds the monitor at a time.</li>
        <li><strong><code>synchronized (obj) { … }</code></strong> — explicitly picks the lock; scope is the block.</li>
        <li><strong><code>wait()</code> / <code>notify()</code> / <code>notifyAll()</code></strong> — thread coordination <em>while</em> holding the monitor; <code>wait()</code> releases the lock until notified.</li>
      </ol>
      <p>Rules: must hold an object's monitor to call <code>wait</code>/<code>notify</code> on it. Only one writer at a time on shared state guarded by the same lock.</p>

      <p><strong>(b) ConversionExam errors.</strong> Lines 03, 04, 06 compile. Lines 05, 07, 08, 09 don't.</p>
      <ul class="pyq-errors">
        <li><strong>Line 05</strong> — <code>incompatible types: possible lossy conversion from int to byte</code>. <code>b-1</code> promotes both to <code>int</code>. <em>Fix:</em> <code>b = (byte)(b-1);</code>.</li>
        <li><strong>Line 07</strong> — <code>inconvertible types; cannot cast byte to boolean</code>. No conversion exists between numeric primitives and <code>boolean</code>, not even via cast. <em>Fix:</em> <code>bn = (b != 0);</code>.</li>
        <li><strong>Line 08</strong> — <code>incompatible types: possible lossy conversion from double to float</code>. <code>123.35</code> is a <code>double</code> literal. <em>Fix:</em> <code>float f = 123.35f;</code>.</li>
        <li><strong>Line 09</strong> — same <code>double → float</code> problem. <code>f + 2.3</code> widens to <code>double</code>. <em>Fix:</em> <code>f = (float)(f + 2.3);</code> or <code>f = f + 2.3f;</code>.</li>
      </ul>

      <p><strong>(c) Access table.</strong></p>
<table>
  <thead>
    <tr><th>Modifier</th><th>Same class</th><th>Same package</th><th>Subclass (any package)</th><th>Different package</th></tr>
  </thead>
  <tbody>
    <tr><td><code>private</code></td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
    <tr><td><em>default</em></td><td>Yes</td><td>Yes</td><td>No *</td><td>No</td></tr>
    <tr><td><code>protected</code></td><td>Yes</td><td>Yes</td><td>Yes (via own subclass)</td><td>No</td></tr>
    <tr><td><code>public</code></td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
  </tbody>
</table>
      <p>* Default is visible to a subclass in the <em>same</em> package. Cross-package subclass doesn't get default access.</p>

      <p><strong>(d) Erasure + bridge methods.</strong> Erasure removes generic type parameters at compile time — <code>T</code> becomes its bound (<code>Object</code> or the <code>extends</code> clause). A <strong>bridge method</strong> is a synthetic method the compiler inserts when a covariant override + generics interaction would otherwise break subclass overriding.</p>

      <p><em>Example:</em></p>
<pre><code>class Box&lt;T&gt; {
    T value;
    public void set(T v) { this.value = v; }   // erased: set(Object)
}
class StringBox extends Box&lt;String&gt; {
    @Override
    public void set(String v) { this.value = v; }   // erased: set(String)
}</code></pre>
      <p>After erasure, <code>Box</code>'s method is <code>set(Object)</code> but <code>StringBox</code>'s is <code>set(String)</code> — different signatures, so <code>StringBox.set</code> wouldn't normally override it. The compiler inserts a synthetic <strong>bridge method</strong> in <code>StringBox</code>:</p>
<pre><code>// synthetic
public void set(Object v) { set((String) v); }</code></pre>
      <p>That bridge forwards <code>set(Object)</code> calls to <code>set(String)</code>, preserving the override relation at runtime.</p>

      <p><strong>(e) Thread state diagram.</strong></p>
<pre><code>      new Thread(r)
NEW ─────────────────► RUNNABLE ◄─────── scheduler picks
                        │     ▲
                        │     │ notify()/notifyAll()/timeout
                        │     │ lock acquired / I/O completes
       synchronized     │     ├──── WAITING        (wait(), join())
       waits for lock   │     ├──── TIMED_WAITING  (sleep(ms), wait(ms), join(ms))
                        ▼     │
                     BLOCKED ──┘
                        │
                 run() returns
                        ▼
                   TERMINATED</code></pre>

      <p><strong>(f) <code>Q</code> with wait/notify.</strong></p>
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
      <p><em>Why <code>while</code> not <code>if</code>:</em> spurious wake-ups + multiple waiters. <em>Why on <code>this</code>:</em> <code>wait</code>/<code>notify</code> must be called on the object whose monitor you already hold.</p>`,
  },

  /* ---------------- Q6a ---------------- */
  { n: "6a", marks: 10, topic: "BlockExam — static/instance init order",
    questionHtml: `
<pre><code>01. class BlockExam {
02.    { System.out.println("B1: First Block!"); }
03.    int a;  static int s = 11;
04.    BlockExam(int a) { this.a = a;
05.       System.out.println("B2: Constructor: a = "+a+",s = "+s);
06.    }
07.    { a = 22; s = 33; }
08.    { System.out.println("B3: a = "+a+",s = "+s); }
09.    { s += 55; }
10.    static { System.out.println("B4: s = "+s); }
11.    public static void main(String args[]) {
12.       System.out.println("Starting Exam!");
13.       new BlockExam(30); new BlockExam(74);
14.    }
15.    { System.out.println("B5: a = "+a+",s = "+s); s++; }
16.    static { System.out.println("B6: s = "+s); }
17. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">B4: s = 11
B6: s = 11
Starting Exam!
B1: First Block!
B3: a = 22,s = 33
B5: a = 22,s = 88
B2: Constructor: a = 30,s = 89
B1: First Block!
B3: a = 22,s = 33
B5: a = 22,s = 88
B2: Constructor: a = 74,s = 89</div>`,
    explanationHtml: `
      <p><strong>Rules.</strong> Static initializers run once, in source order, on class load. Instance initializers run each <code>new</code>, in source order, before the constructor body.</p>

      <p><strong>Phase 1 — class loading:</strong></p>
      <ol>
        <li>Line 3: s = 11.</li>
        <li>Line 10 (B4 static): println "B4: s = 11".</li>
        <li>Line 16 (B6 static): println "B6: s = 11".</li>
      </ol>

      <p><strong>Phase 2 — main:</strong> "Starting Exam!".</p>

      <p><strong>Phase 3 — new BlockExam(30)</strong> (s=11 going in):</p>
      <ol>
        <li>Line 2 (B1): "B1: First Block!".</li>
        <li>Line 3: a = 0.</li>
        <li>Line 7: a = 22; s = 33. (s: 11→33)</li>
        <li>Line 8 (B3): "B3: a = 22,s = 33".</li>
        <li>Line 9: s += 55 → s = 88.</li>
        <li>Line 15 (B5): "B5: a = 22,s = 88"; s++ → s = 89.</li>
        <li>Constructor: this.a = 30; "B2: Constructor: a = 30,s = 89".</li>
      </ol>

      <p><strong>Phase 4 — new BlockExam(74)</strong> (s=89 carried over):</p>
      <ol>
        <li>B1: "B1: First Block!".</li>
        <li>Line 7: a = 22; s = 33 (overwrites s back to 33).</li>
        <li>B3: "B3: a = 22,s = 33".</li>
        <li>Line 9: s += 55 → 88.</li>
        <li>B5: "B5: a = 22,s = 88"; s++ → 89.</li>
        <li>Constructor: this.a = 74; "B2: Constructor: a = 74,s = 89".</li>
      </ol>

      <p><strong>Traps.</strong> Source order, not textual-below-or-above. Static <code>s</code> gets rewritten to 33 at every instance init because line 7 is an instance block that assigns it. B3 has no <code>s++</code>, only B5 does.</p>`,
  },

  /* ---------------- Q6b ---------------- */
  { n: "6b", marks: 10, topic: "InterfaceExam — compile-error hunt + trace",
    questionHtml: `
<pre><code>01. interface A { int a = 80; void am(); }
02. interface B extends A { static int b = 10; int c = 20;
03.    interface C { final static int a = 50;
04.       void bm();     void am();
05.    }
06.    abstract void bm();
07. }
08. class InterfaceExam implements B, C { int x = 100; private int p = 0;
09.    public static void main(String args[]) {
10.       InterfaceExam t = new InterfaceExam();
11.       t.s();    t.am();   A a = t;   B b = t;   C c = t;
12.       a.am();   b.am();              b.bm();    c.bm();
13.    }
14.    public class D {
15.       D() { int y = 40; x = 90;
16.          System.out.println("x is: " + x + " and y is: " + y); }
17.       public void s() {
18.          System.out.println("x is: " + x + " p = " + p); }
19.    }
20.    public void am() { System.out.println("AM: = " + c); }
21.    public void bm() { System.out.println("BM: = " + a); }
22.    void s() { x = 60; int y = 70;
23.       System.out.println("x is: " + x + " and y is: " + y);
24.       D d = new D(); d.s();
25.    }
26. }</code></pre>`,
    solutionHtml: `
      <p><strong>Two compile errors.</strong></p>
      <ul class="pyq-errors">
        <li><strong>Line 08</strong> — <code>implements B, C</code>. There is no top-level <code>C</code>; <code>C</code> is nested inside <code>B</code>. <em>Fix:</em> <code>class InterfaceExam implements B, B.C { int x = 100; private int p = 0;</code>.</li>
        <li><strong>Line 11</strong> — <code>C c = t;</code> for the same reason. <em>Fix:</em> <code>InterfaceExam t = new InterfaceExam(); t.s(); t.am(); A a = t; B b = t; B.C c = t;</code>.</li>
      </ul>
      <p>(A subtler third issue: line 21's unqualified <code>a</code> inside <code>bm()</code> could be ambiguous between <code>A.a = 80</code> and <code>B.C.a = 50</code>. In practice Java resolves to the one inherited <em>directly</em> through the class — in this case A.a via B. Treat this as writing <code>A.a</code> explicitly if the grader flags it.)</p>

      <p>After fixes, <strong>output:</strong></p>
      <div class="pyq-output">x is: 60 and y is: 70
x is: 90 and y is: 40
x is: 90 p = 0
AM: = 20
AM: = 20
AM: = 20
BM: = 80
BM: = 80</div>`,
    explanationHtml: `
      <p><strong>Trace of <code>main</code>.</strong></p>
      <ol>
        <li><code>t.s()</code> → <code>InterfaceExam.s()</code>: <code>x = 60, y = 70</code>. Prints <code>"x is: 60 and y is: 70"</code>. Then <code>new D()</code> — inner class D's constructor: <code>y = 40</code>, then <code>x = 90</code> (unqualified <code>x</code> resolves to the enclosing InterfaceExam instance's field). Prints <code>"x is: 90 and y is: 40"</code>. Then <code>d.s()</code> — D.s(), not the outer s(): prints <code>"x is: 90 p = 0"</code> (outer's <code>x</code> is now 90; outer's <code>p</code> is still 0).</li>
        <li><code>t.am()</code> → InterfaceExam.am() → <code>"AM: = " + c</code>. <code>c</code> unqualified — inherited from B, <code>B.c = 20</code>. Prints <code>"AM: = 20"</code>.</li>
        <li><code>A a = t; B b = t; B.C c = t;</code> — upcasts (after the line-11 fix).</li>
        <li><code>a.am()</code> and <code>b.am()</code> dispatch dynamically to <code>InterfaceExam.am()</code> → prints <code>"AM: = 20"</code> twice.</li>
        <li><code>b.bm()</code> and <code>c.bm()</code> dispatch to <code>InterfaceExam.bm()</code> → <code>"BM: = " + a</code>. Taking <code>a</code> as <code>A.a = 80</code> — prints <code>"BM: = 80"</code> twice.</li>
      </ol>

      <p><strong>Three things this question tests.</strong></p>
      <ul>
        <li><strong>Nested interface types are accessed via their enclosing type</strong> — <code>B.C</code>, never bare <code>C</code>.</li>
        <li><strong>Inner class can mutate the outer's state</strong> — D's constructor changes <code>x</code> from 60 to 90 in the enclosing InterfaceExam instance.</li>
        <li><strong>Method dispatch</strong> vs <strong>field access</strong>: <code>a.am()</code> / <code>b.am()</code> dispatch dynamically (polymorphic); <code>a</code> (the constant) is resolved statically, keyed on the owning interface.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=9">Chapter 9 — Packages and Interfaces</a>.</p>`,
  },

  /* ---------------- Q6c ---------------- */
  { n: "6c", marks: 10, topic: "Two threads T1 & T2 printing 'Happy Threading' char-by-char",
    questionHtml: `
      <p>Write code for two classes <code>T1</code> and <code>T2</code> where both create a separate thread that prints <strong>"Happy Threading"</strong> with a 0.5-second delay between each character. <code>T1</code> extends <code>Thread</code> and uses priority 7. <code>T2</code> implements <code>Runnable</code> and uses priority 3. Both classes contain a <code>main</code> that creates an object and runs the thread. The <code>main</code> thread must end last.</p>`,
    solutionHtml: `
<pre><code>// T1.java — extends Thread, priority 7
public class T1 extends Thread {
    public T1() { setPriority(7); }

    @Override
    public void run() {
        String msg = "Happy Threading";
        for (int i = 0; i &lt; msg.length(); i++) {
            System.out.print(msg.charAt(i));
            try { Thread.sleep(500); } catch (InterruptedException e) { return; }
        }
        System.out.println();
    }

    public static void main(String[] args) throws InterruptedException {
        T1 t = new T1();
        t.start();
        t.join();                       // main waits for t to finish
        System.out.println("Main done");
    }
}</code></pre>

<pre><code>// T2.java — implements Runnable, priority 3
public class T2 implements Runnable {
    @Override
    public void run() {
        String msg = "Happy Threading";
        for (int i = 0; i &lt; msg.length(); i++) {
            System.out.print(msg.charAt(i));
            try { Thread.sleep(500); } catch (InterruptedException e) { return; }
        }
        System.out.println();
    }

    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(new T2());
        t.setPriority(3);
        t.start();
        t.join();                       // main waits
        System.out.println("Main done");
    }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Three pieces to get right.</strong></p>
      <ol>
        <li><strong>Two thread-creation patterns.</strong> <code>T1</code> extends <code>Thread</code> — simplest, but uses up your one inheritance slot. <code>T2</code> implements <code>Runnable</code> — keeps inheritance free and works with executors. The <code>main</code> in each style differs: <code>T1</code> you <code>new T1()</code> directly and call <code>.start()</code>; <code>T2</code> you wrap it in a <code>new Thread(runnable)</code>.</li>
        <li><strong>Priority set before start.</strong> Set <code>setPriority(7)</code> or <code>setPriority(3)</code> <em>before</em> calling <code>start()</code>. Valid range is <code>Thread.MIN_PRIORITY</code> (1) to <code>Thread.MAX_PRIORITY</code> (10).</li>
        <li><strong><code>main</code> must end last — use <code>join()</code>.</strong> Without <code>join</code>, <code>main</code> might terminate while the char-by-char loop is still running. <code>t.join()</code> blocks the main thread until <code>t</code> finishes.</li>
      </ol>
      <p><strong>Bonus:</strong> priorities are a hint to the scheduler — not a strict ordering guarantee. The point of this question is to show you know the API, not to guarantee that T1 finishes before T2 in a mixed run.</p>
      <p>See <a href="../lectures/lecture.html?n=11">Chapter 11 — Multithreaded Programming</a>.</p>`,
  },

  ],
};

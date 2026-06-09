/* =============================================================
   Chapter 2 — An Overview of Java
   Source: L02_CH02 slides + Schildt Ch.2 + past term-test questions.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[2] = {
  n: 2,
  title: "An Overview of Java",
  subtitle: "Chapter 2 · Lecture 02",
  pdfPath: "../assets/pdfs/L02_CH02_An_Overview_of_Java.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Contrast the <b>process-oriented</b> and <b>object-oriented</b> paradigms: <i>code acting on data</i> vs <i>data controlling access to code</i>.",
    "Explain <b>abstraction</b> and <b>hierarchical classification</b> as tools for managing complexity.",
    "State and define the <b>three OOP principles</b>: encapsulation, inheritance, polymorphism.",
    "Write, compile, and run a minimal Java program (<code>Example.java</code>) and name every token on the <code>main</code> line.",
    "Explain the role of <code>public</code>, <code>static</code>, <code>void</code>, <code>String[] args</code>, and why each is there.",
    "Name the two control statements introduced in this chapter (<code>if</code>, <code>for</code>) and write the syntax of each.",
    "Define <b>block of code</b> and state what the braces group.",
    "List the five lexical issues: <b>whitespace</b>, <b>identifiers</b>, <b>literals</b>, <b>comments</b>, <b>separators</b>.",
    "State the rules that make an identifier legal, and give 3 legal + 3 illegal examples.",
    "State the total number of Java keywords (<b>67</b>), how many are <b>context-sensitive</b> (<b>16</b>), and name the two that are <i>reserved but unused</i>.",
  ],

  /* ---------- 2. Pre-quiz ---------- */
  preQuiz: [
    {
      q: "An object-oriented program is best characterized as:",
      options: [
        "Code acting on data.",
        "A series of linear steps.",
        "Data controlling access to code.",
        "Functions sharing global state.",
      ],
      answer: 2,
      why: "Process-oriented = code acting on data. Object-oriented inverts this — data (objects) controls access to the code that can touch it.",
    },
    {
      q: "Which is <b>not</b> one of the three OOP principles in Java?",
      options: ["Encapsulation", "Abstraction", "Inheritance", "Polymorphism"],
      answer: 1,
      why: "Abstraction is an <i>essential element</i> of OOP but not listed among the three principles. The three are Encapsulation, Inheritance, Polymorphism.",
    },
    {
      q: "What file does <code>javac Example.java</code> produce?",
      options: ["Example.exe", "Example.obj", "Example.class", "Example.jar"],
      answer: 2,
      why: "The compiler produces a <code>.class</code> file containing bytecode — one file per class.",
    },
    {
      q: "Which identifier is <b>illegal</b> in Java?",
      options: ["$test", "count", "2count", "this_is_ok"],
      answer: 2,
      why: "Identifiers may not begin with a digit. <code>$</code> and <code>_</code> are allowed; hyphens and slashes are not.",
    },
    {
      q: "How many Java keywords are currently defined (per the slide deck)?",
      options: ["50", "61", "67", "75"],
      answer: 2,
      why: "67 keywords total; 16 of them are context-sensitive.",
    },
  ],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "oop-core",
      title: "OOP Is the Core of Java",
      body: `
        <ul>
          <li>Object-oriented programming (OOP) is at the <b>core</b> of Java.</li>
          <li>All Java programs are, to at least some extent, <b>object-oriented</b>.</li>
          <li>OOP is so integral to Java that you should understand its basic principles
              <b>before</b> writing even simple Java programs.</li>
        </ul>
        <p>That is why this chapter opens with the theoretical aspects of OOP, and only
        <i>then</i> introduces the first program.</p>
      `,
      why: "Exam framing: 'why does Chapter 2 start with theory before code?' Answer: OOP is so central to Java that the mental model must come first.",
    },

    {
      id: "two-paradigms",
      title: "Two Paradigms: Process-Oriented vs Object-Oriented",
      body: `
        <p>Every program is made of two elements: <b>code</b> and <b>data</b>.
        A program can be conceptually organized around one or the other —
        around <i>what is happening</i>, or around <i>who is being affected</i>.</p>

        <div class="compare-wrap">
          <table>
            <thead>
              <tr><th>&nbsp;</th><th>Process-oriented</th><th>Object-oriented</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Focus</th>
                <td>"What is happening" — linear steps.</td>
                <td>"Who is being affected" — objects and their interfaces.</td></tr>
              <tr><th scope="row">Characterization</th>
                <td><b>Code acting on data.</b></td>
                <td><b>Data controlling access to code.</b></td></tr>
              <tr><th scope="row">Typical language</th>
                <td>C (procedural).</td>
                <td>Java, C++, Smalltalk.</td></tr>
              <tr><th scope="row">Breaks down when…</th>
                <td>Program grows large and complex.</td>
                <td>Designed specifically to manage growing complexity.</td></tr>
            </tbody>
          </table>
        </div>
      `,
      why: "The two phrases — <i>code acting on data</i> and <i>data controlling access to code</i> — are classic fill-in-the-blank exam material.",
    },

    {
      id: "abstraction",
      title: "Abstraction — Managing Complexity",
      body: `
        <ul>
          <li><b>Abstraction</b> is an essential element of OOP. Humans manage complexity <b>through</b> abstraction.</li>
          <li>The main tool is <b>hierarchical classification</b> — layering the semantics of a
              complex system so each layer is manageable.</li>
          <li>In programs, the data from a process-oriented program is transformed into its
              <b>component objects</b>.</li>
          <li>Sequences of process steps become a collection of <b>messages</b> between those objects.</li>
          <li>Each object describes its own unique <b>behavior</b>. Objects become concrete entities
              that respond to messages telling them to do something — <i>this is the essence of OOP</i>.</li>
        </ul>
      `,
      why: "Two keywords the exam reuses: <b>hierarchical classification</b> and <b>messages between objects</b>. Abstraction is an <i>essential element</i> of OOP — not one of the three principles.",
    },

    {
      id: "encapsulation",
      title: "Encapsulation",
      body: `
        <p><b>Encapsulation</b> is the mechanism that binds together code and the data it
        manipulates — a <b>protective wrapper</b> that prevents the code and data from being
        arbitrarily accessed by other code defined outside the wrapper.</p>

        <ul>
          <li>In Java, the <b>basis of encapsulation is the class</b>.</li>
          <li>A class defines the <b>structure and behavior</b> (data and code) shared by a set of objects.
              Objects are therefore called <b>instances of a class</b>.</li>
          <li>A class is a <i>logical</i> construct; an object has <i>physical</i> reality.</li>
          <li>Data defined by the class → <b>member variables</b> (aka instance variables).</li>
          <li>Code that operates on that data → <b>member methods</b> (or just methods).</li>
          <li>Members may be marked <code>public</code> (visible to external users) or
              <code>private</code> (accessible only to code inside the class).</li>
        </ul>
      `,
      why: "Core definition + the class/object distinction. Remember: <b>class = logical, object = physical</b>. <code>public</code> is the interface; <code>private</code> hides implementation.",
    },

    {
      id: "inheritance",
      title: "Inheritance",
      body: `
        <p><b>Inheritance</b> is the process by which one object acquires the <b>properties of
        another object</b>. It supports <b>hierarchical classification</b>.</p>

        <ul>
          <li>Inheritance interacts with encapsulation: a subclass receives the superclass's
              attributes plus anything it adds as part of its specialization.</li>
          <li>Build a <b>general class</b> with the traits common to a set of related items, then
              let <b>more specific classes</b> inherit from it, each adding what is unique to it.</li>
          <li>Without inheritance, each object would need to define <i>all</i> its characteristics
              explicitly — unmanageable for complex systems.</li>
        </ul>
      `,
      why: "Definition to memorize word-for-word: 'Inheritance is the process by which one object acquires the properties of another object.' Plus the phrase <b>hierarchical classification</b>.",
    },

    {
      id: "polymorphism",
      title: "Polymorphism",
      body: `
        <p><b>Polymorphism</b> — from Greek, meaning <i>"many forms"</i> — is the feature that
        allows <b>one interface to be used for a general class of actions</b>. The specific action
        is determined by the exact nature of the situation.</p>

        <blockquote>"One interface, multiple methods."</blockquote>

        <p>When polymorphism, encapsulation, and inheritance are combined, they produce a
        programming environment that supports the development of programs that are far more
        <b>robust and scalable</b> than the process-oriented model allows.</p>
      `,
      why: "Tagline: <i>one interface, multiple methods</i>. Exam-favorite: polymorphism = Greek for 'many forms'.",
    },

    {
      id: "first-program",
      title: "A First Simple Program — Example.java",
      body: `
        <pre><code>/*
   This is a simple Java program.
   Call this file "Example.java".
*/
class Example {
    // Your program begins with a call to main().
    public static void main(String[] args) {
        System.out.println("This is a simple Java program.");
    }
}</code></pre>

        <h5>Entering the program</h5>
        <ul>
          <li>Source file name is <b>very important</b> — for this example it must be
              <code>Example.java</code>.</li>
          <li>A source file is officially called a <b>compilation unit</b> — a text file that may
              contain one or more class definitions.</li>
          <li>The compiler requires the <code>.java</code> extension.</li>
          <li>The class name <b>matches</b> the file name by convention
              (required for a <code>public</code> class).</li>
          <li><b>All code must reside inside a class.</b></li>
          <li><b>Java is case-sensitive.</b></li>
        </ul>
      `,
      why: "The Example program is the reference every subsequent exam question points back to. Memorize the 5-line skeleton.",
    },

    {
      id: "closer-look",
      title: "A Closer Look: The <code>main</code> Line",
      body: `
        <p>Line: <code>public static void main(String[] args) {</code></p>
        <ul>
          <li><b><code>public</code></b> — access modifier. <code>main</code> must be
              <code>public</code> because it is called by code <i>outside</i> its class when the
              program starts. (Opposite: <code>private</code>.)</li>
          <li><b><code>static</code></b> — lets <code>main()</code> be called without first
              instantiating the class.</li>
          <li><b><code>void</code></b> — tells the compiler <code>main()</code> does not return a
              value.</li>
          <li><b><code>String[] args</code></b> — a parameter named <code>args</code>, an array of
              <code>String</code> instances that receives any <b>command-line arguments</b>
              present when the program is executed.</li>
        </ul>

        <h5>Output line</h5>
        <p><code>System.out.println("This is a simple Java program.");</code></p>
        <ul>
          <li><b><code>System</code></b> is a predefined class that provides access to the system.</li>
          <li><b><code>out</code></b> is the output stream connected to the console.</li>
          <li><b><code>println()</code></b> is a built-in method that displays the argument
              followed by a <b>newline</b>.</li>
          <li>Ends with a <b>semicolon</b> — most statements in Java do.</li>
        </ul>
      `,
      why: "Each token on the <code>main</code> line has a standard one-line explanation. Expect to be asked what happens if you drop <code>public</code>, <code>static</code>, or the <code>String[] args</code>.",
    },

    {
      id: "compile-run",
      title: "Compiling and Running",
      body: `
        <pre><code>C:\\&gt; javac Example.java    &larr; compiler produces Example.class (bytecode)
C:\\&gt; java Example          &larr; launcher runs the class</code></pre>

        <ul>
          <li><code>javac</code> is the <b>compiler</b>; it produces <code>Example.class</code>,
              which contains the <b>bytecode</b> version of the program.</li>
          <li>Bytecode is the <b>intermediate representation</b> of the program, containing
              instructions the <b>JVM</b> will execute.</li>
          <li><code>java</code> is the <b>Java application launcher</b>. Note: pass the
              <b>class name</b>, <i>not</i> the file name — no <code>.class</code> suffix.</li>
          <li>When source is compiled, <b>each class</b> is put into its <b>own</b> output file,
              named after the class, with the <code>.class</code> extension.</li>
        </ul>
      `,
      why: "Classic trap: running <code>java Example.class</code> fails — launcher wants the class <i>name</i>, not the file. One <code>.class</code> per class, not per source file.",
    },

    {
      id: "second-program",
      title: "A Second Short Program — Variables",
      body: `
        <pre><code>/*
   Here is another short example.
   Call this file "Example2.java".
*/
class Example2 {
    public static void main(String[] args) {
        int num;              // this declares a variable called num
        num = 100;            // this assigns num the value 100
        System.out.println("This is num: " + num);
        num = num * 2;
        System.out.print("The value of num * 2 is ");
        System.out.println(num);
    }
}</code></pre>

        <p><b>Output:</b></p>
        <pre><code>This is num: 100
The value of num * 2 is 200</code></pre>

        <ul>
          <li><code>int num;</code> declares an integer variable — declaration before use.</li>
          <li><code>num = 100;</code> assigns a value.</li>
          <li>The <b>plus sign</b> in <code>"This is num: " + num</code> appends the value of
              <code>num</code> to the preceding string — this is string concatenation.</li>
          <li><code>print()</code> is like <code>println()</code> but <b>without</b> the trailing
              newline.</li>
        </ul>
      `,
      why: "<code>+</code> between a <code>String</code> and an <code>int</code> is <b>concatenation</b>, not arithmetic. This is one of the most common source of confusion in MCQs.",
    },

    {
      id: "control-if",
      title: "The <code>if</code> Statement",
      body: `
        <p>Syntax: <code>if(<i>condition</i>) <i>statement</i>;</code></p>
        <p>The <code>condition</code> is a Boolean expression. If it is true, the statement
        executes; otherwise it is skipped.</p>

        <pre><code>class IfSample {
    public static void main(String[] args) {
        int x, y;
        x = 10;
        y = 20;
        if(x &lt; y) System.out.println("x is less than y");
        x = x * 2;
        if(x == y) System.out.println("x now equal to y");
        x = x * 2;
        if(x &gt; y) System.out.println("x now greater than y");
        // this won't display anything
        if(x == y) System.out.println("you won't see this");
    }
}</code></pre>

        <p><b>Output:</b></p>
        <pre><code>x is less than y
x now equal to y
x now greater than y</code></pre>

        <p><b>Relational operators</b> used: <code>&lt;</code>, <code>&gt;</code>,
        <code>==</code>. Note the <b>double equals</b> for equality — a single <code>=</code>
        is assignment.</p>
      `,
      why: "The <code>=</code> vs <code>==</code> trap is a perennial MCQ. <code>if(x = y)</code> does not compare — it assigns (and in Java fails to compile unless <code>x</code> is <code>boolean</code>).",
    },

    {
      id: "control-for",
      title: "The <code>for</code> Loop",
      body: `
        <p>Syntax: <code>for(<i>initialization</i>; <i>condition</i>; <i>iteration</i>) <i>statement</i>;</code></p>

        <pre><code>class ForTest {
    public static void main(String[] args) {
        int x;
        for(x = 0; x &lt; 10; x = x + 1)
            System.out.println("This is x: " + x);
    }
}</code></pre>

        <p><b>Output:</b></p>
        <pre><code>This is x: 0
This is x: 1
...
This is x: 9</code></pre>

        <ul>
          <li><b>Initialization</b> runs <b>once</b> before the loop starts
              (e.g. <code>x = 0</code>).</li>
          <li><b>Condition</b> is tested at the top of each iteration
              (e.g. <code>x &lt; 10</code>).</li>
          <li><b>Iteration</b> runs after each pass through the loop
              (e.g. <code>x = x + 1</code>; <code>x++</code> is shorthand).</li>
        </ul>
      `,
      why: "Loop runs <b>10 times</b>, from 0 through 9 — the condition <code>x &lt; 10</code> excludes 10. Off-by-one traps live here.",
    },

    {
      id: "blocks",
      title: "Using Blocks of Code",
      body: `
        <p>A <b>block of code</b> is two or more statements grouped together between an
        opening <code>{</code> and a closing <code>}</code>. A block is used as the <b>target</b>
        of another Java statement (e.g. an <code>if</code>, a <code>for</code>, or a method body).</p>

        <pre><code>if(x &lt; y) {       // begin a block
    x = y;
    y = 0;
}                     // end of block</code></pre>

        <pre><code>class BlockTest {
    public static void main(String[] args) {
        int x, y;
        y = 20;
        // the target of this loop is a block
        for(x = 0; x &lt; 10; x++) {
            System.out.println("This is x: " + x);
            System.out.println("This is y: " + y);
            y = y - 2;
        }
    }
}</code></pre>

        <p>Blocks let a single control statement govern an arbitrary number of statements —
        treat them as one logical unit.</p>
      `,
      why: "If the body of an <code>if</code>/<code>for</code>/<code>while</code> is more than one statement, you <b>must</b> use braces. Without them, only the first statement is governed by the control.",
    },

    {
      id: "lexical",
      title: "Lexical Issues",
      body: `
        <p>Java is a <b>free-form language</b> — no special indentation rules. Programs are made
        of five categories of atoms: <b>whitespace</b>, <b>identifiers</b>, <b>literals</b>,
        <b>comments</b>, <b>separators</b> (plus <b>keywords</b>, covered next section).</p>

        <h5>1. Whitespace</h5>
        <p>Whitespace is a <b>space</b>, <b>tab</b>, <b>newline</b>, or <b>form feed</b>.
        You only need at least one whitespace character between tokens that are not already
        separated by an operator or separator.</p>

        <h5>2. Identifiers</h5>
        <ul>
          <li>Used to name classes, variables, and methods.</li>
          <li>May contain uppercase/lowercase letters, digits, underscore <code>_</code>, or
              dollar-sign <code>$</code>. (<code>$</code> is <i>not intended for general use</i>.)</li>
          <li><b>Must not start with a digit</b> — would collide with numeric literals.</li>
          <li>Case-sensitive: <code>VALUE</code> ≠ <code>Value</code>.</li>
          <li>Since <b>JDK 9</b>, <code>_</code> alone is <b>not</b> a legal identifier —
              it is now a reserved keyword.</li>
        </ul>
        <p>Legal: <code>AvgTemp</code>, <code>count</code>, <code>a4</code>, <code>$test</code>,
        <code>this_is_ok</code>. Illegal: <code>2count</code>, <code>high-temp</code>,
        <code>Not/ok</code>.</p>

        <h5>3. Literals</h5>
        <p>A constant value, written with a literal representation of itself.</p>
        <ul>
          <li><code>100</code> — integer</li>
          <li><code>98.6</code> — floating-point</li>
          <li><code>'X'</code> — character</li>
          <li><code>"This is a test"</code> — string</li>
        </ul>

        <h5>4. Comments</h5>
        <p>Three kinds:</p>
        <ol>
          <li><b>Single-line</b>: <code>// to end of line</code></li>
          <li><b>Multiline</b>: <code>/* can span many lines */</code></li>
          <li><b>Documentation</b>: <code>/** used by Javadoc to produce an HTML file that documents your program */</code></li>
        </ol>

        <h5>5. Separators</h5>
        <p>See the <a href="#separators-table">separators table</a> for symbols and purposes.
        Key ones: <code>;</code> terminates statements, <code>{}</code> defines blocks,
        <code>()</code> groups expressions / parameters, <code>[]</code> declares arrays,
        <code>,</code> separates list items, <code>.</code> separates package/class/member.</p>
      `,
      why: "Lexical categories are the skeleton of every parser question. The identifier rules are the most commonly tested.",
    },

    {
      id: "keywords",
      title: "The Java Keywords",
      body: `
        <ul>
          <li><b>67 keywords</b> currently defined in the Java language.</li>
          <li>In general, keywords <b>cannot be used as identifiers</b> (variable, class, method names).</li>
          <li><b>16 are context-sensitive</b> — only keywords when used with the specific feature
              they relate to. They support features added to Java over recent years, so their
              addition <b>did not break existing programs</b>.</li>
          <li>Ten context-sensitive keywords relate to <b>modules</b>:
              <code>exports</code>, <code>module</code>, <code>open</code>, <code>opens</code>,
              <code>provides</code>, <code>requires</code>, <code>to</code>, <code>transitive</code>,
              <code>uses</code>, <code>with</code>.</li>
          <li>Others: <code>record</code> (records), <code>sealed</code>/<code>non-sealed</code>/<code>permits</code>
              (sealed classes and interfaces), <code>yield</code> (enhanced <code>switch</code>),
              <code>var</code> (local variable type inference).</li>
          <li>Since <b>JDK 9</b>, a lone <code>_</code> is a keyword — prevents its use as a name.</li>
          <li><b><code>const</code> and <code>goto</code> are reserved but not used.</b></li>
        </ul>
        <p>See the <a href="#keywords-grid">keyword grid</a> for the full list.</p>
      `,
      why: "Three numbers to commit: <b>67</b> keywords · <b>16</b> context-sensitive · <b>10</b> of those for modules. Plus the two reserved-unused keywords: <code>const</code>, <code>goto</code>.",
    },

    {
      id: "class-libraries",
      title: "The Java Class Libraries",
      body: `
        <p>The sample programs use two built-in items: <code>System.out.println(...)</code> and
        the <code>String</code> class. Both come from the <b>Java standard class libraries</b>.</p>

        <ul>
          <li>The Java environment relies on several built-in class libraries that contain many
              ready-made classes for common tasks: I/O, strings, networking, math, collections,
              GUI, etc.</li>
          <li>Java, as a <i>totality</i>, is a combination of the <b>Java language</b> itself
              plus the <b>standard libraries</b>.</li>
          <li>Knowledge of the libraries is as important as knowledge of the language — later
              chapters introduce them piece by piece.</li>
          <li><code>java.lang</code> is auto-imported into every program; <code>System</code>
              and <code>String</code> live there.</li>
        </ul>
      `,
      why: "One-line takeaway: <i>Java = language + class libraries</i>. You are using the libraries from the very first <code>System.out.println</code> call. <code>java.lang</code> is auto-imported. [VERIFY — confirm with lecturer whether library details are asked in TT.]",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "oop-principles-compare",
      title: "Three OOP principles — definition + one-line handle",
      headers: ["Principle", "One-line definition", "Handle phrase"],
      rows: [
        ["Encapsulation",
         "Mechanism that binds code and data together in a protective wrapper (the class).",
         "Protective wrapper · class is the basis."],
        ["Inheritance",
         "Process by which one object acquires the properties of another object.",
         "Hierarchical classification · general → specific."],
        ["Polymorphism",
         "One interface, multiple methods — specific action determined by the situation.",
         "\"Many forms\" (Greek) · one interface, multiple methods."],
      ],
    },
    {
      id: "separators-table",
      title: "Java separators (from slide deck)",
      headers: ["Symbol", "Name", "Purpose"],
      rows: [
        ["<code>( )</code>", "Parentheses",
         "Parameters in method definition / invocation; precedence in expressions; conditions in control statements; surrounding casts."],
        ["<code>{ }</code>", "Braces",
         "Values of automatically initialized arrays; blocks of code for classes, methods, local scopes."],
        ["<code>[ ]</code>", "Brackets",
         "Declare array types; dereference array values."],
        ["<code>;</code>",   "Semicolon", "Terminates statements."],
        ["<code>,</code>",   "Comma",
         "Separates consecutive identifiers in a variable declaration; chains statements inside a <code>for</code>."],
        ["<code>.</code>",   "Period",
         "Separates package names from subpackages and classes; separates a variable or method from a reference variable."],
        ["<code>::</code>",  "Colons", "Creates a method or constructor reference."],
        ["<code>...</code>", "Ellipsis", "Indicates a variable-arity parameter (varargs)."],
        ["<code>@</code>",   "At-sign", "Begins an annotation."],
      ],
    },
    {
      id: "keywords-grid",
      title: "The 67 Java keywords (context-sensitive ones marked *)",
      headers: ["", "", "", "", "", ""],
      rows: [
        ["abstract",     "assert",    "boolean",    "break",      "byte",       "case"],
        ["catch",        "char",      "class",      "const †",    "continue",   "default"],
        ["do",           "double",    "else",       "enum",       "exports *",  "extends"],
        ["final",        "finally",   "float",      "for",        "goto †",     "if"],
        ["implements",   "import",    "instanceof", "int",        "interface",  "long"],
        ["module *",     "native",    "new",        "non-sealed *","open *",    "opens *"],
        ["package",      "permits *", "private",    "protected",  "provides *", "public"],
        ["record *",     "requires *","return",     "sealed *",   "short",      "static"],
        ["strictfp",     "super",     "switch",     "synchronized","this",      "throw"],
        ["throws",       "to *",      "transient",  "transitive *","try",       "uses *"],
        ["var *",        "void",      "volatile",   "while",      "with *",     "yield *"],
      ],
    },
  ],

  /* ---------- 5. Edge cases ---------- */
  edgeCases: [
    {
      fact: "<b>Identifiers may start with <code>$</code> or <code>_</code></b>, but not with a digit.",
      explain: "A leading digit would collide with a numeric literal. Convention: do not use <code>$</code> yourself — it is reserved for machine-generated code.",
      link: "lexical",
    },
    {
      fact: "Since <b>JDK 9</b>, a lone <code>_</code> is <b>not</b> a legal identifier.",
      explain: "It was promoted to a reserved keyword to free it up for future language features. Old code that used <code>_</code> by itself will fail to compile on JDK 9+.",
      link: "keywords",
    },
    {
      fact: "<code>const</code> and <code>goto</code> are keywords — but Java does not use them.",
      explain: "They are <i>reserved but unused</i>. You cannot name a variable <code>goto</code>, even though the language offers no goto statement. The reservation exists so the keywords could be added later without breaking old code.",
      link: "keywords",
    },
    {
      fact: "<code>main</code> is case-sensitive. <code>Main</code>, <code>MAIN</code>, or <code>Main()</code> will not start your program.",
      explain: "Java is case-sensitive everywhere. The JVM looks for exactly <code>public static void main(String[] args)</code>. A typo produces no compile error — the program just fails to start (\"no main method found\").",
      link: "closer-look",
    },
    {
      fact: "Whitespace is <b>space, tab, newline, or form feed</b> — and that's it.",
      explain: "Indentation style does not matter; you could collapse the whole program to one line, as long as tokens are separated where required.",
      link: "lexical",
    },
    {
      fact: "Context-sensitive keywords (like <code>var</code>, <code>yield</code>, <code>record</code>) do <b>not</b> break old code.",
      explain: "A legacy program that uses <code>var</code> as a variable name keeps compiling — <code>var</code> is only a keyword in the specific position (local variable declaration) where type inference applies.",
      link: "keywords",
    },
    {
      fact: "Each class becomes its <i>own</i> <code>.class</code> file — not one per source file.",
      explain: "If <code>Example.java</code> contains <code>class A</code> and <code>class B</code>, <code>javac</code> emits <code>A.class</code> and <code>B.class</code>. The file name only has to match the <code>public</code> class.",
      link: "compile-run",
    },
    {
      fact: "Run the program with <code>java Example</code> — not <code>java Example.class</code>.",
      explain: "The launcher takes a class <b>name</b>, not a file path. <code>java Example.class</code> will fail with 'Could not find or load main class'.",
      link: "compile-run",
    },
    {
      fact: "In <code>\"value: \" + num</code> the <code>+</code> is <b>concatenation</b>, not arithmetic.",
      explain: "If either operand is a <code>String</code>, <code>+</code> performs string concatenation. So <code>\"\" + 1 + 2</code> is <code>\"12\"</code>, but <code>1 + 2 + \"\"</code> is <code>\"3\"</code> (left-to-right associativity).",
      link: "second-program",
    },
    {
      fact: "A class is a <b>logical</b> construct; an object has <b>physical</b> reality.",
      explain: "You can't interact with a class at runtime — only with instances of it. Instance ≡ object.",
      link: "encapsulation",
    },
  ],

  /* ---------- 6. Common mistakes ---------- */
  commonMistakes: [
    {
      wrong: "<pre><code>if(x = y) System.out.println(\"equal\");</code></pre>",
      correct: "<pre><code>if(x == y) System.out.println(\"equal\");</code></pre>",
      why: "<code>=</code> is assignment. In Java this won't even compile unless <code>x</code> is <code>boolean</code> — the <code>if</code> expects a boolean, and <code>int = int</code> produces an <code>int</code>, not a boolean. Use <code>==</code> for equality.",
    },
    {
      wrong: "<pre><code>static void main(String[] args) { ... }</code></pre>",
      correct: "<pre><code>public static void main(String[] args) { ... }</code></pre>",
      why: "<code>main</code> must be <code>public</code> so it is reachable from outside the class when the program starts. Miss <code>public</code>, <code>static</code>, <code>void</code>, or <code>String[] args</code> and the JVM will not recognize it as the entry point.",
    },
    {
      wrong: "File <code>Hello.java</code> contains:<pre><code>public class World { ... }</code></pre>",
      correct: "Either rename the file to <code>World.java</code>, or rename the class to <code>Hello</code>.",
      why: "The source file's name must match the name of its <code>public</code> class. The compiler enforces this for <code>public</code> classes.",
    },
    {
      wrong: "<pre><code>int 2count;</code></pre>",
      correct: "<pre><code>int count2;   // or count_2, $count2, _count2 (not _ alone)</code></pre>",
      why: "Identifiers cannot start with a digit — the parser would think <code>2</code> is a numeric literal. Digits are allowed after the first character.",
    },
    {
      wrong: "<pre><code>int _ = 10;   // JDK 9+</code></pre>",
      correct: "<pre><code>int _value = 10;   // or any name that isn't just \"_\"</code></pre>",
      why: "Since JDK 9, a lone underscore is a keyword, not an identifier. Use any longer name.",
    },
    {
      wrong: "<pre><code>System.out.println(\"num: \" + 10 + 20);   // prints 1020</code></pre>",
      correct: "<pre><code>System.out.println(\"num: \" + (10 + 20));   // prints 30</code></pre>",
      why: "Left-to-right: <code>\"num: \" + 10</code> first becomes a String, then <code>+ 20</code> concatenates. Parenthesize the arithmetic so it happens before the String joins.",
    },
    {
      wrong: "<pre><code>if(x &gt; 0)\n    System.out.println(\"positive\");\n    System.out.println(\"always prints\");</code></pre>",
      correct: "<pre><code>if(x &gt; 0) {\n    System.out.println(\"positive\");\n    System.out.println(\"only if positive\");\n}</code></pre>",
      why: "Without braces, only the <b>next single statement</b> is governed by the <code>if</code>. The second <code>println</code> runs unconditionally despite the indentation.",
    },
    {
      wrong: "<pre><code>System.out.println(\"hi\")</code></pre>",
      correct: "<pre><code>System.out.println(\"hi\");</code></pre>",
      why: "Statements end with a semicolon. Missing <code>;</code> is the single most common compile error for beginners.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Process-oriented model",
      back: "Program is a series of linear steps. Code acting on data. Typical of C." },
    { front: "Object-oriented model",
      back: "Program organized around its data (objects) and well-defined interfaces to that data. Data controlling access to code." },
    { front: "Abstraction",
      back: "Managing complexity by layering it via hierarchical classification. An essential element of OOP — but not one of the three principles." },
    { front: "Encapsulation",
      back: "Mechanism that binds together code and the data it manipulates — a protective wrapper around both. In Java, the class is the basis." },
    { front: "Inheritance",
      back: "Process by which one object acquires the properties of another object. Supports hierarchical classification." },
    { front: "Polymorphism",
      back: "\"Many forms\" (Greek). One interface, multiple methods. The specific action is decided by the situation." },
    { front: "Class",
      back: "A logical construct that defines the structure and behavior shared by a set of objects." },
    { front: "Object",
      back: "An instance of a class. A class is logical; an object has physical reality." },
    { front: "Member variable (instance variable)",
      back: "Data defined inside a class." },
    { front: "Member method",
      back: "Code inside a class that operates on that class's data." },
    { front: "public",
      back: "Access modifier. A public member can be accessed by code outside the class. Required on main()." },
    { front: "private",
      back: "Access modifier. A private member is only accessible to code inside the same class." },
    { front: "static (on main)",
      back: "Lets main() be called without instantiating the class." },
    { front: "void (on main)",
      back: "Tells the compiler main() does not return a value." },
    { front: "String[] args",
      back: "Parameter that receives command-line arguments as an array of String instances." },
    { front: "javac",
      back: "The Java compiler. Reads .java source and emits .class bytecode files — one per class." },
    { front: "java",
      back: "The Java application launcher. Takes a class name (not a file) and runs it in the JVM." },
    { front: "Compilation unit",
      back: "Official name for a Java source file. A text file containing one or more class definitions, using the .java extension." },
    { front: "Bytecode",
      back: "The intermediate representation produced by javac — instructions the JVM executes." },
    { front: "Identifier",
      back: "Name for a class, variable, or method. Letters/digits/_/$; must not start with a digit; case-sensitive." },
    { front: "Literal",
      back: "A constant value written in its own form: 100, 98.6, 'X', \"text\"." },
    { front: "Documentation comment",
      back: "Comment of the form /** ... */ used by Javadoc to produce an HTML documentation file." },
    { front: "Free-form language",
      back: "Whitespace only separates tokens; indentation is not significant. Java is free-form." },
    { front: "Total Java keywords",
      back: "67 — of which 16 are context-sensitive." },
    { front: "const and goto",
      back: "Reserved Java keywords that are not actually used by the language." },
    { front: "Underscore identifier (JDK 9+)",
      back: "A lone _ is no longer a legal identifier; it is a reserved keyword." },
  ],

  /* ---------- 8. Exam questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Which phrase best describes an object-oriented program?",
        options: [
          "Code acting on data.",
          "Data controlling access to code.",
          "Functions sharing global state.",
          "A series of linear steps.",
        ],
        answer: 1,
      },
      {
        q: "Which is <b>not</b> one of the three OOP principles?",
        options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"],
        answer: 2,
        why: "Abstraction is an essential element of OOP but is not listed among the three principles (Encapsulation, Inheritance, Polymorphism).",
      },
      {
        q: "In Java, the basis of encapsulation is the:",
        options: ["method", "package", "class", "module"],
        answer: 2,
      },
      {
        q: "Polymorphism is from Greek meaning:",
        options: ["\"one shape\"", "\"many forms\"", "\"fixed state\"", "\"many names\""],
        answer: 1,
      },
      {
        q: "<code>javac Example.java</code> produces:",
        options: ["Example.exe", "Example.obj", "Example.class", "Example.o"],
        answer: 2,
      },
      {
        q: "Which identifier is <b>illegal</b>?",
        options: ["$value", "_value", "value2", "2value"],
        answer: 3,
        why: "Identifiers cannot start with a digit.",
      },
      {
        q: "How many Java keywords are currently defined (per lecture)?",
        options: ["50", "61", "67", "77"],
        answer: 2,
      },
      {
        q: "How many of those keywords are context-sensitive?",
        options: ["10", "12", "16", "18"],
        answer: 2,
      },
      {
        q: "Which pair of keywords is <b>reserved but not used</b>?",
        options: ["native, volatile", "const, goto", "yield, var", "strictfp, transient"],
        answer: 1,
      },
      {
        q: "On the line <code>public static void main(String[] args)</code>, what is <code>static</code> for?",
        options: [
          "Makes main return a constant value.",
          "Lets main be called without instantiating the class.",
          "Makes args immutable.",
          "Prevents other classes from overriding main.",
        ],
        answer: 1,
      },
      {
        q: "Which is a <b>legal</b> single-line comment in Java?",
        options: ["# this is a comment", "// this is a comment", "<!-- this is a comment -->", "-- this is a comment"],
        answer: 1,
      },
      {
        q: "The output of <code>System.out.println(\"x: \" + 10 + 20);</code> is:",
        options: ["x: 30", "x: 1020", "x: 10 20", "compile error"],
        answer: 1,
        why: "Left-to-right: \"x: \" + 10 becomes the String \"x: 10\", then + 20 concatenates to \"x: 1020\".",
      },
      {
        q: "Which statement is TRUE?",
        options: [
          "A class has physical reality; an object is logical.",
          "Both class and object are logical.",
          "A class is logical; an object has physical reality.",
          "Both class and object have physical reality.",
        ],
        answer: 2,
      },
      {
        q: "The <code>for</code> loop <code>for(x = 0; x &lt; 10; x++)</code> runs how many times?",
        options: ["9", "10", "11", "infinite"],
        answer: 1,
      },
      {
        q: "Java whitespace includes:",
        options: [
          "Only spaces.",
          "Space and tab.",
          "Space, tab, and newline.",
          "Space, tab, newline, and form feed.",
        ],
        answer: 3,
      },
    ],

    short: [
      {
        q: "State the two fundamental characterizations of process-oriented vs object-oriented programs.",
        model: "Process-oriented: code acting on data — a series of linear steps. Object-oriented: data controlling access to code — a program organized around objects and well-defined interfaces to their data.",
      },
      {
        q: "Define the three OOP principles in one line each.",
        model: "Encapsulation — the mechanism that binds code and data in a protective wrapper (the class). Inheritance — the process by which one object acquires the properties of another, supporting hierarchical classification. Polymorphism — one interface used for a general class of actions, the specific action determined by the situation (\"one interface, multiple methods\").",
      },
      {
        q: "Explain what each token on the line <code>public static void main(String[] args)</code> is for.",
        model: "public — access modifier; main must be callable by code outside the class. static — lets main() be called without instantiating the class. void — main returns no value. String[] args — a parameter, an array of String instances, which receives any command-line arguments present when the program is executed.",
      },
      {
        q: "Describe the compile-and-run cycle for a minimal Java program.",
        model: "1) Write the source in a file whose name matches the public class (e.g. Example.java). 2) Run <code>javac Example.java</code>; the compiler produces Example.class containing bytecode. 3) Run <code>java Example</code>; the launcher starts the JVM which executes the bytecode, calling the program's main() method. Each class in the source becomes its own .class file.",
      },
      {
        q: "State the rules for a legal Java identifier and give three legal and three illegal examples.",
        model: "Rules: letters, digits, underscore, or dollar-sign; must not begin with a digit; case-sensitive; since JDK 9 a lone underscore is reserved. Legal: AvgTemp, count, $test, this_is_ok. Illegal: 2count (starts with digit), high-temp (hyphen), Not/ok (slash), _ alone (JDK 9+).",
      },
      {
        q: "Why was the keyword <code>var</code> added to Java without breaking existing programs?",
        model: "<code>var</code> is context-sensitive. It is only interpreted as a keyword in the specific position where local variable type inference applies (a local variable declaration); elsewhere — for example as a variable name in old code — it is still treated as an ordinary identifier. That is why all 16 context-sensitive keywords could be added without breaking legacy programs.",
      },
    ],

    past: [
      {
        source: "TT · past term tests",
        q: "Define encapsulation, inheritance, and polymorphism, and give one short example of each.",
        hint: "Use the three one-line definitions from the Theory section. Examples: encapsulation — a <code>BankAccount</code> class keeps <code>balance</code> private and exposes <code>deposit()</code>/<code>withdraw()</code>. Inheritance — <code>Dog extends Animal</code>. Polymorphism — <code>Shape.draw()</code> behaves differently for <code>Circle</code> vs <code>Square</code>. [VERIFY — confirm against PB/TT.]",
      },
      {
        source: "TT · past term tests",
        q: "Write the output of a short program involving <code>int</code> variables, <code>if</code>, and a <code>for</code> loop.",
        hint: "Trace the loop by hand. Remember the <code>for</code> header = init; cond; iter. Watch for <code>=</code> vs <code>==</code> traps and for <code>+</code> being concatenation when a String is involved.",
      },
      {
        source: "TT · past term tests",
        q: "What is a compilation unit? What are the rules about file naming for a Java source file?",
        hint: "Compilation unit = a Java source (.java) file — a text file containing one or more class definitions. Filename must use the <code>.java</code> extension and must match the name of the <code>public</code> class in it.",
      },
      {
        source: "TT · past term tests",
        q: "List the three kinds of Java comments and the delimiters for each.",
        hint: "Single-line: <code>//…</code>. Multiline: <code>/*…*/</code>. Documentation: <code>/**…*/</code> (used by Javadoc to produce HTML documentation).",
      },
      {
        source: "Typical past-paper MCQ",
        q: "How many Java keywords are there, and how many are context-sensitive?",
        hint: "67 total · 16 context-sensitive · 10 of those relate to modules. <code>const</code> and <code>goto</code> are reserved but unused.",
      },
    ],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Two paradigms",
      items: [
        "Process-oriented = code acting on data (linear steps, C).",
        "Object-oriented = data controlling access to code (objects + interfaces, Java).",
        "OOP was conceived to manage <i>growing complexity</i>.",
      ],
    },
    {
      title: "Three OOP principles",
      items: [
        "Encapsulation — protective wrapper (class is the basis).",
        "Inheritance — object acquires properties of another.",
        "Polymorphism — one interface, multiple methods.",
        "Abstraction = an essential element, <i>not</i> one of the three.",
      ],
    },
    {
      title: "Minimal program skeleton",
      items: [
        "<code>class Example {</code>",
        "&nbsp;&nbsp;<code>public static void main(String[] args) {</code>",
        "&nbsp;&nbsp;&nbsp;&nbsp;<code>System.out.println(\"Hello\");</code>",
        "&nbsp;&nbsp;<code>}</code>",
        "<code>}</code>",
      ],
    },
    {
      title: "Compile + run",
      items: [
        "<code>javac Example.java</code> → <code>Example.class</code> (bytecode).",
        "<code>java Example</code> — pass the <b>class name</b>, not the file.",
        "One <code>.class</code> file per <b>class</b>, not per source file.",
      ],
    },
    {
      title: "main() line decoded",
      items: [
        "<code>public</code> — callable from outside the class.",
        "<code>static</code> — no instance needed.",
        "<code>void</code> — returns nothing.",
        "<code>String[] args</code> — command-line arguments.",
      ],
    },
    {
      title: "Identifier rules",
      items: [
        "Letters / digits / <code>_</code> / <code>$</code>.",
        "Must <b>not</b> start with a digit.",
        "Case-sensitive: <code>VALUE</code> ≠ <code>Value</code>.",
        "JDK 9+: lone <code>_</code> is a keyword, not a name.",
      ],
    },
    {
      title: "Comments × 3",
      items: [
        "<code>// single-line</code>",
        "<code>/* multiline */</code>",
        "<code>/** documentation */</code> — fed to Javadoc.",
      ],
    },
    {
      title: "Keyword numbers",
      items: [
        "<b>67</b> keywords total.",
        "<b>16</b> are context-sensitive.",
        "<b>10</b> of those relate to modules.",
        "<code>const</code> and <code>goto</code> — reserved but unused.",
        "Lone <code>_</code> — reserved (JDK 9+).",
      ],
    },
    {
      title: "Trap answers",
      items: [
        "<code>=</code> assigns, <code>==</code> compares.",
        "<code>+</code> with a String = concatenation, not arithmetic.",
        "Class = logical · Object = physical.",
        "<code>java Example.class</code> fails — use <code>java Example</code>.",
        "Filename must match the <code>public</code> class name.",
      ],
    },
  ],
};

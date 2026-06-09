/* =============================================================
   Chapter 6 — Introducing Classes
   Source: L06_CH06 slides + Schildt Ch.6.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[6] = {
  n: 6,
  title: "Introducing Classes",
  subtitle: "Chapter 6 · Lecture 06",
  pdfPath: "../assets/pdfs/L06_CH06_Introducing_Classes.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "State what a <b>class</b> is (a template that defines a new data type) and what an <b>object</b> is (an instance of a class).",
    "Write the <b>general form</b> of a class declaration — <code>class</code> keyword, <b>instance variables</b>, and <b>methods</b>, collectively the <b>members</b>.",
    "Declare and instantiate an object in <b>two steps</b>: declare a reference variable, then allocate with <code>new</code>.",
    "Use the <b>dot (.) operator</b> to access instance variables and methods of an object from outside its class.",
    "Explain what <code>new</code> does: dynamically allocates memory at run time and returns a <b>reference</b> to the object.",
    "Explain why primitives (<code>int</code>, <code>char</code>, …) are <b>not</b> allocated with <code>new</code>.",
    "Distinguish a class (logical construct) from an object (physical reality — occupies memory).",
    "Reason about <b>reference assignment</b>: after <code>b2 = b1</code>, both variables refer to the <b>same object</b>, not a copy.",
    "Use <code>null</code> to signal that a reference refers to <b>no object</b>.",
    "Write the <b>general form of a method</b> — return type, name, parameter list, body — and use <code>void</code> when nothing is returned.",
    "Describe how member access differs <b>inside</b> the class (direct) and <b>outside</b> (via dot operator on an object).",
    "Distinguish a <b>parameter</b> (variable in method signature) from an <b>argument</b> (value passed at the call site).",
    "Write a <b>constructor</b>: same name as class, no return type (not even <code>void</code>), auto-invoked by <code>new</code>.",
    "Recite the <b>default values</b> for uninitialized instance variables: <code>0</code> for numerics, <code>null</code> for references, <code>false</code> for booleans.",
    "Explain when Java supplies a <b>default (no-arg) constructor</b> automatically.",
    "Use a <b>parameterized constructor</b> to initialize fields at creation time.",
    "Use the <code>this</code> keyword to refer to the current object and to resolve <b>instance-variable hiding</b> by local variables/parameters.",
    "Explain how <b>garbage collection</b> reclaims memory when no references remain — no explicit destroy needed.",
  ],

  /* ---------- 2. Pre-quiz (empty per scope) ---------- */
  preQuiz: [],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "class-fundamentals",
      title: "Class Fundamentals",
      body: `
        <p>A <b>class defines a new data type</b>. Once defined, that new type can be used to create <b>objects</b> of that type.</p>
        <ul>
          <li>A <b>class</b> is a <b>template</b> for an object.</li>
          <li>An <b>object</b> is an <b>instance</b> of a class.</li>
          <li>The words <i>object</i> and <i>instance</i> are often used interchangeably.</li>
        </ul>
        <p>Classes in earlier chapters mostly existed to hold <code>main()</code> so we could demonstrate Java syntax. From this chapter on, classes model real data and behaviour.</p>
      `,
      why: "'A class is a template; an object is an instance' is the one-line answer to every 'define class vs object' question.",
    },

    {
      id: "general-form",
      title: "The General Form of a Class",
      body: `
        <p>A class is declared with the <code>class</code> keyword. Simplified form:</p>
        <pre><code>class classname {
    type instance-variable1;
    type instance-variable2;
    // ...
    type instance-variableN;

    type methodname1(parameter-list) {
        // body of method
    }
    type methodname2(parameter-list) {
        // body of method
    }
    // ...
}</code></pre>
        <ul>
          <li>Variables declared inside a class are <b>instance variables</b>.</li>
          <li>Code lives in <b>methods</b>.</li>
          <li>Variables + methods together are the <b>members</b> of the class.</li>
          <li>Usually methods read and modify the instance variables — methods decide how the class's data can be used.</li>
          <li>Each <b>instance</b> has its own copy of the instance variables — one object's data is separate from another's.</li>
          <li>A class <b>does not need</b> a <code>main()</code> method. You only add one if the class is the program's entry point. Most methods you write will not be <code>static</code> or <code>public</code>.</li>
        </ul>
      `,
      why: "Learn the three nouns: <b>instance variables</b>, <b>methods</b>, <b>members</b>. They appear in every definitional MCQ.",
    },

    {
      id: "simple-box",
      title: "A Simple Class — <code>Box</code>",
      body: `
        <pre><code>class Box {
    double width;
    double height;
    double depth;
}</code></pre>
        <p>This declaration creates a new type named <code>Box</code>. It defines a <b>template</b> — no object yet exists. To actually create a <code>Box</code>, use <code>new</code>:</p>
        <pre><code>Box mybox = new Box();   // create a Box object called mybox</code></pre>
        <p>After that statement, <code>mybox</code> refers to a real <code>Box</code> instance in memory that holds its own <code>width</code>, <code>height</code>, <code>depth</code>.</p>
        <p>Access the instance variables with the <b>dot operator</b>:</p>
        <pre><code>mybox.width = 100;</code></pre>
        <blockquote>
          Formally, Java categorises <code>.</code> as a <b>separator</b>, not an operator — even though we commonly call it the "dot operator". It links an object's name with one of its members (variable or method).
        </blockquote>
      `,
      why: "Memorize the exact idiom <code>Type var = new Type();</code> — it's the backbone of every later example.",
    },

    {
      id: "full-example",
      title: "Full Example — <code>BoxDemo</code>",
      body: `
        <pre><code>// A program that uses the Box class. Call this file BoxDemo.java
class Box {
    double width;
    double height;
    double depth;
}

class BoxDemo {
    public static void main(String[] args) {
        Box mybox = new Box();
        double vol;
        // assign values to mybox's instance variables
        mybox.width  = 10;
        mybox.height = 20;
        mybox.depth  = 15;

        vol = mybox.width * mybox.height * mybox.depth;
        System.out.println("Volume is " + vol);   // 3000.0
    }
}</code></pre>
        <p>Each new <code>Box</code> has its <b>own</b> copies of <code>width</code>, <code>height</code>, <code>depth</code>. Creating <code>mybox1</code> and <code>mybox2</code> and assigning different dimensions produces two independent states.</p>
      `,
      why: "The 'two boxes with independent state' demo is the canonical exam example for the <b>per-instance copy</b> rule.",
    },

    {
      id: "declaring-objects",
      title: "Declaring Objects — Two Steps",
      body: `
        <ol>
          <li><b>Declare</b> a variable of the class type. This variable does <b>not</b> itself hold an object — only a <b>reference</b> that can refer to one.</li>
          <li><b>Allocate</b> an actual object with <code>new</code>, which returns a reference, and store that reference in the variable.</li>
        </ol>
        <pre><code>Box mybox;              // step 1 — reference, no object yet
mybox = new Box();      // step 2 — allocate object, store reference</code></pre>
        <p>Usually written as one line:</p>
        <pre><code>Box mybox = new Box();</code></pre>
        <blockquote>
          In Java, <b>all class objects must be dynamically allocated</b>. There is no stack-allocated object syntax like C++'s <code>Box mybox;</code> creating an object.
        </blockquote>
      `,
      why: "'What does <code>Box mybox;</code> alone do?' → creates a reference capable of holding a <code>Box</code>, not an object. Classic MCQ.",
    },

    {
      id: "new-operator",
      title: "A Closer Look at <code>new</code>",
      body: `
        <p>General form:</p>
        <pre><code>class-var = new classname();</code></pre>
        <ul>
          <li><code>classname()</code> — the class name followed by parentheses — specifies the <b>constructor</b> call.</li>
          <li>A <b>constructor</b> defines what happens when an object is created.</li>
          <li>If you don't declare any constructor, Java supplies a <b>default constructor</b>.</li>
          <li><code>new</code> <b>dynamically allocates</b> memory at run time and returns a <b>reference</b> (essentially the object's address).</li>
        </ul>

        <h5>Why no <code>new</code> for primitives?</h5>
        <p>Java's primitive types (<code>int</code>, <code>char</code>, <code>double</code>, …) are <b>not implemented as objects</b>. They're plain values, for efficiency. Only class objects are dynamically allocated.</p>

        <h5>Allocation can fail</h5>
        <p>Memory is finite. If <code>new</code> cannot get enough memory, a <b>run-time exception</b> is thrown (e.g., <code>OutOfMemoryError</code> [VERIFY — slide only says 'run-time exception']).</p>
      `,
      why: "Two exam-weighted facts: <code>new</code> calls the constructor, and primitives don't use <code>new</code>.",
    },

    {
      id: "class-vs-object",
      title: "Class vs Object",
      body: `
        <ul>
          <li>A <b>class</b> is a <b>logical construct</b> — a new data type, a framework that defines relationships between its members.</li>
          <li>An <b>object</b> has <b>physical reality</b> — it occupies space in memory.</li>
          <li>A class can produce many objects; each object is an instance of exactly one class.</li>
        </ul>
      `,
      why: "Short-answer gift: class = logical, object = physical. Learn the two adjectives.",
    },

    {
      id: "reference-assignment",
      title: "Assigning Object Reference Variables",
      body: `
        <p>Assigning one reference variable to another does <b>not copy the object</b> — both variables end up referring to the <b>same</b> object.</p>
        <pre><code>Box b1 = new Box();
Box b2 = b1;       // b2 now refers to the SAME object as b1</code></pre>
        <p>Changes made through <code>b1</code> are visible through <code>b2</code>, because there is only one object.</p>

        <h5><code>null</code> — the absence of an object</h5>
        <pre><code>b1 = null;         // b1 refers to no object; b2 still refers to the Box</code></pre>
        <p>The object survives as long as <b>any</b> reference still points to it. When the last reference disappears, garbage collection can reclaim it.</p>
      `,
      why: "'Does <code>b2 = b1</code> copy the object?' No — it copies the reference. Aliasing is the root of many bugs, hence the MCQ.",
    },

    {
      id: "methods-general-form",
      title: "Introducing Methods — General Form",
      body: `
        <pre><code>type name(parameter-list) {
    // body of method
}</code></pre>
        <ul>
          <li><b>type</b> — return type. Any valid type including class types. If the method returns nothing, use <code>void</code>.</li>
          <li><b>name</b> — any legal identifier that isn't already used in the current scope.</li>
          <li><b>parameter-list</b> — comma-separated <code>type identifier</code> pairs. Empty when the method takes no parameters.</li>
        </ul>
        <p>Methods sit <b>inside</b> the class alongside instance variables — they form the two kinds of class member.</p>
      `,
      why: "Exam staple: 'return <code>void</code> if no value'. Parameter list syntax is another common blank-fill.",
    },

    {
      id: "adding-method",
      title: "Adding a Method to the Box Class",
      body: `
        <pre><code>class Box {
    double width;
    double height;
    double depth;

    // display volume of a box
    void volume() {
        System.out.print("Volume is ");
        System.out.println(width * height * depth);
    }
}</code></pre>
        <p>Call it via the dot operator on an instance:</p>
        <pre><code>mybox1.volume();   // prints volume of mybox1
mybox2.volume();   // prints volume of mybox2</code></pre>
        <p>Inside <code>volume()</code>, the instance variables <code>width</code>, <code>height</code>, <code>depth</code> are referred to <b>directly</b> — no dot needed, because the method is in the same class.</p>
      `,
      why: "Inside the class: direct access. Outside the class: dot operator on an object. This line alone answers half the chapter's MCQs.",
    },

    {
      id: "accessing-members",
      title: "Accessing Members",
      body: `
        <ul>
          <li>From <b>outside</b> the class: access instance variables and methods via an object, using the dot operator (<code>mybox.width</code>, <code>mybox.volume()</code>).</li>
          <li>From <b>inside</b> the same class: refer to instance variables and methods <b>directly</b>, by name.</li>
        </ul>
        <p>The distinction is about where the <b>caller's code</b> lives, not where the members are declared.</p>
      `,
      why: "One-bullet rule per side. Comes up every exam as 'which line is illegal?'.",
    },

    {
      id: "returning-value",
      title: "Returning a Value",
      body: `
        <p>A method can compute a value and return it to the caller with <code>return</code>. The method's declared return type must match the expression's type (or be compatible).</p>
        <pre><code>class Box {
    double width, height, depth;

    double volume() {                  // returns a double
        return width * height * depth;
    }
}</code></pre>
        <p>Now the caller can use the value:</p>
        <pre><code>vol = mybox1.volume();
System.out.println("Volume is " + vol);

// Or inline — call is an expression:
System.out.println("Volume is " + mybox1.volume());</code></pre>
        <p>Because a value-returning method invocation <b>is itself an expression</b>, it can appear anywhere an expression of the return type is valid.</p>
      `,
      why: "'A method call is an expression' unlocks the common 'pass it straight into <code>println</code>' idiom.",
    },

    {
      id: "parameters-vs-arguments",
      title: "Parameter vs Argument",
      body: `
        <ul>
          <li><b>Parameter</b> — variable defined in the method signature that <b>receives</b> a value when the method is called.</li>
          <li><b>Argument</b> — the value <b>passed</b> to the method at the call site.</li>
        </ul>
        <pre><code>int square(int i) {       // i is the PARAMETER
    return i * i;
}

square(100);              // 100 is the ARGUMENT</code></pre>
        <p>Use the distinction precisely — examiners do.</p>
      `,
      why: "Definitional MCQ that rewards exact wording. Parameter = declaration; argument = call-site value.",
    },

    {
      id: "parameterized-method",
      title: "Parameterized Method Example",
      body: `
        <pre><code>class Box {
    double width, height, depth;

    double volume() {
        return width * height * depth;
    }

    // sets dimensions of box
    void setDim(double w, double h, double d) {
        width  = w;
        height = h;
        depth  = d;
    }
}</code></pre>
        <pre><code>mybox1.setDim(10, 20, 15);
mybox2.setDim(3, 6, 9);
System.out.println("Volume is " + mybox1.volume());   // 3000.0
System.out.println("Volume is " + mybox2.volume());   // 162.0</code></pre>
        <p>Parameters let one method serve many cases — the same <code>setDim</code> initialises any <code>Box</code>.</p>
      `,
      why: "Parameterized methods replace 'assign each field from outside' with a single clean call — a common refactor step in written questions.",
    },

    {
      id: "constructors",
      title: "Constructors",
      body: `
        <p>A <b>constructor</b> initialises an object at the moment of creation. It is:</p>
        <ul>
          <li><b>Named the same as the class</b>.</li>
          <li><b>No return type</b> — not even <code>void</code> (implicit return type is the class type itself).</li>
          <li><b>Automatically called</b> by <code>new</code> before <code>new</code> completes.</li>
          <li>Syntactically similar to a method otherwise.</li>
        </ul>

        <pre><code>class Box {
    double width, height, depth;

    // Constructor for Box
    Box() {
        System.out.println("Constructing Box");
        width  = 10;
        height = 10;
        depth  = 10;
    }

    double volume() {
        return width * height * depth;
    }
}</code></pre>
        <p>Every <code>new Box()</code> now prints the message and starts with all dimensions set to 10. The parentheses after the class name in <code>new Box()</code> were always a constructor call — they're just more obviously so now.</p>
      `,
      why: "'Why no return type?' → implicit return type is the class itself. Frequent viva question.",
    },

    {
      id: "default-constructor",
      title: "Default Constructor and Default Field Values",
      body: `
        <p>If you <b>do not declare any constructor</b>, Java supplies a <b>default (no-arg) constructor</b> automatically. It takes no arguments and does nothing beyond allocating the object.</p>

        <h5>Default values of uninitialised instance variables</h5>
        <table>
          <thead><tr><th>Type</th><th>Default</th></tr></thead>
          <tbody>
            <tr><td>Numeric (<code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>, <code>char</code>)</td><td><code>0</code> (or <code>\\u0000</code> for <code>char</code>) [VERIFY — slide says 'zero' for numerics]</td></tr>
            <tr><td>Reference (any class type)</td><td><code>null</code></td></tr>
            <tr><td><code>boolean</code></td><td><code>false</code></td></tr>
          </tbody>
        </table>
        <blockquote>
          These defaults apply to <b>instance variables</b>. <b>Local variables</b> have NO default — they must be explicitly initialised before use.
        </blockquote>
      `,
      why: "Default-value MCQs are almost guaranteed. Memorise: 0, null, false.",
    },

    {
      id: "parameterized-constructor",
      title: "Parameterized Constructors",
      body: `
        <p>Constructors can take parameters — often used to initialise fields directly from the creation call:</p>
        <pre><code>class Box {
    double width, height, depth;

    Box(double w, double h, double d) {
        width  = w;
        height = h;
        depth  = d;
    }

    double volume() {
        return width * height * depth;
    }
}</code></pre>
        <pre><code>Box mybox1 = new Box(10, 20, 15);
Box mybox2 = new Box(3, 6, 9);
System.out.println("Volume is " + mybox1.volume());   // 3000.0
System.out.println("Volume is " + mybox2.volume());   // 162.0</code></pre>
        <blockquote>
          <b>Important:</b> once you declare <b>any</b> constructor, Java <b>no longer</b> supplies the default no-arg one. So after adding <code>Box(double, double, double)</code>, the line <code>new Box()</code> would fail to compile unless you also declare a no-arg constructor explicitly. [VERIFY — not shown explicitly in slides, but standard Java behaviour.]
        </blockquote>
      `,
      why: "Adding a parameterized constructor silently removes the default no-arg one — a common source of 'why won't it compile?' bugs.",
    },

    {
      id: "this-keyword",
      title: "The <code>this</code> Keyword",
      body: `
        <p><code>this</code> is a reference to <b>the object on which the current method (or constructor) was invoked</b>. Usable anywhere a reference of the current class type is valid.</p>

        <h5>Redundant use (works but unnecessary)</h5>
        <pre><code>Box(double w, double h, double d) {
    this.width  = w;
    this.height = h;
    this.depth  = d;
}</code></pre>
        <p>Here <code>this.width</code> and <code>width</code> mean the same thing, so the <code>this.</code> is redundant.</p>
      `,
      why: "<code>this</code> isn't magic — it's a reference to the current object. Essential for the hiding rule below.",
    },

    {
      id: "instance-variable-hiding",
      title: "Instance Variable Hiding",
      body: `
        <p>You <b>cannot</b> declare two local variables with the same name in overlapping scopes. But a local variable (or method parameter) <b>is allowed</b> to share a name with an instance variable. When it does, the local <b>hides</b> the instance variable inside that scope.</p>

        <h5>The classic hiding bug</h5>
        <pre><code>Box(double width, double height, double depth) {
    width  = width;     // assigns the parameter to itself!
    height = height;
    depth  = depth;
}
// Instance variables remain at their defaults (0.0).</code></pre>

        <h5>Fix with <code>this</code></h5>
        <pre><code>Box(double width, double height, double depth) {
    this.width  = width;    // left side is instance var; right is parameter
    this.height = height;
    this.depth  = depth;
}</code></pre>
        <p><code>this</code> lets you refer directly to the instance variable even when a local of the same name is in scope.</p>
      `,
      why: "THE classic constructor bug. Always use <code>this.field = field;</code> when names collide.",
    },

    {
      id: "garbage-collection",
      title: "Garbage Collection",
      body: `
        <p>Java handles memory <b>deallocation</b> automatically via <b>garbage collection</b>:</p>
        <ul>
          <li>When <b>no references</b> to an object remain, the object is considered unreachable.</li>
          <li>The JVM reclaims its memory — usually later, not immediately.</li>
          <li>You do <b>not</b> explicitly destroy objects (no <code>delete</code> like C++).</li>
        </ul>
        <p>Setting a reference to <code>null</code> or letting it go out of scope are the usual ways references disappear.</p>
      `,
      why: "Exam loves 'who reclaims memory in Java?' — garbage collector, triggered by zero-reference condition.",
    },

    {
      id: "stack-example",
      title: "Putting It Together — A <code>Stack</code> Class",
      body: `
        <p>A small integer stack built from everything covered so far: array field, sentinel index, constructor, two methods.</p>
        <pre><code>class Stack {
    int[] stck = new int[10];
    int tos;

    Stack() {                 // initialise top-of-stack
        tos = -1;
    }

    void push(int item) {
        if (tos == 9)
            System.out.println("Stack is full.");
        else
            stck[++tos] = item;
    }

    int pop() {
        if (tos &lt; 0) {
            System.out.println("Stack underflow.");
            return 0;
        } else
            return stck[tos--];
    }
}</code></pre>
        <pre><code>class TestStack {
    public static void main(String[] args) {
        Stack mystack1 = new Stack();
        Stack mystack2 = new Stack();
        for (int i = 0;  i &lt; 10; i++) mystack1.push(i);
        for (int i = 10; i &lt; 20; i++) mystack2.push(i);

        System.out.println("Stack in mystack1:");
        for (int i = 0; i &lt; 10; i++) System.out.println(mystack1.pop());
        System.out.println("Stack in mystack2:");
        for (int i = 0; i &lt; 10; i++) System.out.println(mystack2.pop());
    }
}</code></pre>
        <p>Two <code>Stack</code> objects, completely independent data. Pops come out in reverse push order (LIFO).</p>
      `,
      why: "Textbook's integrating example. Expect to write / trace something similar on paper.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-class-vs-object",
      title: "Class vs object",
      headers: ["Aspect", "Class", "Object"],
      rows: [
        ["Kind of entity", "Logical construct / template",        "Physical entity — occupies memory"],
        ["Declaration",    "<code>class Name { ... }</code>",     "<code>Name v = new Name();</code>"],
        ["Holds data?",    "No — describes layout",               "Yes — holds actual field values"],
        ["Multiplicity",   "One per type",                        "Many instances possible"],
        ["Cost",           "Compile-time",                        "Run-time — dynamically allocated"],
      ],
    },
    {
      id: "table-constructor-vs-method",
      title: "Constructor vs regular method",
      headers: ["Feature",        "Constructor",                              "Method"],
      rows: [
        ["Name",                  "Same as the class",                        "Any legal identifier"],
        ["Return type",           "<b>None</b> — not even <code>void</code>", "Required (may be <code>void</code>)"],
        ["Invocation",            "Automatic, via <code>new</code>",          "Explicit, via the dot operator"],
        ["Inherited?",            "No [VERIFY — covered in Ch.8]",            "Yes — subject to access rules"],
        ["Purpose",               "Initialise a new object",                  "Operate on an existing object"],
      ],
    },
    {
      id: "table-parameter-vs-argument",
      title: "Parameter vs argument",
      headers: ["Term", "Where it appears", "What it is"],
      rows: [
        ["Parameter", "Method / constructor signature", "Variable that <b>receives</b> a value"],
        ["Argument",  "Call site",                       "Value <b>passed</b> when invoking"],
      ],
    },
    {
      id: "table-default-values",
      title: "Default values for uninitialised instance variables",
      headers: ["Type category", "Default value"],
      rows: [
        ["Numeric — <code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>, <code>float</code>, <code>double</code>, <code>char</code>", "<code>0</code> (zero) [VERIFY slide wording]"],
        ["<code>boolean</code>", "<code>false</code>"],
        ["Reference (any class type)", "<code>null</code>"],
        ["Local variables (any type)", "<b>No default</b> — must be explicitly initialised"],
      ],
    },
    {
      id: "table-access",
      title: "Accessing members — inside vs outside the class",
      headers: ["Location of caller code", "How to access fields/methods"],
      rows: [
        ["Inside the same class",  "Directly by name — <code>width</code>, <code>volume()</code>"],
        ["Outside the class",      "Via object + dot — <code>mybox.width</code>, <code>mybox.volume()</code>"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases ---------- */
  edgeCases: [
    {
      fact: "<code>Box mybox;</code> on its own creates <b>no object</b>.",
      explain: "It declares a reference variable that is currently <code>null</code>. Using <code>mybox.width</code> before assigning <code>new Box()</code> throws a <code>NullPointerException</code>.",
      link: "declaring-objects",
    },
    {
      fact: "Primitives are NOT created with <code>new</code>.",
      explain: "<code>int</code>, <code>char</code>, etc. are stored as plain values (for efficiency), not as heap objects. <code>new int</code> is a compile error.",
      link: "new-operator",
    },
    {
      fact: "<code>new</code> can fail at run time.",
      explain: "If the JVM can't allocate enough memory, you get a run-time exception (<code>OutOfMemoryError</code>). Allocation is a dynamic, run-time action.",
      link: "new-operator",
    },
    {
      fact: "<code>b2 = b1</code> does NOT clone the object.",
      explain: "Both variables end up referring to the same object. Mutating via one is visible via the other. To get an independent copy you'd have to explicitly construct a new object with copied data.",
      link: "reference-assignment",
    },
    {
      fact: "Setting <code>b1 = null</code> does NOT destroy the object.",
      explain: "The object lives on as long as any other reference (e.g., <code>b2</code>) still points to it. Only when the last reference goes does the object become eligible for GC.",
      link: "reference-assignment",
    },
    {
      fact: "Each object has its OWN copies of the instance variables.",
      explain: "Assigning to <code>mybox1.width</code> doesn't affect <code>mybox2.width</code>. That's why the two <code>volume()</code> calls give different results.",
      link: "full-example",
    },
    {
      fact: "Constructors have NO return type, not even <code>void</code>.",
      explain: "Writing <code>void Box() { ... }</code> makes it a method named <code>Box</code>, not a constructor. Remove the return type.",
      link: "constructors",
    },
    {
      fact: "Declaring ANY constructor removes the default no-arg constructor.",
      explain: "Once you write <code>Box(double, double, double)</code>, <code>new Box()</code> stops compiling unless you also declare <code>Box()</code> explicitly. [VERIFY — standard Java rule; slides imply via 'if no explicit constructor'.]",
      link: "parameterized-constructor",
    },
    {
      fact: "Instance variables have defaults; local variables do not.",
      explain: "Instance fields auto-init to 0 / null / false. A local variable must be explicitly assigned before it can be read — the compiler enforces definite assignment.",
      link: "default-constructor",
    },
    {
      fact: "A parameter named the same as a field HIDES the field.",
      explain: "Inside the method, the bare name refers to the parameter. Use <code>this.fieldName</code> to reach the instance variable. Without <code>this</code>, a naive <code>width = width;</code> assigns the parameter to itself — no effect on the object.",
      link: "instance-variable-hiding",
    },
    {
      fact: "Garbage collection is NOT immediate.",
      explain: "An object without references becomes <i>eligible</i> for collection; the JVM reclaims it later, at its own discretion. Don't rely on prompt cleanup for program correctness.",
      link: "garbage-collection",
    },
    {
      fact: "A class need not have <code>main()</code>.",
      explain: "Only the entry-point class needs one. Other classes (like <code>Box</code>) are just data/behaviour. Some Java applications have no <code>main()</code> at all.",
      link: "general-form",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "<code>Box mybox; mybox.width = 10;</code>  — forgetting <code>new</code>.",
      correct: "<code>Box mybox = new Box(); mybox.width = 10;</code>",
      why: "The uninitialized reference is <code>null</code>. Accessing a member through <code>null</code> throws <code>NullPointerException</code> at run time.",
    },
    {
      wrong: "<code>int n = new int();</code>",
      correct: "<code>int n = 0;</code>",
      why: "Primitives aren't objects. Use plain assignment; <code>new</code> is only for class types (and arrays).",
    },
    {
      wrong: "Expecting <code>Box b2 = b1;</code> to create a second independent box.",
      correct: "<code>Box b2 = new Box(); /* copy fields manually */</code>",
      why: "Reference assignment aliases. To clone content you must allocate a new object and copy fields explicitly (or implement a copy constructor).",
    },
    {
      wrong: "<code>void Box() { ... }</code>  — intended as a constructor.",
      correct: "<code>Box() { ... }</code>  — no return type.",
      why: "With <code>void</code>, it's just a normal method that happens to share the class's name. <code>new Box()</code> then won't call it.",
    },
    {
      wrong: "Adding <code>Box(double, double, double)</code> and expecting <code>new Box()</code> to still work.",
      correct: "Also declare an explicit <code>Box() { }</code> no-arg constructor.",
      why: "Once you write any constructor, Java stops generating the default one for you.",
    },
    {
      wrong: "<code>Box(double width) { width = width; }</code>",
      correct: "<code>Box(double width) { this.width = width; }</code>",
      why: "The parameter hides the field. <code>width = width</code> just reassigns the parameter to itself.",
    },
    {
      wrong: "Calling <code>volume()</code> from outside the class without an object: <code>volume();</code>",
      correct: "<code>mybox.volume();</code>  — instance methods need an instance.",
      why: "Only members accessed from code <i>inside</i> the same class may use the bare name.",
    },
    {
      wrong: "Assuming default values protect local variables: <code>int x; System.out.println(x);</code>",
      correct: "Initialise locals: <code>int x = 0;</code>",
      why: "Defaults (0/null/false) apply only to <b>instance</b> variables. Locals are a compile error if used uninitialised.",
    },
    {
      wrong: "Expecting <code>mybox = null;</code> to run cleanup code.",
      correct: "Rely on GC for memory; don't depend on immediate reclamation.",
      why: "Java has no destructors in the C++ sense. <code>finalize()</code> exists but is deprecated and unreliable. [VERIFY — finalize deprecation note is beyond slide scope.]",
    },
    {
      wrong: "Confusing <i>argument</i> and <i>parameter</i> in writing.",
      correct: "Parameter is in the signature (<code>int i</code> in <code>square(int i)</code>); argument is the value at the call (<code>100</code> in <code>square(100)</code>).",
      why: "Examiners mark on exact vocabulary. Swapping the two words can cost marks even when the idea is right.",
    },
    {
      wrong: "Putting <code>main()</code> inside the data class <code>Box</code> 'to test it', then assuming that's required.",
      correct: "Either keep <code>main()</code> in <code>Box</code> (fine for tiny demos) or in a separate test class (<code>BoxDemo</code>) — your choice; a class doesn't NEED <code>main()</code>.",
      why: "Only entry-point classes need <code>main()</code>. Most 'business' classes have none.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Class vs object — one line each", back: "Class = template that defines a new data type (logical). Object = an instance of a class (physical, occupies memory)." },
    { front: "What defines a new data type?", back: "A class declaration. Once declared, the class name can be used as a type to create objects." },
    { front: "Instance variables", back: "Variables declared inside a class. Each object has its OWN copy; data is separate per instance." },
    { front: "Members of a class", back: "Collective name for all variables and methods declared inside the class." },
    { front: "Two steps to make an object", back: "1) Declare a reference: <code>Box mybox;</code>. 2) Allocate with <code>new</code>: <code>mybox = new Box();</code>." },
    { front: "What does <code>new</code> do?", back: "Dynamically allocates memory for an object at run time, calls the constructor, and returns a reference." },
    { front: "Dot operator role", back: "Links an object's name to one of its members. <code>mybox.width</code>, <code>mybox.volume()</code>. Formally a separator in Java." },
    { front: "Why no <code>new</code> for primitives?", back: "Primitives are not objects — stored as plain values for efficiency. Only class objects are dynamically allocated." },
    { front: "<code>b2 = b1</code> — what happens?", back: "Both references point to the SAME object. No copy is made. Mutation via either is visible via the other." },
    { front: "<code>null</code>", back: "Value indicating a reference refers to no object. Accessing members through null → NullPointerException." },
    { front: "General form of a method", back: "<code>type name(parameter-list) { body }</code>. <code>type</code> = return type (use <code>void</code> if none)." },
    { front: "Access to members inside the class", back: "Direct — by name, no dot. The method is in the same class so no object qualifier needed." },
    { front: "Parameter vs argument", back: "Parameter is a variable in the method signature. Argument is the value passed at the call site." },
    { front: "Definition of a constructor", back: "Special method-like block: same name as the class, no return type, automatically invoked by <code>new</code> to initialise the new object." },
    { front: "Why no return type on a constructor?", back: "Its implicit return type is the class type itself. Declaring any return type (including <code>void</code>) makes it a regular method, not a constructor." },
    { front: "Default constructor", back: "If you declare no constructor, Java supplies a no-arg one that just allocates. If you declare any constructor yourself, the default is not generated." },
    { front: "Default values for instance variables", back: "Numerics → 0, booleans → false, references → null. Applies only to instance variables, not local variables." },
    { front: "What does <code>this</code> refer to?", back: "The object on which the current method or constructor was invoked. Usable wherever a reference of the current class type is valid." },
    { front: "Instance variable hiding", back: "When a local variable or parameter has the same name as an instance variable, the local hides the field in that scope. Use <code>this.field</code> to reach the instance variable." },
    { front: "Garbage collection — trigger", back: "When no references to an object remain, it becomes eligible for collection. JVM reclaims memory later, automatically. No explicit destroy in Java." },
    { front: "Does every class need <code>main()</code>?", back: "No. Only entry-point classes need <code>main()</code>. Data/behaviour classes typically have none." },
    { front: "<code>Box b = new Box();</code> — what are the parentheses?", back: "The constructor call. <code>Box()</code> invokes <code>Box</code>'s no-arg constructor." },
    { front: "Reference-type default", back: "<code>null</code>. An uninitialised instance field of any class type starts out as null." },
    { front: "Locals vs fields for default values", back: "Fields auto-init (0/null/false). Locals get NO default — compiler rejects reading an uninitialised local." },
    { front: "Classic hiding bug fix", back: "Prefix the field with <code>this.</code>: <code>this.width = width;</code>." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Which best describes the relationship between a class and an object?",
        options: [
          "A class is an instance of an object",
          "A class is a template; an object is an instance",
          "A class and an object are interchangeable",
          "An object is a template; a class is an instance",
        ],
        answer: 1,
        why: "A class defines the type (template); an object is a concrete instance created from that template.",
      },
      {
        q: "Given <code>class Box { double width, height, depth; }</code>, the line <code>Box mybox;</code>:",
        options: [
          "Creates a new Box object",
          "Creates a reference capable of referring to a Box — no object yet",
          "Is a compile error",
          "Allocates memory but doesn't run the constructor",
        ],
        answer: 1,
        why: "Step 1 of the two-step process. No object exists until <code>new</code> runs.",
      },
      {
        q: "What does <code>new</code> do?",
        options: [
          "Declares a class",
          "Copies an existing object",
          "Dynamically allocates memory and returns a reference",
          "Creates a primitive value on the heap",
        ],
        answer: 2,
        why: "<code>new</code> allocates at run time, calls the constructor, and returns a reference to the object.",
      },
      {
        q: "Which of the following is NOT true about Java primitives (<code>int</code>, <code>double</code>, …)?",
        options: [
          "They are not implemented as objects",
          "They must be allocated with <code>new</code>",
          "They are stored as plain values for efficiency",
          "They don't participate in garbage collection",
        ],
        answer: 1,
        why: "Primitives are not objects; you never write <code>new int</code>.",
      },
      {
        q: "<code>Box b1 = new Box(); Box b2 = b1;</code> After these two lines, how many Box objects exist?",
        options: ["0", "1", "2", "Depends on the constructor"],
        answer: 1,
        why: "Only one object was created (by <code>new</code>). <code>b2 = b1</code> copies the reference, not the object.",
      },
      {
        q: "After <code>Box b1 = new Box(); Box b2 = b1; b1 = null;</code> — is the Box object destroyed?",
        options: [
          "Yes — immediately when b1 is nulled",
          "Yes — as soon as the statement completes",
          "No — b2 still refers to it; it remains reachable",
          "Depends on whether the class has a destructor",
        ],
        answer: 2,
        why: "As long as any reference remains, the object is reachable and not eligible for GC.",
      },
      {
        q: "Which is the general form of a method?",
        options: [
          "<code>method name(type parameter-list) { body }</code>",
          "<code>type name(parameter-list) { body }</code>",
          "<code>public name(parameter-list) : type { body }</code>",
          "<code>function name(parameter-list) type { body }</code>",
        ],
        answer: 1,
        why: "Return type, then name, then parameter list, then body.",
      },
      {
        q: "A method that returns no value must declare its return type as:",
        options: ["<code>null</code>", "<code>none</code>", "<code>void</code>", "Omit the return type"],
        answer: 2,
        why: "<code>void</code> is the explicit 'no value returned' marker.",
      },
      {
        q: "In <code>int square(int i) { return i * i; }</code>, <code>i</code> is:",
        options: ["The argument", "The parameter", "A local variable only", "An instance variable"],
        answer: 1,
        why: "Parameter = variable in the signature. The argument is whatever is passed at the call.",
      },
      {
        q: "Which statement about constructors is FALSE?",
        options: [
          "A constructor has the same name as its class",
          "A constructor has no return type, not even <code>void</code>",
          "A constructor is called automatically by <code>new</code>",
          "Adding <code>void</code> before the name still makes it a constructor",
        ],
        answer: 3,
        why: "With <code>void</code> it becomes a regular method, not a constructor.",
      },
      {
        q: "If you don't declare any constructor in your class, Java supplies:",
        options: [
          "Nothing — the class can't be instantiated",
          "A default (no-arg) constructor",
          "A copy constructor",
          "A parameterized constructor with all fields",
        ],
        answer: 1,
        why: "The compiler-generated default constructor takes no arguments and does nothing explicit.",
      },
      {
        q: "Default values for an uninitialised instance field are:",
        options: [
          "Undefined — like C",
          "0 for all types",
          "0 for numerics, <code>null</code> for references, <code>false</code> for booleans",
          "<code>null</code> for everything",
        ],
        answer: 2,
        why: "The three-way split is what Java guarantees for instance fields.",
      },
      {
        q: "Inside a method of the same class, <code>width</code> and <code>this.width</code>:",
        options: [
          "Refer to different variables",
          "Refer to the same instance variable (assuming no local shadowing)",
          "Are both compile errors",
          "<code>this.width</code> is a syntax error",
        ],
        answer: 1,
        why: "Without a local of the same name, the two are synonymous. <code>this</code> only becomes necessary when there's shadowing.",
      },
      {
        q: "<code>Box(double width) { width = width; }</code>  — what happens to the instance field <code>width</code>?",
        options: [
          "Set to the argument value",
          "Unchanged (remains 0.0)",
          "Compile error",
          "Set to NaN",
        ],
        answer: 1,
        why: "The parameter hides the field. <code>width = width</code> just reassigns the parameter to itself; the field stays at its default 0.0. Fix with <code>this.width = width</code>.",
      },
      {
        q: "Java reclaims memory of objects with no remaining references via:",
        options: [
          "Manual <code>delete</code>",
          "A destructor called <code>~ClassName</code>",
          "Garbage collection — automatic",
          "Reference counting only",
        ],
        answer: 2,
        why: "GC runs automatically; there's no explicit destroy syntax.",
      },
      {
        q: "Which line would fail to compile given only <code>class Box { Box(double w, double h, double d) {...} }</code>?",
        options: [
          "<code>new Box(1, 2, 3);</code>",
          "<code>new Box();</code>",
          "<code>Box b;</code>",
          "<code>Box b = null;</code>",
        ],
        answer: 1,
        why: "Declaring any constructor suppresses the auto-generated no-arg one. <code>new Box()</code> has no matching constructor.",
      },
      {
        q: "Inside a method of class Box, how should you refer to another Box's member <code>width</code>?",
        options: [
          "<code>width</code>",
          "<code>other.width</code> where <code>other</code> is a Box reference",
          "<code>this.width</code>",
          "<code>Box.width</code>",
        ],
        answer: 1,
        why: "To access <i>another</i> object's instance variable, go through that object. Bare <code>width</code> means <code>this.width</code>.",
      },
    ],

    short: [
      {
        q: "Explain the difference between a class and an object.",
        model: "A <b>class</b> is a logical construct that defines a new data type — it acts as a template specifying what instance variables and methods an object of that type will have. It does not itself hold data. An <b>object</b> is a concrete instance of a class: it has physical reality in the sense that it occupies memory at run time, and it carries its own copies of the instance variables declared by the class. From one class you can create any number of objects, each independent. Because an object is an instance, the terms 'object' and 'instance' are often used interchangeably.",
      },
      {
        q: "Describe the two-step process of creating an object in Java and the role of the <code>new</code> operator.",
        model: "Creating an object takes two steps. First you declare a variable of the class type — e.g. <code>Box mybox;</code>. This variable is a <b>reference</b> that can refer to a Box; it is initially unset (null) and does not itself hold an object. Second you allocate an actual object and assign it to the variable using <code>new</code> — <code>mybox = new Box();</code>. The <code>new</code> operator dynamically allocates memory for the object at run time, invokes the class's constructor to initialise it, and returns a reference to the freshly created object. The two steps are usually combined: <code>Box mybox = new Box();</code>. In Java all class objects must be allocated this way; there is no stack-allocated form.",
      },
      {
        q: "What is a constructor? State three key properties that distinguish it from a regular method.",
        model: "A constructor is a special routine that initialises an object immediately after it is created. It is automatically invoked by the <code>new</code> operator before <code>new</code> completes. It differs from a regular method in three key ways: (1) its name must match the class name exactly; (2) it has no return type, not even <code>void</code> — its implicit return type is the class type itself; and (3) you never call it with the dot operator — it is called only via <code>new</code>. If a class defines no constructors, Java supplies a default no-argument constructor that does no initialization beyond allocating the object; once you declare any constructor, that default disappears.",
      },
      {
        q: "What default values do uninitialised instance variables take? How does this differ from local variables?",
        model: "Instance variables of a new object are automatically initialised. Numeric types (byte, short, int, long, float, double, char) default to <code>0</code>; references of any class type default to <code>null</code>; boolean defaults to <code>false</code>. These defaults apply whether you use the default constructor or a parameterised one (fields you don't touch keep their defaults). <b>Local variables</b>, in contrast, receive no default — the Java compiler rejects any program that reads a local variable before it has been explicitly assigned. The rule is only for fields.",
      },
      {
        q: "Distinguish a parameter from an argument, with an example.",
        model: "A <b>parameter</b> is a variable declared in a method's (or constructor's) signature that receives a value when the method is called. An <b>argument</b> is the actual value supplied at the call site. For example, in <code>int square(int i) { return i * i; }</code>, <code>i</code> is the parameter — it's declared between the parentheses of <code>square</code>'s signature. At the call <code>square(100);</code>, <code>100</code> is the argument — the specific value passed in, which gets bound to the parameter <code>i</code> inside the method.",
      },
      {
        q: "Explain the <code>this</code> keyword and how it resolves instance-variable hiding.",
        model: "Inside a method or constructor, <code>this</code> is a reference to the object on which the method or constructor was invoked — the 'current object'. It can be used anywhere a reference of the current class's type is valid. It becomes essential in cases of <b>instance-variable hiding</b>: Java lets a local variable or parameter share a name with an instance variable, and when it does, inside that scope the local hides the field. The typical example is a constructor like <code>Box(double width, double height, double depth)</code> — writing <code>width = width</code> merely reassigns the parameter to itself. The fix is <code>this.width = width</code>, where <code>this.width</code> explicitly names the instance variable while bare <code>width</code> still names the parameter. This makes the assignment go from parameter into field as intended.",
      },
      {
        q: "Briefly describe Java's garbage collection. What triggers collection of an object, and what must the programmer do?",
        model: "Java manages memory automatically through <b>garbage collection</b>. An object becomes eligible for collection when there are no more references to it — for instance when all variables that used to refer to it have been reassigned, set to <code>null</code>, or gone out of scope. The JVM reclaims that memory later, at a time of its own choosing. The programmer does <b>not</b> have to explicitly destroy objects — Java has no <code>delete</code> operator — and should not rely on collection happening immediately. In normal code the only thing you do is let references fall out of use.",
      },
    ],

    past: [],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Class basics",
      items: [
        "Class defines a new data type",
        "Object = instance of a class",
        "Declared with <code>class Name { ... }</code>",
        "Members = instance variables + methods",
        "No <code>main()</code> required unless it's the entry point",
      ],
    },
    {
      title: "Making an object",
      items: [
        "<code>Box mybox;</code>   — declares reference",
        "<code>mybox = new Box();</code>   — allocates object",
        "Or one line: <code>Box mybox = new Box();</code>",
        "<code>new</code> calls the constructor",
        "Primitives use plain values, not <code>new</code>",
      ],
    },
    {
      title: "Access via dot",
      items: [
        "Outside class: <code>mybox.width</code>, <code>mybox.volume()</code>",
        "Inside class: bare names — <code>width</code>, <code>volume()</code>",
        "Dot is formally a separator",
      ],
    },
    {
      title: "References",
      items: [
        "Variables hold <i>references</i>, not objects",
        "<code>b2 = b1</code> → both alias the same object",
        "<code>b = null</code> → reference to no object",
        "Object lives while ≥1 reference remains",
      ],
    },
    {
      title: "Methods",
      items: [
        "<code>type name(params) { body }</code>",
        "<code>void</code> if nothing returned",
        "Parameter = signature variable",
        "Argument = call-site value",
      ],
    },
    {
      title: "Constructors",
      items: [
        "Same name as class",
        "No return type (not even <code>void</code>)",
        "Auto-called by <code>new</code>",
        "No explicit constructor → default no-arg supplied",
        "Define ANY constructor → default is NOT generated",
      ],
    },
    {
      title: "Default field values",
      items: [
        "Numerics → <code>0</code>",
        "boolean → <code>false</code>",
        "References → <code>null</code>",
        "Locals → NO default (compile error if read)",
      ],
    },
    {
      title: "<code>this</code>",
      items: [
        "Reference to the current object",
        "Optional when no shadowing",
        "Required when parameter hides a field",
        "<code>this.field = field;</code>   — the fix",
      ],
    },
    {
      title: "Memory",
      items: [
        "<code>new</code> allocates dynamically",
        "GC reclaims unreachable objects",
        "No explicit destroy / <code>delete</code>",
        "OutOfMemory → run-time exception",
      ],
    },
  ],
};

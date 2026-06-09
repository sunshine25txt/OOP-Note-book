/* =============================================================
   Chapter 8 — Inheritance
   Source: L08_CH08 slides + Schildt Ch.8.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[8] = {
  n: 8,
  title: "Inheritance",
  subtitle: "Chapter 8 · Lecture 08",
  pdfPath: "../assets/pdfs/L08_CH08_Inheritance.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Define <b>inheritance</b>: a <b>subclass</b> reuses and specialises the members of a <b>superclass</b>, enabling <b>hierarchical classification</b>.",
    "Use the <code>extends</code> keyword to inherit from a superclass (<code>class Sub extends Super { ... }</code>).",
    "State Java's inheritance rules: <b>single</b> superclass only (no multiple inheritance of classes), a class cannot be a superclass of itself, a subclass can in turn be a superclass.",
    "Explain which members of a superclass are <b>inherited but inaccessible</b> — <code>private</code> members exist in every subclass object but cannot be named from subclass code.",
    "Assign a subclass reference to a <b>superclass variable</b>; know that such a variable can only call members declared in the superclass.",
    "Use <code>super(arg-list)</code> to call a <b>superclass constructor</b> from a subclass, and explain why it must be the <b>first statement</b>.",
    "Use <code>super.member</code> to access a <b>hidden</b> field or call an overridden method in the immediate superclass.",
    "Build a <b>multilevel hierarchy</b> (A ← B ← C) and trace constructor execution order: <b>superclass first, subclass last</b>, regardless of whether <code>super()</code> is written explicitly.",
    "Distinguish <b>method overriding</b> (same name + <i>same</i> parameter list across classes) from <b>method overloading</b> (same name + <i>different</i> parameter list within a class).",
    "Explain <b>dynamic method dispatch</b>: the JVM picks the overridden method based on the <b>runtime type of the object</b>, not the declared type of the reference — this is Java's <b>runtime polymorphism</b>.",
    "Declare and use an <code>abstract</code> method and <code>abstract</code> class; state the three rules (no instantiation, no <code>abstract</code> constructors or static methods, subclasses must implement all abstract methods or be abstract themselves).",
    "Use <code>final</code> on a method to <b>prevent overriding</b> and on a class to <b>prevent subclassing</b>; recognise that <code>final</code> + <code>abstract</code> on the same class is illegal.",
    "Explain the difference between <b>late binding</b> (runtime dispatch) and <b>early binding</b> (compile-time, e.g. for <code>final</code> methods).",
    "Explain that with <code>var</code>, the inferred type comes from the <b>declared</b> type of the initializer, not the runtime object — so <code>var x = getMyClass()</code> stays <code>MyClass</code> even if it returns a subclass.",
    "Describe the role of the <code>Object</code> class as the <b>root</b> of every class hierarchy and name its key methods (<code>equals</code>, <code>toString</code>, <code>hashCode</code>, <code>getClass</code>, <code>clone</code>, <code>wait</code>/<code>notify</code>).",
  ],

  /* ---------- 2. Pre-quiz ---------- */
  preQuiz: [],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "inheritance-basics",
      title: "Inheritance Basics",
      body: `
        <p><b>Inheritance</b> allows the creation of <b>hierarchical classifications</b> — you define a general category once and reuse it to build more specialised categories.</p>

        <ul>
          <li>The class that is inherited is called the <b>superclass</b>.</li>
          <li>The class that does the inheriting is called the <b>subclass</b>.</li>
          <li>A subclass is a <b>specialised version</b> of a superclass: it inherits all members of the superclass and adds its own.</li>
        </ul>

        <h5>Syntax — <code>extends</code></h5>
        <pre><code>class Subclass extends Superclass {
    // body of class — adds to / specialises Superclass
}</code></pre>

        <h5>Structural rules</h5>
        <ul>
          <li>A superclass <b>can still be used on its own</b> — inheritance does not "take it over".</li>
          <li>A subclass <b>can itself be a superclass</b> for another subclass (multilevel hierarchy).</li>
          <li>Java allows <b>only one</b> direct superclass per class — no multiple inheritance of classes. (Interfaces are the workaround; see Ch.9.)</li>
          <li>A class <b>cannot be a superclass of itself</b>.</li>
        </ul>
      `,
      why: "The vocabulary — superclass, subclass, <code>extends</code> — is the foundation every later question builds on. Memorise it.",
    },

    {
      id: "simple-example",
      title: "A Simple Inheritance Example",
      body: `
        <p>Textbook pattern: a superclass <code>A</code> with fields <code>i, j</code> and method <code>showij()</code>, and a subclass <code>B</code> that inherits everything and adds <code>k</code> / <code>showk()</code> / <code>sum()</code>.</p>

        <pre><code>// Superclass
class A {
    int i, j;
    void showij() { System.out.println("i and j: " + i + " " + j); }
}

// Subclass — inherits i, j, showij()
class B extends A {
    int k;
    void showk() { System.out.println("k: " + k); }
    void sum()   { System.out.println("i+j+k: " + (i + j + k)); }
}

class SimpleInheritance {
    public static void main(String[] args) {
        A superOb = new A();
        B subOb   = new B();

        superOb.i = 10;  superOb.j = 20;
        superOb.showij();                 // i and j: 10 20

        subOb.i = 7;  subOb.j = 8;  subOb.k = 9;
        subOb.showij();                   // i and j: 7 8  (inherited)
        subOb.showk();                    // k: 9
        subOb.sum();                      // i+j+k: 24
    }
}</code></pre>

        <p>Notice <code>subOb</code> freely uses <code>i</code>, <code>j</code>, and <code>showij</code> — they are inherited from <code>A</code>. The subclass does not re-declare them.</p>
      `,
      why: "This A/B pattern is the canonical trace question. Know the output before you walk into the exam.",
    },

    {
      id: "member-access",
      title: "Member Access and Inheritance",
      body: `
        <p>A subclass inherits <b>every</b> member of its superclass — including <code>private</code> ones — but it <b>cannot access</b> the <code>private</code> members by name. They exist inside every subclass object; subclass code simply is not allowed to read or write them directly.</p>

        <pre><code>class A {
    int i;           // default access — OK in same package
    private int j;   // private to A

    void setij(int x, int y) { i = x; j = y; }   // A can see j
}

class B extends A {
    int total;
    void sum() {
        total = i + j;   // ERROR — j is private to A
    }
}</code></pre>

        <p>Access in the subclass body:</p>
        <ul>
          <li><code>public</code>, <code>protected</code>, and default (package-private, same package) superclass members — <b>yes</b>.</li>
          <li><code>private</code> superclass members — <b>no</b>. Use a superclass method (getter/setter) to reach them.</li>
        </ul>
      `,
      why: "'Can a subclass see the superclass's private fields?' → NO. Single most common inheritance MCQ.",
    },

    {
      id: "complex-example",
      title: "A More Complex Example — Extending <code>Box</code>",
      body: `
        <p>Real inheritance usually means adding fields <b>and</b> a new constructor. Continue the <code>Box</code> example from Ch.6/7:</p>

        <pre><code>class Box {
    double width, height, depth;

    Box(Box ob)                                  { width = ob.width; height = ob.height; depth = ob.depth; }
    Box(double w, double h, double d)            { width = w; height = h; depth = d; }
    Box()                                         { width = -1; height = -1; depth = -1; }
    Box(double len)                               { width = height = depth = len; }
    double volume() { return width * height * depth; }
}

class BoxWeight extends Box {
    double weight;
    BoxWeight(double w, double h, double d, double m) {
        width = w;  height = h;  depth = d;   // reach superclass fields directly (they're not private yet)
        weight = m;
    }
}

BoxWeight mybox1 = new BoxWeight(10, 20, 15, 34.3);
mybox1.volume();   // inherited from Box: 3000.0
mybox1.weight;     // own: 34.3</code></pre>

        <p>Because <code>Box</code>'s fields are not <code>private</code> here, the subclass initialises them directly. In the next section we fix that with <code>super()</code>.</p>

        <p>You can extend the same superclass <b>more than once</b> in different directions — e.g. <code>ColorBox extends Box</code> alongside <code>BoxWeight extends Box</code>. Multiple subclasses of one superclass are fine; what Java forbids is <i>one subclass</i> having <i>multiple superclasses</i>.</p>
      `,
      why: "<code>BoxWeight</code> is the textbook running example for <code>super()</code>, multilevel hierarchies, and constructor order — meet it once, meet it forever.",
    },

    {
      id: "super-ref",
      title: "A Superclass Variable Can Reference a Subclass Object",
      body: `
        <p>A reference variable of a <b>superclass</b> may refer to any object of a <b>subclass</b> derived from it. This is <b>upcasting</b>, and it is central to polymorphism.</p>

        <pre><code>BoxWeight weightbox = new BoxWeight(3, 5, 7, 8.37);
Box       plainbox  = new Box();

plainbox = weightbox;                     // OK — BoxWeight IS-A Box
System.out.println(plainbox.volume());    // OK — volume() is defined in Box

// System.out.println(plainbox.weight);   // ERROR — weight not defined in Box</code></pre>

        <h5>The rule</h5>
        <blockquote>
          A superclass reference can only access members <b>declared in the superclass</b>, even if the underlying object is actually a subclass instance.
        </blockquote>
        <p>Dynamic dispatch (see later) is what lets an <i>overridden method</i> still route to the subclass's version through such a reference.</p>
      `,
      why: "Foundation for polymorphism + abstract classes + interfaces. 'Can I call <code>plainbox.weight</code>?' — NO.",
    },

    {
      id: "super-intro",
      title: "Using <code>super</code> — two forms",
      body: `
        <p>When a subclass needs to refer to its <b>immediate superclass</b>, it uses the keyword <code>super</code>. There are two distinct forms — do not confuse them.</p>

        <ol>
          <li><b>Constructor call</b>: <code>super(arg-list);</code> invokes the superclass's constructor.</li>
          <li><b>Member access</b>: <code>super.member</code> reads a hidden superclass field or calls an overridden superclass method.</li>
        </ol>
      `,
      why: "Examiner loves asking 'what are the two uses of <code>super</code>?' — answer in two sentences.",
    },

    {
      id: "super-ctor",
      title: "Using <code>super</code> to Call a Superclass Constructor",
      body: `
        <pre><code>class BoxWeight extends Box {
    double weight;
    BoxWeight(double w, double h, double d, double m) {
        super(w, h, d);    // call Box(double, double, double)
        weight = m;
    }
}</code></pre>

        <h5>Hard rules</h5>
        <ul>
          <li><code>super(...)</code> must be the <b>first statement</b> in the subclass constructor. (Before it, not even a variable declaration is allowed.)</li>
          <li><code>super(...)</code> and <code>this(...)</code> cannot both appear — they are both constructor calls, and each must be first. [VERIFY — standard Java rule, not called out in slides.]</li>
          <li>If you do not write <code>super(...)</code>, the compiler silently inserts a call to the superclass's <b>no-arg</b> constructor. If the superclass has no accessible no-arg constructor, your subclass won't compile.</li>
        </ul>

        <p>Why force it? The superclass's half of the object must be fully initialised before subclass fields can rely on it. That is also why initialisation runs top-down (superclass → subclass), even though your own subclass code finishes last.</p>
      `,
      why: "'<code>super()</code> must be first statement' is a guaranteed true/false MCQ. Also: missing no-arg superclass constructor → cascading compile errors.",
    },

    {
      id: "super-member",
      title: "Second Form of <code>super</code> — Accessing Hidden Members",
      body: `
        <p>When a subclass declares a field or method with the same name as one in the superclass, the subclass's version <b>hides</b> the superclass's. Use <code>super.member</code> to reach the hidden superclass member.</p>

        <pre><code>class A {
    int i;
}
class B extends A {
    int i;                       // hides A.i
    B(int a, int b) {
        super.i = a;             // writes A's i
        i = b;                   // writes B's i
    }
    void show() {
        System.out.println("i in superclass: " + super.i);
        System.out.println("i in subclass: "   + i);
    }
}

new B(1, 2).show();
// i in superclass: 1
// i in subclass: 2</code></pre>

        <p><code>super.x</code> is like <code>this.x</code>, but forces the lookup one level up. It only ever refers to the <b>immediate</b> superclass — there is no <code>super.super</code>. [VERIFY — standard Java.]</p>
      `,
      why: "Hidden-field trace with <code>super.i</code> / <code>i</code> is a classic short-answer question.",
    },

    {
      id: "multilevel",
      title: "Creating a Multilevel Hierarchy",
      body: `
        <p>A subclass can be a superclass for another subclass, so hierarchies can run three or more levels deep. Each level just calls <code>super(...)</code> to its parent.</p>

        <pre><code>class Box {
    private double width, height, depth;
    Box(Box ob)                       { width = ob.width;  height = ob.height; depth = ob.depth; }
    Box(double w, double h, double d) { width = w; height = h; depth = d; }
    Box()                             { width = -1; height = -1; depth = -1; }
    Box(double len)                   { width = height = depth = len; }
    double volume() { return width * height * depth; }
}

class BoxWeight extends Box {
    double weight;
    BoxWeight(double w, double h, double d, double m) { super(w, h, d); weight = m; }
    BoxWeight()                                        { super();        weight = -1; }
    BoxWeight(double len, double m)                    { super(len);     weight = m; }
    BoxWeight(BoxWeight ob)                            { super(ob);      weight = ob.weight; }
}

class Shipment extends BoxWeight {
    double cost;
    Shipment(double w, double h, double d, double m, double c) { super(w, h, d, m); cost = c; }
    Shipment()                                                  { super();          cost = -1; }
    Shipment(double len, double m, double c)                    { super(len, m);    cost = c; }
    Shipment(Shipment ob)                                       { super(ob);        cost = ob.cost; }
}</code></pre>

        <p><code>Shipment</code> inherits from <code>BoxWeight</code>, which inherits from <code>Box</code>. A <code>Shipment</code> is a <code>Box</code>, a <code>BoxWeight</code>, <b>and</b> a <code>Shipment</code>. <code>shipment1.volume()</code> works because the <code>volume()</code> method defined on <code>Box</code> is inherited down through every level.</p>
      `,
      why: "Trace 'what can a Shipment instance do?' — answer: every non-private method declared at any level above it.",
    },

    {
      id: "ctor-order",
      title: "When Constructors Are Executed",
      body: `
        <p>In any hierarchy, constructors finish <b>in order of derivation: superclass first, subclass last</b>.</p>

        <pre><code>class A { A() { System.out.println("Inside A's constructor."); } }
class B extends A { B() { System.out.println("Inside B's constructor."); } }
class C extends B { C() { System.out.println("Inside C's constructor."); } }

new C();
// Inside A's constructor.
// Inside B's constructor.
// Inside C's constructor.</code></pre>

        <p>The order is the same whether or not you write <code>super()</code> yourself — because <code>super(...)</code>, if present, must be the first statement, and if absent Java inserts a no-arg <code>super()</code> on your behalf.</p>

        <p>Initialisation runs top-down for one reason: each level's constructor body can assume that <b>all superclass state is already valid</b>.</p>
      `,
      why: "'Given A←B←C, what does <code>new C()</code> print?' — know the answer cold.",
    },

    {
      id: "overriding",
      title: "Method Overriding",
      body: `
        <p>In a class hierarchy, when a method in a subclass has the <b>same name and same type signature</b> as a method in its superclass, the subclass method is said to <b>override</b> the superclass method.</p>

        <p>"Same signature" means same name, same parameter types in the same order. Different parameter lists mean <b>overloading</b>, not overriding — see the next section.</p>

        <pre><code>class A {
    int i, j;
    A(int a, int b) { i = a; j = b; }
    void show() { System.out.println("i and j: " + i + " " + j); }
}

class B extends A {
    int k;
    B(int a, int b, int c) { super(a, b); k = c; }
    void show() { System.out.println("k: " + k); }     // OVERRIDES A.show()
}

new B(1, 2, 3).show();    // k: 3</code></pre>

        <p>Once overridden, calls to <code>show()</code> through a <code>B</code> object (or through any reference that actually points at a <code>B</code>) run B's version — the superclass version is <b>hidden</b>.</p>

        <h5>Calling the hidden superclass version</h5>
        <pre><code>class B extends A {
    int k;
    B(int a, int b, int c) { super(a, b); k = c; }
    void show() {
        super.show();                        // calls A.show()
        System.out.println("k: " + k);
    }
}
// Output of new B(1, 2, 3).show():
// i and j: 1 2
// k: 3</code></pre>
        <p>This is the most common use of the second form of <code>super</code> — extend the superclass behaviour, don't replace it.</p>
      `,
      why: "'Override vs overload' is the prime conceptual question of this chapter — know both definitions precisely.",
    },

    {
      id: "override-vs-overload",
      title: "Overriding vs Overloading",
      body: `
        <p>Both reuse a method name, but they mean completely different things:</p>
        <ul>
          <li><b>Overriding</b>: same name, <b>same</b> parameter list, in a <b>subclass</b>. Replaces the superclass method when called on the subclass.</li>
          <li><b>Overloading</b>: same name, <b>different</b> parameter lists, in the <b>same class</b> (or inherited alongside). Selected by argument types at the call site.</li>
        </ul>

        <pre><code>class A {
    void show()                   { System.out.println("i and j"); }
}
class B extends A {
    void show(String msg)         { System.out.println(msg); }   // OVERLOADS — different params
}
// show() in B does NOT override show() in A — it overloads it.
B b = new B();
b.show("Hello");   // B's show(String)
b.show();          // A's show()  — inherited, still there</code></pre>

        <blockquote>
          Overriding hides. Overloading adds.
        </blockquote>
      `,
      why: "Expect MCQs that plant an innocent-looking <code>show(String)</code> in the subclass and ask whether it overrides <code>show()</code> in the superclass. Answer: no.",
    },

    {
      id: "dynamic-dispatch",
      title: "Dynamic Method Dispatch — Runtime Polymorphism",
      body: `
        <p>Method overriding is the mechanism Java uses to implement <b>runtime polymorphism</b> via <b>dynamic method dispatch</b>: when an overridden method is called through a superclass reference, the <b>JVM selects which version to run based on the actual type of the object</b>, not on the declared type of the reference.</p>

        <pre><code>class A { void callme() { System.out.println("Inside A's callme method"); } }
class B extends A { void callme() { System.out.println("Inside B's callme method"); } }
class C extends A { void callme() { System.out.println("Inside C's callme method"); } }

class Dispatch {
    public static void main(String[] args) {
        A a = new A();
        B b = new B();
        C c = new C();
        A r;                       // superclass reference

        r = a;  r.callme();        // Inside A's callme method
        r = b;  r.callme();        // Inside B's callme method
        r = c;  r.callme();        // Inside C's callme method
    }
}</code></pre>

        <blockquote>
          It is the <b>type of the object</b>, not the type of the reference, that decides which overridden method runs.
        </blockquote>

        <h5>Why this matters</h5>
        <ul>
          <li>A general superclass specifies <b>what</b> methods exist; subclasses supply the <b>how</b>.</li>
          <li>Existing library code that only knows the superclass can still call the subclass's specialised version — that is "one interface, multiple implementations".</li>
          <li>Field access, by contrast, is <b>not</b> polymorphic — fields are resolved by the reference's declared type. [VERIFY — standard Java, not in slide.]</li>
        </ul>
      `,
      why: "Explaining 'A r = new B(); r.callme(); — which version?' in your own words is textbook oral-exam material.",
    },

    {
      id: "applying-overriding",
      title: "Applying Method Overriding — a Figure Hierarchy",
      body: `
        <p>Polymorphism makes sense when the superclass defines an operation that each subclass can provide differently.</p>

        <pre><code>class Figure {
    double dim1, dim2;
    Figure(double a, double b) { dim1 = a; dim2 = b; }
    double area() {
        System.out.println("Area for Figure is undefined.");
        return 0;
    }
}
class Rectangle extends Figure {
    Rectangle(double a, double b) { super(a, b); }
    double area() { return dim1 * dim2; }
}
class Triangle extends Figure {
    Triangle(double a, double b) { super(a, b); }
    double area() { return dim1 * dim2 / 2; }
}

Figure figref;
figref = new Rectangle(9, 5);   figref.area();   // 45.0
figref = new Triangle(10, 8);   figref.area();   // 40.0
figref = new Figure(10, 10);    figref.area();   // 0.0 (and "undefined" message)</code></pre>

        <p>The caller doesn't care <i>which</i> figure <code>figref</code> refers to — <code>figref.area()</code> always dispatches to the right method. Add a new <code>Circle extends Figure</code> tomorrow and this loop works unchanged.</p>

        <p>However, the base <code>Figure.area()</code> returning <code>0</code> is a <i>code smell</i> — it invites callers to forget to override. The fix is <b>abstract</b>, next section.</p>
      `,
      why: "The Figure/Rectangle/Triangle pattern is the canonical polymorphism question. Be able to reproduce the output in order.",
    },

    {
      id: "abstract-classes",
      title: "Abstract Classes and Abstract Methods",
      body: `
        <p>An <b>abstract method</b> declares a signature with no body — using the <code>abstract</code> modifier — and <b>requires</b> subclasses to implement it.</p>

        <pre><code>abstract type name(parameter-list);   // note the semicolon, no braces</code></pre>

        <p>Any class that contains at least one abstract method <b>must itself be declared</b> <code>abstract</code>:</p>

        <pre><code>abstract class A {
    abstract void callme();                         // subclasser's responsibility
    void callmetoo() { System.out.println("This is a concrete method."); }
}
class B extends A {
    void callme() { System.out.println("B's implementation of callme."); }   // required
}

B b = new B();
b.callme();      // B's implementation of callme.
b.callmetoo();   // This is a concrete method.</code></pre>

        <h5>Rules</h5>
        <ul>
          <li><b>Cannot be instantiated.</b> <code>new A()</code> is a compile error when <code>A</code> is abstract.</li>
          <li><b>Can still declare reference variables.</b> <code>A r;</code> is fine — runtime polymorphism needs superclass references, even abstract ones, to point at concrete subclasses.</li>
          <li><b>Cannot be</b> <code>abstract static</code>. A static method cannot be overridden, so there would be no way to supply a body. Same for <b>abstract constructors</b>.</li>
          <li>A subclass of an abstract class must either <b>implement every abstract method</b> it inherits, or itself be declared <code>abstract</code>.</li>
        </ul>

        <h5>Abstract Figure — the clean version</h5>
        <pre><code>abstract class Figure {
    double dim1, dim2;
    Figure(double a, double b) { dim1 = a; dim2 = b; }
    abstract double area();        // forces Rectangle / Triangle to implement
}
// Figure f = new Figure(10, 10);   // ERROR — cannot instantiate abstract
Figure fig;                         // OK
fig = new Rectangle(9, 5);
fig.area();                         // 45.0</code></pre>
      `,
      why: "Expect 'which of these is legal on an abstract class?' MCQs and 'why can't you instantiate an abstract class?' short answers.",
    },

    {
      id: "final-methods",
      title: "<code>final</code> with Methods — Preventing Overriding",
      body: `
        <p>Declaring a method <code>final</code> prevents subclasses from overriding it.</p>

        <pre><code>class A {
    final void meth() { System.out.println("This is a final method."); }
}
class B extends A {
    void meth() { System.out.println("Illegal!"); }   // COMPILE ERROR
}</code></pre>

        <h5>Late binding vs early binding</h5>
        <ul>
          <li>Normal method calls use <b>late binding</b> — the JVM resolves the target at runtime via dynamic dispatch.</li>
          <li>Calls to <code>final</code> methods can use <b>early binding</b> — the compiler (or JIT) can resolve the target at compile time and inline the body, because it knows no subclass will override it.</li>
        </ul>

        <p>So <code>final</code> on methods serves two purposes: correctness (prevent a subclass from changing critical behaviour) and sometimes performance.</p>
      `,
      why: "'Why mark a method <code>final</code>?' — two reasons: stop overriding + enable inlining (early binding).",
    },

    {
      id: "final-classes",
      title: "<code>final</code> with Classes — Preventing Inheritance",
      body: `
        <p><code>final</code> on a class prevents any other class from extending it.</p>

        <pre><code>final class A { /* ... */ }

class B extends A { }     // COMPILE ERROR — can't subclass A</code></pre>

        <ul>
          <li>Declaring a class <code>final</code> <b>implicitly</b> makes every method in it <code>final</code> too.</li>
          <li>Marking a class <b>both</b> <code>abstract</code> and <code>final</code> is illegal — <code>abstract</code> says "must be subclassed to be useful", <code>final</code> says "cannot be subclassed". Contradiction.</li>
        </ul>

        <p>Example from the JDK: <code>String</code>, <code>Integer</code>, and the other primitive wrappers are all <code>final</code> — so their semantics can't be subverted by subclassing. [VERIFY — standard Java, not in slide.]</p>
      `,
      why: "Abstract + final = illegal. Asking 'why?' is a classic viva question.",
    },

    {
      id: "var-inheritance",
      title: "Local Variable Type Inference (<code>var</code>) and Inheritance",
      body: `
        <p>Superclass references can hold subclass objects — the basis of polymorphism. But when you use <code>var</code>, the inferred type comes from the <b>declared return type of the initializer expression</b>, not from the runtime object.</p>

        <pre><code>class MyClass { }
class FirstDerivedClass  extends MyClass { int x; }
class SecondDerivedClass extends FirstDerivedClass { int y; }

class TypeInferenceAndInheritance {
    static MyClass getObj(int which) {
        switch (which) {
            case 0:  return new MyClass();
            case 1:  return new FirstDerivedClass();
            default: return new SecondDerivedClass();
        }
    }
    public static void main(String[] args) {
        var mc  = getObj(0);    // mc,  mc2, mc3 all inferred as MyClass
        var mc2 = getObj(1);    // (the METHOD returns MyClass,
        var mc3 = getObj(2);    //  even if the actual object is a subclass)
    }
}</code></pre>

        <p>Consequence: you <b>cannot</b> call <code>mc3.y</code>, even though <code>mc3</code> at runtime points at a <code>SecondDerivedClass</code>. The compile-time type is <code>MyClass</code>.</p>

        <p>If you want the subclass-typed reference, declare the type explicitly (<code>SecondDerivedClass mc3 = ...</code>) or cast.</p>
      `,
      why: "'Does <code>var</code> give you the subclass type?' → No, it gives the declared type of the initializer. Easy to get wrong.",
    },

    {
      id: "object-class",
      title: "The <code>Object</code> Class — Root of All Classes",
      body: `
        <p>Java defines a special class, <code>Object</code>, that is the <b>direct or indirect superclass of every other class</b>. Every class you write <i>implicitly</i> extends <code>Object</code> if it has no other <code>extends</code> clause.</p>

        <ul>
          <li>A reference of type <code>Object</code> can refer to an instance of <b>any</b> class.</li>
          <li>Since arrays are objects under the hood, an <code>Object</code> reference can also hold any array.</li>
        </ul>

        <h5>Key methods defined on <code>Object</code></h5>
        <table>
          <tr><th>Method</th><th>Purpose</th></tr>
          <tr><td><code>Object clone()</code></td><td>Creates a copy of the object.</td></tr>
          <tr><td><code>boolean equals(Object o)</code></td><td>Value equality — override to define what "equal" means for your class.</td></tr>
          <tr><td><code>void finalize()</code></td><td>Called before GC. <b>Deprecated in JDK 9</b>; avoid in new code.</td></tr>
          <tr><td><code>Class&lt;?&gt; getClass()</code></td><td>Returns the runtime class of the object.</td></tr>
          <tr><td><code>int hashCode()</code></td><td>Hash code; override whenever you override <code>equals</code>. [VERIFY — contract is JDK-standard but not emphasised on slide.]</td></tr>
          <tr><td><code>String toString()</code></td><td>String representation — override for debugging-friendly output.</td></tr>
          <tr><td><code>void notify() / notifyAll() / wait(...)</code></td><td>Inter-thread coordination (covered in Ch.11).</td></tr>
        </table>

        <p>Because <code>Object</code> is universal, utility code like collections can accept <code>Object</code> and store anything — though generics (later) give you stronger types on top.</p>
      `,
      why: "Know that <code>Object</code> is the root, and memorise the method table — it will come back in Ch.11 (threads) and whenever you override <code>equals</code> / <code>toString</code>.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-inheritance-rules",
      title: "Java inheritance rules — can / cannot",
      headers: ["Situation", "Allowed?"],
      rows: [
        ["A class extends one superclass",                               "<b>Yes</b>"],
        ["A class extends two or more superclasses",                     "<b>No</b> — no multiple inheritance of classes"],
        ["A subclass is itself the superclass of another class",         "<b>Yes</b> — multilevel hierarchy"],
        ["A class declares itself as its own superclass",                "<b>No</b>"],
        ["A superclass is used on its own, without any subclass",        "<b>Yes</b>"],
        ["Two unrelated subclasses share a superclass",                  "<b>Yes</b> — branching is fine"],
      ],
    },
    {
      id: "table-inherited-access",
      title: "Subclass access to superclass members",
      headers: ["Modifier on superclass member", "Inherited?", "Accessible from subclass?"],
      rows: [
        ["<code>public</code>",                   "Yes", "<b>Yes</b>"],
        ["<code>protected</code>",                "Yes", "<b>Yes</b> (including subclasses in other packages)"],
        ["default (no modifier)",                  "Yes", "Same package only"],
        ["<code>private</code>",                  "Yes (exists in the object)", "<b>No</b> — not visible by name"],
      ],
    },
    {
      id: "table-super-forms",
      title: "Two forms of <code>super</code>",
      headers: ["Form", "Purpose", "Constraints"],
      rows: [
        ["<code>super(arg-list);</code>",   "Call a superclass constructor",    "Must be the <b>first statement</b> in the subclass constructor"],
        ["<code>super.member</code>",       "Access hidden field / overridden method of the immediate superclass", "Anywhere inside instance methods of the subclass; not usable in <code>static</code> methods"],
      ],
    },
    {
      id: "table-override-vs-overload",
      title: "Overriding vs overloading",
      headers: ["Aspect", "Overriding", "Overloading"],
      rows: [
        ["Where",                  "Subclass re-declares method from superclass", "Same class (or inherited) declares method with same name"],
        ["Parameter list",          "<b>Same</b> (same name + same signature)",    "<b>Different</b> (different number/types/order)"],
        ["Return type",             "Must match (or covariant) [VERIFY]",          "May differ freely"],
        ["Resolved at",             "<b>Run time</b> — dynamic dispatch",          "<b>Compile time</b> — based on argument types"],
        ["Polymorphism kind",       "Run-time (dynamic)",                          "Compile-time (static)"],
      ],
    },
    {
      id: "table-dispatch",
      title: "Dynamic method dispatch — which method runs?",
      headers: ["Declared type of reference", "Actual object type", "Method invoked"],
      rows: [
        ["<code>A</code>", "<code>A</code>",  "A's version"],
        ["<code>A</code>", "<code>B extends A</code>", "<b>B's</b> override"],
        ["<code>A</code>", "<code>C extends A</code>", "<b>C's</b> override"],
        ["<code>B</code>", "<code>B</code>",  "B's version (or inherited, whichever is most specific)"],
      ],
    },
    {
      id: "table-abstract-rules",
      title: "Abstract classes — what's legal?",
      headers: ["Action on an abstract class / method", "Legal?"],
      rows: [
        ["Declare <code>abstract void m();</code> inside a class",                 "Yes — provided the class is also <code>abstract</code>"],
        ["<code>new AbstractType(...)</code>",                                      "<b>No</b> — cannot instantiate"],
        ["Declare a reference variable of an abstract type",                         "<b>Yes</b>"],
        ["Subclass implements every abstract method",                                "Yes — class may be concrete"],
        ["Subclass does not implement every abstract method",                        "Legal only if subclass is declared <code>abstract</code>"],
        ["<code>abstract static</code> method",                                      "<b>No</b>"],
        ["<code>abstract</code> constructor",                                         "<b>No</b>"],
      ],
    },
    {
      id: "table-final-uses-inheritance",
      title: "<code>final</code> in the context of inheritance",
      headers: ["Applied to", "Effect"],
      rows: [
        ["Method",  "Cannot be overridden — enables <b>early binding</b>"],
        ["Class",   "Cannot be subclassed — all its methods become implicitly <code>final</code>"],
        ["Class AND <code>abstract</code>", "<b>Illegal</b> — contradictory"],
        ["Field (recap from Ch.7)", "Value (or reference) cannot be reassigned"],
      ],
    },
    {
      id: "table-object-methods",
      title: "Selected <code>Object</code> methods",
      headers: ["Method", "Purpose"],
      rows: [
        ["<code>Object clone()</code>",              "Create a shallow copy"],
        ["<code>boolean equals(Object)</code>",      "Value equality — override per class"],
        ["<code>Class&lt;?&gt; getClass()</code>",   "Runtime class metadata"],
        ["<code>int hashCode()</code>",              "Hash code for hash-based collections"],
        ["<code>String toString()</code>",           "Human-readable representation"],
        ["<code>void finalize()</code>",             "Called before GC — <b>deprecated since JDK 9</b>"],
        ["<code>void notify() / notifyAll() / wait(...)</code>", "Thread coordination (Ch.11)"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases ---------- */
  edgeCases: [
    {
      fact: "Java does <b>not</b> support multiple inheritance of classes.",
      explain: "A class can name only one superclass after <code>extends</code>. The workaround is interfaces (Ch.9), which a class may <code>implement</code> in any number.",
      link: "inheritance-basics",
    },
    {
      fact: "A subclass inherits <code>private</code> superclass members, but cannot access them.",
      explain: "The memory exists inside every subclass object, but subclass source code can't name the private field. Use a superclass getter/setter.",
      link: "member-access",
    },
    {
      fact: "A superclass reference can hold any subclass object, but can only call members declared on the superclass.",
      explain: "<code>Box b = new BoxWeight(...); b.weight;</code> is a compile error — <code>weight</code> is not a Box member. Use casting or a BoxWeight reference.",
      link: "super-ref",
    },
    {
      fact: "<code>super(...)</code> must be the <b>first statement</b> in the constructor.",
      explain: "Before it, the superclass half of the object is not yet initialised. Any subclass field access prior to <code>super(...)</code> would read uninitialised state.",
      link: "super-ctor",
    },
    {
      fact: "If you don't write <code>super(...)</code>, the compiler inserts <code>super();</code>.",
      explain: "So if the superclass has no accessible no-arg constructor, subclass compilation fails until you call <code>super(args)</code> explicitly.",
      link: "super-ctor",
    },
    {
      fact: "Constructor execution order is superclass → subclass, <b>always</b>.",
      explain: "Independent of whether you write <code>super()</code>. In A ← B ← C, <code>new C()</code> prints A, then B, then C.",
      link: "ctor-order",
    },
    {
      fact: "Overriding requires the <b>same parameter list</b>. Different params = overload, not override.",
      explain: "<code>void show(String s)</code> in a subclass does NOT override <code>void show()</code> — it sits alongside it. Both remain callable.",
      link: "override-vs-overload",
    },
    {
      fact: "Dynamic dispatch uses the <b>object's</b> runtime type, not the reference's declared type.",
      explain: "For <code>A r = new B(); r.callme();</code>, B's override runs. Even if <code>A</code> is abstract, the object must be concrete (B) — so there's a real method to call.",
      link: "dynamic-dispatch",
    },
    {
      fact: "Field access is NOT polymorphic in Java.",
      explain: "If both <code>A</code> and <code>B extends A</code> have a field <code>i</code>, then <code>A r = new B(); r.i</code> reads <b>A's</b> i. Only methods are virtually dispatched. [VERIFY — standard Java behaviour.]",
      link: "dynamic-dispatch",
    },
    {
      fact: "An abstract class can have a constructor and concrete methods.",
      explain: "The constructor runs via <code>super(...)</code> when a concrete subclass is built. Abstract only bans <i>direct instantiation</i> and requires subclasses to implement the abstract methods.",
      link: "abstract-classes",
    },
    {
      fact: "<code>abstract</code> + <code>static</code> is illegal on a method.",
      explain: "Static methods cannot be overridden (they belong to the class, not an instance), so an abstract static method could never be given a body.",
      link: "abstract-classes",
    },
    {
      fact: "<code>abstract</code> + <code>final</code> is illegal on a class.",
      explain: "Abstract means 'must be subclassed to complete it'; final means 'cannot be subclassed'. Both at once has no meaning.",
      link: "final-classes",
    },
    {
      fact: "<code>final</code> methods enable <b>early binding</b>.",
      explain: "Since no subclass can override them, the compiler (or JIT) can resolve the call at compile time and inline the body. Performance-adjacent to correctness guarantee.",
      link: "final-methods",
    },
    {
      fact: "<code>var</code> infers the <b>declared</b> type of the initializer, not the runtime object.",
      explain: "<code>var x = returnsMyClass();</code> — even if the method returns a <code>SecondDerivedClass</code>, the compile-time type of <code>x</code> is <code>MyClass</code>. You can't call subclass-only methods through it.",
      link: "var-inheritance",
    },
    {
      fact: "Every class in Java extends <code>Object</code>, directly or indirectly.",
      explain: "Even when you write <code>class Foo { }</code> with no <code>extends</code>, you get <code>Foo extends Object</code> implicitly. That's why <code>foo.toString()</code>, <code>foo.equals(...)</code>, and <code>foo.hashCode()</code> always compile.",
      link: "object-class",
    },
    {
      fact: "<code>Object.finalize()</code> has been deprecated since JDK 9.",
      explain: "Unreliable, adds GC overhead, easy to misuse. Use try-with-resources or explicit <code>close()</code> methods for cleanup.",
      link: "object-class",
    },
    {
      fact: "A subclass can access hidden superclass fields via <code>super.field</code> — but there is no <code>super.super</code>.",
      explain: "Only the <i>immediate</i> superclass is reachable with <code>super</code>. To reach higher, the intermediate subclass has to expose it. [VERIFY — standard Java.]",
      link: "super-member",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "Writing <code>class C extends A, B { ... }</code> to get members from two superclasses.",
      correct: "Pick one superclass. Put shared behaviour that more than one class needs into an <code>interface</code> that <code>C</code> <code>implements</code>.",
      why: "Java forbids multiple inheritance of classes. <code>extends</code> takes exactly one class name.",
    },
    {
      wrong: "Accessing a superclass <code>private</code> field directly from subclass code: <code>total = i + j;</code> where <code>j</code> is private in the superclass.",
      correct: "Add a <code>public</code>/<code>protected</code> getter/setter in the superclass, or declare the field <code>protected</code>.",
      why: "Private members are inherited (they exist in the subclass object) but are invisible to subclass source.",
    },
    {
      wrong: "Calling a subclass-only method through a superclass reference: <code>Box b = new BoxWeight(...); b.weight;</code>.",
      correct: "Declare the reference as <code>BoxWeight b = ...</code>, or cast at the call site: <code>((BoxWeight) b).weight</code>.",
      why: "Superclass references are limited to superclass-declared members at compile time, regardless of the actual object.",
    },
    {
      wrong: "Writing <code>super(w, h, d);</code> in the middle of the subclass constructor body, after some setup.",
      correct: "Move <code>super(...)</code> to the very first line.",
      why: "Java enforces the ordering so that superclass state is valid before subclass code runs.",
    },
    {
      wrong: "Extending a superclass that has only parameterised constructors, without calling <code>super(args)</code> explicitly.",
      correct: "Add <code>super(args)</code> as the first line, or add a no-arg constructor to the superclass.",
      why: "The compiler inserts an implicit <code>super()</code> if you don't, and with no no-arg constructor that insert fails to compile.",
    },
    {
      wrong: "Declaring <code>void show(String msg)</code> in a subclass and expecting it to <b>override</b> <code>void show()</code> from the superclass.",
      correct: "Use the same parameter list to override: <code>void show()</code>. Otherwise you get an overload, and the no-arg version still comes from the superclass.",
      why: "Override needs identical signatures — name AND parameter types.",
    },
    {
      wrong: "Relying on reference type to decide which overridden method runs: 'it's an A reference, so it will call A.callme()'.",
      correct: "It's the <b>actual object type</b> that decides — <code>A r = new B(); r.callme();</code> runs B's version.",
      why: "Dynamic method dispatch is the whole point of runtime polymorphism.",
    },
    {
      wrong: "Expecting <code>A r = new B(); r.i</code> to give you B's <code>i</code> when both classes declare <code>i</code>.",
      correct: "Field access is resolved by the <b>reference's declared type</b>. To read B's i, declare the reference as B or cast.",
      why: "Only methods are virtually dispatched in Java. Fields are statically bound.",
    },
    {
      wrong: "Trying to instantiate an abstract class: <code>Figure f = new Figure(10, 10);</code>.",
      correct: "Instantiate a concrete subclass: <code>Figure f = new Rectangle(10, 10);</code>. A reference of type <code>Figure</code> is still fine.",
      why: "Abstract means incomplete — the compiler refuses to create an object that has no body for its abstract methods.",
    },
    {
      wrong: "Declaring a class with an abstract method but forgetting to mark the class <code>abstract</code>.",
      correct: "Add <code>abstract</code> to the class declaration.",
      why: "Any class with at least one abstract method must itself be abstract — the compiler enforces this.",
    },
    {
      wrong: "Combining <code>abstract</code> and <code>final</code> on a class.",
      correct: "Pick one. Use <code>abstract</code> if subclasses must specialise it; use <code>final</code> if the class must never be extended.",
      why: "The two modifiers have contradictory meanings.",
    },
    {
      wrong: "Overriding a <code>final</code> method in a subclass.",
      correct: "Rename your subclass method, or remove <code>final</code> from the superclass declaration.",
      why: "<code>final</code> methods are explicitly sealed against overriding — the compiler rejects any subclass attempt.",
    },
    {
      wrong: "Expecting <code>var x = getBase();</code> to let you call a subclass-specific method on <code>x</code> because the method returns a subclass object at runtime.",
      correct: "Declare the type explicitly: <code>SubType x = getBase()</code> (with a cast if needed), or add a method with the right return type.",
      why: "<code>var</code>'s type is the declared return type of the initializer, not the runtime class.",
    },
    {
      wrong: "Overriding <code>equals(Object)</code> but not <code>hashCode()</code>.",
      correct: "Override both — two <code>equals</code>-equal objects must have the same hash code.",
      why: "Collections like <code>HashMap</code> and <code>HashSet</code> rely on the equals/hashCode contract; break it and buckets silently misfire. [VERIFY — standard Java contract, not highlighted in slides.]",
    },
    {
      wrong: "Calling <code>this.super.method()</code> or <code>super.super.method()</code>.",
      correct: "Neither exists. <code>super.method()</code> reaches the <i>immediate</i> superclass only.",
      why: "Java deliberately forbids skipping levels — each class should encapsulate its own invariants.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Inheritance (one-line definition)", back: "A subclass reuses and extends the members of a superclass, using the <code>extends</code> keyword. Enables hierarchical classification and code reuse." },
    { front: "Superclass vs subclass", back: "Superclass = the class being inherited from. Subclass = the class that inherits (specialises) the superclass." },
    { front: "How many superclasses can one Java class have?", back: "Exactly one (direct). No multiple inheritance of classes. A class can, however, implement many interfaces." },
    { front: "What members of a superclass does a subclass inherit?", back: "All of them — public, protected, default, and private. But <code>private</code> members are not accessible by name in subclass code." },
    { front: "Can a superclass reference hold a subclass object?", back: "Yes (upcast). But only members declared in the superclass can be called through it — unless you cast back down." },
    { front: "Two forms of <code>super</code>", back: "(1) <code>super(args);</code> — call superclass constructor (must be first statement). (2) <code>super.member</code> — access a hidden superclass field or an overridden superclass method." },
    { front: "Where must <code>super(...)</code> appear?", back: "As the <b>first</b> statement of a subclass constructor. If omitted, the compiler inserts <code>super();</code> implicitly." },
    { front: "Constructor execution order in a hierarchy", back: "Superclass first, subclass last — <b>always</b> — whether or not <code>super()</code> is written explicitly." },
    { front: "Method overriding", back: "A subclass declares a method with the same name and same parameter list as a superclass method. The subclass version replaces the superclass version on subclass instances." },
    { front: "Overriding vs overloading", back: "Overriding = same signature, subclass redefines. Overloading = same name, different params, in the same class. One is runtime polymorphism, the other is compile-time." },
    { front: "Dynamic method dispatch", back: "At runtime, the JVM chooses which overridden method to call based on the <b>actual object type</b>, not the declared reference type. This is Java's runtime polymorphism." },
    { front: "Is field access polymorphic?", back: "No. Fields are resolved by the reference's declared type. Only methods dispatch dynamically." },
    { front: "Abstract method", back: "A method declared with <code>abstract</code>, no body (<code>abstract type m(params);</code>). Subclasses MUST implement it or stay abstract themselves." },
    { front: "Abstract class rules", back: "(1) Cannot be instantiated with <code>new</code>. (2) Can declare references. (3) No abstract static methods or abstract constructors. (4) Any class with an abstract method must itself be abstract." },
    { front: "<code>final</code> on a method", back: "Cannot be overridden by subclasses. Enables early binding (compile-time dispatch, possible inlining)." },
    { front: "<code>final</code> on a class", back: "Cannot be subclassed. All its methods become implicitly final. Cannot be combined with <code>abstract</code>." },
    { front: "Late binding vs early binding", back: "Late binding = runtime method resolution (default for Java methods, enables polymorphism). Early binding = compile-time resolution (for final methods, static methods, and private methods)." },
    { front: "<code>var</code> with a superclass-returning method", back: "The inferred type is the declared return type of the initializer. Even if the method returns a subclass instance, the <code>var</code>-declared variable is typed as the superclass." },
    { front: "Root of the class hierarchy", back: "<code>java.lang.Object</code>. Every class (that doesn't name another) extends Object implicitly. An <code>Object</code> reference can hold any object or array." },
    { front: "Key Object methods", back: "<code>clone()</code>, <code>equals(Object)</code>, <code>hashCode()</code>, <code>getClass()</code>, <code>toString()</code>, and the thread-coordination trio <code>notify()</code>/<code>notifyAll()</code>/<code>wait(...)</code>. <code>finalize()</code> is deprecated since JDK 9." },
    { front: "Multilevel hierarchy", back: "A subclass is itself a superclass for another class. Example: <code>Box ← BoxWeight ← Shipment</code>. Each level's constructor uses <code>super(...)</code> to chain to its parent." },
    { front: "Why is polymorphism useful?", back: "A superclass defines <i>what</i> operations exist; each subclass supplies <i>how</i>. Existing code can call methods on new subclasses without being recompiled." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Which keyword is used by a class to inherit from another class in Java?",
        options: ["<code>implements</code>", "<code>inherits</code>", "<code>extends</code>", "<code>super</code>"],
        answer: 2,
        why: "<code>extends</code> declares a single superclass. <code>implements</code> is for interfaces (Ch.9).",
      },
      {
        q: "How many classes can a Java class directly extend?",
        options: ["Zero", "Exactly one", "Up to two", "Unlimited"],
        answer: 1,
        why: "Java supports single inheritance of classes. Multiple inheritance is available only via interfaces.",
      },
      {
        q: "Given <code>class A { private int j; }</code> and <code>class B extends A { void m() { j = 0; } }</code>, what happens?",
        options: [
          "Compiles and runs — <code>j</code> is inherited",
          "Compiles but throws at runtime",
          "Compile error — <code>j</code> is private to A",
          "Compile error — B must declare its own <code>j</code>",
        ],
        answer: 2,
        why: "<code>private</code> members are inherited but not accessible from subclass code.",
      },
      {
        q: "What is the very first statement that can appear in a subclass constructor (explicitly or implicitly)?",
        options: [
          "A call to <code>this(...)</code> or <code>super(...)</code>",
          "A <code>return</code>",
          "A field initialization",
          "A <code>System.out.println</code> call",
        ],
        answer: 0,
        why: "Exactly one of <code>this(...)</code> or <code>super(...)</code> must be first. Omitting both causes the compiler to insert <code>super();</code>.",
      },
      {
        q: "In the hierarchy <code>A ← B ← C</code>, with trivial no-arg constructors printing their own name, what does <code>new C()</code> print?",
        options: [
          "C, B, A",
          "A, B, C",
          "Only C",
          "A, C",
        ],
        answer: 1,
        why: "Constructors finish in order of derivation: superclass first, subclass last.",
      },
      {
        q: "Two methods in the same class with the same name but different parameter types is called:",
        options: [
          "Overriding",
          "Overloading",
          "Hiding",
          "Dispatch",
        ],
        answer: 1,
        why: "Overloading = same name, different signatures, same class. Overriding needs same signature across classes.",
      },
      {
        q: "A subclass method with the same name and same parameter list as a superclass method is said to:",
        options: [
          "Overload the superclass method",
          "Shadow the superclass method",
          "Override the superclass method",
          "Duplicate the superclass method",
        ],
        answer: 2,
        why: "Same signature in subclass = override. Different signature = overload.",
      },
      {
        q: "Given <code>A r = new B();</code> where <code>B extends A</code> and both define <code>void callme()</code>, what does <code>r.callme();</code> invoke?",
        options: [
          "A's callme",
          "B's callme",
          "Compile error",
          "Depends on the JVM",
        ],
        answer: 1,
        why: "Dynamic dispatch — the JVM picks the method based on the actual object type (B), not the reference type (A).",
      },
      {
        q: "With <code>class A { int i = 1; } class B extends A { int i = 2; } A r = new B();</code>, what is <code>r.i</code>?",
        options: ["1", "2", "Compile error", "0"],
        answer: 0,
        why: "Field access is resolved by the reference's declared type (A). Only method calls dispatch dynamically.",
      },
      {
        q: "Which of the following is legal?",
        options: [
          "Instantiating an abstract class with <code>new</code>",
          "Declaring a reference variable of an abstract class type",
          "Declaring an <code>abstract static</code> method",
          "Declaring an <code>abstract</code> constructor",
        ],
        answer: 1,
        why: "You cannot instantiate an abstract class, but references to abstract types are essential for polymorphism.",
      },
      {
        q: "A class that contains at least one abstract method:",
        options: [
          "Must be declared <code>final</code>",
          "Must be declared <code>abstract</code>",
          "Must implement all its methods in the constructor",
          "Cannot have concrete methods",
        ],
        answer: 1,
        why: "Any class with abstract methods must itself be abstract. It may still have concrete methods and constructors.",
      },
      {
        q: "What does <code>final</code> on a method do?",
        options: [
          "Prevents the class from being subclassed",
          "Prevents the method from being overridden by subclasses",
          "Makes the method static",
          "Forces the method to be called first",
        ],
        answer: 1,
        why: "Final method = cannot be overridden. Final class = cannot be subclassed.",
      },
      {
        q: "Which combination of class modifiers is ILLEGAL?",
        options: [
          "<code>public abstract</code>",
          "<code>public final</code>",
          "<code>abstract final</code>",
          "<code>final</code> alone",
        ],
        answer: 2,
        why: "Abstract means 'must be subclassed'; final means 'cannot be subclassed'. Together they contradict each other.",
      },
      {
        q: "Which term describes method resolution at compile time, as used for <code>final</code> methods?",
        options: [
          "Late binding",
          "Dynamic dispatch",
          "Early binding",
          "Reflection",
        ],
        answer: 2,
        why: "Final methods can't be overridden, so the compiler resolves the call early and may inline it.",
      },
      {
        q: "The root of Java's class hierarchy is:",
        options: [
          "<code>java.lang.Class</code>",
          "<code>java.lang.Object</code>",
          "<code>java.lang.Base</code>",
          "<code>java.util.Root</code>",
        ],
        answer: 1,
        why: "Every class extends <code>Object</code> directly or indirectly, even without an explicit <code>extends</code>.",
      },
      {
        q: "Which <code>Object</code> method is deprecated as of JDK 9?",
        options: [
          "<code>equals</code>",
          "<code>toString</code>",
          "<code>finalize</code>",
          "<code>hashCode</code>",
        ],
        answer: 2,
        why: "<code>finalize()</code> is deprecated — unreliable, expensive, and easy to misuse. Prefer try-with-resources.",
      },
      {
        q: "Inside a subclass, <code>super.show()</code> calls:",
        options: [
          "The subclass's <code>show</code>",
          "The immediate superclass's <code>show</code>",
          "The <code>Object</code> class's <code>show</code>",
          "The topmost class's <code>show</code>",
        ],
        answer: 1,
        why: "<code>super</code> always refers to the <b>immediate</b> superclass. There is no <code>super.super</code>.",
      },
      {
        q: "Given: <code>static MyClass factory() { return new SubClass(); } var x = factory();</code> — what is the compile-time type of <code>x</code>?",
        options: [
          "<code>SubClass</code>",
          "<code>MyClass</code>",
          "<code>Object</code>",
          "Depends on runtime",
        ],
        answer: 1,
        why: "<code>var</code> takes the declared return type of the initializer, not the runtime class.",
      },
      {
        q: "Which of these best defines runtime polymorphism in Java?",
        options: [
          "Multiple methods in a class sharing a name",
          "Calls to overridden methods being resolved based on the actual object type at runtime",
          "Implementing multiple interfaces",
          "Using generics",
        ],
        answer: 1,
        why: "Runtime polymorphism = dynamic method dispatch on overridden methods, using the object's actual class.",
      },
      {
        q: "Which statement about inheritance is FALSE?",
        options: [
          "A subclass inherits all members of its superclass",
          "A superclass reference can refer to a subclass object",
          "A class can be a superclass of itself",
          "A subclass can be a superclass for another subclass",
        ],
        answer: 2,
        why: "Self-inheritance is explicitly forbidden. The other three are standard Java.",
      },
    ],

    short: [
      {
        q: "Define inheritance. Explain the roles of superclass and subclass, and give the syntax for declaring that one class inherits from another.",
        model: "Inheritance is the mechanism by which one class acquires the members of another, supporting hierarchical classification and code reuse. The class being inherited from is the <b>superclass</b>; the class that does the inheriting is the <b>subclass</b>. A subclass is a specialised version of its superclass — it contains all of the superclass's members and typically adds its own. In Java, inheritance is declared with the <code>extends</code> keyword: <code>class Subclass extends Superclass { ... }</code>. A class can name only one direct superclass, but a subclass can itself be a superclass for further derived classes.",
      },
      {
        q: "Explain how member access interacts with inheritance. In particular, what happens to <code>private</code> superclass members?",
        model: "A subclass inherits every member declared in its superclass — <code>public</code>, <code>protected</code>, package-private, and <code>private</code> fields and methods are all part of every subclass object. However, visibility is not the same as inheritance. <b>Private</b> superclass members are inherited but not <b>accessible by name</b> from the subclass — the compiler rejects any attempt to read or write them directly. To reach them, the subclass must go through <code>public</code> or <code>protected</code> methods defined on the superclass (e.g. getters/setters). <code>protected</code> and <code>public</code> members are always accessible from subclasses, even in different packages; default (package-private) members are accessible only if the subclass is in the same package.",
      },
      {
        q: "Describe the two forms of the <code>super</code> keyword and the constraints on using them.",
        model: "The first form, <code>super(arg-list);</code>, calls a constructor of the immediate superclass. It <b>must be the first statement</b> inside the subclass constructor, because superclass state must be fully initialised before subclass-specific initialisation can rely on it. If the programmer omits <code>super(...)</code>, the compiler silently inserts <code>super();</code> — which fails to compile if no accessible no-arg superclass constructor exists. The second form, <code>super.member</code>, refers to a field or method of the immediate superclass; it is used most often when a subclass declares a member with the same name as one in the superclass (hiding a field or overriding a method) and still needs to refer to the superclass's version. <code>super</code> always reaches only one level up — there is no <code>super.super</code>.",
      },
      {
        q: "In a class hierarchy, in what order do constructors execute, and why?",
        model: "Constructors finish in <b>order of derivation: superclass first, subclass last</b>. Given <code>A ← B ← C</code>, creating a <code>new C()</code> runs A's constructor, then B's, then C's. This order is guaranteed regardless of whether the programmer writes <code>super(...)</code> explicitly — the rule that <code>super(...)</code> must be the first statement, plus the compiler's implicit insertion of <code>super()</code> when omitted, together force this ordering. The reason is that each level's constructor body needs to be able to assume that the superclass portion of the object is already in a valid state. Without top-down initialisation, a subclass constructor might observe uninitialised superclass fields.",
      },
      {
        q: "Distinguish method overriding from method overloading, with an example of each.",
        model: "<b>Overriding</b> is the act of a subclass redefining a superclass method with the <b>same name and the same parameter list</b>. When called on an instance of the subclass, the subclass's version is used — hiding the superclass's version. For example, <code>Rectangle.area()</code> overriding <code>Figure.area()</code>. <b>Overloading</b>, by contrast, is defining two or more methods in the same class (or a class-plus-its-superclass view) that share a name but differ in parameter list — number, type, or order of parameters. For example, a subclass can add <code>void show(String msg)</code> alongside the inherited <code>void show()</code>; that's an overload, not an override, and both methods remain callable. The short rule: overriding hides, overloading adds. Overriding powers runtime polymorphism (dynamic dispatch); overloading is resolved at compile time.",
      },
      {
        q: "Explain dynamic method dispatch and why it is fundamental to Java's support for polymorphism.",
        model: "Dynamic method dispatch is the mechanism by which a call to an overridden method is resolved at <b>run time</b>, based on the actual type of the object being referred to, not the declared type of the reference. Concretely, given <code>A r = new B();</code> and <code>B extends A</code> with B overriding <code>callme()</code>, the call <code>r.callme();</code> invokes B's version, because the object is a B. This is the engine of Java's runtime polymorphism: a general superclass can declare an operation, each subclass supplies its own implementation, and code that holds only a superclass reference automatically picks the right specialised version at run time. It is why adding a new <code>Circle extends Figure</code> does not require changes to code that loops over a <code>Figure[]</code> calling <code>area()</code>. Note that only methods are dispatched this way — field accesses are bound at compile time, using the reference's declared type.",
      },
      {
        q: "What is an abstract class? State the rules that govern its declaration and use.",
        model: "An abstract class is a class declared with the <code>abstract</code> keyword; it may contain zero or more <b>abstract methods</b> — methods declared with <code>abstract</code> and no body. The class is incomplete by itself, so the following rules apply: (1) An abstract class <b>cannot be instantiated</b> with <code>new</code>. (2) It can still have constructors (called by subclasses via <code>super(...)</code>), concrete methods, and fields. (3) You <b>can</b> declare reference variables of an abstract type — necessary for runtime polymorphism. (4) Any class containing at least one abstract method <b>must</b> be declared abstract. (5) A subclass of an abstract class must either implement every inherited abstract method or itself be declared abstract. (6) <code>abstract</code> cannot combine with <code>static</code> or with constructors. Abstract classes are the standard way to say 'this method is the subclasser's responsibility'.",
      },
      {
        q: "Describe the two inheritance-related uses of <code>final</code> and explain what 'early binding' means.",
        model: "When applied to a method, <code>final</code> prevents the method from being overridden by any subclass. When applied to a class, <code>final</code> prevents the class from being extended — every method in it is implicitly final, too. The two modifiers <code>abstract</code> and <code>final</code> are mutually exclusive on a class, since they demand opposite things. One useful consequence of final methods is <b>early binding</b>: normally, Java resolves method calls at run time (late binding, enabling dynamic dispatch), but since a final method cannot be overridden, the compiler or JIT can safely resolve the call at compile time and often inline it, yielding a performance improvement. So <code>final</code> serves both correctness (locking critical behaviour) and performance purposes.",
      },
      {
        q: "Explain how local variable type inference (<code>var</code>) interacts with inheritance.",
        model: "A superclass reference can refer to a derived-class object — that's polymorphism in action. However, when the reference is declared with <code>var</code>, the inferred type is whatever the <b>declared type of the initializer expression</b> is, not the runtime type of the object it happens to return. For example, if <code>static MyClass factory()</code> returns a <code>SubClass</code> instance, then <code>var x = factory();</code> gives <code>x</code> the compile-time type <code>MyClass</code>, not <code>SubClass</code>. Consequently, you cannot call subclass-specific members through <code>x</code> even though at runtime the object would support them. If you need the subclass type, declare it explicitly (<code>SubClass x = (SubClass) factory();</code>) or change the method's return type. The broader lesson: <code>var</code> is sugar for the compile-time declared type, not a runtime type.",
      },
      {
        q: "What is the <code>Object</code> class, and name at least four of its methods along with their purpose.",
        model: "<code>java.lang.Object</code> is the root of Java's entire class hierarchy — every class that does not explicitly extend another class implicitly extends <code>Object</code>, making <code>Object</code> the direct or indirect superclass of every other class. Because of this, a reference of type <code>Object</code> can refer to any object (or any array, since arrays are objects too). Key methods include: <code>boolean equals(Object o)</code> — tests value equality; override it to define what 'equal' means for your class. <code>int hashCode()</code> — produces a hash code, and must be overridden consistently with <code>equals</code>. <code>String toString()</code> — returns a human-readable description; usually overridden for debugging. <code>Class&lt;?&gt; getClass()</code> — returns metadata about the object's runtime class. Other methods include <code>clone()</code> (shallow copy), the thread-coordination trio <code>wait</code>/<code>notify</code>/<code>notifyAll</code> (Ch.11), and <code>finalize()</code> (now deprecated since JDK 9).",
      },
    ],

    past: [],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Basics",
      items: [
        "<code>class Sub extends Super { }</code>",
        "Super = inherited from, Sub = specialised version",
        "Single inheritance of classes only",
        "Multilevel hierarchies are fine",
        "No self-inheritance",
      ],
    },
    {
      title: "Access in subclass",
      items: [
        "<code>public</code>/<code>protected</code>/default → visible",
        "<code>private</code> → inherited but NOT accessible",
        "Use superclass getters/setters to reach private state",
        "Superclass ref → only superclass-declared members",
      ],
    },
    {
      title: "<code>super</code>",
      items: [
        "<code>super(args);</code> → superclass constructor",
        "Must be FIRST statement",
        "<code>super.member</code> → hidden field / overridden method",
        "Only immediate superclass — no <code>super.super</code>",
      ],
    },
    {
      title: "Constructor order",
      items: [
        "Superclass first, subclass last, ALWAYS",
        "Implicit <code>super();</code> if you don't write one",
        "Missing superclass no-arg ctor → compile error",
      ],
    },
    {
      title: "Override vs overload",
      items: [
        "Override: same name + SAME params, subclass",
        "Overload: same name + DIFFERENT params, same class",
        "Override → runtime polymorphism",
        "Overload → compile-time resolution",
      ],
    },
    {
      title: "Dynamic dispatch",
      items: [
        "Methods dispatch on OBJECT type (runtime)",
        "Fields bind on REFERENCE type (compile)",
        "<code>A r = new B(); r.m()</code> → B's <code>m()</code>",
        "Enables 'one interface, many implementations'",
      ],
    },
    {
      title: "<code>abstract</code>",
      items: [
        "<code>abstract type m(params);</code> (no body)",
        "Class with any abstract method → must be <code>abstract</code>",
        "Cannot instantiate abstract class",
        "Can declare references of abstract type",
        "No <code>abstract static</code>, no abstract constructors",
      ],
    },
    {
      title: "<code>final</code>",
      items: [
        "Method → cannot override (early binding possible)",
        "Class → cannot subclass (all methods implicitly final)",
        "<code>abstract</code> + <code>final</code> = ILLEGAL",
      ],
    },
    {
      title: "<code>var</code> & Object",
      items: [
        "<code>var</code> inferred from DECLARED init type",
        "NOT the runtime object type",
        "<code>Object</code> = root of everything",
        "<code>equals</code>, <code>hashCode</code>, <code>toString</code>, <code>getClass</code>, <code>clone</code>",
        "<code>finalize()</code> deprecated since JDK 9",
      ],
    },
  ],
};

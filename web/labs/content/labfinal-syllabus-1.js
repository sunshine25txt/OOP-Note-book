/* Lab Final · Syllabus Set 1 — content (window.LABPYQ).
   MOCK paper (not a real past paper). Built to the lab-final syllabus:
     Q1 (10) class/object/static & instance/constructors
     Q2 (20) inheritance/abstract/nested/interface/overload/override/super
     Q3 (20) exception/generics/enum/lambda/method-reference
   Every driver + solution below was compiled and run on JDK 25; the "Target output"
   blocks are the real captured stdout. Write-to-output style. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  /* ============ Q1 : class, object, static/instance, constructors ============ */
  const DRV1 = `
// Q1.java  (provided — do not change)
public class Q1 {
    public static void main(String[] args) {
        Student a = new Student("Ann", 20);
        Student b = new Student("Bob");
        Student c = new Student();

        System.out.println(a.info());
        System.out.println(b.info());
        System.out.println(c.info());
        System.out.println("Total students: " + Student.count());

        a.birthday();
        System.out.println(a.info());
        System.out.println("Next id: " + Student.nextId());
    }
}`;
  const OUT1 = `
#101 Ann (age 20)
#102 Bob (age 18)
#103 Unknown (age 18)
Total students: 3
#101 Ann (age 21)
Next id: 104`;
  const SOL1 = `
// Student.java
class Student {
    static int total = 0;       // static var: one copy on the class, shared by all
    static int idSeq = 100;     // static var: id generator

    String name;                // instance vars: one set per object
    int age;
    int id;

    Student(String name, int age) {            // primary constructor
        this.name = name;
        this.age  = age;
        this.id   = ++idSeq;                    // 101, 102, 103
        total++;
    }
    Student(String name) { this(name, 18); }    // overloaded -> chains via this(...)
    Student()            { this("Unknown"); }   // overloaded -> chains again

    String info() {                             // instance method
        return "#" + id + " " + name + " (age " + age + ")";
    }
    void birthday() { age++; }                  // mutates THIS object only

    static int count()  { return total; }       // static method: call on the class
    static int nextId() { return idSeq + 1; }
}`;

  /* ============ Q2 : inheritance / abstract / nested / interface / over* / super ============ */
  const DRV2 = `
// Q2.java  (provided — do not change)
public class Q2 {
    public static void main(String[] args) {
        Shape c = new Circle("C1", 2.0);
        Shape r = new Rectangle("R1", 3.0, 4.0);

        System.out.println(c.describe());
        System.out.println(r.describe());

        Circle c2 = (Circle) c;
        c2.scale(3);      // int overload
        c2.scale(0.5);    // double overload
        System.out.println(c.describe());

        System.out.println(c.draw());   // interface default method
        System.out.println(r.draw());

        Shape.Point p = new Shape.Point(1, 2);   // static nested class
        System.out.println("Point " + p + " dist=" + String.format("%.3f", p.distance()));
    }
}`;
  const OUT2 = `
Circle C1 area=12.57 r=2.0
Rectangle R1 area=12.00 w=3.0 h=4.0
Circle C1 area=28.27 r=3.0
Drawing C1
Drawing R1
Point (1,2) dist=2.236`;
  const SOL2 = `
// Drawable.java
interface Drawable {
    String name();                                          // abstract
    default String draw() { return "Drawing " + name(); }   // default method
}

// Shape.java
abstract class Shape implements Drawable {
    protected String id;
    Shape(String id) { this.id = id; }

    public String name() { return id; }                     // satisfies the interface
    abstract double area();                                  // abstract: each subclass supplies it

    String describe() {                                      // concrete, calls the abstract
        return id + " area=" + String.format("%.2f", area());
    }

    static class Point {                                    // static nested class
        int x, y;
        Point(int x, int y) { this.x = x; this.y = y; }
        double distance() { return Math.sqrt(x * x + y * y); }
        public String toString() { return "(" + x + "," + y + ")"; }
    }
}

// Circle.java
class Circle extends Shape {
    double r;
    Circle(String id, double r) { super(id); this.r = r; } // super(...) in constructor

    double area() { return Math.PI * r * r; }              // override the abstract
    @Override String describe() {                          // override + super.method()
        return "Circle " + super.describe() + " r=" + r;
    }
    void scale(int f)    { r = r * f; }                    // overload (int)
    void scale(double f) { r = r * f; }                    // overload (double)
}

// Rectangle.java
class Rectangle extends Shape {
    double w, h;
    Rectangle(String id, double w, double h) { super(id); this.w = w; this.h = h; }

    double area() { return w * h; }
    @Override String describe() {
        return "Rectangle " + super.describe() + " w=" + w + " h=" + h;
    }
}`;

  /* ============ Q3 : exception / generics / enum / lambda / method reference ============ */
  const DRV3 = `
// Q3.java  (provided — do not change)
import java.util.function.Function;

public class Q3 {
    public static void main(String[] args) {
        for (Op op : Op.values()) {                      // enum
            System.out.println(op + "(" + op.symbol() + "): 6 " + op.symbol()
                + " 3 = " + op.apply(6, 3));
        }

        Box<String>  bs = new Box<>("hi");               // generics
        Box<Integer> bi = new Box<>(42);
        System.out.println("Box: " + bs.get() + " / " + bi.get());
        System.out.println("Boxed length via map: " + bs.map(String::length).get()); // method ref

        Calc square = x -> x * x;   // lambda
        Calc abs    = Math::abs;    // static method reference
        System.out.println("square(5)=" + square.run(5) + ", abs(-7)=" + abs.run(-7));

        try {
            System.out.println("parse 12 -> " + safeDiv("12", "4"));
            System.out.println("parse x  -> " + safeDiv("x", "4"));
        } catch (BadInputException e) {                  // custom checked exception
            System.out.println("Caught: " + e.getMessage());
        }
    }

    static int safeDiv(String a, String b) throws BadInputException {
        try {
            Function<String, Integer> toInt = Integer::parseInt;  // method reference
            return toInt.apply(a) / toInt.apply(b);
        } catch (NumberFormatException ex) {
            throw new BadInputException("bad number: " + a);
        }
    }
}`;
  const OUT3 = `
ADD(+): 6 + 3 = 9
SUB(-): 6 - 3 = 3
MUL(*): 6 * 3 = 18
Box: hi / 42
Boxed length via map: 2
square(5)=25, abs(-7)=7
parse 12 -> 3
Caught: bad number: x`;
  const SOL3 = `
// Op.java  — enum where each constant overrides an abstract method
enum Op {
    ADD("+") { int apply(int a, int b) { return a + b; } },
    SUB("-") { int apply(int a, int b) { return a - b; } },
    MUL("*") { int apply(int a, int b) { return a * b; } };

    private final String sym;            // field
    Op(String sym) { this.sym = sym; }   // constructor (called once per constant)
    String symbol() { return sym; }
    abstract int apply(int a, int b);    // each constant supplies a body
}

// Box.java  — generic class with a generic map method
import java.util.function.Function;

class Box<T> {
    private final T value;
    Box(T value) { this.value = value; }
    T get() { return value; }
    <R> Box<R> map(Function<T, R> f) { return new Box<>(f.apply(value)); }
}

// Calc.java  — functional interface (one abstract method) targeted by lambda + method ref
@FunctionalInterface
interface Calc { int run(int x); }

// BadInputException.java  — custom CHECKED exception (extends Exception)
class BadInputException extends Exception {
    BadInputException(String msg) { super(msg); }
}`;

  window.LABPYQ = {
    id: "labfinal-syllabus-1",
    year: "Practice",
    label: "Syllabus Set 1",
    course: "OOP Lab · SUST · MOCK syllabus practice (not a real past paper) · 50 marks · Q1 10 / Q2 20 / Q3 20",
    marks: 50,
    sources: [],
    questions: [
      {
        n: "1", marks: 10,
        topic: "Class, object, static vs instance, constructors",
        questionHtml:
          `<p>Write <code>Student.java</code> so the provided <code>Q1</code> driver compiles and prints the target output. You cannot change the driver.</p>` +
          `<p>The class must use: a <b>static</b> counter shared by all objects, <b>instance</b> fields per object, an <b>instance</b> method <code>info()</code>, two <b>static</b> methods, and <b>three constructors</b> (the no-arg and one-arg ones reuse the main constructor).</p>` +
          code(DRV1) +
          `<p><b>Target output:</b></p>` + code(OUT1),
        solutionHtml: code(SOL1),
        explanationHtml:
          `<ul>` +
          `<li><b>static vs instance.</b> <code>total</code> and <code>idSeq</code> are <code>static</code> — one copy on the class, shared by every object. <code>name/age/id</code> are <b>instance</b> fields — a fresh set per object.</li>` +
          `<li><b>Constructor chaining with <code>this(...)</code>.</b> <code>Student("Bob")</code> calls <code>this("Bob",18)</code>; <code>Student()</code> calls <code>this("Unknown")</code> which calls <code>this("Unknown",18)</code>. Only the 2-arg constructor touches the fields, so the logic lives in one place.</li>` +
          `<li><b>Ids 101→103.</b> <code>++idSeq</code> (pre-increment) runs once per object, in construction order.</li>` +
          `<li><b>Static call.</b> <code>Student.count()</code> reads the class-level <code>total</code> — no object needed. After 3 constructions it is 3.</li>` +
          `<li><b>Instance mutation.</b> <code>a.birthday()</code> changes only <code>a</code>'s <code>age</code> (20→21); <code>b</code> and <code>c</code> are untouched.</li>` +
          `</ul>`,
      },
      {
        n: "2", marks: 20,
        topic: "Inheritance · abstract · nested · interface · overload · override · super",
        questionHtml:
          `<p>Write <code>Drawable</code>, <code>Shape</code>, <code>Circle</code> and <code>Rectangle</code> so the provided <code>Q2</code> driver prints the target output.</p>` +
          `<p>Requirements: an <b>interface</b> with one abstract + one <code>default</code> method; an <b>abstract</b> class implementing it with a concrete method that calls the abstract one and a <b>static nested</b> class; two subclasses that <b>override</b> <code>area()</code> and <code>describe()</code> (calling <code>super.describe()</code>); and an <b>overloaded</b> <code>scale</code> (one <code>int</code>, one <code>double</code>).</p>` +
          code(DRV2) +
          `<p><b>Target output:</b></p>` + code(OUT2),
        solutionHtml: code(SOL2),
        explanationHtml:
          `<ul>` +
          `<li><b>Abstract template.</b> <code>Shape.describe()</code> is concrete but calls the <b>abstract</b> <code>area()</code> — each subclass plugs in its own area, so <code>describe()</code> is written once.</li>` +
          `<li><b>override + super.</b> <code>Circle.describe()</code> <em>overrides</em> the inherited one and reuses it via <code>super.describe()</code>, wrapping it with <code>"Circle "</code> + the radius.</li>` +
          `<li><b>Overloading.</b> <code>scale(int)</code> vs <code>scale(double)</code> are chosen by argument type: <code>scale(3)</code> → int (r 2→6), <code>scale(0.5)</code> → double (r 6→3). Area becomes <code>π·3² = 28.27</code>.</li>` +
          `<li><b>Interface default.</b> <code>draw()</code> is never written in <code>Shape</code> or the subclasses — it is inherited from <code>Drawable</code> and uses the overridden <code>name()</code>.</li>` +
          `<li><b>Static nested class.</b> <code>Shape.Point</code> is reached as <code>Shape.Point</code> and built with <code>new Shape.Point(1,2)</code> — it needs no enclosing <code>Shape</code> instance.</li>` +
          `<li><b>Polymorphism.</b> the variables are typed <code>Shape</code>, but <code>area()</code>/<code>describe()</code> dispatch to the real runtime type (Circle/Rectangle).</li>` +
          `</ul>`,
      },
      {
        n: "3", marks: 20,
        topic: "Exception · generics · enum · lambda · method reference",
        questionHtml:
          `<p>Write <code>Op</code>, <code>Box</code>, <code>Calc</code> and <code>BadInputException</code> so the provided <code>Q3</code> driver prints the target output.</p>` +
          `<p>Requirements: an <b>enum</b> with a field + constructor where each constant overrides an abstract method; a <b>generic</b> class <code>Box&lt;T&gt;</code> with a generic <code>map</code>; a <b>functional interface</b> <code>Calc</code> (so the driver's <b>lambda</b> and <b>method reference</b> compile); and a <b>custom checked exception</b>.</p>` +
          code(DRV3) +
          `<p><b>Target output:</b></p>` + code(OUT3),
        solutionHtml: code(SOL3),
        explanationHtml:
          `<ul>` +
          `<li><b>Enum with behaviour.</b> each constant (<code>ADD/SUB/MUL</code>) passes its symbol to the constructor and gives <code>apply</code> its own body — so <code>MUL.apply(6,3)=18</code>. The enum's <code>toString()</code> defaults to the constant name (<code>ADD</code>).</li>` +
          `<li><b>Generics.</b> <code>Box&lt;T&gt;</code> holds any type; <code>map</code> is itself generic (<code>&lt;R&gt;</code>) and returns a <code>Box&lt;R&gt;</code>. <code>bs.map(String::length)</code> turns a <code>Box&lt;String&gt;</code> into a <code>Box&lt;Integer&gt;</code> holding 2.</li>` +
          `<li><b>Lambda vs method reference.</b> <code>Calc</code> has exactly one abstract method, so <code>x -&gt; x*x</code> (lambda) and <code>Math::abs</code> (method reference) both fit it. <code>Integer::parseInt</code> fills a <code>Function&lt;String,Integer&gt;</code>.</li>` +
          `<li><b>Checked exception.</b> <code>BadInputException extends Exception</code> → it is <em>checked</em>, so <code>safeDiv</code> must declare <code>throws</code> and the caller must <code>try/catch</code>. <code>parseInt("x")</code> throws <code>NumberFormatException</code>, which is caught and re-thrown as the custom one.</li>` +
          `<li><b>Trap.</b> if <code>Calc</code> had a second abstract method, the lambda/method-ref would not compile — a functional interface must have exactly one.</li>` +
          `</ul>`,
      },
    ],
  };
})();

/* Lab Final · Syllabus Set 2 — content (window.LABPYQ).
   MOCK paper (not a real past paper). Same 3-question syllabus map as Set 1
   with different domains + twists:
     Q1 (10) class/object/static & instance/constructors  (BankAccount)
     Q2 (20) inheritance/abstract/nested/interface/overload/override/super  (Employee)
     Q3 (20) exception/generics/enum/lambda/method-reference  (Planet)
   Every driver + solution below was compiled and run on JDK 25; the "Target output"
   blocks are the real captured stdout. Write-to-output style. */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  /* ============ Q1 : class, object, static/instance, constructors (BankAccount) ============ */
  const DRV1 = `
// Q1.java  (provided — do not change)
public class Q1 {
    public static void main(String[] args) {
        Account a   = new Account("Alice", 1000);
        Account b   = new Account("Bob");          // overloaded -> this(name, 0)
        Account vip = Account.openVip("Carol");    // static factory method

        a.deposit(500);
        b.deposit(200);
        b.withdraw(50);

        System.out.println(a);
        System.out.println(b);
        System.out.println(vip);
        System.out.println("Bank total held: $" + Account.totalHeld());
        System.out.println("Accounts opened: " + Account.count());
    }
}`;
  const OUT1 = `
Alice: $1500.0
Bob: $150.0
VIP Carol: $100.0
Bank total held: $1750.0
Accounts opened: 3`;
  const SOL1 = `
// Account.java
class Account {
    static int    opened = 0;            // static var: shared counter
    static double held   = 0;            // static var: total money in the bank
    static final double VIP_BONUS = 100; // static constant

    String  owner;                       // instance vars: one set per object
    double  balance;
    boolean vip;

    Account(String owner, double balance) {     // primary constructor
        this.owner   = owner;
        this.balance = balance;
        opened++;
        held += balance;
    }
    Account(String owner) { this(owner, 0); }   // overloaded -> chains via this(...)

    static Account openVip(String owner) {      // static factory method
        Account acc = new Account(owner, VIP_BONUS);
        acc.vip = true;
        return acc;
    }

    void deposit(double amt)  { balance += amt; held += amt; }
    void withdraw(double amt) { balance -= amt; held -= amt; }

    static int    count()     { return opened; }   // static methods
    static double totalHeld() { return held; }

    public String toString() {                  // overrides Object.toString()
        return (vip ? "VIP " : "") + owner + ": $" + balance;
    }
}`;

  /* ============ Q2 : inheritance / abstract / nested / interface / over* / super (Employee) ============ */
  const DRV2 = `
// Q2.java  (provided — do not change)
public class Q2 {
    public static void main(String[] args) {
        Employee m = new Manager("Mia", 5000, 1500);
        Employee w = new Worker("Sam", 3000);

        System.out.println(m.describe());
        System.out.println(w.describe());

        w.raise(10);          // percent overload
        m.raise(500, true);   // flat-amount overload

        System.out.println("After raise:");
        System.out.println(m.describe());
        System.out.println(w.describe());

        System.out.println(m.slip());   // overridden default method
        System.out.println(w.slip());   // inherited default method

        System.out.println("Net pay (Tax helper): $" + Employee.Tax.net(w.pay()));
    }
}`;
  const OUT2 = `
Manager[Mia base=$5000.0, bonus=$1500.0]
Sam base=$3000.0
After raise:
Manager[Mia base=$5500.0, bonus=$1500.0]
Sam base=$3300.0
Manager payslip: $7000.0 (net $6300.0)
Payslip: $3300.0
Net pay (Tax helper): $2970.0`;
  const SOL2 = `
// Payable.java
interface Payable {
    double pay();
    default String slip() { return "Payslip: $" + pay(); }   // default method
}

// Employee.java
abstract class Employee implements Payable {
    protected String name;
    protected double base;
    Employee(String name, double base) { this.name = name; this.base = base; }

    public abstract double pay();                            // abstract (PUBLIC: it comes from the interface)

    String describe() { return name + " base=$" + base; }    // concrete

    void raise(double pct)            { base += base * pct / 100; }  // overload (percent)
    void raise(double amt, boolean f) { base += amt; }              // overload (flat amount)

    static class Tax {                                       // static nested helper
        static double net(double gross) { return gross * 0.9; }
    }
}

// Manager.java
class Manager extends Employee {
    private double bonus;
    Manager(String name, double base, double bonus) {
        super(name, base);                                  // super(...) in constructor
        this.bonus = bonus;
    }
    @Override public double pay() { return base + bonus; }
    @Override String describe() {                           // override + super.method()
        return "Manager[" + super.describe() + ", bonus=$" + bonus + "]";
    }
    @Override public String slip() {                        // override the interface default
        return "Manager payslip: $" + pay() + " (net $" + Tax.net(pay()) + ")";
    }
}

// Worker.java
class Worker extends Employee {
    Worker(String name, double base) { super(name, base); }
    @Override public double pay() { return base; }          // describe() & slip() inherited
}`;

  /* ============ Q3 : exception / generics / enum / lambda / method reference (Planet) ============ */
  const DRV3 = `
// Q3.java  (provided — do not change)
import java.util.function.Function;
import java.util.Arrays;

public class Q3 {
    public static void main(String[] args) {
        for (Planet p : Planet.values()) {                   // enum with ctor + field
            System.out.printf("%s: gravity=%.2f%n", p, p.gravity());
        }
        System.out.println("Weight of 70kg on MARS = "
            + String.format("%.1f", Planet.MARS.weight(70)));

        System.out.println("max int  = " + Util.max(Arrays.asList(3, 9, 2)));     // bounded generic
        System.out.println("max word = " + Util.max(Arrays.asList("pear", "fig", "apple")));

        Function<String, Integer> byLen = String::length;        // instance method reference
        Function<String, String>  shout = s -> s.toUpperCase();  // lambda
        System.out.println("len(hello)=" + byLen.apply("hello") + ", shout=" + shout.apply("hi"));

        try {
            load("99x");
        } catch (ConfigException e) {                            // custom exception with a cause
            System.out.println("Caught: " + e.getMessage());
            System.out.println("Cause : " + e.getCause());
        }
    }

    static int load(String raw) throws ConfigException {
        try {
            return Integer.parseInt(raw);
        } catch (NumberFormatException ex) {
            throw new ConfigException("cannot load '" + raw + "'", ex);  // rethrow with cause
        }
    }
}`;
  const OUT3 = `
EARTH: gravity=9.81
MARS: gravity=3.71
MOON: gravity=1.62
Weight of 70kg on MARS = 26.5
max int  = 9
max word = pear
len(hello)=5, shout=HI
Caught: cannot load '99x'
Cause : java.lang.NumberFormatException: For input string: "99x"`;
  const SOL3 = `
// Planet.java  — enum with a constructor + field
enum Planet {
    EARTH(9.81), MARS(3.71), MOON(1.62);   // each constant calls the constructor

    private final double g;                // field
    Planet(double g) { this.g = g; }       // constructor
    double gravity() { return g; }
    double weight(double mass) { return mass * g / 9.81; }   // weight relative to Earth
}

// Util.java  — bounded generic method
import java.util.List;

class Util {
    // <T extends Comparable<T>> guarantees compareTo is available on T
    static <T extends Comparable<T>> T max(List<T> xs) {
        T best = xs.get(0);
        for (T x : xs) if (x.compareTo(best) > 0) best = x;
        return best;
    }
}

// ConfigException.java  — custom checked exception that carries a CAUSE
class ConfigException extends Exception {
    ConfigException(String msg, Throwable cause) { super(msg, cause); }
}`;

  window.LABPYQ = {
    id: "labfinal-syllabus-2",
    year: "Practice",
    label: "Syllabus Set 2",
    course: "OOP Lab · SUST · MOCK syllabus practice (not a real past paper) · 50 marks · Q1 10 / Q2 20 / Q3 20",
    marks: 50,
    sources: [],
    questions: [
      {
        n: "1", marks: 10,
        topic: "Class, object, static vs instance, constructors, static factory",
        questionHtml:
          `<p>Write <code>Account.java</code> so the provided <code>Q1</code> driver compiles and prints the target output. You cannot change the driver.</p>` +
          `<p>The class must track a <b>static</b> account count and a <b>static</b> bank-wide total, hold per-object <b>instance</b> fields, expose two <b>static</b> methods, offer a <b>static factory</b> <code>openVip</code>, and have two constructors (the one-arg one reuses the main constructor).</p>` +
          code(DRV1) +
          `<p><b>Target output:</b></p>` + code(OUT1),
        solutionHtml: code(SOL1),
        explanationHtml:
          `<ul>` +
          `<li><b>static aggregates.</b> <code>opened</code> and <code>held</code> belong to the class, so every constructor / deposit / withdraw updates one shared value. After 3 accounts and the deposits/withdraw, <code>held = 1750.0</code>.</li>` +
          `<li><b>Constructor chaining.</b> <code>new Account("Bob")</code> → <code>this("Bob", 0)</code>; only the 2-arg constructor mutates state, so the counter is bumped exactly once per object.</li>` +
          `<li><b>Static factory.</b> <code>openVip</code> is <code>static</code> — it builds an <code>Account</code>, flips <code>vip=true</code>, and returns it. It is a normal construction, so it also counts toward <code>opened</code>.</li>` +
          `<li><b>toString override.</b> <code>println(account)</code> implicitly calls the overridden <code>toString()</code>, which prefixes <code>"VIP "</code> only when the flag is set.</li>` +
          `<li><b>Why the <code>.0</code>.</b> balances are <code>double</code>, so they print as <code>1500.0</code>, not <code>1500</code>.</li>` +
          `</ul>`,
      },
      {
        n: "2", marks: 20,
        topic: "Inheritance · abstract · nested · interface · overload · override · super",
        questionHtml:
          `<p>Write <code>Payable</code>, <code>Employee</code>, <code>Manager</code> and <code>Worker</code> so the provided <code>Q2</code> driver prints the target output.</p>` +
          `<p>Requirements: an <b>interface</b> with a <code>default</code> <code>slip()</code>; an <b>abstract</b> class implementing it with a concrete <code>describe()</code>, an <b>overloaded</b> <code>raise</code>, and a <b>static nested</b> <code>Tax</code> helper; <code>Manager</code> calls <code>super(...)</code> in its constructor, <b>overrides</b> <code>describe()</code> via <code>super.describe()</code>, and <b>overrides the default</b> <code>slip()</code>; <code>Worker</code> inherits both.</p>` +
          code(DRV2) +
          `<p><b>Target output:</b></p>` + code(OUT2),
        solutionHtml: code(SOL2),
        explanationHtml:
          `<ul>` +
          `<li><b>super twice.</b> <code>Manager</code> uses <code>super(name, base)</code> in its <em>constructor</em> AND <code>super.describe()</code> inside its <em>overridden method</em> — two different uses of <code>super</code>.</li>` +
          `<li><b>Overloading.</b> <code>raise(double)</code> vs <code>raise(double, boolean)</code> are picked by argument count: <code>w.raise(10)</code> adds 10% (3000→3300), <code>m.raise(500,true)</code> adds a flat 500 (5000→5500).</li>` +
          `<li><b>Default method, overridden vs inherited.</b> <code>Manager</code> overrides <code>slip()</code> (its own format + the Tax helper); <code>Worker</code> writes no <code>slip()</code>, so it uses the interface <code>default</code> → <code>"Payslip: $3300.0"</code>.</li>` +
          `<li><b>public on pay().</b> <code>pay()</code> implements an <em>interface</em> method, which is implicitly <code>public</code> — an implementation cannot reduce visibility, so it must be <code>public</code> too (a common compile-error trap).</li>` +
          `<li><b>Static nested helper.</b> <code>Tax</code> lives inside <code>Employee</code>; the driver reaches it as <code>Employee.Tax.net(...)</code>, and <code>Manager</code> reaches it unqualified as <code>Tax</code> because it inherits the enclosing scope.</li>` +
          `<li><b>Dynamic dispatch.</b> both variables are typed <code>Employee</code>, yet <code>describe()</code>/<code>slip()</code>/<code>pay()</code> run the Manager/Worker versions.</li>` +
          `</ul>`,
      },
      {
        n: "3", marks: 20,
        topic: "Exception (cause) · bounded generics · enum · lambda · method reference",
        questionHtml:
          `<p>Write <code>Planet</code>, <code>Util</code> and <code>ConfigException</code> so the provided <code>Q3</code> driver prints the target output.</p>` +
          `<p>Requirements: an <b>enum</b> with a constructor + field; a <b>bounded generic</b> <code>max</code> (<code>&lt;T extends Comparable&lt;T&gt;&gt;</code>) that works for both <code>Integer</code> and <code>String</code>; and a <b>custom checked exception</b> that wraps a <b>cause</b>. The driver's <b>lambda</b> and <b>method reference</b> must compile against <code>java.util.function.Function</code>.</p>` +
          code(DRV3) +
          `<p><b>Target output:</b></p>` + code(OUT3),
        solutionHtml: code(SOL3),
        explanationHtml:
          `<ul>` +
          `<li><b>Enum constructor + field.</b> <code>EARTH(9.81)</code> passes a value to the constructor, stored in <code>g</code>. <code>weight(70)</code> on MARS = <code>70·3.71/9.81 = 26.5</code> (<code>%.1f</code>).</li>` +
          `<li><b>Bounded generic.</b> <code>&lt;T extends Comparable&lt;T&gt;&gt;</code> is what lets <code>max</code> call <code>x.compareTo(best)</code>. The SAME method handles <code>Integer</code> (→ 9) and <code>String</code> (lexicographic → "pear").</li>` +
          `<li><b>Lambda vs method reference.</b> <code>String::length</code> is an <em>instance</em>-method reference (the argument becomes the receiver); <code>s -&gt; s.toUpperCase()</code> is the equivalent lambda. Both target <code>Function&lt;String,?&gt;</code>.</li>` +
          `<li><b>Exception chaining.</b> <code>parseInt("99x")</code> throws <code>NumberFormatException</code>; it is caught and re-thrown as <code>new ConfigException(msg, ex)</code>. Passing <code>ex</code> to <code>super(msg, cause)</code> is why <code>e.getCause()</code> prints the original <code>NumberFormatException</code>.</li>` +
          `<li><b>Checked.</b> <code>ConfigException extends Exception</code> (not <code>RuntimeException</code>), so <code>load</code> must declare <code>throws ConfigException</code> and <code>main</code> must catch it.</li>` +
          `</ul>`,
      },
    ],
  };
})();

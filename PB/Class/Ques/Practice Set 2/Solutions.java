// ============================================================
//    SOLUTIONS — Try solving on your own first!
// ============================================================


// ==================== SOLUTION 1: A2.java ====================
// Q_P1 + B2 → Write A2
// Pattern: Extend abstract class, implement abstract method,
//          create inner class instance, use getter for private field

/*
public class A2 extends B2 {

    public A2(int i) {
        super(i);
    }

    public int m1(int i) {
        return m4() + i;           // base + param
    }

    public String m3(int i) {
        return String.valueOf(i - m4());  // param - base
    }

    public B2.C m2(int j) {
        return new C(j);           // inner class C is inherited from B2
    }
}
*/


// ==================== SOLUTION 2: A3.java ====================
// Q_P2 → Write A3
// Pattern: Implement interface + nested interface, override default method

/*
public class A3 implements D, D.E {
    int k;

    public A3(int k) {
        this.k = k;
    }

    public int m1(int k) {
        return this.k + k;         // instance k + param
    }

    public String m2(String s) {
        return D.super.m2(s + "x"); // append 'x', then default replaces all 'x'->'y'
    }

    public int m3(int k) {
        return this.k * k;         // instance k * param
    }

    public int m4(int p1, int p2) {
        return this.k + p1 + p2;   // instance k + both params
    }
}
*/


// ==================== SOLUTION 3: F.java =====================
// Q_P3 → Write F (G extends F, H is abstract superclass)
// Pattern: Middle class in 3-level hierarchy + varargs + inner class

/*
public class F extends H {
    String tag;

    F(int id, String tag) {
        super(id);
        this.tag = tag;
    }

    int calc(int a, int b) {
        return id + a - b;                // abstract method implementation
    }

    String label(String arg) {
        return "<<" + tag + "||" + arg + ">>";
    }

    double avg(double... values) {
        double sum = 0;
        for (double v : values) sum += v;
        return sum / values.length;
    }

    G.Wrapper wrap(int value) {
        return ((G) this).new Wrapper(value);  // cast this to G to create inner class
    }
}
*/


// ==================== SOLUTION 4: Sol.java ===================
// Q_P4 + Grp → Write Sol
// Pattern: Extend abstract + implement interface, Scanner I/O, reflection check

/*
public class Sol extends Grp implements Transformable {

    public Sol(int base) {
        super(base);
    }

    public int m1(int x) {
        return getBase() + x;              // base + param
    }

    public int m1(int x, int y) {
        return m1(x) + y;                  // overloaded: base + x + y
    }

    public Grp.Node m2(int val) {
        return new Node(val);              // inner class Node inherited from Grp
    }

    public String transform(String s) {
        return s.replace('x', '*');        // Transformable interface method
    }
}
*/


// ==================== SOLUTION 5: Mid.java ===================
// Q_P5 → Write Mid (Top → Mid → Bot)
// Pattern: Middle class, constructor chaining, method overriding

/*
public class Mid extends Top {
    String label;

    Mid(int a, String label) {
        super(a);
        this.label = label;
    }

    int compute(int x) {
        return a * x;                      // different formula than Bot's override
    }

    String show() {
        return "Mid:" + label;             // Bot.show() calls super.show() (this)
    }

    String describe(String prefix) {
        return prefix + "-" + label + "-" + a;
    }
}
*/

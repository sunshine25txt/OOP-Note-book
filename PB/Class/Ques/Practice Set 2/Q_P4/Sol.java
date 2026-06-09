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
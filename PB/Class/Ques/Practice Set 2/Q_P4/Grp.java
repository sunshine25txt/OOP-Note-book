public abstract class Grp {
    private int base;

    Grp(int base) {
        this.base = base;
    }

    abstract int m1(int x);

    class Node {
        private int total;

        Node(int val) {
            this.total = val + base;
        }

        String process(String s) {
            return s.replace('x', '*') + " " + total;
        }
    }

    int getBase() {
        return base;
    }
}

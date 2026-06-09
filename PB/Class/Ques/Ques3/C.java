class C extends A {
    String s;

    C(int i, String s) {
        super(i);
        this.s = s;
    }

    int m1(int i, int j) {
        return this.i + i + 2 * j;
    }

    String m1(String s) {
        return "**" + this.s + "||" + s;
    }

    B.D m2(int k) {
        return ((B) this).new D(k);
    }

    double m3(double... a) {
        double s = 0;
        for(double x : a) {
            s += x;
        }
        return s / a.length;
    }
}
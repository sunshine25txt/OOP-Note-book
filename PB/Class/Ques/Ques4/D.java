public class D extends B {
    String s;
    D(int i, String s) {
        super(i);
        this.s = s;
    }
    int m1(int x, int y) {
        return this.i + y;
    }
    A.C m2(int k) {
        return ((A) this).new C(k);
    }
    String m1(String s) {
        return "**" + this.s + "||" + s;
    }
    double m3(double... a) {
        double s = 0;
        for(double x : a) {
            s += x;
        }
        return s / a.length;
    }
}

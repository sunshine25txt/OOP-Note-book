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
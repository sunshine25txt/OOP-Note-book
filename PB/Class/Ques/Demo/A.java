
public class A extends B {

    public A(int i) {
        super(i);
    }

    public int m1(int x) {
        return m4() + x;
    }

    public String m3(int x) {
        return String.valueOf(x * 2);
    }

    public B.C m2(int j) {
        return this.new C(j);
    }
}
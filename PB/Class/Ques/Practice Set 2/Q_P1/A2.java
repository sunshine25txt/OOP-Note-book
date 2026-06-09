public class A2 extends B2 {
    public A2(int i) {
        super(i);
    }
    public int m1(int i) {
        return m4() + i;
    }
    public String m3(int i) {
        return String.valueOf(i - m4());
    }
    public B2.C m2(int i) {
        return ((B2) this).new C(i);
    }
}
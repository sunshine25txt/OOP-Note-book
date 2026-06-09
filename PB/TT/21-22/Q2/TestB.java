interface A {
    int a = 10;
    void am(int i);
    static void bm() { System.out.println("A.bm()"); }
}
interface B extends A {
    int a = 10;
    int b = 30;
    int c = 50;
    void bm();
    void am(int i);

    interface C {
        int a = 40;  // This is C.a
        void bm();
        default void cm() { System.out.println("C.cm()"); }
    }
}
class TestB implements B, B.C {
    int a = 20;
    public static void main(String args[]) {
        TestB t = new TestB(); t.am(1); t.bm(); t.cm();
        B b = t;    B.C c = t;    A a = b;    A.bm();
        a.am(2);    b.am(3);    b.bm();    c.bm();    c.cm();
        System.out.println(A.a + " " + B.a + " " + B.b + " " + B.c + " " + C.a);
    }
    public void am(int i) { System.out.println("AM: = " + c); }
    public void bm() { System.out.println("BM: = " + a); }
}
interface B {
    int m(int i);
}
public class Test {
    public static void main(String[] args) {
        System.out.print(A.a); A a = new A(20);
        System.out.println(" " + a); System.out.print(a.a);
        System.out.print(" " + a.m(30)); System.out.print(" " + a.m(15));
        B b = a; System.out.println(" " + b.m(40));
        A.C c = a.new C(); System.out.println(c.m("Welcome"));
        System.out.println(c.m("Java"));
    }
}
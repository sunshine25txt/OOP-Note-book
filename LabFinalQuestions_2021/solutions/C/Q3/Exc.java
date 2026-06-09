// Exc.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set C, Q3.
class Exc {
    static void a() { throw new ArithmeticException("Zero Data!"); }     // n=0
    static void b() { throw new NullPointerException(); }                // n=1
    static void c() { throw new ArrayIndexOutOfBoundsException(); }       // n=2
    static void d() throws NewExc {                                      // n=3: NewExc(100) caused by IllegalAccessException
        NewExc e = new NewExc(100);
        e.initCause(new IllegalAccessException("No Access!"));
        throw e;
    }
}

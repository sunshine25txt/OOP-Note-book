// Exc.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set A, Q3.
class Exc {
    static void a() { throw new ArithmeticException(); }                 // n=0
    static void b() {                                                    // n=1: NPE caused by ArithmeticException
        NullPointerException e = new NullPointerException();
        e.initCause(new ArithmeticException());
        throw e;
    }
    static void c() { throw new ArrayIndexOutOfBoundsException("Index Out!"); } // n=2
    static void d() throws NewExc { throw new NewExc(0); }               // n=3 → "...: 0"
}

// Exc.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set B, Q3.
class Exc {
    static void a() { throw new ArithmeticException(); }                 // n=0
    static void b() { throw new NullPointerException("No Data!"); }      // n=1
    static void c() {                                                    // n=2: AIOOBE caused by NPE
        ArrayIndexOutOfBoundsException e = new ArrayIndexOutOfBoundsException();
        e.initCause(new NullPointerException());
        throw e;
    }
    static void d() throws NewExc { throw new NewExc(0); }               // n=3 → "...: 0"
}

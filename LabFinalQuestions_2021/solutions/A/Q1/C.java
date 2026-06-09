// C.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set A, Q1.
class C extends A {
    static { System.out.println("Exam Started"); }   // runs once when class C loads
    { System.out.println("Data Loaded"); }            // instance init → every `new C(...)`
    C(int a, int b) { super(a); }                      // i = first arg (10, then 100)
    void m3(String s) { System.out.println("Hello " + s); }
    int m2(int j, int k) { return j * k * 2; }         // 6*6*2 = 72
    void m4() { System.out.println(i + 10); }          // prints i+10, does not mutate i
}

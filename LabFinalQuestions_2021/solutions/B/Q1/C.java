// C.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set B, Q1.
class C extends A {
    static { System.out.println("Exam B Started"); }
    { System.out.println("Data B Loaded"); }
    C(int a, int b) { super(a); }                      // i = 10, then 100
    void m3(String s) { System.out.println(s + "<>" + s); }   // "Java<>Java"
    int m2(int j, int k) { return (j + k) * 2; }       // (6+6)*2 = 24
    void m4() { System.out.println(i + 10); }          // i=10,125,335 → 20,135,345
}

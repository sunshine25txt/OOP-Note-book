// C.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set C, Q1.
class C extends A {
    static { System.out.println("Exam C Started"); }
    { System.out.println("Data C Loaded"); }
    C(int a, int b) { super(a); }                      // i = 10, then 100
    void m3(String s) { System.out.println(s + "=**=" + s); } // "Java=**=Java"
    int m2(int j, int k) { return (j + k) * 5; }       // (6+6)*5 = 60
    void m4() { System.out.println(i + 10); }          // i=10,25,46 → 20,35,56
}

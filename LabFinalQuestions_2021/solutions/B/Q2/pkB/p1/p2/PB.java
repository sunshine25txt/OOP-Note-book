// PB.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set B, Q2 — class in package pkB.p1.p2.
package pkB.p1.p2;
public class PB implements pkB.p3.PC {
    public static String m2(String s) { return s + s + s; } // "ABCD" → "ABCDABCDABCD"
    public int m(int a, int b) { return a * b * 3; }      // 4*2*3=24, 10*20*3=600, 4*6*3=72
}

// PA.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set A, Q2 — class in package pkA.p1.
package pkA.p1;
public class PA implements pkA.p3.PC.IPC {
    public String m(String s) { return s + "==" + s; }    // "ABC" → "ABC==ABC"
    public int m4(int x) { return x + 5; }                // 5→10, 10→15, 20→25
}

// PA.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set B, Q2 — class in package pkB.p1.
package pkB.p1;
public class PA implements pkB.p3.PC.IPC {
    public String m(String s) { return "(" + s + ")"; }   // "MNR" → "(MNR)"
    public int m4(int x) { return x * 6; }                // 8→48, 3→18, 15→90
}

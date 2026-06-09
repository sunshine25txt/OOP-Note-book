// PA.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set C, Q2 — class in package pkC.p1.
package pkC.p1;
public class PA implements pkC.p3.PC.IPC {
    public String m(String s) { return "<" + s + ">"; }   // "MNR" → "<MNR>"
    public int m4(int x) { return x * 3; }                // 8→24, 3→9, 15→45
}

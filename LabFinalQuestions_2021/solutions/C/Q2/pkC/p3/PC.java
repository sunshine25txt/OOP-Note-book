// PC.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set C, Q2 — interface in package pkC.p3.
package pkC.p3;
public interface PC {
    int m(int a, int b);                                  // PB → a*b-5
    static String m3(String s) { return s + "++" + s; }   // "TBD" → "TBD++TBD"
    interface IPC  { int m4(int x); }                     // PA → x*3
    interface IPC2 { default int m2(int x) { return x * 4; } } // empty S uses this
}

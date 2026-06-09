// PC.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set B, Q2 — interface in package pkB.p3.
package pkB.p3;
public interface PC {
    int m(int a, int b);                                  // PB → a*b*3
    static String m3(String s) { return s + "***" + s; }  // "TBD" → "TBD***TBD"
    interface IPC  { int m4(int x); }                     // PA → x*6
    interface IPC2 { default int m2(int x) { return x * 10; } } // empty S uses this
}

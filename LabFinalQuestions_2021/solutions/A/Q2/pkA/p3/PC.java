// PC.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set A, Q2 — interface in package pkA.p3.
package pkA.p3;
public interface PC {
    int m(int a, int b);                                  // implemented by PB → a-b
    static String m3(String s) { return s + s; }          // "XYZ" → "XYZXYZ"
    interface IPC  { int m4(int x); }                     // implemented by PA → x+5
    interface IPC2 { default int m2(int x) { return x * 5; } } // empty S uses this default
}

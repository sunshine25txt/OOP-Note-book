// NewExc.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set C, Q3 — custom checked exception (doubled "New C Exception:" prefix).
class NewExc extends Exception {
    NewExc(int n) { super("New C Exception: " + n); }
    public String toString() { return "New C Exception: " + getMessage(); }
}

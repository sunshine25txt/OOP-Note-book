// NewExc.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set B, Q3 — custom checked exception (doubled "New B Exception:" prefix).
class NewExc extends Exception {
    NewExc(int n) { super("New B Exception: " + n); }
    public String toString() { return "New B Exception: " + getMessage(); }
}

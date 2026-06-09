// NewExc.java
// Name: <Your Name>   Reg: <Your Reg>
// Answer to Set A, Q3 — custom checked exception.
// println(ex) prints toString() = "New Exception: " + getMessage()
//            = "New Exception: New Exception: <n>"  (the doubled prefix in the output).
class NewExc extends Exception {
    NewExc(int n) { super("New Exception: " + n); }
    public String toString() { return "New Exception: " + getMessage(); }
}

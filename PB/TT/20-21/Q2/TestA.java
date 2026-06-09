interface A {     int a = 10;  void am();  }
interface B extends A {
  static int b = 30; int c = 50;
  interface C {     final static int a = 40;
    void bm();      void am();
  }
  abstract void bm();
}
class TestB implements B, C {  int x = 10; private int p = 0;
  public static void main(String args[]) {
    TestB t = new TestB();
    t.s();        t.am();
    A a = t;  B b = t;  C c = t;
    a.am();       b.am();       b.bm();       c.bm();
  }
  public class D {
    D() { int y = 80; x = 30;
      System.out.println("X is: " + x + " and y is: " + y); }
    public void s() {
      System.out.println("X is: " + x + " p = " + p); }
  }
  public void am() { System.out.println("AM: = " + c); }
  public void bm() { System.out.println("BM: = " + a); }
  void s() {   x = 10;    int y = 20;
    System.out.println("X is: " + x + " and y is: " + y);
    D d = new D();     d.s();
  }
}

// ## Error Check:

// **Line 24:** `y = 20` — `y` is not declared in TestB. It's a **local variable** that needs to be declared. But the rules say we can't insert or delete statements, only correct. So we change it to `int y = 20`. Wait, we can't insert — but we can correct. Changing `y = 20` to `int y = 20` is a correction.

// Actually, re-reading: "you cannot insert a new statement or delete a statement." Changing `y = 20` to `int y = 20` is correcting, not inserting. So:

// **Line 24 correction:** `int y = 20;`

// Also **Line 09:** `TestB implements B, C` — but `C` is `B.C`, a nested interface inside B. Since TestB implements B, it can refer to C directly as `C`. This should work.

// ## Tracing:

// ### Step 1: `TestB t = new TestB()`
// Object created. `x = 10`, `p = 0`.

// ### Step 2: `t.s()` (Line 24-27)
// - `x = 10; int y = 20;`
// - Prints: `X is: 10 and y is: 20`
// - `D d = new D()`: D's constructor sets `x = 30`, `int y = 80`
//   - Prints: `X is: 30 and y is: 80`
// - `d.s()`: Prints `X is: 30 p = 0`
// ```
// X is: 10 and y is: 20
// X is: 30 and y is: 80
// X is: 30 p = 0
// ```

// ### Step 3: `t.am()`
// `am()` prints `"AM: = " + c` where `c` = B.c = 50
// ```
// AM: = 50
// ```

// ### Step 4: `A a = t; B b = t; C c = t;`

// ### Step 5: `a.am()`
// Polymorphism → TestB's `am()`: prints `AM: = 50`
// ```
// AM: = 50
// ```

// ### Step 6: `b.am()`
// Polymorphism → TestB's `am()`:
// ```
// AM: = 50
// ```

// ### Step 7: `b.bm()`
// TestB's `bm()`: prints `"BM: = " + a` where `a` = A.a = 10
// ```
// BM: = 10
// ```

// ### Step 8: `c.bm()`
// C's `bm()` → TestB's implementation:
// ```
// BM: = 10
// ```

// ## Complete Output for Q3:
// ```
// X is: 10 and y is: 20
// X is: 30 and y is: 80
// X is: 30 p = 0
// AM: = 50
// AM: = 50
// AM: = 50
// BM: = 10
// BM: = 10
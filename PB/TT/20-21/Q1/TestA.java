abstract class P { int p = 10;
  P(int p) { this.p = p;
    System.out.println("Const: P =" + p); }
  void pm() { System.out.println("PM : " + p); }
  abstract void d();
}
class Q extends P {       int q = 20;
  Q(int p, int q) {
    super(p); this.q = q;
    System.out.println("Const: Q =" + q);
  }
  void d() { p++; System.out.println("QD : " + p); }
}
class R extends Q {    int p = 30, r = 40;
  R(int p, int q, int r) {
    super(p, q); this.r = r;
    System.out.println("Const: R =" + r);
  }
  void d() { p--; System.out.println("RD : " + p); }
}
class TestA {
  public static void main(String args[]) {
    R r = new R(50, 60, 70); r.pm(); r.d();
    P p = r;  p.d();  p.pm();
    p.p = 300; r.d();
    Q q = r;  q.p = 200;
    q.d();  r.d();
  }
}

// ## Error Check:

// **No compilation errors.** Let's trace.

// ## Field Layout:

// After `new R(50, 60, 70)`, the object has:
// - **P's p** = 50 (set by P's constructor via `super(50)`)
// - **Q's q** = 60 (set by Q's constructor)
// - **R's p** = 30 (field init, shadows P's p) — wait, `this.r = r` sets R's r = 70
// - **R's r** = 70

// So R has its own `p = 30` that **shadows** P's `p = 50`.

// ## Tracing Step by Step:

// ### Step 1: `new R(50, 60, 70)`

// Constructor chain: P(50) → Q(50,60) → R(50,60,70)

// - P's constructor: `this.p = 50` → `Const: P =50`
// - Q's field init: `q = 20`, then constructor sets `this.q = 60` → `Const: Q =60`
// - R's field init: `p = 30, r = 40`, then constructor sets `this.r = 70` → `Const: R =70`
// ```
// Const: P =50
// Const: Q =60
// Const: R =70
// ```

// ### Step 2: `r.pm()`

// `pm()` is defined in P, not overridden. Inside pm(): `System.out.println("PM : " + p)`. But which `p`? Since `pm()` is in class P, it accesses **P's p = 50**.
// ```
// PM : 50
// ```

// ### Step 3: `r.d()`

// `r` is type R, calls R's `d()`: `p--` → this is R's own p (30 → 29). Prints R's p.
// ```
// RD : 29
// ```

// ### Step 4: `P p = r;` then `p.d()`

// Polymorphism — calls R's `d()`: R's p: 29 → 28
// ```
// RD : 28
// ```

// ### Step 5: `p.pm()`

// Calls P's `pm()` (not overridden): prints P's p = 50
// ```
// PM : 50
// ```

// ### Step 6: `p.p = 300;`

// `p` is reference type P, so `p.p` accesses **P's p field**. P's p = 300 now.

// ### Step 7: `r.d()`

// R's `d()`: R's p: 28 → 27
// ```
// RD : 27
// ```

// ### Step 8: `Q q = r; q.p = 200;`

// `q` is reference type Q. `q.p` — Q doesn't have its own `p` field, so it accesses **P's p**. P's p = 200 now.

// ### Step 9: `q.d()`

// Polymorphism — calls R's `d()`: R's p: 27 → 26
// ```
// RD : 26
// ```

// ### Step 10: `r.d()`

// R's `d()`: R's p: 26 → 25
// ```
// RD : 25
// ```

// ## Complete Output:
// ```
// Const: P =50
// Const: Q =60
// Const: R =70
// PM : 50
// RD : 29
// RD : 28
// PM : 50
// RD : 27
// RD : 26
// RD : 25
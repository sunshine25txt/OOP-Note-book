// ====================================================================
// PRACTICE QUESTION 3 (Exam-Style)
// Difficulty: ★★★★★ | Topics: Abstract, Inheritance, Inner Class, Varargs, super
// ====================================================================
// Given file: Q_P3.java (this file)
// Your task: Write class "F" in F.java
//
// NOTE: Class G extends YOUR class F. Look at G to understand what
//       F must provide (constructor, fields, methods).
//
// Expected output:
//   Test #01 Passed.
//   ... (all 10 tests)
// ====================================================================

abstract class H {
    int id;

    H(int id) {
        this.id = id;
    }

    abstract int calc(int a, int b);
}

class G extends F {
    int level;

    G(int id, int level) {
        super(id, "DEFAULT");
        this.level = level;
    }

    String info(String prefix) {
        return prefix + super.tag;
    }

    class Wrapper {
        int value;

        Wrapper(int value) {
            this.value = value;
        }
    }
}

public class Q_P3 {

    static int testCounter = 1;

    static void tester(boolean b) {
        String status = "Failed";
        if (b) status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }

    public static void main(String[] args) {
        G g = new G(10, 3);

        // Test 1: Check inherited fields
        tester(g.id == 10 && g.tag == "DEFAULT" && g.level == 3);

        // Test 2: calc(a, b) from F -> returns id + a - b
        tester(g.calc(20, 5) == 25 && g.calc(10, 10) == 10);

        // Test 3: info() in G uses super.tag
        tester(g.info(">>").equals(">>DEFAULT") && g.info("@").equals("@DEFAULT"));

        // Test 4: wrap(int) from F returns G.Wrapper instance
        tester(g.wrap(42).value == 42 && g.wrap(99).value == 99);

        // Test 5: Polymorphism - H reference
        H h = new F(7, "ALPHA");
        tester(h.id == 7 && h.calc(15, 5) == 17);

        // Test 6: Cast to F and check tag
        F f = (F) h;
        tester(f.tag == "ALPHA" && f.calc(20, 3) == 24);

        // Test 7: label(String) method -> "<<tag||arg>>"
        tester(f.label("ok").equals("<<ALPHA||ok>>") && f.label("hi").equals("<<ALPHA||hi>>"));

        // Test 8: avg(double...) varargs -> average of all values
        tester(f.avg(2.0, 4.0) == 3.0 && f.avg(10.0, 20.0, 30.0) == 20.0);

        // Test 9: avg with different counts
        tester(f.avg(5.0) == 5.0 && f.avg(1.0, 2.0, 3.0, 4.0) == 2.5);

        // Test 10: wrap from F directly
        tester(f.wrap(55).value == 55 && f.wrap(0).value == 0);
    }
}

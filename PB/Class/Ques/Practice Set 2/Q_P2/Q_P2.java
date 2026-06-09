// ====================================================================
// PRACTICE QUESTION 2 (Exam-Style)
// Difficulty: ★★★★☆ | Topics: Interfaces, Nested Interface, Default Methods
// ====================================================================
// Given file: Q_P2.java (this file)
// Your task: Write class "A3" in A3.java
//
// Expected output:
//   Test #01 Passed.
//   Test #02 Passed.
//   ... (all 10 tests)
// ====================================================================

interface D {
    int k = 10;

    int m1(int k);

    default String m2(String s) {
        return s.replace('x', 'y');
    }

    interface E {
        int k = 30;

        int m3(int k);
    }
}

public class Q_P2 {

    static int testCounter = 1;

    static void tester(boolean b) {
        String status = "Failed";
        if (b) status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }

    public static void main(String[] args) {
        A3 a = new A3(5);

        // Test 1: instance var + interface constants
        tester((a.k + D.k + D.E.k) == 45);

        // Test 2: m1 via interface ref -> returns a.k + param
        D d = a;
        tester(d.m1(10) == 15 && d.m1(20) == 25);

        // Test 3: modify a.k, recheck m1
        a.k += 15;
        tester(d.m1(10) == 30 && d.m1(5) == 25);

        // Test 4: override default m2 -> appends 'x' then calls default (x->y)
        // "hello" + "x" = "hellox" -> replace x->y -> "helloy"
        tester(d.m2("hello").equals("helloy"));

        // Test 5: "xbxc" + "x" = "xbxcx" -> replace x->y -> "ybycy"
        tester(d.m2("xbxc").equals("ybycy"));

        // Test 6: nested interface m3 via casting -> returns a.k * param
        D.E e = (D.E) d;
        tester(e.m3(2) == 40 && e.m3(3) == 60);

        // Test 7: own method m4(int, int) -> a.k + p1 + p2
        tester(a.m4(5, 10) == 35 && a.m4(0, 0) == 20);

        // Test 8: update a.k again
        a.k += 10;
        tester(e.m3(2) == 60);

        // Test 9: m4 with updated value
        tester(a.m4(5, 5) == 40);

        // Test 10: new object
        tester(new A3(D.k).m3(5) == 50);
    }
}

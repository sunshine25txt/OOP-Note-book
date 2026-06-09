// ====================================================================
// PRACTICE QUESTION 4: Method Overloading, Static Members, Constructors
// ====================================================================
// Difficulty: ★★★☆☆
//
// Topics Tested:
//   - Constructor overloading
//   - Method overloading
//   - Static variables and methods
//   - final keyword
//   - this keyword
//   - Object as parameter
//
// TASK:
//   Write a Java class named "P4" in the P4.java file so that if we
//   run the main method in TestP4, it gives the following output:
//
//   Test #01 Passed.
//   Test #02 Passed.
//   Test #03 Passed.
//   Test #04 Passed.
//   Test #05 Passed.
//   Test #06 Passed.
//   Test #07 Passed.
//   Test #08 Passed.
//   Test #09 Passed.
//   Test #10 Passed.
//
// You CANNOT change any code in this file.
// ====================================================================

public class TestP4 {

    static int testCounter = 1;

    static void tester(boolean b) {
        String status = "Failed";
        if (b)
            status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }

    public static void main(String[] args) {
        // Test 1: Default constructor sets x=0, y=0
        P4 a = new P4();
        tester(a.x == 0 && a.y == 0);

        // Test 2: Parameterized constructor
        P4 b = new P4(5, 10);
        tester(b.x == 5 && b.y == 10);

        // Test 3: Copy constructor
        P4 c = new P4(b);
        tester(c.x == 5 && c.y == 10 && c != b);

        // Test 4: Static counter tracks total objects created
        tester(P4.getCount() == 3);

        // Test 5: add(int) -> returns x + y + param
        tester(b.add(3) == 18 && b.add(0) == 15);

        // Test 6: add(int, int) -> returns x + y + param1 + param2
        tester(b.add(3, 7) == 25 && b.add(0, 0) == 15);

        // Test 7: add(P4) -> returns this.x + this.y + other.x + other.y
        tester(b.add(c) == 30 && a.add(b) == 15);

        // Test 8: Static method sum(P4, P4) -> returns p1.x + p1.y + p2.x + p2.y
        tester(P4.sum(a, b) == 15 && P4.sum(b, c) == 30);

        // Test 9: final constant NAME
        tester(P4.NAME.equals("P4Class"));

        // Test 10: Creating more objects updates count
        P4 d = new P4(1, 1);
        P4 e = new P4(d);
        tester(P4.getCount() == 5);
    }
}

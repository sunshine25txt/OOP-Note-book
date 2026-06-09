// ====================================================================
// PRACTICE QUESTION 2: Abstract Classes, Inheritance, Inner Classes, Varargs
// ====================================================================
// Difficulty: ★★★★☆ (Similar to TestC / TestD from 2021-22 exam)
//
// Topics Tested:
//   - Abstract classes and methods
//   - Inheritance (extends)
//   - Calling superclass constructors with super()
//   - Inner classes
//   - Method overloading
//   - Varargs (variable-length arguments)
//   - Polymorphism (superclass reference to subclass object)
//
// TASK:
//   Write a Java class named "P2" in the P2.java file so that if we
//   run the main method in TestP2, it gives the following output:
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

abstract class Shape {
    int sides;

    Shape(int sides) {
        this.sides = sides;
    }

    abstract double area(double a, double b);
}

class Polygon extends P2 {
    int color;

    Polygon(int sides, String name, int color) {
        super(sides, name);
        this.color = color;
    }

    String describe() {
        return name + "-" + color;
    }

    class Label {
        String text;

        Label(String text) {
            this.text = text;
        }
    }
}

public class TestP2 {

    static int testCounter = 1;

    static void tester(boolean b) {
        String status = "Failed";
        if (b)
            status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }

    public static void main(String[] args) {
        Polygon poly = new Polygon(4, "Rect", 255);

        // Test 1: Check inherited fields
        tester(poly.sides == 4 && poly.name == "Rect" && poly.color == 255);

        // Test 2: area() from P2 -> sides * (a + b)
        tester(poly.area(3.0, 5.0) == 32.0 && poly.area(10.0, 2.0) == 48.0);

        // Test 3: describe() in Polygon
        tester(poly.describe().equals("Rect-255") && new Polygon(3, "Tri", 100).describe().equals("Tri-100"));

        // Test 4: makeLabel(String) returns Polygon.Label
        tester(poly.makeLabel("Hello").text.equals("Hello") && poly.makeLabel("World").text.equals("World"));

        // Test 5: Polymorphism - Shape reference
        Shape s = new P2(3, "Triangle");
        tester(s.sides == 3 && s.area(6.0, 4.0) == 30.0);

        // Test 6: Cast to P2 and check name
        P2 p = (P2) s;
        tester(p.name == "Triangle" && p.area(5.0, 3.0) == 24.0);

        // Test 7: format(String) method -> "[name: <arg>]"
        tester(p.format("test").equals("[Triangle: test]") && p.format("ok").equals("[Triangle: ok]"));

        // Test 8: avg(double... values) varargs -> returns average
        tester(p.avg(2.0, 4.0) == 3.0 && p.avg(10.0, 20.0, 30.0) == 20.0);

        // Test 9: avg with different counts
        tester(p.avg(5.0) == 5.0 && p.avg(1.0, 2.0, 3.0, 4.0) == 2.5);

        // Test 10: makeLabel returns correct inner class instances
        tester(p.makeLabel("A").text.equals("A") && p.makeLabel("B").text.equals("B"));
    }
}

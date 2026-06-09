// ====================================================================
// PRACTICE QUESTION 6: Combined - Interface + Abstract + Inner Class
// ====================================================================
// Difficulty: ★★★★★ (Hardest - Combines all exam patterns)
//
// Topics Tested:
//   - Implementing an interface
//   - Extending an abstract class simultaneously
//   - Nested/Inner classes
//   - Varargs
//   - Method overloading
//   - super keyword
//   - Default method overriding
//   - Type casting between interface and class references
//
// TASK:
//   Write a Java class named "E" in the E.java file so that if we
//   run the main method in TestP6, it gives the following output:
//
//   Test #01 Passed.
//   ... (through Test #10)
//
// You CANNOT change any code in this file.
// ====================================================================

interface Printable {
    int CODE = 100;

    String print();

    default String format(String prefix) {
        return prefix + ":default";
    }
}

abstract class Base {
    int id;
    String tag;

    Base(int id, String tag) {
        this.id = id;
        this.tag = tag;
    }

    abstract int compute(int a, int b);
}

class Container extends E {
    int size;

    Container(int id, String tag, int size) {
        super(id, tag);
        this.size = size;
    }

    String label() {
        return tag + "[" + size + "]";
    }

    class Item {
        String name;

        Item(String name) {
            this.name = name;
        }
    }
}

public class TestP6 {

    static int testCounter = 1;

    static void tester(boolean b) {
        String status = "Failed";
        if (b)
            status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }

    public static void main(String[] args) {
        Container c = new Container(1, "Box", 50);

        // Test 1: Inherited fields from Base through E
        tester(c.id == 1 && c.tag == "Box" && c.size == 50);

        // Test 2: compute(a, b) from E -> returns id + a * b
        tester(c.compute(3, 4) == 13 && c.compute(10, 5) == 51);

        // Test 3: label() from Container
        tester(c.label().equals("Box[50]") && new Container(2, "Crate", 10).label().equals("Crate[10]"));

        // Test 4: createItem(String) returns Container.Item
        tester(c.createItem("Apple").name.equals("Apple") && c.createItem("Banana").name.equals("Banana"));

        // Test 5: Printable interface - print() returns "E#<id>:<tag>"
        Printable p = (Printable) c;
        tester(p.print().equals("E#1:Box"));

        // Test 6: Overridden format() -> "<prefix>-<tag>-<CODE>"
        tester(p.format("Start").equals("Start-Box-100") && p.format("X").equals("X-Box-100"));

        // Test 7: E directly
        E e = new E(5, "Test");
        tester(e.compute(2, 3) == 11 && e.print().equals("E#5:Test"));

        // Test 8: Varargs - sum(int... vals) -> id + sum of all vals
        tester(e.sum(1, 2, 3) == 11 && e.sum(10) == 15);

        // Test 9: More varargs
        tester(e.sum(1, 1, 1, 1) == 9 && e.sum() == 5);

        // Test 10: Polymorphism
        Base base = new E(Printable.CODE, "Final");
        tester(base.id == 100 && base.compute(1, 1) == 101);
    }
}

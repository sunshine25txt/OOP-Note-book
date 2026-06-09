// ====================================================================
// PRACTICE QUESTION 5 (Exam-Style)
// Difficulty: ★★★★☆ | Topics: Multilevel Inheritance, super, Overriding
// ====================================================================
// Given file: Q_P5.java (this file)
// Your task: Write class "Mid" in Mid.java
//
// NOTE: "Top" is the abstract superclass (given below).
//       "Bot" extends YOUR class Mid (given below).
//       You write "Mid" which extends Top.
//
// Expected output: All 10 tests Passed.
// ====================================================================

abstract class Top {
    int a;

    Top(int a) {
        this.a = a;
    }

    abstract int compute(int x);

    String show() {
        return "Top:" + a;
    }
}

class Bot extends Mid {
    int c;

    Bot(int a, String label, int c) {
        super(a, label);
        this.c = c;
    }

    int compute(int x) {
        return a + c + x;
    }

    String show() {
        return super.show() + "|Bot:" + c;
    }
}

public class Q_P5 {

    static int testCounter = 1;

    static void tester(boolean b) {
        String status = "Failed";
        if (b) status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }

    public static void main(String[] args) {
        Bot bot = new Bot(5, "Hello", 10);

        // Test 1: fields inherited from Top and Mid
        tester(bot.a == 5 && bot.label.equals("Hello") && bot.c == 10);

        // Test 2: Bot.compute -> a + c + x
        tester(bot.compute(3) == 18 && bot.compute(0) == 15);

        // Test 3: Bot.show chains with super.show
        // Mid.show() should return "Mid:Hello"
        // Bot.show() returns super.show() + "|Bot:10" = "Mid:Hello|Bot:10"
        tester(bot.show().equals("Mid:Hello|Bot:10"));

        // Test 4: Mid directly
        Mid mid = new Mid(8, "World");
        tester(mid.a == 8 && mid.label.equals("World"));

        // Test 5: Mid.compute -> a * x  (different from Bot's override)
        tester(mid.compute(3) == 24 && mid.compute(5) == 40);

        // Test 6: Mid.show() -> "Mid:<label>"
        tester(mid.show().equals("Mid:World"));

        // Test 7: Mid.describe(String prefix) -> "<prefix>-<label>-<a>"
        tester(mid.describe(">>").equals(">>-World-8") && mid.describe("@").equals("@-World-8"));

        // Test 8: Polymorphism with Top reference
        Top ref = bot;
        tester(ref.compute(5) == 20 && ref.show().equals("Mid:Hello|Bot:10"));

        // Test 9: Top reference to Mid
        ref = mid;
        tester(ref.compute(10) == 80 && ref.show().equals("Mid:World"));

        // Test 10: Constructor chaining
        Bot b2 = new Bot(0, "Test", 0);
        tester(b2.compute(7) == 7 && b2.show().equals("Mid:Test|Bot:0"));
    }
}

public class P2 extends Shape {
    String name;
    P2(int slides, String name) {
        super(slides);
        this.name = name;
    }
    double area(double a, double b) {
        return (a + b)* sides;
    }

    String format(String arg) {
        return "[" + name + ": " + arg + "]";
    }

    double avg(double... values) {
        double sum = 0;
        for (double v : values) {
            sum += v;
        }
        return sum / values.length;
    }

    Polygon.Label makeLabel(String text) {
        return ((Polygon) this).new Label(text);
    }
}

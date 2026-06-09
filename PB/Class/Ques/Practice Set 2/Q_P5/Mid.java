public class Mid extends Top {
    String label;
    Mid(int a, String label) {
        super(a);
        this.label = label;
    }
    int compute(int x) {
        return a * x;
    }
    String show() {
        return "Mid:" + label;
    }
    String describe(String s) {
        return s + "-" + label + "-" + a;
    }
}

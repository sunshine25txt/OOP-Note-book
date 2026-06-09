class P1 implements X, X.Y {
    int val;
    P1(int val) {
        this.val = val;
    }
    public int add(int x) {
        return val + x;
    }
    public String transform(String s) {
        return X.super.transform(s + "y");
    }
    public int multiply(int x) {
        return val * x;
    }
    public int compute(int a, int b) {
        return val + a * b;
    }
}
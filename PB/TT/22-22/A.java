class A implements B {
    static int a = 10;

    A(int val) {
        a = val;
    }

    public int m(int i) {
        return a + i;
    }

    public String toString() {
        return "A class";
    }

    class C {
        String m(String s) {
            return s + " C class";
        }
    }
}
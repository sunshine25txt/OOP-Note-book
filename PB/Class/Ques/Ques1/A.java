class A implements B, B.C {
    int i;

    A(int i) {
        this.i = i;
    }

    public int m1(int i) {
        return this.i + B.i + i;
    }

    public String m2(String s) {
        return s.replace('a', 'd');
    }

    public int m3(int i) {
        return this.i + B.C.i + i;
    }

    public int m3(int i, int j) {
        return this.i + B.C.i + i + j;
    }
}

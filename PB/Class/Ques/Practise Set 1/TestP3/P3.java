class P3 implements Config {
    int a, b, c;

    P3(int a, int b, int c) {
        this.a = a;
        this.b = b;
        this.c = c;
    }

    // sum(x) -> a + b + x
    public int sum(int x) {
        return a + b + x;
    }

    int getFirst() {
        return a;
    }

    // process: apply both clean (a->d) and clean2 (x->d)
    String process(String word) {
        String result = clean(word);
        result = clean2(result);
        return result;
    }
}
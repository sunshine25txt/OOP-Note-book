class P4 {
    int x, y;
    private static int count = 0;
    static final String NAME = "P4Class";

    P4() {
        x = 0;
        y = 0;
        count++;
    }

    P4(int x, int y) {
        this.x = x;
        this.y = y;
        count++;
    }

    P4(P4 other) {
        this.x = other.x;
        this.y = other.y;
        count++;
    }

    int add(int val) {
        return x + y + val;
    }

    int add(int val1, int val2) {
        return x + y + val1 + val2;
    }

    int add(P4 other) {
        return x + y + other.x + other.y;
    }

    static int sum(P4 p1, P4 p2) {
        return p1.x + p1.y + p2.x + p2.y;
    }

    static int getCount() {
        return count;
    }
}
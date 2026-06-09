class E extends Base implements Printable {

    E(int id, String tag) {
        super(id, tag);
    }

    // Base abstract method: compute(a, b) = id + a * b
    int compute(int a, int b) {
        return id + a * b;
    }

    // Printable: print() = "E#<id>:<tag>"
    public String print() {
        return "E#" + id + ":" + tag;
    }

    // Override format: "<prefix>-<tag>-<CODE>"
    public String format(String prefix) {
        return prefix + "-" + tag + "-" + Printable.CODE;
    }

    // Varargs: sum(int... vals) = id + sum of vals
    int sum(int... vals) {
        int total = id;
        for (int v : vals) {
            total += v;
        }
        return total;
    }

    // createItem for Container subclass
    Container.Item createItem(String name) {
        // This must be called on a Container instance (or subclass)
        // Since Container extends E, we can cast 'this'
        return ((Container) this).new Item(name);
    }
}
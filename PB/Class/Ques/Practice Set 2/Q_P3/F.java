public class F extends H{
    String tag;
    F(int id, String s) {
        super(id);
        this.tag = s;
    }
    int calc(int a, int b) {
        return id + a - b;
    }
    G.Wrapper wrap(int x) {
        return ((G) this).new Wrapper(x);
    }
    String label(String s) {
        return "<<ALPHA||" + s + ">>";
    }
    double avg(double... ar) {
        double s = 0;
        for(double d : ar) {
            s += d;
        }
        return s /= ar.length;
    }
}

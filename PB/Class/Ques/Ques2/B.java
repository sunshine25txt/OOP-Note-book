public class B implements A, A.D {
    int j;
    public B (int j) {
        this.j = j;
    }
    public int m1(int x) {
        return this.j + D.j + x; 
    }
    public String m2(String s) {
        return s.replace('a', 'b');
    }
    public int m3(int x) {
        return this.j + A.j + x; 
    }
    public int m3(int x, int y) {
        return this.j + A.j + x + y + 10; 

    }
}
import java.lang.reflect.*;
import java.util.Arrays;

public class Q1 {
    public static void main(String[] args) {  
        for (Method m : A.class.getDeclaredMethods()) {
            if (!Modifier.isPublic(m.getModifiers())) {
                IO.println("Error: Method " + m.getName() + " must be public");
                return;
            }
        }  
        int[] n = Arrays.stream(IO.readln().split(" ")).mapToInt(Integer::parseInt).toArray();
        String s = IO.readln();
        A a = new A(n[0]);
        int x = a.m1(n[1]); String y = a.m3(n[1]);
        IO.println(x+" "+y);
        B b = a; x = b.m1(n[1]); int z = b.m4();
        IO.println(x+" "+z);
        B.C c = a.m2(n[2]);
        IO.println(c.m2(s));
    }
}

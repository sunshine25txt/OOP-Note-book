// ====================================================================
// PRACTICE QUESTION 4 (Exam-Style)
// Difficulty: ★★★★★ | Topics: Abstract + Interface + Inner Class + Scanner
// ====================================================================
// Given files: Q_P4.java (this file) and Grp.java
// Your task: Write class "Sol" in Sol.java
//
// Sol must:
//   - extend Grp (abstract class)
//   - implement Transformable interface
//   - All methods must be public
//
// Sample I/O:
//   Input:  4 8 10
//           xyzxxy
//   Output: 12 16
//           12 4
//           *yz**y 14
//
//   Input:  10 15 20
//           abxyz
//   Output: 25 35
//           25 10
//           ab*yz 30
//
//   Input:  2 6 3
//           xxx
//   Output: 8 10
//           8 2
//           *** 5
// ====================================================================

import java.lang.reflect.*;
import java.util.Arrays;

interface Transformable {
    String transform(String s);
}

public class Q_P4 {
    public static void main(String[] args) {
        for (Method m : Sol.class.getDeclaredMethods()) {
            if (!Modifier.isPublic(m.getModifiers())) {
                System.out.println("Error: Method " + m.getName() + " must be public");
                return;
            }
        }
        int[] n = Arrays.stream(new java.util.Scanner(System.in).nextLine().split(" "))
                        .mapToInt(Integer::parseInt).toArray();
        String s = new java.util.Scanner(System.in).nextLine();

        Sol sol = new Sol(n[0]);

        int x = sol.m1(n[1]);
        int y = sol.m1(n[1], n[0]);
        System.out.println(x + " " + y);

        Grp grp = sol;
        x = grp.m1(n[1]);
        int z = grp.getBase();
        System.out.println(x + " " + z);

        Grp.Node node = sol.m2(n[2]);
        System.out.println(node.process(s));
    }
}

// ====================================================================
// PRACTICE QUESTION 1 (Exam-Style)
// Difficulty: ★★★☆☆ | Topics: Inheritance, Abstract, Inner Class
// ====================================================================
// Given files: Q_P1.java (this file) and B2.java
// Your task: Write class "A2" in A2.java
//
// Sample I/O:
//   Input:  3 7 12
//           aaxaa
//   Output: 10 4
//           10 3
//           bbxbb 15
//
//   Input:  10 5 20
//           abba
//   Output: 15 -5
//           15 10
//           bbbb 30
//
//   Input:  8 12 6
//           aaaa
//   Output: 20 4
//           20 8
//           bbbb 14
// ====================================================================

import java.lang.reflect.*;
import java.util.Arrays;

public class Q_P1 {
    public static void main(String[] args) {
        for (Method m : A2.class.getDeclaredMethods()) {
            if (!Modifier.isPublic(m.getModifiers())) {
                System.out.println("Error: Method " + m.getName() + " must be public");
                return;
            }
        }
        int[] n = Arrays.stream(new java.util.Scanner(System.in).nextLine().split(" "))
                        .mapToInt(Integer::parseInt).toArray();
        String s = new java.util.Scanner(System.in).nextLine();

        A2 a = new A2(n[0]);
        int x = a.m1(n[1]);
        String y = a.m3(n[1]);
        System.out.println(x + " " + y);

        B2 b = a;
        x = b.m1(n[1]);
        int z = b.m4();
        System.out.println(x + " " + z);

        B2.C c = a.m2(n[2]);
        System.out.println(c.m2(s));
    }
}

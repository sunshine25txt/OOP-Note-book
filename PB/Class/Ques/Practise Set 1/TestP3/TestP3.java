// ====================================================================
// PRACTICE QUESTION 3: Interfaces + Scanner Input + String Manipulation
// ====================================================================
// Difficulty: ★★★★☆ (Similar to 2023-24 Lab Exam Question.pdf)
//
// Topics Tested:
//   - Implementing interfaces
//   - Scanner input processing
//   - String manipulation (replace)
//   - Arithmetic with instance variables
//   - Method overriding (default methods)
//
// TASK:
//   The files TestP3.java and Config.java are provided to you.
//   You cannot change any code in these files.
//   Now write a Java class named "P3" in the P3.java file so that
//   if we run the main method in TestP3 it gives the correct output.
//
//   Sample Input/Output:
//
//   Input:                    Output:
//   10 20 30                  30 40
//   abcaab                    30 10
//                             ddcddd 40
//
//   Input:                    Output:
//   15 25 35                  40 50
//   xyzxxyz                   40 15
//                             ddddddd 50
//
//   Input:                    Output:
//   5 10 15                   15 20
//   aabbcc                    15 5
//                             ddbbcc 20
//
// You CANNOT change any code in this file.
// ====================================================================

import java.util.Scanner;

interface Config {
    int BASE = 10;

    int sum(int x);

    default String clean(String s) {
        return s.replace('a', 'd');
    }

    default String clean2(String s) {
        return s.replace('x', 'd');
    }
}

public class TestP3 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();
        String word = sc.next();

        P3 p = new P3(a, b, c);

        // Line 1: (a+b) and (a+b+BASE)
        System.out.println(p.sum(0) + " " + (p.sum(0) + Config.BASE));

        // Line 2: (a+b) and a
        System.out.println(p.sum(0) + " " + p.getFirst());

        // Line 3: transformed word and (a+b+BASE)
        System.out.println(p.process(word) + " " + (p.sum(0) + Config.BASE));
    }
}

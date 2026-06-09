/* Lab Exam 01 · 2022 · Set D — content (window.LABPYQ).
   Solution authored + verified with JDK against the PDF samples (n = 3, 5, 9). */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const SAMPLE = `
Input: 3
111111
 2##2
  33
 2##2
111111

Input: 5
1111111111
 2######2
  333333
   4##4
    55
   4##4
  333333
 2######2
1111111111`;

  const SOL = `
// Q1.java — Set D  (input via command-line parameter)
public class Q1 {
    public static void main(String[] args) {
        int n = Integer.parseInt(args[0]);   // number from command-line parameter
        printShape(n);
    }

    static void printShape(int n) {
        int rows = 2 * n - 1;
        StringBuilder sb = new StringBuilder();
        for (int r = 1; r <= rows; r++) {
            int level = n - Math.abs(r - n);     // 1, 2, ... n, ... 2, 1
            int width = 2 * (n - level + 1);     // characters in the block
            for (int s = 0; s < level - 1; s++) sb.append(' ');   // indent grows with level

            char digit = (char) ('0' + level);
            if (level % 2 == 1) {                // odd level: a solid run of the digit
                for (int c = 0; c < width; c++) sb.append(digit);
            } else {                             // even level: digit, then #...#, then digit
                sb.append(digit);
                for (int c = 0; c < width - 2; c++) sb.append('#');
                sb.append(digit);
            }
            sb.append('\\n');
        }
        System.out.print(sb);
    }
}`;

  window.LABPYQ = {
    id: "labexam01-2022-d",
    year: "2022",
    label: "Lab Exam 01 · Set D",
    course: "CSE 06132134 — OOP Lab · SUST · Lab Final Exam 01 · Session 2022-23 · 20 marks · 20 min",
    marks: 20,
    sources: [
      { kind: "pdf", src: "papers/2022/labexam01-d.pdf", label: "Original paper · Set D" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Pattern printer — digit / # hourglass",
        questionHtml:
          `<p>Read a number <code>n</code> (from the keyboard via a <b>command-line parameter</b>) and print the hourglass below. Each band uses its level digit; even-numbered bands are hollow (<code>#</code> filled) while odd ones are solid.</p>` +
          `<p><b>Samples:</b></p>` + code(SAMPLE) +
          `<p class="pyq-note">The PDF also lists <code>n = 9</code> (17 rows, centre band <code>99</code>) — the solution reproduces it exactly.</p>`,
        solutionHtml: code(SOL),
        explanationHtml:
          `<ul>` +
          `<li>The figure has <code>2n−1</code> rows. Row <code>r</code> has level <code>L = n − |r − n|</code>, which counts up <code>1…n</code> then back down.</li>` +
          `<li>Each band is indented by <code>L−1</code> spaces and is <code>2·(n−L+1)</code> characters wide — wide at the top (<code>L=1</code>), narrowest at the centre (<code>L=n</code>, width 2).</li>` +
          `<li><b>Odd levels</b> are a solid run of the digit; <b>even levels</b> print the digit, a run of <code>#</code>, then the digit again — the hollow look.</li>` +
          `<li>The repeated character is the level number itself, <code>(char)('0' + L)</code> (single digit for <code>n ≤ 9</code>).</li>` +
          `</ul>`,
      },
    ],
  };
})();

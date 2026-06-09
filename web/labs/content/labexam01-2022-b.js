/* Lab Exam 01 · 2022 · Set B — content (window.LABPYQ).
   Solution authored + verified with JDK against the PDF samples (n = 3, 5, 9). */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const SAMPLE = `
Input: 3
A C E C A
A C   C A
A       A
A C   C A
A C E C A

Input: 5
A C E G I G E C A
A C E G   G E C A
A C E       E C A
A C           C A
A               A
A C           C A
A C E       E C A
A C E G   G E C A
A C E G I G E C A`;

  const SOL = `
// Q1.java — Set B  (input from the console)
import java.util.Scanner;

public class Q1 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);   // number from the console
        int n = sc.nextInt();
        printShape(n);
    }

    static void printShape(int n) {
        int width = 2 * n - 1;                  // letter positions per row
        StringBuilder sb = new StringBuilder();
        for (int r = 1; r <= width; r++) {
            int t = Math.abs(r - n);            // letters visible from each edge on this row
            for (int p = 0; p < width; p++) {
                int idx = Math.min(p, width - 1 - p);     // distance-symmetric index
                if (p > 0) sb.append(' ');                // single space between cells
                sb.append(idx <= t ? (char) ('A' + 2 * idx) : ' ');
            }
            sb.append('\\n');
        }
        System.out.print(sb);
    }
}`;

  window.LABPYQ = {
    id: "labexam01-2022-b",
    year: "2022",
    label: "Lab Exam 01 · Set B",
    course: "CSE 06132134 — OOP Lab · SUST · Lab Final Exam 01 · Session 2022-23 · 20 marks · 20 min",
    marks: 20,
    sources: [
      { kind: "pdf", src: "papers/2022/labexam01-b.pdf", label: "Original paper · Set B" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Pattern printer — hollow letter diamond",
        questionHtml:
          `<p>Read a number <code>n</code> (from the keyboard via the <b>console</b>) and print the hollow diamond below. Letters are every second letter of the alphabet (A, C, E, G, …), space-separated, with a hollow interior.</p>` +
          `<p><b>Samples:</b></p>` + code(SAMPLE) +
          `<p class="pyq-note">The PDF also lists <code>n = 9</code> (17 rows, peaking at letter <code>Q</code>) — the solution reproduces it exactly.</p>`,
        solutionHtml: code(SOL),
        explanationHtml:
          `<ul>` +
          `<li>The diamond has <code>2n−1</code> rows, symmetric top-to-bottom; the middle row is the widest/most hollow.</li>` +
          `<li>The letters used are <code>A, C, E, …</code> — the <code>k</code>-th is <code>(char)('A' + 2·k)</code> for index <code>k = 0,1,2,…</code></li>` +
          `<li>For each cell, <code>idx = min(p, width−1−p)</code> gives its distance-from-edge rank (0 at the borders, peak in the centre).</li>` +
          `<li>On row <code>r</code>, cells with <code>idx ≤ t</code> (where <code>t = |r − n|</code>) print their letter; deeper cells become spaces — that carves out the hollow middle.</li>` +
          `<li>The outermost cell is always index 0 (<code>A</code>), so rows never end in trailing spaces.</li>` +
          `</ul>`,
      },
    ],
  };
})();

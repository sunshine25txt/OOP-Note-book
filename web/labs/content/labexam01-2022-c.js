/* Lab Exam 01 · 2022 · Set C — content (window.LABPYQ).
   Solution authored + verified with JDK against the PDF samples (n = 3, 5, 9). */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const SAMPLE = `
Input: 3
ABC
BCA
CAB

Input: 5
ABCDE
BCDEA
CDEAB
DEABC
EABCD`;

  const SOL = `
// Q1.java — Set C  (input via GUI)
import javax.swing.JOptionPane;

public class Q1 {
    public static void main(String[] args) {
        String in = JOptionPane.showInputDialog("Enter a number:");   // number via GUI
        int n = Integer.parseInt(in.trim());
        printShape(n);
    }

    static void printShape(int n) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++)
                sb.append((char) ('A' + (i + j) % n));   // alphabet rotated left by i
            sb.append('\\n');
        }
        System.out.print(sb);
    }
}`;

  window.LABPYQ = {
    id: "labexam01-2022-c",
    year: "2022",
    label: "Lab Exam 01 · Set C",
    course: "CSE 06132134 — OOP Lab · SUST · Lab Final Exam 01 · Session 2022-23 · 20 marks · 20 min",
    marks: 20,
    sources: [
      { kind: "pdf", src: "papers/2022/labexam01-c.pdf", label: "Original paper · Set C" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Pattern printer — rotating alphabet square",
        questionHtml:
          `<p>Read a number <code>n</code> (from the keyboard via a <b>GUI</b> dialog) and print an <code>n×n</code> square where each row is the alphabet (A … the <code>n</code>-th letter) rotated one step left from the row above.</p>` +
          `<p><b>Samples:</b></p>` + code(SAMPLE) +
          `<p class="pyq-note">The PDF also lists <code>n = 9</code> (<code>ABCDEFGHI</code> rotating down to <code>IABCDEFGH</code>) — the solution reproduces it exactly.</p>`,
        solutionHtml: code(SOL),
        explanationHtml:
          `<ul>` +
          `<li>The square is <code>n</code> rows by <code>n</code> columns; it uses the first <code>n</code> letters, <code>A … ('A'+n−1)</code>.</li>` +
          `<li>Row <code>i</code> (0-based) is the alphabet rotated left by <code>i</code>: the character at column <code>j</code> is <code>(char)('A' + (i + j) % n)</code>.</li>` +
          `<li>The <code>% n</code> wraps the index back to <code>A</code> after the <code>n</code>-th letter — that is what produces the left-rotation effect.</li>` +
          `<li>No separators between letters; one row per line.</li>` +
          `</ul>`,
      },
    ],
  };
})();

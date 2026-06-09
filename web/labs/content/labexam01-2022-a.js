/* Lab Exam 01 · 2022 · Set A — content (window.LABPYQ).
   Solution authored + verified with JDK against the PDF samples (n = 3, 5, 9). */
(function () {
  const esc  = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = s => `<pre><code>${esc(String(s).replace(/^\n/, "").replace(/\s+$/, ""))}</code></pre>`;

  const SAMPLE = `
Input: 3
* * * * * * 01
* * * 03 ** 02
06 ** 05 ** 04

Input: 5
* * * * * * * * * * * * 01
* * * * * * * * * 03 ** 02
* * * * * * 06 ** 05 ** 04
* * * 10 ** 09 ** 08 ** 07
15 ** 14 ** 13 ** 12 ** 11`;

  const SOL = `
// Q1.java — Set A  (input via command-line parameter)
public class Q1 {
    public static void main(String[] args) {
        int n = Integer.parseInt(args[0]);   // number from command-line parameter
        printShape(n);
    }

    static void printShape(int n) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            // right-align: leading "* " fillers so every row shares its right edge
            for (int s = 0; s < 3 * (n - i); s++) sb.append("* ");

            int hi = i * (i + 1) / 2;          // T(i)     = largest number on row i
            int lo = (i - 1) * i / 2 + 1;      // T(i-1)+1 = smallest number on row i
            for (int v = hi; v >= lo; v--) {
                sb.append(String.format("%02d", v));
                if (v > lo) sb.append(" ** ");
            }
            sb.append('\\n');
        }
        System.out.print(sb);
    }
}`;

  window.LABPYQ = {
    id: "labexam01-2022-a",
    year: "2022",
    label: "Lab Exam 01 · Set A",
    course: "CSE 06132134 — OOP Lab · SUST · Lab Final Exam 01 · Session 2022-23 · 20 marks · 20 min",
    marks: 20,
    sources: [
      { kind: "pdf", src: "papers/2022/labexam01-a.pdf", label: "Original paper · Set A" },
    ],
    questions: [
      {
        n: "1", marks: 20, topic: "Pattern printer — right-aligned numbered triangle",
        questionHtml:
          `<p>Read a number <code>n</code> (from the keyboard via a <b>command-line parameter</b>) and print the shape below. Numbers are zero-padded to two digits and separated by <code>" ** "</code>; rows are right-aligned with <code>"* "</code> fillers.</p>` +
          `<p><b>Samples:</b></p>` + code(SAMPLE) +
          `<p class="pyq-note">The PDF also lists <code>n = 9</code> (9 rows, ending <code>45 ** 44 ** … ** 37</code>) — the solution reproduces it exactly.</p>`,
        solutionHtml: code(SOL),
        explanationHtml:
          `<ul>` +
          `<li>The shape has <code>n</code> rows; row <code>i</code> holds <code>i</code> numbers printed in <em>descending</em> order.</li>` +
          `<li>The numbers are the triangular sequence: row <code>i</code> runs from <code>T(i)=i(i+1)/2</code> down to <code>T(i-1)+1</code>. Row 1 = {1}, row 2 = {3,2}, row 3 = {6,5,4}, …</li>` +
          `<li><b>Right-alignment:</b> the bottom row is widest; each row above is pushed right by <code>3·(n−i)</code> copies of <code>"* "</code>, so all rows end at the same column.</li>` +
          `<li><code>String.format("%02d", v)</code> gives the leading zero; <code>" ** "</code> joins the numbers but is omitted after the last one.</li>` +
          `</ul>`,
      },
    ],
  };
})();

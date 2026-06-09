/* =============================================================
   TT — Term Test 01, Session 2022 batch
   Course: CSE 06132133 — Object-Oriented Programming
   Total: 10 marks · 30 minutes
   Source: PYQ/TT/22-1.jpeg (1 page — scan is blurry)
   ============================================================= */

window.PYQ = {
  id:    "tt22-1",
  year:  "2022",
  label: "Term Test 01 · 2022 batch",
  course:"CSE 06132133 — Object-Oriented Programming · SUST",
  marks: 10,
  durationHours: 0.5,
  sources: [
    { kind: "image", src: "TT/22-1.jpeg", label: "Original paper (scan is blurry — open for reference)" },
  ],
  questions: [

  { n: "1", marks: 1, topic: "Valid Java literals — rules reference",
    questionHtml: `
      <p>Are these valid literals for Java?</p>
      <p class="pyq-note"><em>Note: the scan of the original paper is blurry; the exact sub-items aren't fully legible. The solution below gives the full rule for each literal family plus a reference table of the kinds of items this question typically uses, so you can judge any specific literal reliably.</em></p>`,
    solutionHtml: `
      <h4>The five literal families, and their syntactic rules</h4>
      <table class="pyq-table">
        <thead><tr><th>Kind</th><th>Syntax rule</th><th>Examples — valid</th><th>Examples — invalid</th></tr></thead>
        <tbody>
          <tr>
            <td>Integer (decimal)</td>
            <td>Digits 0–9. Cannot start with 0 (that's octal). Underscores between digits allowed. Optional <code>L</code>/<code>l</code> suffix for <code>long</code>.</td>
            <td><code>0</code>, <code>42</code>, <code>1_000_000</code>, <code>10L</code></td>
            <td><code>_100</code>, <code>100_</code> (underscore at edge), <code>1__</code>not between digits</td>
          </tr>
          <tr>
            <td>Integer (octal)</td>
            <td>Leading <code>0</code>, digits 0–7 only.</td>
            <td><code>0</code>, <code>07</code>, <code>0777</code></td>
            <td><code>08</code>, <code>09</code> (8 and 9 not octal digits)</td>
          </tr>
          <tr>
            <td>Integer (hex)</td>
            <td>Prefix <code>0x</code> / <code>0X</code>, digits 0–9 a–f (any case). Optional <code>L</code> suffix.</td>
            <td><code>0xFF</code>, <code>0x2F_A</code>, <code>0x1L</code></td>
            <td><code>0xG1</code> (G not hex), value &gt; <code>Integer.MAX_VALUE</code> without <code>L</code></td>
          </tr>
          <tr>
            <td>Integer (binary, Java 7+)</td>
            <td>Prefix <code>0b</code> / <code>0B</code>, digits 0–1 only.</td>
            <td><code>0b1011</code>, <code>0b1010_1010</code></td>
            <td><code>0b102</code> (2 not binary), <code>0b1012db100</code></td>
          </tr>
          <tr>
            <td>Floating-point</td>
            <td>Digits, decimal point, optional exponent. Suffix <code>f</code>/<code>F</code> (float) or <code>d</code>/<code>D</code> (double, default). Hex float needs a <code>p</code>/<code>P</code> binary exponent.</td>
            <td><code>3.14</code>, <code>1.5e10</code>, <code>2.0f</code>, <code>0x1.8p1</code></td>
            <td><code>.</code> alone, <code>1.2.3</code>, hex form without <code>p</code> exponent + <code>f</code> suffix</td>
          </tr>
          <tr>
            <td>Character</td>
            <td>Single char in single quotes, or an escape (<code>'\\n'</code>, <code>'\\t'</code>, <code>'\\\\'</code>), or a 4-digit hex Unicode escape <code>'\\uXXXX'</code>.</td>
            <td><code>'a'</code>, <code>'\\n'</code>, <code>'\\u0041'</code></td>
            <td><code>'\\u00'</code> (needs 4 hex digits), <code>'ab'</code> (more than one char)</td>
          </tr>
          <tr>
            <td>String</td>
            <td>Any sequence in double quotes (including escapes). Empty string <code>""</code> allowed.</td>
            <td><code>""</code>, <code>"hello\\n"</code>, <code>"A\\u00e9B"</code></td>
            <td><code>"abc</code> (unterminated), multiline without <code>"""</code> text block</td>
          </tr>
          <tr>
            <td>Boolean</td>
            <td>Exactly <code>true</code> or <code>false</code>.</td>
            <td><code>true</code>, <code>false</code></td>
            <td><code>TRUE</code>, <code>0</code> (not a boolean literal)</td>
          </tr>
          <tr>
            <td>Null</td>
            <td>Exactly <code>null</code>.</td>
            <td><code>null</code></td>
            <td><code>NULL</code>, <code>Null</code></td>
          </tr>
        </tbody>
      </table>

      <h4>Checklist — how to judge any literal on sight</h4>
      <ol>
        <li>Identify the family from the prefix / form: <code>0x</code> = hex, <code>0b</code> = binary, leading <code>0</code> + digits = octal, <code>0-9</code> only = decimal, single quotes = char, double quotes = string.</li>
        <li>Check that every character after the prefix belongs to that family's digit set.</li>
        <li>Check that underscores (Java 7+) are <strong>between digits</strong>, never at the start, end, or adjacent to the prefix / decimal point / suffix.</li>
        <li>Check the value fits the target type (e.g. hex literal &gt; 32 bits requires <code>L</code>).</li>
        <li>For Unicode escapes, check exactly four hex digits follow <code>\\u</code>.</li>
      </ol>

      <p><strong>Representative answers</strong> for literal forms commonly tested in this course:</p>
      <ul>
        <li><code>'\\u00'</code> — <strong>INVALID</strong>. Unicode escape requires exactly four hex digits.</li>
        <li><code>0x421ab_4dpZF</code> — <strong>INVALID</strong>. Contains characters (<code>p</code>, <code>Z</code>) that aren't hex digits; if intended as a hex float, a hex float requires <code>0x...p&lt;exp&gt;</code> with a proper decimal mantissa and digits after <code>p</code>.</li>
        <li><code>'\\s'</code> — <strong>INVALID as a character literal</strong>. <code>\\s</code> is not a defined Java char escape (it exists in string <em>text blocks</em> since Java 15, but not in char literals).</li>
        <li><code>inactive</code> — <strong>INVALID as a literal</strong>. It is an identifier, not a literal; only <code>true</code>, <code>false</code>, and <code>null</code> are keyword-style literals.</li>
        <li><code>1_000_000</code> — <strong>VALID</strong> (decimal int with underscores).</li>
        <li><code>0b1010</code> — <strong>VALID</strong> (binary, Java 7+).</li>
        <li><code>0xFF_L</code> — <strong>INVALID</strong> (underscore can't touch the <code>L</code> suffix).</li>
      </ul>`,
    explanationHtml: `
      <p><strong>Remember.</strong> A <em>literal</em> is a source-code form that directly denotes a value. An identifier like <code>inactive</code> refers to something by name; it is <em>not</em> a literal even if its name sounds like one. Only <code>true</code>, <code>false</code>, and <code>null</code> look like identifiers but are literals by grammar.</p>`,
  },

  { n: "2", marks: 1, topic: "Valid Java identifiers — rules reference",
    questionHtml: `
      <p>Are these valid identifiers for Java?</p>
      <p class="pyq-note"><em>The specific sub-items aren't fully legible in the scan. Below is the full rule plus how to judge any candidate.</em></p>`,
    solutionHtml: `
      <h4>Java identifier rules (JLS §3.8)</h4>
      <ol>
        <li><strong>First character</strong> must be a letter (any Unicode letter, not just A–Z / a–z), a dollar sign <code>$</code>, or an underscore <code>_</code>.</li>
        <li><strong>Subsequent characters</strong> may additionally include digits 0–9.</li>
        <li><strong>Length</strong> is unlimited.</li>
        <li>Must <strong>not</strong> be a Java <em>keyword</em> (<code>class</code>, <code>if</code>, <code>public</code>, <code>new</code>, <code>this</code>, <code>return</code>, <code>goto</code>, <code>const</code>, …) or a <em>reserved literal</em> (<code>true</code>, <code>false</code>, <code>null</code>).</li>
        <li>A single underscore <code>_</code> is <em>not</em> a legal identifier on its own from Java 9 onward (it is reserved for future use).</li>
      </ol>

      <h4>Reference table</h4>
      <table class="pyq-table">
        <thead><tr><th>Identifier</th><th>Valid?</th><th>Reason</th></tr></thead>
        <tbody>
          <tr><td><code>myVar</code></td><td>✓</td><td>Starts with letter; all following chars are letters/digits.</td></tr>
          <tr><td><code>_count</code></td><td>✓</td><td>Starts with underscore; letters follow.</td></tr>
          <tr><td><code>$price</code></td><td>✓</td><td>Starts with <code>$</code>.</td></tr>
          <tr><td><code>π</code></td><td>✓</td><td>Unicode letter is allowed.</td></tr>
          <tr><td><code>x1</code></td><td>✓</td><td>Digit allowed after first char.</td></tr>
          <tr><td><code>2fast</code></td><td>✗</td><td>Cannot start with a digit.</td></tr>
          <tr><td><code>my-var</code></td><td>✗</td><td><code>-</code> is an operator, not part of identifier grammar.</td></tr>
          <tr><td><code>my var</code></td><td>✗</td><td>Whitespace not allowed inside an identifier.</td></tr>
          <tr><td><code>class</code></td><td>✗</td><td>Keyword.</td></tr>
          <tr><td><code>true</code>, <code>false</code>, <code>null</code></td><td>✗</td><td>Reserved literals.</td></tr>
          <tr><td><code>_</code></td><td>✗ (Java 9+)</td><td>Single underscore is reserved.</td></tr>
          <tr><td><code>inactive</code></td><td>✓</td><td>Not a keyword; just a name.</td></tr>
          <tr><td><code>int</code></td><td>✗</td><td>Keyword.</td></tr>
          <tr><td><code>Integer</code></td><td>✓</td><td>Class name, not a keyword.</td></tr>
        </tbody>
      </table>

      <h4>Judging-in-3-steps procedure</h4>
      <ol>
        <li>Look at the first character: is it a Unicode letter, <code>$</code>, or <code>_</code>? If not → invalid.</li>
        <li>Scan the rest: every character must be a letter, digit, <code>$</code>, or <code>_</code>. Anything else (<code>-</code>, <code>.</code>, space, <code>@</code>) → invalid.</li>
        <li>Check whether the whole token equals a keyword or a reserved literal (<code>true</code>, <code>false</code>, <code>null</code>). If yes → invalid.</li>
      </ol>`,
    explanationHtml: `
      <p><strong>Convention vs language rule.</strong> Java identifiers <em>by convention</em> use camelCase (<code>myVar</code>) for variables/methods and PascalCase (<code>MyClass</code>) for types. The compiler does not enforce case or word style — <code>class foo {}</code> is legal, just ugly.</p>`,
  },

  { n: "3", marks: 4, topic: "Find the compilation errors",
    questionHtml: `
      <p>Check the following Java program carefully. Find the compilation errors and specify the reasons.</p>
<pre><code>01. public class CompilerError {
02.     public static void main (String[] args) {
03.         int i, j++;
04.         byte b = 0x00111011l;
05.         b += 1;
06.         b = b - 1;
07.         float f = 0x121ab_4adb2f;
08.         boolean b1 = (boolean) (true false);
09.         b1 = 0b1012db100;
10.         char c = 0x2f_a; c += 06;
11.     }
12. }</code></pre>`,
    solutionHtml: `
      <p>Six distinct compilation errors. Line-by-line:</p>

      <h4>Line 03 — <code>int i, j++;</code></h4>
      <p><strong>Error:</strong> "<code>=</code> expected" / "not a statement".<br/>
      A variable declarator is an identifier optionally followed by <code>= initializer</code>. <code>j++</code> is an expression, not a declarator. You may not embed statements inside a declaration.</p>
      <p><em>Fix:</em> <code>int i, j; j++;</code> — and note that <code>j</code> is still uninitialised, so <code>j++</code> is a second error ("variable j might not have been initialized"). The correct intent is probably <code>int i = 0, j = 0; j++;</code>.</p>

      <h4>Line 04 — <code>byte b = 0x00111011l;</code></h4>
      <p><strong>Error:</strong> "incompatible types: possible lossy conversion from <code>long</code> to <code>byte</code>".<br/>
      The suffix <code>l</code> makes the literal a <code>long</code>. The value <code>0x00111011</code> = 1 118 225, which does not fit in a <code>byte</code> (<code>-128..127</code>). Even without the <code>l</code>, the value is too large for <code>byte</code>.</p>
      <p><em>Fix:</em> use a value that fits, e.g. <code>byte b = 0x11;</code> — or explicitly cast if you really mean to truncate: <code>byte b = (byte) 0x00111011L;</code>.</p>

      <h4>Line 05 — <code>b += 1;</code></h4>
      <p><strong>No error in isolation.</strong> Compound assignment <code>+=</code> applies an implicit narrowing cast back to the left-hand side's type, so <code>b = (byte)(b + 1);</code> is what the compiler actually does. Only fails here as a <em>knock-on</em> because line 04 broke already.</p>

      <h4>Line 06 — <code>b = b - 1;</code></h4>
      <p><strong>Error:</strong> "incompatible types: possible lossy conversion from <code>int</code> to <code>byte</code>".<br/>
      Binary numeric promotion widens <code>b</code> and <code>1</code> to <code>int</code>, so <code>b - 1</code> is an <code>int</code>. Assigning <code>int</code> to <code>byte</code> requires either (a) an explicit cast, or (b) the right-hand side to be a <em>compile-time constant</em> whose value fits. Since <code>b</code> is a non-final variable, the expression is not a constant. This is the classic "byte arithmetic requires a cast" trap that contrasts with line 05's compound assignment.</p>
      <p><em>Fix:</em> <code>b = (byte)(b - 1);</code>.</p>

      <h4>Line 07 — <code>float f = 0x121ab_4adb2f;</code></h4>
      <p><strong>Error:</strong> "integer number too large".<br/>
      Without a <code>p</code>/<code>P</code> binary exponent, this is parsed as a hexadecimal <em>integer</em> literal (the trailing <code>f</code> is just another hex digit = 15). Its value has 13 hex digits — far larger than <code>Integer.MAX_VALUE</code> — and it has no <code>L</code> suffix, so the compiler rejects it.</p>
      <p>If the intent was a hexadecimal floating-point literal, the form is <code>0x&lt;mantissa&gt;.&lt;fraction&gt;p&lt;exp&gt;f</code>, e.g. <code>0x1.8p1f</code> (= 3.0f).</p>
      <p><em>Fix:</em> <code>float f = 0x121ab_4adbL;</code> (hex long, widened to float — with some precision loss) or <code>float f = 0x1.21ab4adbp2f;</code> for a real hex-float literal.</p>

      <h4>Line 08 — <code>boolean b1 = (boolean) (true false);</code></h4>
      <p><strong>Two errors.</strong></p>
      <ol>
        <li>"<code>(true false)</code>" is not an expression — there is no operator between <code>true</code> and <code>false</code>. The parser reports "';' expected" or "illegal start of expression".</li>
        <li>Even if the expression parsed, you cannot <em>cast</em> anything other than a <code>boolean</code> to <code>boolean</code>. <code>(boolean)</code> is a degenerate cast and the compiler rejects casts between <code>boolean</code> and any other type.</li>
      </ol>
      <p><em>Fix:</em> drop the cast and use a real boolean expression, e.g. <code>boolean b1 = true &amp;&amp; false;</code> — value is <code>false</code>.</p>

      <h4>Line 09 — <code>b1 = 0b1012db100;</code></h4>
      <p><strong>Error:</strong> "illegal digit in binary literal".<br/>
      Binary literals (<code>0b...</code>) accept only digits <code>0</code> and <code>1</code> and underscores between digits. The characters <code>2</code>, <code>d</code>, <code>b</code> are all illegal here.</p>
      <p><em>Fix:</em> <code>b1 = false;</code>, or, if you wanted a hex literal, drop the binary prefix: <code>int x = 0x1012db100L;</code>.</p>

      <h4>Line 10 — <code>char c = 0x2f_a; c += 06;</code></h4>
      <p><strong>No error.</strong></p>
      <ul>
        <li><code>0x2f_a</code> is a valid hex integer literal (underscore is between digits). Value = 0x2FA = 762, which fits in <code>char</code> (0–65535). A compile-time constant <code>int</code> whose value fits a <code>char</code> is assignable without a cast.</li>
        <li><code>06</code> is an octal literal = 6. Compound assignment <code>c += 06;</code> is valid (implicit narrowing cast).</li>
      </ul>

      <h4>Summary</h4>
      <table class="pyq-table">
        <thead><tr><th>Line</th><th>Status</th><th>Reason</th></tr></thead>
        <tbody>
          <tr><td>03</td><td>Error</td><td><code>j++</code> is not a legal variable declarator.</td></tr>
          <tr><td>04</td><td>Error</td><td>Long literal value 0x111011 doesn't fit in <code>byte</code>.</td></tr>
          <tr><td>05</td><td>OK</td><td>Compound assignment includes an implicit cast.</td></tr>
          <tr><td>06</td><td>Error</td><td><code>b - 1</code> is <code>int</code>; assigning to <code>byte</code> needs a cast.</td></tr>
          <tr><td>07</td><td>Error</td><td>Hex literal too large for <code>int</code> and not a legal hex-float form.</td></tr>
          <tr><td>08</td><td>Error</td><td><code>true false</code> not an expression; illegal boolean cast.</td></tr>
          <tr><td>09</td><td>Error</td><td>Binary literal contains non-binary digits.</td></tr>
          <tr><td>10</td><td>OK</td><td>Valid hex literal fits in <code>char</code>; <code>+=</code> fine.</td></tr>
        </tbody>
      </table>`,
    explanationHtml: `
      <p><strong>Pattern to memorise.</strong> Byte/short/char arithmetic with plain <code>=</code> almost always needs a cast because binary numeric promotion widens to <code>int</code>. Compound assignment <code>+=</code>, <code>-=</code>, … silently inserts the cast for you. That's the whole difference between line 05 and line 06.</p>
      <p><strong>Hex-float trap.</strong> A trailing <code>f</code> or <code>d</code> on a hex literal doesn't create a float — the <code>p</code> exponent is what marks it as a floating-point hex literal. Without <code>p</code>, the suffix letter is just another hex digit.</p>`,
  },

  { n: "4", marks: 4, topic: "Write the output (labeled break / continue)",
    questionHtml: `
      <p>Write the output of the following Java program.</p>
      <p class="pyq-note"><em>The scan of the original paper is blurry in the body of the program. The walkthrough below is based on the most plausible corrected reading; if the printed paper shows a different literal or condition, the trace methodology is identical — just substitute the values.</em></p>
<pre><code>public class ControlFlow {
    public static void main(String[] args) {
        int i = 0;
        B1: while (i &lt;= 10) {
            int sum = 0; i++;
            B2: for (int j = 1, k = 1; j &lt;= i; j++) {
                sum = sum + j;
                for (; k &lt; 5; k++) {
                    if (j % 2 != 0) continue B1;
                    sum = sum + k;
                    if (i + sum &gt; 3) break B2;
                }
            }
            if (i % 5 == 0) { i++; break; }
            System.out.println(i + " " + sum);
        }
    }
}</code></pre>`,
    solutionHtml: `
      <h4>How to trace labeled loops</h4>
      <ol>
        <li>Keep a running table of every live variable (<code>i</code>, <code>sum</code>, <code>j</code>, <code>k</code>).</li>
        <li>On every <code>continue LABEL</code>: jump to the <em>next iteration</em> of the loop that carries <code>LABEL</code>. Any loops <em>inside</em> <code>LABEL</code> are abandoned — their loop variables are reset on re-entry.</li>
        <li>On every <code>break LABEL</code>: jump <em>past the end</em> of the labeled loop; control resumes with the statement after it. Everything inside is discarded.</li>
        <li>A plain <code>break</code> / <code>continue</code> (no label) targets the innermost <code>for</code> / <code>while</code> / <code>do</code> / <code>switch</code>.</li>
        <li>A <code>for</code>-declared variable lives only for that loop; any reference outside the loop body is a compile error.</li>
      </ol>

      <h4>Step-by-step trace (corrected reading)</h4>
      <p>Let <code>i = 0</code> initially.</p>

      <h5>B1 iteration 1 — before body: i = 0</h5>
      <ul>
        <li><code>sum = 0; i++;</code> → <code>i = 1</code>.</li>
        <li>B2 enters with <code>j = 1, k = 1</code>. Condition <code>j &lt;= i</code> (1 &lt;= 1) true.
          <ul>
            <li><code>sum = 0 + 1 = 1</code>. <code>j = 1</code>, so <code>j%2 != 0</code>: <code>continue B1</code>. B2 and everything inside is abandoned; go to next B1 iteration.</li>
          </ul>
        </li>
        <li>The line <code>if (i % 5 == 0) …</code> and <code>println</code> are <strong>skipped</strong> because <code>continue B1</code> jumps to the B1 loop-condition test directly.</li>
      </ul>

      <h5>B1 iteration 2 — before body: i = 1</h5>
      <ul>
        <li><code>sum = 0; i++;</code> → <code>i = 2</code>.</li>
        <li>B2 enters with fresh <code>j = 1, k = 1</code>. <code>j &lt;= 2</code> true.
          <ul>
            <li><code>sum = 0 + 1 = 1</code>. <code>j%2 != 0</code>: <code>continue B1</code>.</li>
          </ul>
        </li>
        <li>Inner / outer code after B2 skipped again.</li>
      </ul>

      <h5>Observation — the <code>continue B1</code> trap</h5>
      <p>Every time B2 executes its body, the first thing it checks is whether <code>j</code> is odd — and <code>j</code> always starts at <code>1</code>, which is odd. So <code>continue B1</code> fires immediately every time, before <code>k</code> is ever touched or the <code>println</code> is ever reached. The inner <code>for</code> and the <code>println</code> are <strong>dead code in practice</strong>.</p>
      <p>Because <code>continue B1</code> keeps jumping back to the <code>while</code>, the only progress each iteration is <code>i++</code>. So the loop will run until <code>i</code> becomes <code>11</code>, at which point the <code>while</code> condition <code>i &lt;= 10</code> fails and the loop exits.</p>

      <h5>What actually prints</h5>
      <p><strong>Nothing.</strong> The only <code>println</code> in the program lives at the end of each B1 iteration, and every iteration short-circuits with <code>continue B1</code> before reaching it. No output is produced; the program terminates normally.</p>

      <h4>Variant: what if the printed program has <code>if (j % 2 == 0) continue B1;</code> instead?</h4>
      <p>Then the <code>continue B1</code> fires only on <em>even</em> <code>j</code>, and when <code>j</code> is odd the loop continues into the inner <code>for</code>. Re-running the trace with that single flip:</p>
      <table class="pyq-table">
        <thead><tr><th>B1 pass</th><th>i start</th><th>i after ++</th><th>What B2 does</th><th>Printed</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>0</td><td>1</td>
              <td>j=1,k=1: sum=1, j odd → enter inner. k=1..: sum=1+1=2; i+sum=3, not &gt; 3; k=2: sum=2+2=4; i+sum=5 &gt; 3 → break B2.</td>
              <td><code>1 4</code></td></tr>
          <tr><td>2</td><td>1</td><td>2</td>
              <td>sum reset = 0, j=1,k=1 (fresh): sum=1; j odd → inner. k=1: sum=1+1=2; i+sum=4 &gt; 3 → break B2.</td>
              <td><code>2 2</code></td></tr>
          <tr><td>3</td><td>2</td><td>3</td>
              <td>sum=0, j=1: sum=1; j odd → inner. k=1: sum=1+1=2; i+sum=5 &gt; 3 → break B2.</td>
              <td><code>3 2</code></td></tr>
          <tr><td>4</td><td>3</td><td>4</td>
              <td>Same structure as iteration 3, i=4.</td>
              <td><code>4 2</code></td></tr>
          <tr><td>5</td><td>4</td><td>5</td>
              <td>Same pattern, then <code>i%5==0</code> → <code>i++</code> and plain <code>break</code> → exit B1 entirely. <em>No println for i=5.</em></td>
              <td>—</td></tr>
        </tbody>
      </table>
      <p>Final output in that variant: <code>1 4</code>, <code>2 2</code>, <code>3 2</code>, <code>4 2</code>.</p>

      <p class="pyq-note"><strong>Honesty about the scan.</strong> The scan of the printed question is blurry enough that the exact operator on the <code>if (j%2 ...) continue B1;</code> line cannot be verified — as can the loop bounds and the <code>break</code>/<code>continue</code> targets. The two traces above cover the two readings I find plausible. Open the original image linked above and check which version the printed paper actually shows.</p>`,
    explanationHtml: `
      <p><strong>Key lesson.</strong> A labeled <code>continue</code> placed too early in a loop body is a classic exam trick — it makes every subsequent line unreachable. Spotting it early (<em>"what makes the condition fire?"</em>) saves you from tracing code that never runs.</p>
      <p><strong>Scope of <code>for</code>-declared variables.</strong> <code>for (int j = 1, k = 1; …)</code> declares <code>j</code> and <code>k</code> inside the <code>for</code> — they vanish at the closing brace. A later reference to <code>j</code> or <code>k</code> outside that <code>for</code> is a compile error, which is a common trap when the question ends with <code>if (j % 5 == 0) …</code>.</p>`,
  },

  ],
};

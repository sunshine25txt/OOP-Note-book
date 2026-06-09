/* =============================================================
   Practice Set 5 — Mock paper drawing on 18 / 19 / 20 / 21 PYQs
   Course: CSE 233 — Object-Oriented Programming
   NOT a real past paper. 60-mark layout (Q1a/Q1b, Q2, Q3+OR,
   Q4a/Q4b, Q5a/Q5b, Q6+OR). Themes sourced from the older papers
   (18-21) rather than the Jun-2024 (22.pdf) Final.

   Every question has a worked solution + "Why" panel.
   All scenarios are novel — nothing repeats 22.pdf, Practice Set 1,
   Practice Set 2, Practice Set 3, or Practice Set 4.
   ============================================================= */

window.PYQ = {
  id:    "practice-5",
  year:  "2025",
  label: "Practice Set 5 · Style of 18-21 PYQs",
  course:"CSE 233 · Mock practice — NOT a real past paper · 60 marks · 3 hours",
  marks: 60,
  durationHours: 3,
  sources: [],
  questions: [

  /* ---------------- Q1a ---------------- */
  { n: "1a", marks: 5, topic: "Validity of literals & identifiers",
    questionHtml: `
      <p>Write <strong>valid / invalid</strong> for the following literals and identifiers in Java.</p>
      <p><strong>Literals:</strong>
        i) <code>0xABCD_EFG</code>,
        ii) <code>1.5e+</code>,
        iii) <code>0777</code>,
        iv) <code>'ab'</code>,
        v) <code>0b1010L</code></p>
      <p><strong>Identifiers:</strong>
        vi) <code>class</code>,
        vii) <code>trueValue</code>,
        viii) <code>9to5</code>,
        ix) <code>_9</code>,
        x) <code>final_</code></p>`,
    solutionHtml: `
      <p><strong>Literals</strong></p>
      <ul>
        <li>i) <code>0xABCD_EFG</code> — <strong>Invalid</strong>. <code>G</code> is not a hex digit. Hex allows <code>0–9</code>, <code>A–F</code>, <code>a–f</code> only. The <code>_</code> between <code>D</code> and <code>E</code> is fine; the <code>G</code> is the killer.</li>
        <li>ii) <code>1.5e+</code> — <strong>Invalid</strong>. An exponent sign must be followed by at least one digit. JLS §3.10.2 requires the decimal exponent to parse as <code>[+|-]? digit+</code>.</li>
        <li>iii) <code>0777</code> — <strong>Valid</strong>. Leading <code>0</code> with no letter/decimal makes it an octal integer literal. Value: <code>7·64 + 7·8 + 7</code> = <code>511</code>. Octal accepts digits 0–7 only; <code>0778</code> would be invalid.</li>
        <li>iv) <code>'ab'</code> — <strong>Invalid</strong>. Single quotes denote a <code>char</code> literal, which holds exactly one character (or one escape sequence). Two characters → <code>error: unclosed character literal</code> or <code>too many characters in character literal</code> depending on the compiler message.</li>
        <li>v) <code>0b1010L</code> — <strong>Valid</strong>. Binary integer literal with the <code>L</code> type suffix → <code>long</code>. Value: <code>10L</code>.</li>
      </ul>
      <p><strong>Identifiers</strong></p>
      <ul>
        <li>vi) <code>class</code> — <strong>Invalid</strong>. Reserved keyword (class declaration).</li>
        <li>vii) <code>trueValue</code> — <strong>Valid</strong>. Keyword matching is token-exact. <code>true</code> is a reserved literal, but <code>trueValue</code> is a distinct identifier — the prefix alone is not enough to trigger reservation.</li>
        <li>viii) <code>9to5</code> — <strong>Invalid</strong>. Identifiers may not start with a digit (letter, <code>_</code>, or <code>$</code> only for the first character).</li>
        <li>ix) <code>_9</code> — <strong>Valid</strong>. Leading <code>_</code> is fine; digits are legal in non-leading positions. Note: the <em>lone</em> <code>_</code> has been reserved since Java 9, but any identifier containing additional characters is fine.</li>
        <li>x) <code>final_</code> — <strong>Valid</strong>. <code>final</code> is reserved, but <code>final_</code> is a different token — token match is exact, not by prefix.</li>
      </ul>`,
    explanationHtml: `
      <p><strong>char vs String literal</strong></p>
      <p>Single quotes hold exactly one codepoint. Anything that encodes more than one character (<code>'ab'</code>, <code>'αβ'</code>) is a parse error. The one allowed multi-character-looking form is an <em>escape sequence</em> — <code>'\\n'</code>, <code>'\\u00E1'</code>, <code>'\\377'</code> — which still encodes a single <code>char</code>. If you want a two-character sequence, use a <code>String</code> literal with double quotes: <code>"ab"</code>.</p>

      <p><strong>Octal integer rules</strong></p>
      <ul>
        <li>Leading <code>0</code> + octal digits + optional <code>L</code> suffix. No prefix letter.</li>
        <li><code>00</code> is 0. <code>007</code> is 7. <code>010</code> is 8, <em>not</em> 10. A classic trap: <code>int day = 012</code> surprises everyone exactly once.</li>
        <li>Invalid digits (<code>8</code>, <code>9</code>) rejected at parse time.</li>
      </ul>

      <p><strong>Exponent forms</strong></p>
      <ul>
        <li><strong>Decimal float exponent</strong>: <code>e</code> or <code>E</code>, optional <code>+</code>/<code>-</code>, then 1+ decimal digits. Examples: <code>1e1</code>, <code>1E-3</code>, <code>1.5e+7f</code>.</li>
        <li><strong>Hex float exponent</strong>: <code>p</code> or <code>P</code>, optional sign, 1+ decimal digits (base-2 exponent). The <code>p…</code> is mandatory for a hex float — <code>0x1.8</code> is not a valid number by itself.</li>
      </ul>

      <p><strong>Type suffixes — all six</strong></p>
      <ul>
        <li><strong>Integer</strong>: <code>L</code> or <code>l</code> for <code>long</code>. No suffix = <code>int</code>. Lowercase <code>l</code> is a terrible idea (looks like <code>1</code>).</li>
        <li><strong>Float</strong>: <code>f</code>/<code>F</code> for <code>float</code>, <code>d</code>/<code>D</code> for <code>double</code> (optional — default is <code>double</code>).</li>
      </ul>

      <p><strong>Identifier vs reserved token — don't confuse "starts with" with "is"</strong></p>
      <p>Java's lexer tokenizes greedily but then checks whether the entire token matches a reserved word. <code>trueValue</code>, <code>native_</code>, <code>forEach</code>, <code>newType</code>, <code>ifDef</code> are all valid identifiers even though they begin with reserved-word letters. Only exact matches to keywords are reserved.</p>
      <p>See <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types, Variables, and Arrays</a>.</p>`,
  },

  /* ---------------- Q1b ---------------- */
  { n: "1b", marks: 5, topic: "Switch fall-through and labeled-loop break",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. public class Sw {
02.     public static void main(String[] args) {
03.         outer:
04.         for (int i = 1; i &lt;= 3; i++) {
05.             switch (i) {
06.                 case 1: System.out.println("a");
07.                 case 2: System.out.println("b");
08.                         if (i == 1) continue outer;
09.                         break;
10.                 case 3: System.out.println("c"); break outer;
11.                 default: System.out.println("d");
12.             }
13.             System.out.println("tail " + i);
14.         }
15.         System.out.println("end");
16.     }
17. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">a
b
b
tail 2
c
end</div>`,
    explanationHtml: `
      <p><strong>Two fall-through iterations and one labeled break</strong></p>
      <p>Classic C-style <code>switch</code>: a <code>case</code> label is a jump target, not a block boundary. Without <code>break</code>, execution flows into the next case.</p>

      <ol>
        <li><strong>i = 1:</strong> matches <code>case 1</code> → prints <em>a</em>. No break, so fall through to <code>case 2</code> → prints <em>b</em>. <code>if (i == 1)</code> is true → <code>continue outer;</code> — this jumps to the next iteration of the labeled <code>for</code>, <em>skipping</em> the <em>tail 1</em> line.</li>
        <li><strong>i = 2:</strong> matches <code>case 2</code> → prints <em>b</em>. <code>if (i == 1)</code> is false → the <code>break;</code> on line 9 runs, exiting the switch. Falls through to line 13 → prints <em>tail 2</em>.</li>
        <li><strong>i = 3:</strong> matches <code>case 3</code> → prints <em>c</em>. <code>break outer;</code> breaks out of the for loop entirely.</li>
        <li>After the loop, line 15 prints <em>end</em>.</li>
      </ol>

      <p><strong>Why <code>break</code> vs <code>continue</code> behave differently inside switch</strong></p>
      <ul>
        <li><strong>Unlabeled <code>break</code> inside a switch-inside-a-for</strong> — breaks out of the <em>switch</em>, not the for. The for's next statement (line 13) runs.</li>
        <li><strong>Unlabeled <code>continue</code> inside a switch-inside-a-for</strong> — skips to the next iteration of the <em>nearest enclosing loop</em> (the for). <code>continue</code> does not target a switch.</li>
        <li><strong>Labeled <code>break outer</code></strong> — jumps to the statement immediately after the <code>outer</code>-labeled loop. Exits the loop completely.</li>
        <li><strong>Labeled <code>continue outer</code></strong> — jumps to the loop-control step of the <code>outer</code> loop (the <code>i++</code> here), then re-checks the condition.</li>
      </ul>

      <p><strong>Three fall-through traps</strong></p>
      <ol>
        <li><strong>Missing <code>break</code> after a non-trivial case.</strong> In a four-way switch without break, the first matched case runs all subsequent cases. Usually a bug; occasionally intentional (grouping cases that share handling).</li>
        <li><strong><code>return</code> inside a case.</strong> A <code>return</code> immediately exits the method — no fall-through, no finally block... well, actually the enclosing <code>finally</code> still runs, but the switch is over.</li>
        <li><strong>Default position.</strong> <code>default</code> is conventionally last, but it's legal anywhere. Placement does not affect matching — an explicit case always wins over default.</li>
      </ol>

      <p><strong>Modern alternative: switch expressions (Java 14+)</strong></p>
      <pre><code>String name = switch (i) {
    case 1 -&gt; "one";
    case 2, 3 -&gt; "two or three";
    default -&gt; "other";
};</code></pre>
      <p>The arrow form does not fall through — each case is exhaustive — and switch expressions must cover every possible value (compiler-enforced). These are what most modern Java code uses; the statement form above is still legal but considered a legacy style.</p>
      <p>See <a href="../lectures/lecture.html?n=5">Chapter 5 — Control Statements</a>.</p>`,
  },

  /* ---------------- Q2 ---------------- */
  { n: "2", marks: 10, topic: "Exception chaining with getCause — five command-line traces",
    questionHtml: `
<pre><code>01. class ParseErr extends Exception
02.     { ParseErr(String m, Throwable c) { super(m, c); } }
03. class DataErr extends RuntimeException
04.     { DataErr(String m, Throwable c) { super(m, c); } }
05. public class Chain {
06.     static void parse(int k) {
07.         if (k == 1) throw new NumberFormatException("n1");
08.         if (k == 2) throw new IllegalStateException("s2");
09.         if (k == 3) throw new DataErr("d3", new RuntimeException("inner"));
10.     }
11.     static void load(int k) throws ParseErr {
12.         try { parse(k); }
13.         catch (NumberFormatException nfe) {
14.             throw new ParseErr("parse-" + k, nfe);
15.         }
16.     }
17.     public static void main(String[] args) {
18.         int e = args.length;
19.         System.out.println("k=" + e);
20.         try { load(e); System.out.println("loaded"); }
21.         catch (ParseErr p) {
22.             System.out.println("P: " + p.getMessage() +
23.                 " // cause=" + p.getCause().getMessage());
24.         } catch (DataErr d) {
25.             System.out.println("D: " + d.getMessage() +
26.                 " // cause=" + d.getCause().getMessage());
27.         } catch (Exception ex) {
28.             System.out.println("E: " + ex.getMessage());
29.         }
30.         System.out.println("END");
31.     }
32. }</code></pre>
      <p>Write the output for each command:</p>
      <p>i) <code>java Chain</code><br/>
         ii) <code>java Chain A</code><br/>
         iii) <code>java Chain A B</code><br/>
         iv) <code>java Chain A B C</code><br/>
         v) <code>java Chain A B C D</code></p>`,
    solutionHtml: `
      <p><strong>i) <code>java Chain</code> &nbsp;(e = 0)</strong> — parse(0) no throw.</p>
      <div class="pyq-output">k=0
loaded
END</div>

      <p><strong>ii) <code>java Chain A</code> &nbsp;(e = 1)</strong> — NumberFormatException caught by load, rewrapped as ParseErr.</p>
      <div class="pyq-output">k=1
P: parse-1 // cause=n1
END</div>

      <p><strong>iii) <code>java Chain A B</code> &nbsp;(e = 2)</strong> — IllegalStateException (unchecked) slips past load's catch.</p>
      <div class="pyq-output">k=2
E: s2
END</div>

      <p><strong>iv) <code>java Chain A B C</code> &nbsp;(e = 3)</strong> — DataErr propagates unchanged, caught in main.</p>
      <div class="pyq-output">k=3
D: d3 // cause=inner
END</div>

      <p><strong>v) <code>java Chain A B C D</code> &nbsp;(e = 4)</strong> — parse(4) no throw.</p>
      <div class="pyq-output">k=4
loaded
END</div>`,
    explanationHtml: `
      <p><strong>The five cases exercise three mechanisms</strong></p>
      <ol>
        <li><strong>No exception (cases i, v).</strong> <code>parse(k)</code> falls off the end; <code>load</code> returns normally; <code>main</code> prints <em>loaded</em>. The <code>throws ParseErr</code> on <code>load</code> does not force an exception — it just declares the possibility.</li>
        <li><strong>Exception caught and rewrapped (case ii).</strong> <code>NumberFormatException</code> is matched by line 13's catch. Line 14 creates a fresh <code>ParseErr</code> whose <em>cause</em> is the original <code>NumberFormatException</code>. This is the <strong>exception chaining</strong> pattern — preserves the root cause, while giving callers a domain-appropriate wrapper type.</li>
        <li><strong>Exception falls through (cases iii, iv).</strong> <code>load</code>'s try-catch catches only <code>NumberFormatException</code>. <code>IllegalStateException</code> and <code>DataErr</code> are both unchecked <code>RuntimeException</code>s, so they do not need to be declared in <code>load</code>'s <code>throws</code> clause and propagate out unchanged. <code>main</code> catches them via the specific <code>DataErr</code> clause (case iv) or the generic <code>Exception</code> clause (case iii).</li>
      </ol>

      <p><strong>How exception chaining works under the hood</strong></p>
      <p><code>Throwable(String, Throwable)</code> — the two-argument constructor — stores the supplied cause and retrieves it later via <code>getCause()</code>. Before Java 1.4 this was not built-in; libraries had to invent their own <code>getOriginalException</code>-style fields. Now every exception class inherits <code>getCause()</code>, and <code>printStackTrace()</code> automatically walks the chain printing "Caused by: …" lines.</p>

      <p><strong>Checked vs unchecked and the <code>throws</code> clause</strong></p>
      <ul>
        <li><strong>ParseErr</strong> extends <code>Exception</code> — checked. <code>load</code> must declare <code>throws ParseErr</code>.</li>
        <li><strong>DataErr</strong> extends <code>RuntimeException</code> — unchecked. <code>load</code> is silent about it.</li>
        <li><strong>NumberFormatException</strong>, <strong>IllegalStateException</strong> — both unchecked <code>RuntimeException</code>s. No declaration needed, no checked-exception contract to preserve.</li>
      </ul>

      <p><strong>Why case ii caught but case iii did not</strong></p>
      <p>Both <code>NumberFormatException</code> and <code>IllegalStateException</code> are unchecked. The <em>reason case ii gets wrapped but iii does not</em> is purely the specific catch clause on line 13. If that line were <code>catch (RuntimeException ex)</code>, case iii would also be wrapped. The narrower the catch, the more exceptions slip past — by design.</p>

      <p><strong>Two rewrap patterns to remember</strong></p>
      <ul>
        <li><strong>Rewrap with cause:</strong> <code>throw new MyExc("context", originalEx);</code> — preserves the chain. Almost always the right choice.</li>
        <li><strong>Rewrap without cause:</strong> <code>throw new MyExc("context");</code> — loses the original. Only do this if the original is truly irrelevant to the caller. Very rare.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ---------------- Q3 ---------------- */
  { n: "3", marks: 10, topic: "Find compile errors — overload ambiguity with null",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. class Amb {
02.     static void go(String s)  { System.out.println("S: " + s); }
03.     static void go(Integer i) { System.out.println("I: " + i); }
04.     static void go(Object o)  { System.out.println("O: " + o); }
05.     static void go(int[] a)   { System.out.println("A: len=" + a.length); }
06. }
07. public class App3 {
08.     public static void main(String[] args) {
09.         Amb.go("hi");
10.         Amb.go(42);
11.         Amb.go(null);
12.         Object o = null; Amb.go(o);
13.         Amb.go(new int[]{1, 2, 3});
14.     }
15. }</code></pre>`,
    solutionHtml: `
      <p><strong>One compile error</strong></p>
      <ul class="pyq-errors">
        <li><strong>Line 11</strong> — <code>error: reference to go is ambiguous</code> (match among <code>go(String)</code>, <code>go(Integer)</code>, <code>go(int[])</code>).<br/><code>null</code> is convertible to every reference type; overload resolution tries to pick the most specific. <code>String</code>, <code>Integer</code>, and <code>int[]</code> are all equally specific (none is a subtype of the others), so the compiler refuses to pick.<br/><em>Fix (single-line edit to line 11):</em> cast <code>null</code> to a specific type — e.g. <code>Amb.go((Object) null);</code>.</li>
      </ul>
      <p>After the fix, the program compiles. <strong>Output:</strong></p>
      <div class="pyq-output">S: hi
I: 42
O: null
O: null
A: len=3</div>`,
    explanationHtml: `
      <p><strong>Why line 10 (<code>Amb.go(42)</code>) is NOT ambiguous</strong></p>
      <p>Java overload resolution runs in three phases:</p>
      <ol>
        <li><strong>Phase 1 — no boxing, no varargs.</strong> Looks for a method that accepts <code>int</code> directly. None of the four overloads do. Move to phase 2.</li>
        <li><strong>Phase 2 — allow autoboxing/unboxing.</strong> <code>go(Integer)</code> matches (via autoboxing). <code>go(Object)</code> also matches (autobox + widening reference conversion). The compiler picks the <em>most specific</em>: <code>Integer</code> is a subtype of <code>Object</code>, so <code>go(Integer)</code> wins. Prints <em>I: 42</em>.</li>
        <li><strong>Phase 3 — varargs.</strong> Not reached for non-varargs overloads.</li>
      </ol>

      <p><strong>Why line 11 (<code>Amb.go(null)</code>) IS ambiguous</strong></p>
      <p>Phase 1 attempts to match <code>null</code>. <code>null</code> is <em>assignment-compatible with every reference type</em> — so <code>go(String)</code>, <code>go(Integer)</code>, and <code>go(int[])</code> all match. (<code>go(Object)</code> also matches, but it's strictly less specific than the other three — <code>String</code>, <code>Integer</code>, <code>int[]</code> are all subtypes of <code>Object</code>, so <code>Object</code> is eliminated.) Now the compiler must pick most specific among <code>String</code>, <code>Integer</code>, and <code>int[]</code>: none is a subtype of the others. Deadlock. <em>ambiguous</em>.</p>

      <p><strong>The cast resolves the ambiguity</strong></p>
      <p><code>Amb.go((Object) null)</code> forces the argument's static type to <code>Object</code>. Only <code>go(Object)</code> matches exactly. Output: <em>O: null</em>.</p>

      <p><strong>Line 12 — why <code>Amb.go(o)</code> picks <code>go(Object)</code></strong></p>
      <p><code>o</code>'s declared type is <code>Object</code>. Overload resolution is compile-time: the compiler looks at <code>Object</code>, not at the runtime value <code>null</code>. Only <code>go(Object)</code> has a parameter that accepts <code>Object</code> directly. The fact that <code>o</code> happens to be null is irrelevant for dispatch.</p>

      <p><strong>The "most specific" rule — condensed</strong></p>
      <ul>
        <li>A method <code>m</code> is <em>more specific</em> than method <code>n</code> if every argument type <code>m</code> accepts, <code>n</code> also accepts (essentially: <code>m</code>'s parameters are subtypes of <code>n</code>'s).</li>
        <li>If one method in the applicable set is more specific than all others, it wins.</li>
        <li>If no single most-specific exists, the call is ambiguous.</li>
      </ul>

      <p><strong>Common null-ambiguity fixes</strong></p>
      <ol>
        <li><strong>Cast the null</strong>: <code>go((String) null)</code>, <code>go((int[]) null)</code>, etc. Most precise.</li>
        <li><strong>Assign to a typed local first</strong>: <code>String s = null; go(s);</code>. Readable in long methods.</li>
        <li><strong>Avoid null arguments entirely</strong>: pass <code>Optional.empty()</code>, a sentinel, or use an overload that takes no arguments. Best long-term.</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=7">Chapter 7 — A Closer Look at Methods and Classes</a>.</p>`,
  },

  /* ---------------- Q3 OR ---------------- */
  { n: "3-OR", marks: 10, topic: "Try-finally return trap + multiple exit paths (OR alternative)",
    questionHtml: `
      <p>Check the following Java program carefully. Is there any compilation error? If there are, find the errors, correct them using the line number, and then write the output. You cannot insert a new statement or delete a statement to correct. If there is no error, then write only the output.</p>
<pre><code>01. class Finret {
02.     static int foo(int k) {
03.         int x = 0;
04.         try {
05.             if (k == 1) return 1;
06.             if (k == 2) throw new RuntimeException("x");
07.             x = 3;
08.             return x;
09.         } catch (RuntimeException e) {
10.             x = 2;
11.             return x;
12.         } finally {
13.             x = 99;
14.             System.out.println("fin-" + k);
15.             if (k == 5) return -1;
16.         }
17.     }
18.     public static void main(String[] args) {
19.         System.out.println(foo(0));
20.         System.out.println(foo(1));
21.         System.out.println(foo(2));
22.         System.out.println(foo(5));
23.     }
24. }</code></pre>`,
    solutionHtml: `
      <p><strong>No compile errors.</strong> Output:</p>
      <div class="pyq-output">fin-0
3
fin-1
1
fin-2
2
fin-5
-1</div>`,
    explanationHtml: `
      <p><strong>Four cases, four subtly different returns</strong></p>
      <ol>
        <li><strong>foo(0):</strong> skips the <code>k == 1</code> and <code>k == 2</code> branches. Sets <code>x = 3</code>. Executes <code>return x;</code> — but the JVM <em>pins the return value to 3</em> before running the finally. Finally prints <em>fin-0</em>, reassigns <code>x = 99</code> (which no one observes — the return slot already holds 3), and <code>if (k == 5)</code> is false → no replacement. Method returns <strong>3</strong>.</li>
        <li><strong>foo(1):</strong> hits <code>return 1;</code>. Return value pinned to 1. Finally runs, prints <em>fin-1</em>, returns 1.</li>
        <li><strong>foo(2):</strong> throws <code>RuntimeException("x")</code>. Catch block runs: <code>x = 2; return x;</code>. Return value pinned to 2. Finally runs, prints <em>fin-2</em>, returns 2.</li>
        <li><strong>foo(5):</strong> skips conditionals, sets <code>x = 3</code>, executes <code>return x;</code> — return value pinned to 3. Finally runs, prints <em>fin-5</em>, and <em>then</em> <code>if (k == 5) return -1;</code> overrides the pending return. Method returns <strong>-1</strong>.</li>
      </ol>

      <p><strong>The pinning rule, made explicit</strong></p>
      <p>When a <code>return expr;</code> inside a try/catch is reached, the JVM:</p>
      <ol>
        <li>Evaluates <code>expr</code> to a concrete value.</li>
        <li>Stores that value in the return-value slot.</li>
        <li>Transfers control to the finally block.</li>
        <li>If finally completes normally (no return, no throw), the stored return value is delivered to the caller.</li>
        <li>If finally executes a <code>return</code>, <code>throw</code>, or <code>break</code>/<code>continue</code> out, <em>the pending return value is silently discarded</em> and the finally's effect takes over.</li>
      </ol>
      <p>The <code>x = 99</code> assignment in finally does <em>not</em> change the pending return — because the value was already pinned before finally started.</p>

      <p><strong>The <code>return -1</code> in finally — why it's usually a bad idea</strong></p>
      <ul>
        <li><strong>Silently swallows exceptions.</strong> If the try threw, the catch rewrote, or the try/catch returned — the finally's return erases all of it. No exception escapes.</li>
        <li><strong>Silently overrides return values.</strong> Callers expecting 3 get -1 with no indication.</li>
        <li><strong>Compiler-warning worthy.</strong> Modern IDEs and linters flag <code>return</code> inside finally as a code smell.</li>
      </ul>
      <p>The only legitimate uses are tight scopes where "resource close" and "result" are genuinely the same concern — and even then, try-with-resources usually reads better.</p>

      <p><strong>Four rules finally obeys</strong></p>
      <ol>
        <li><strong>Always runs.</strong> Normal completion of try, caught exception, uncaught exception, return, break, continue — finally runs. The only things that skip it: <code>System.exit(…)</code>, a JVM crash, an infinite loop in the try, or killing the OS process.</li>
        <li><strong>Runs once, after the try/catch resolves.</strong> Exactly one execution per try-block entry.</li>
        <li><strong>Can override the pending outcome.</strong> Return, throw, or unlabeled break/continue in finally replaces whatever the try/catch was about to do.</li>
        <li><strong>Cannot be omitted between catch and a higher <code>try</code>.</strong> If finally throws, the new exception propagates — replacing any pending exception from the try (this is the pre-Java-7 root-cause-loss problem that try-with-resources solved).</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=10">Chapter 10 — Exception Handling</a>.</p>`,
  },

  /* ---------------- Q4a ---------------- */
  { n: "4a", marks: 5, topic: "Method references — static, bound, unbound",
    questionHtml: `
      <p>What is the output of the following Java program? Explain the output.</p>
<pre><code>01. import java.util.function.*;
02. class MRef {
03.     static int plus(int a, int b)  { return a + b; }
04.     private String val = "hello";
05.     String tag(int n)              { return "T:" + val + "-" + n; }
06. }
07. public class Test4a {
08.     public static void main(String[] args) {
09.         BiFunction&lt;Integer, Integer, Integer&gt; f = MRef::plus;
10.         System.out.println(f.apply(3, 4));
11.         MRef m = new MRef();
12.         Function&lt;Integer, String&gt; g = m::tag;
13.         System.out.println(g.apply(9));
14.         BiFunction&lt;MRef, Integer, String&gt; h = MRef::tag;
15.         System.out.println(h.apply(m, 5));
16.     }
17. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">7
T:hello-9
T:hello-5</div>`,
    explanationHtml: `
      <p><strong>Three flavors of method reference — one example each</strong></p>
      <ol>
        <li><strong>Static method ref — <code>MRef::plus</code>.</strong> Refers to a static method of a class. The functional interface must match the static method's signature exactly. <code>BiFunction&lt;Integer, Integer, Integer&gt;</code> has <code>apply(T, U) → R</code>; with <code>T=U=R=Integer</code> that matches <code>static int plus(int, int)</code> (with autoboxing at the boundaries). Line 10 prints <strong>7</strong>.</li>
        <li><strong>Bound instance method ref — <code>m::tag</code>.</strong> The receiver is captured <em>at the reference site</em>. The functional interface takes only the <em>remaining</em> parameters (here just <code>Integer</code>). <code>Function&lt;Integer, String&gt;</code>'s <code>apply(Integer) → String</code> matches <code>m.tag(int) → String</code>. Line 13 calls <code>m.tag(9)</code> → <strong>T:hello-9</strong>.</li>
        <li><strong>Unbound instance method ref — <code>MRef::tag</code>.</strong> The receiver is NOT captured; it becomes the <em>first</em> parameter of the functional interface. <code>BiFunction&lt;MRef, Integer, String&gt;</code>'s <code>apply(MRef, Integer) → String</code> matches the "virtual" form of <code>tag</code> = <code>(MRef, int) → String</code>. Line 15 calls <code>m.tag(5)</code> via the reference → <strong>T:hello-5</strong>.</li>
      </ol>

      <p><strong>The fourth flavor — constructor references</strong></p>
      <p>Not exercised here, but worth knowing: <code>ClassName::new</code>. For a no-arg constructor, matches <code>Supplier&lt;ClassName&gt;</code>. For a one-arg constructor, matches <code>Function&lt;Arg, ClassName&gt;</code>. Array constructor refs exist too: <code>String[]::new</code> matches <code>IntFunction&lt;String[]&gt;</code> (takes length, returns array).</p>

      <p><strong>Rule of thumb for picking the functional interface</strong></p>
      <table>
        <tr><th>Reference form</th><th>Functional interface shape</th></tr>
        <tr><td><code>Class::staticMethod</code></td><td>Exactly the method's signature.</td></tr>
        <tr><td><code>instance::method</code></td><td>Method's signature <em>minus</em> the receiver.</td></tr>
        <tr><td><code>Class::instanceMethod</code></td><td>Method's signature <em>plus</em> an extra leading receiver parameter.</td></tr>
        <tr><td><code>Class::new</code></td><td>Constructor's signature.</td></tr>
      </table>

      <p><strong>When bound vs unbound matters</strong></p>
      <p>Use bound references when you have a specific instance and want a fixed callback. Use unbound references when iterating over many instances — <code>list.stream().map(MRef::tag)</code> calls <code>tag</code> on each element. The same source text <code>MRef::tag</code> compiles to different bytecode depending on which shape the target type demands.</p>

      <p><strong>Why lines 12 and 14 both compile against the same <code>tag</code></strong></p>
      <p>This is <em>target-typing in action</em>: line 12's target is <code>Function&lt;Integer, String&gt;</code>, so the compiler looks for a one-arg form — finds the bound form. Line 14's target is <code>BiFunction&lt;MRef, Integer, String&gt;</code>, so the compiler looks for a two-arg form — finds the unbound form. Same reference source; different resolutions from different targets.</p>
      <p>See <a href="../lectures/lecture.html?n=15">Chapter 15 — Lambda Expressions</a>.</p>`,
  },

  /* ---------------- Q4b ---------------- */
  { n: "4b", marks: 5, topic: "Anonymous class + effectively-final capture",
    questionHtml: `
      <p>Check the following Java program carefully. Does it compile cleanly? If so, write the output. If not, identify which statements force a compile error and why.</p>
<pre><code>01. interface Tick { void fire(); }
02. public class Cap {
03.     public static void main(String[] args) {
04.         int base = 10;
05.         String label = "x";
06.         Tick t1 = new Tick() {
07.             public void fire() { System.out.println(label + base); }
08.         };
09.         Tick t2 = () -&gt; System.out.println(label + (base + 1));
10.         t1.fire();
11.         t2.fire();
12.         // base = 20;   // if uncommented, both t1 and t2 fail to compile
13.     }
14. }</code></pre>`,
    solutionHtml: `
      <p><strong>Output:</strong></p>
      <div class="pyq-output">x10
x11</div>
      <p>The program compiles as written. Line 12 is commented out; if it were enabled, both <code>t1</code> and <code>t2</code> would fail to compile because <code>base</code> would no longer be <em>effectively final</em>.</p>`,
    explanationHtml: `
      <p><strong>Effectively final — definition</strong></p>
      <p>A local variable is <em>effectively final</em> if its value is never reassigned after initialization. You don't have to write the <code>final</code> keyword — the compiler infers it from usage. The rule exists because both anonymous classes and lambdas capture <em>values</em>, not references to local slots.</p>

      <ul>
        <li><strong>Line 4:</strong> <code>int base = 10;</code> — never reassigned. Effectively final.</li>
        <li><strong>Line 5:</strong> <code>String label = "x";</code> — never reassigned. Effectively final.</li>
        <li><strong>Lines 7 &amp; 9:</strong> capture both. Legal.</li>
        <li><strong>Line 12 (if enabled):</strong> <code>base = 20;</code> reassigns. <code>base</code> is no longer effectively final. Both capture sites retroactively become compile errors: <em>"local variables referenced from an inner class/lambda must be final or effectively final"</em>.</li>
      </ul>

      <p><strong>Why this restriction exists</strong></p>
      <p>When a lambda or anonymous class captures a local, the captured value is <em>copied</em> into the function object at the point of capture. The stack frame containing the original local may be long gone by the time the lambda runs (e.g., after a method return). Two copies could diverge — the original caller's <code>base</code> could change after capture, but the lambda's internal <code>base</code> couldn't reach back to update. Rather than expose this surprising split-state behavior, Java forbids post-capture reassignment.</p>
      <p>Closures in JavaScript and Python <em>do</em> capture-by-reference — which leads to classic bugs like <code>for (var i = 0; i &lt; 3; i++) setTimeout(() =&gt; console.log(i));</code> printing <code>3 3 3</code> instead of <code>0 1 2</code>. Java's "effectively final" restriction sidesteps this by eliminating the case.</p>

      <p><strong>Instance fields are NOT restricted</strong></p>
      <p>If <code>base</code> were a field of <code>Cap</code> (not a local), the lambda could reference it freely — and it could be reassigned outside the lambda too. Instance and static fields are accessed through the <code>this</code>/class reference, not captured as values. So the pattern:</p>
      <pre><code>class Counter {
    int n = 0;
    Runnable inc = () -&gt; n++;   // legal, mutates the field
}</code></pre>
      <p>is perfectly valid. The effectively-final rule applies only to <em>local variables and method parameters</em>.</p>

      <p><strong>Anonymous-class vs lambda semantics — three differences</strong></p>
      <ol>
        <li><strong><code>this</code> reference.</strong> Inside an anonymous class, <code>this</code> refers to the anonymous instance. Inside a lambda, <code>this</code> refers to the <em>enclosing</em> class/method context — lambdas are not "new scopes" in that sense.</li>
        <li><strong>Target type.</strong> An anonymous class can implement any interface (including ones with multiple abstract methods or abstract-class extension). A lambda can only target a <em>functional</em> interface (exactly one abstract method).</li>
        <li><strong>Compiled form.</strong> Anonymous classes compile to named inner classes on disk (<code>Cap$1.class</code>). Lambdas compile to <code>invokedynamic</code> with <code>LambdaMetafactory</code> — smaller runtime footprint, lazy instantiation.</li>
      </ol>
      <p>See <a href="../lectures/lecture.html?n=15">Chapter 15 — Lambda Expressions</a> and <a href="../lectures/lecture.html?n=7">Chapter 7 — Methods and Classes</a>.</p>`,
  },

  /* ---------------- Q5a ---------------- */
  { n: "5a", marks: 5, topic: "Parameter annotations + reflection",
    questionHtml: `
      <p>Consider the following class <strong>ParamInspect</strong>, and its main method.</p>
<pre><code>01. class ParamInspect {
02.     public static void main(String[] args) throws Exception {
03.         java.lang.reflect.Parameter[] ps =
04.             Worker.class.getMethod("run", String.class, int.class).getParameters();
05.         for (java.lang.reflect.Parameter p : ps) {
06.             for (java.lang.annotation.Annotation a : p.getAnnotations())
07.                 System.out.println(p.getName() + ": " + a);
08.         }
09.     }
10. }
11. class Worker {
12.     public static void run(@NotNull String name, @Min(1) int tries) { }
13. }</code></pre>
      <p>Write the annotations <strong>NotNull</strong> and <strong>Min</strong> such that running <code>ParamInspect</code> with <code>javac -parameters</code> gives this exact output:</p>
      <div class="pyq-output">name: @NotNull()
tries: @Min(value=1)</div>`,
    solutionHtml: `
<pre><code>import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.PARAMETER)
@interface NotNull { }

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.PARAMETER)
@interface Min { int value(); }</code></pre>`,
    explanationHtml: `
      <p><strong>Four must-have elements</strong></p>
      <ol>
        <li><strong><code>@Retention(RUNTIME)</code> on both.</strong> Reflection can only see RUNTIME-retained annotations. The default is <code>CLASS</code> which is stripped before reflection sees them.</li>
        <li><strong><code>@Target(ElementType.PARAMETER)</code> on both.</strong> Not strictly required for compilation (absence allows annotations on any target), but the problem spec implies parameter-only usage. Declaring it documents intent and catches misuse.</li>
        <li><strong><code>NotNull</code> has no elements.</strong> The expected output <code>@NotNull()</code> shows empty parentheses. If <code>NotNull</code> had elements, they would appear inside. Marker annotations print as <code>@Name()</code>.</li>
        <li><strong><code>Min</code> has exactly one element named <code>value</code>.</strong> The output <code>@Min(value=1)</code> matches the <code>name=value</code> format that <code>Annotation.toString()</code> uses. Any other element name would produce different text (e.g. <code>@Min(n=1)</code> if you named it <code>n</code>).</li>
      </ol>

      <p><strong>Why the <code>-parameters</code> compiler flag is needed</strong></p>
      <p>By default, <code>javac</code> does not write parameter names into the class file — method signatures preserve types but not names. <code>p.getName()</code> then returns synthetic names like <code>arg0</code>, <code>arg1</code>. To get <code>name</code> and <code>tries</code>, compile with <code>javac -parameters</code>, which adds a <code>MethodParameters</code> attribute. For Maven, set <code>&lt;parameters&gt;true&lt;/parameters&gt;</code> in the compiler plugin.</p>

      <p><strong>The short-form "value" rule</strong></p>
      <p>When an annotation has a single element named <code>value</code>, you can omit the name at the usage site: <code>@Min(1)</code> is shorthand for <code>@Min(value = 1)</code>. Both produce the same bytecode; the <code>toString()</code> always prints the long form. Any element with a different name must always be written out: <code>@Min(low = 1)</code>.</p>

      <p><strong>Target kinds — quick reference</strong></p>
      <ul>
        <li><code>TYPE</code> — class/interface/enum declarations.</li>
        <li><code>FIELD</code> — instance/static field declarations.</li>
        <li><code>METHOD</code> — method declarations.</li>
        <li><code>PARAMETER</code> — method/constructor parameters.</li>
        <li><code>CONSTRUCTOR</code> — constructor declarations.</li>
        <li><code>LOCAL_VARIABLE</code> — local variable declarations.</li>
        <li><code>ANNOTATION_TYPE</code> — other annotation declarations (meta-annotations).</li>
        <li><code>PACKAGE</code> — <code>package-info.java</code>.</li>
        <li><code>TYPE_PARAMETER</code>, <code>TYPE_USE</code> (Java 8+) — generic-type positions and arbitrary type-use slots (e.g. <code>List&lt;@NotNull String&gt;</code>).</li>
      </ul>

      <p><strong>Common mistake: omitting default values for elements</strong></p>
      <p>Annotation elements without defaults must be specified at every usage site. <code>@Min</code> has no default → every <code>@Min(...)</code> must supply a value. To allow bare <code>@Min</code>, add <code>default</code>: <code>int value() default 0;</code>. Then <code>@Min</code> (no parens) is legal and means <code>@Min(value = 0)</code>.</p>
      <p>See <a href="../lectures/lecture.html?n=12">Chapter 12 — Enumerations, Autoboxing, and Annotations</a>.</p>`,
  },

  /* ---------------- Q5b ---------------- */
  { n: "5b", marks: 5, topic: "Numeric promotion + compound assignment cast",
    questionHtml: `
      <p>Find all compile errors in the following program, then rewrite the offending lines to make it compile, <em>preserving the numeric semantics wherever possible</em>. For each corrected line, briefly note why the original failed.</p>
<pre><code>01. class NumX {
02.     public static void main(String[] args) {
03.         byte  b1 = 10;
04.         byte  b2 = b1 + 1;
05.         byte  b3 = b1; b3 += 1;
06.         char  c1 = 'a';
07.         int   i1 = c1 + 1;
08.         char  c2 = c1 + 1;
09.         short s1 = 300;
10.         short s2 = s1 + s1;
11.         short s3 = s1; s3 += s1;
12.         float f1 = 1.5;
13.         long  L1 = 3_000_000_000;
14.         System.out.println(b3 + "," + i1 + "," + s3);
15.     }
16. }</code></pre>`,
    solutionHtml: `
      <p><strong>Five compile errors</strong> (lines 4, 8, 10, 12, 13).</p>
      <ul class="pyq-errors">
        <li><strong>Line 4:</strong> <code>b1 + 1</code> promotes to <code>int</code>; can't assign <code>int</code> to <code>byte</code> without a cast.<br/>Fix: <code>byte b2 = (byte)(b1 + 1);</code></li>
        <li><strong>Line 8:</strong> <code>c1 + 1</code> is <code>int</code>; can't assign to <code>char</code>.<br/>Fix: <code>char c2 = (char)(c1 + 1);</code></li>
        <li><strong>Line 10:</strong> <code>s1 + s1</code> is <code>int</code>; can't assign to <code>short</code>.<br/>Fix: <code>short s2 = (short)(s1 + s1);</code></li>
        <li><strong>Line 12:</strong> <code>1.5</code> is a <code>double</code> literal; can't assign to <code>float</code> without a cast or suffix.<br/>Fix: <code>float f1 = 1.5f;</code> &nbsp;(or <code>float f1 = (float) 1.5;</code>)</li>
        <li><strong>Line 13:</strong> <code>3_000_000_000</code> is an <code>int</code> literal by default and exceeds <code>Integer.MAX_VALUE</code> (≈ 2.147 billion).<br/>Fix: <code>long L1 = 3_000_000_000L;</code></li>
      </ul>
      <p>After all fixes, the program compiles and prints:</p>
      <div class="pyq-output">11,98,600</div>`,
    explanationHtml: `
      <p><strong>Rule 1: Binary numeric promotion</strong></p>
      <p>For any binary arithmetic operator (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code>, <code>&amp;</code>, <code>|</code>, <code>^</code>, <code>&lt;&lt;</code> for left operand):</p>
      <ul>
        <li>If either operand is <code>double</code>, the other widens to <code>double</code>.</li>
        <li>Otherwise, if either is <code>float</code>, the other widens to <code>float</code>.</li>
        <li>Otherwise, if either is <code>long</code>, the other widens to <code>long</code>.</li>
        <li>Otherwise, <em>both operands widen to <code>int</code></em> — even if they were originally <code>byte</code>/<code>short</code>/<code>char</code>.</li>
      </ul>
      <p>That last rule bites hard: <code>byte + byte</code>, <code>short + short</code>, <code>char + 1</code> all produce <code>int</code>. Assigning the result back to the smaller type needs an explicit cast (lines 4, 8, 10).</p>

      <p><strong>Rule 2: Compound assignment has an implicit cast</strong></p>
      <p>This is the <em>savior</em> for lines 5 and 11. <code>x op= y</code> is defined (JLS §15.26.2) as <em>effectively</em> <code>x = (type-of-x) (x op y)</code>. The cast to the left-hand-side type is inserted automatically.</p>
      <ul>
        <li><strong>Line 5:</strong> <code>b3 += 1</code> is really <code>b3 = (byte)(b3 + 1)</code>. Compiles. Runs. <code>b3</code> becomes 11.</li>
        <li><strong>Line 11:</strong> <code>s3 += s1</code> is really <code>s3 = (short)(s3 + s1)</code>. Compiles. <code>s3</code> becomes 600.</li>
      </ul>
      <p>This <em>does</em> mean compound assignment can silently truncate — <code>byte b = 127; b += 1;</code> wraps to <code>-128</code> without error.</p>

      <p><strong>Rule 3: Literal types</strong></p>
      <ul>
        <li>Integer literals are <code>int</code> unless suffixed <code>L</code>/<code>l</code> → <code>long</code>.</li>
        <li>Floating-point literals are <code>double</code> unless suffixed <code>f</code>/<code>F</code> → <code>float</code>, or <code>d</code>/<code>D</code> → <code>double</code> (explicit).</li>
        <li>Integer literals may be assigned to narrower types (<code>byte</code>, <code>short</code>, <code>char</code>) <em>if the value fits at compile time</em>. <code>byte b = 10;</code> works (line 3); <code>byte b = 200;</code> fails.</li>
        <li>This "fits at compile time" only applies to <em>literal</em> values, not computed expressions. <code>byte b = 5 + 5;</code> works (constant folding → 10, fits). <code>byte b = b1 + b1;</code> fails even if both <code>b1</code>s are small — the compiler can't prove the result fits.</li>
      </ul>

      <p><strong>Rule 4: Overflow-checking literal bounds</strong></p>
      <p><code>3_000_000_000</code> is over <code>Integer.MAX_VALUE</code> (2 147 483 647). The compiler rejects the literal itself, before any assignment happens. Adding the <code>L</code> suffix makes it a <code>long</code> literal, within <code>long</code>'s range (<code>2<sup>63</sup> - 1</code> ≈ 9.2 × 10<sup>18</sup>).</p>

      <p><strong>Summary of the post-fix trace</strong></p>
      <ul>
        <li><code>b3 += 1</code>: <code>byte 10 → 11</code>.</li>
        <li><code>i1 = c1 + 1</code>: <code>'a'</code> = 97, + 1 = <code>98</code>. <code>int 98</code>.</li>
        <li><code>s3 += s1</code>: <code>short 300 + short 300 → short 600</code>.</li>
        <li>Final println: <code>11,98,600</code>.</li>
      </ul>
      <p>See <a href="../lectures/lecture.html?n=4">Chapter 4 — Operators</a> and <a href="../lectures/lecture.html?n=3">Chapter 3 — Data Types</a>.</p>`,
  },

  /* ---------------- Q6 ---------------- */
  { n: "6", marks: 10, topic: "Write generic class Stack<T>",
    questionHtml: `
<pre><code>01. class Stack&lt;T&gt; {   /* to be written */   }
02. class App6 {   static int line = 0;
03.     static void p(String m) { System.out.println(line++ + ": " + m); }
04.     public static void main(String[] args) {
05.         Stack&lt;Integer&gt; s = new Stack&lt;&gt;(4);
06.         p("empty? " + s.isEmpty());
07.         s.push(10); s.push(20); s.push(30);
08.         p("size = " + s.size());
09.         p("peek = " + s.peek());
10.         p("pop  = " + s.pop());
11.         p("pop  = " + s.pop());
12.         p("size = " + s.size());
13.         p("empty? " + s.isEmpty());
14.         try { s.pop(); s.pop(); }
15.         catch (RuntimeException e) { p("err: " + e.getMessage()); }
16.     }
17. }</code></pre>
      <p>Write the generic class <strong>Stack&lt;T&gt;</strong> (a bounded, array-backed LIFO stack with capacity set by the constructor; private fields only) so that <code>App6</code> produces exactly this output:</p>
      <div class="pyq-output">0: empty? true
1: size = 3
2: peek = 30
3: pop  = 30
4: pop  = 20
5: size = 1
6: empty? false
7: err: stack underflow</div>`,
    solutionHtml: `
<pre><code>class Stack&lt;T&gt; {
    private Object[] data;
    private int      top;      // index of next free slot

    public Stack(int capacity) {
        this.data = new Object[capacity];
        this.top  = 0;
    }

    public void push(T value) {
        if (top == data.length)
            throw new RuntimeException("stack overflow");
        data[top++] = value;
    }

    @SuppressWarnings("unchecked")
    public T pop() {
        if (top == 0)
            throw new RuntimeException("stack underflow");
        T val = (T) data[--top];
        data[top] = null;              // release reference
        return val;
    }

    @SuppressWarnings("unchecked")
    public T peek() {
        if (top == 0)
            throw new RuntimeException("stack underflow");
        return (T) data[top - 1];
    }

    public int     size()    { return top; }
    public boolean isEmpty() { return top == 0; }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Why the backing array is <code>Object[]</code>, not <code>T[]</code></strong></p>
      <p>Java generics are erased. At runtime <code>T</code> is gone — the JVM sees only <code>Object</code>. You cannot write <code>new T[size]</code>: the compiler rejects it because the array's component type must be known at runtime (to enforce <code>ArrayStoreException</code>). <code>new Object[size]</code> is the standard workaround. The <code>(T)</code> cast in <code>pop</code> and <code>peek</code> is an <em>unchecked cast</em> — it cannot actually fail at the cast itself (at runtime <code>T</code> is <code>Object</code>), but it can fail later if the caller misuses. The <code>@SuppressWarnings("unchecked")</code> silences the compiler warning you'd otherwise get.</p>

      <p><strong>Why <code>data[top] = null</code> on pop</strong></p>
      <p>Without this line, the popped reference stays in the array — the GC cannot reclaim the referenced object even though logically it has left the stack. This is a classic "memory leak from a pool" bug documented in Effective Java Item 7. Setting the slot to <code>null</code> breaks the reference so garbage collection can proceed.</p>

      <p><strong>Trace verification</strong></p>
      <ol>
        <li>Line 5: <code>new Stack&lt;&gt;(4)</code> — capacity 4, top = 0.</li>
        <li>Line 6: <code>isEmpty()</code> = true → <em>0: empty? true</em>.</li>
        <li>Line 7: push 10, 20, 30 → data = [10, 20, 30, _], top = 3.</li>
        <li>Line 8: <code>size()</code> = 3 → <em>1: size = 3</em>.</li>
        <li>Line 9: <code>peek()</code> returns data[2] = 30 → <em>2: peek = 30</em>.</li>
        <li>Line 10: <code>pop()</code> returns 30, top = 2 → <em>3: pop = 30</em>.</li>
        <li>Line 11: <code>pop()</code> returns 20, top = 1 → <em>4: pop = 20</em>.</li>
        <li>Line 12: <code>size()</code> = 1 → <em>5: size = 1</em>.</li>
        <li>Line 13: <code>isEmpty()</code> = false → <em>6: empty? false</em>.</li>
        <li>Line 14: <code>s.pop()</code> returns 10, top = 0. Next <code>s.pop()</code> — top is 0, throws "stack underflow". Caught → <em>7: err: stack underflow</em>.</li>
      </ol>

      <p><strong>Three generics facts this problem probes</strong></p>
      <ul>
        <li><strong>Type erasure.</strong> <code>Stack&lt;Integer&gt;</code> and <code>Stack&lt;String&gt;</code> are the same raw <code>Stack</code> class at runtime. You cannot do <code>s instanceof Stack&lt;Integer&gt;</code> — only <code>s instanceof Stack</code> or (Java 16+) <code>s instanceof Stack&lt;?&gt;</code>.</li>
        <li><strong>Diamond operator.</strong> <code>new Stack&lt;&gt;(4)</code> infers <code>Integer</code> from the declared type <code>Stack&lt;Integer&gt;</code> on the left. Valid since Java 7.</li>
        <li><strong>Autoboxing at the API boundary.</strong> <code>s.push(10)</code> autoboxes the <code>int</code> to <code>Integer</code>. <code>s.pop()</code> returns <code>Integer</code>; printed via string concat.</li>
      </ul>

      <p><strong>One common mistake: making the backing array <code>T[]</code> via cast</strong></p>
      <pre><code>this.data = (T[]) new Object[capacity];   // works but creates a <em>silent</em> lie</code></pre>
      <p>It compiles with an unchecked-cast warning and runs identically. The risk is if you ever <em>expose</em> <code>data</code> via a method returning <code>T[]</code>: at runtime the caller gets an <code>Object[]</code>, and any <code>String[] arr = stack.toArray()</code> will hit <code>ClassCastException</code> on use. Best to keep the field <code>Object[]</code> and only expose <code>T</code> values one at a time.</p>
      <p>See <a href="../lectures/lecture.html?n=14">Chapter 14 — Generics</a>.</p>`,
  },

  /* ---------------- Q6 OR ---------------- */
  { n: "6-OR", marks: 10, topic: "Write synchronized Counter + two-thread increment (OR alternative)",
    questionHtml: `
      <p>Consider the following class <strong>App6OR</strong>, which launches two threads that each increment a shared counter 1000 times. You cannot change the App6OR class.</p>
<pre><code>01. class Counter {   /* to be written */   }
02. class App6OR {
03.     public static void main(String[] args) throws InterruptedException {
04.         Counter c = new Counter();
05.         Runnable bump = () -&gt; { for (int i = 0; i &lt; 1000; i++) c.inc(); };
06.         Thread t1 = new Thread(bump);
07.         Thread t2 = new Thread(bump);
08.         t1.start(); t2.start();
09.         t1.join();  t2.join();
10.         System.out.println("count = " + c.get());
11.     }
12. }</code></pre>
      <p>Write the class <strong>Counter</strong> so that running <code>App6OR</code> always (not just sometimes) produces:</p>
      <div class="pyq-output">count = 2000</div>`,
    solutionHtml: `
<pre><code>class Counter {
    private int n = 0;

    public synchronized void inc() { n++; }
    public synchronized int  get() { return n; }
}</code></pre>
      <p>Equivalent alternative using an explicit lock object:</p>
<pre><code>class Counter {
    private int n = 0;
    private final Object lock = new Object();

    public void inc() { synchronized (lock) { n++; } }
    public int  get() { synchronized (lock) { return n; } }
}</code></pre>`,
    explanationHtml: `
      <p><strong>Why the naïve <code>n++</code> fails</strong></p>
      <p><code>n++</code> looks atomic but is three bytecode operations: <em>read n</em>, <em>add 1</em>, <em>write n</em>. Two threads interleaving these can lose updates:</p>
      <pre><code>T1 reads n  (= 0)
T2 reads n  (= 0)
T1 writes 1
T2 writes 1       ← should have been 2</code></pre>
      <p>Over 2000 total increments, a handful will be lost. Typical unsynchronized output hovers around <em>1800–1999</em> — close to but less than 2000, with the exact shortfall varying each run.</p>

      <p><strong>What <code>synchronized</code> provides</strong></p>
      <ol>
        <li><strong>Mutual exclusion.</strong> Only one thread at a time can hold the intrinsic lock (monitor) of a given object. Two threads calling <code>c.inc()</code> cannot run simultaneously.</li>
        <li><strong>Happens-before semantics.</strong> On monitor exit, all writes become visible to any thread that next enters the same monitor. Without this, <code>t2</code> might observe stale cached values of <code>n</code> from <code>t1</code>'s CPU core.</li>
        <li><strong>Reentrance.</strong> A thread that already holds the lock can re-enter the same synchronized block recursively without deadlocking itself.</li>
      </ol>

      <p><strong>Why <code>get()</code> also needs synchronization</strong></p>
      <p>Even if <code>inc()</code> is synchronized, a plain <code>get()</code> can return a stale value because of CPU caching: <code>t2</code>'s reads of <code>n</code> could come from its own core's cache, missing <code>t1</code>'s latest write. Synchronizing <code>get()</code> on the same monitor establishes the happens-before edge that forces a fresh read. Alternative: declare <code>n</code> as <code>volatile</code> — that gives visibility but NOT mutual exclusion, which alone isn't enough for <code>n++</code>.</p>

      <p><strong>Three alternatives and when to use each</strong></p>
      <table>
        <tr><th>Approach</th><th>Best for</th></tr>
        <tr><td><code>synchronized</code> methods</td><td>Simple cases, teaching, when the whole object is conceptually a lock.</td></tr>
        <tr><td><code>synchronized (lock)</code> block</td><td>Fine-grained locking, multiple locks per object, separating public API from lock.</td></tr>
        <tr><td><code>AtomicInteger</code></td><td>Single counters. Hardware CAS, no locking overhead. <code>a.incrementAndGet()</code> returns the new value.</td></tr>
        <tr><td><code>ReentrantLock</code></td><td>When you need <code>tryLock</code>, fairness, condition variables, or interruptible waits.</td></tr>
        <tr><td><code>LongAdder</code></td><td>High contention, sum-only semantics. Thread-local buckets summed on read.</td></tr>
      </table>

      <p><strong>Synchronized on what, exactly?</strong></p>
      <ul>
        <li><strong>Instance method</strong>: locks <code>this</code>.</li>
        <li><strong>Static method</strong>: locks the <code>Class</code> object (<code>Counter.class</code>).</li>
        <li><strong>Block <code>synchronized (obj)</code></strong>: locks <code>obj</code>'s monitor — whatever <code>obj</code> is. Dedicated private lock objects (not <code>this</code>) are a best practice because an external caller cannot acquire your lock accidentally.</li>
      </ul>

      <p><strong>Why this code is guaranteed — not just usually — correct</strong></p>
      <p>The Java Memory Model (JMM) specifies that <code>synchronized</code> pairs establish program-order guarantees. For this specific program: every <code>inc()</code> executes atomically with respect to every other <code>inc()</code> and every <code>get()</code>. Over 2000 increments, the final value is deterministically 2000. This is the minimum bar for "correct concurrent code" — most real programs want more (throughput, fairness, ordering), but correctness comes first.</p>
      <p>See <a href="../lectures/lecture.html?n=11">Chapter 11 — Multithreaded Programming</a>.</p>`,
  },

  ],
};

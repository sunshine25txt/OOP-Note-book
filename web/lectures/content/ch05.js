/* =============================================================
   Chapter 5 — Control Statements
   Source: L05_CH05 slides + Schildt Ch.5.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[5] = {
  n: 5,
  title: "Control Statements",
  subtitle: "Chapter 5 · Lecture 05",
  pdfPath: "../assets/pdfs/L05_CH05_Control_Statements.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Name the three <b>categories</b> of control statements: <b>selection</b>, <b>iteration</b>, <b>jump</b>.",
    "Write an <code>if</code>/<code>else</code> statement and explain the <b>dangling else</b> rule for <b>nested ifs</b>.",
    "Build an <b>if-else-if ladder</b> and identify the role of the final <code>else</code> as a default.",
    "Write a traditional <code>switch</code>, list the <b>legal expression types</b>, and explain why each case value must be a <b>unique constant</b>.",
    "Explain what happens when you <b>omit <code>break</code></b> inside a <code>switch</code> (fall-through).",
    "Contrast <code>switch</code> vs <code>if</code>: equality-only vs any boolean, and efficiency.",
    "Write a <code>while</code>, a <code>do-while</code>, and explain why <code>do-while</code> runs the body <b>at least once</b>.",
    "Write a traditional <code>for</code> loop — name the <b>three parts</b> and the order they execute on the first and subsequent iterations.",
    "Use the <b>comma</b> in a <code>for</code> loop to drive two control variables; recognise that parts of the <code>for</code> can be <b>empty</b>.",
    "Write a <b>for-each</b> (enhanced <code>for</code>) loop and explain why it is <b>read-only</b> with respect to the backing collection.",
    "Iterate over a <b>multidimensional</b> array with nested for-each loops (N-dim array → N−1-dim element type).",
    "Use <b>local variable type inference</b> (<code>var</code>) inside <code>for</code> and for-each loops.",
    "Apply <code>break</code> to exit a loop, exit a <code>switch</code>, and as a <b>labeled <code>break</code></b> to jump out of nested blocks.",
    "Apply <code>continue</code> (labeled and unlabeled) to skip to the <b>next iteration</b>; explain where control lands in <code>while</code>/<code>do-while</code> vs <code>for</code>.",
    "Use <code>return</code> to transfer control back to the caller of a method.",
  ],

  /* ---------- 2. Pre-quiz (empty per scope) ---------- */
  preQuiz: [],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "overview",
      title: "Three Categories of Control Statements",
      body: `
        <p>Control statements change the <b>flow of execution</b> based on program state. Java groups them into three categories:</p>
        <ul>
          <li><b>Selection</b> — choose different paths of execution (<code>if</code>, <code>switch</code>).</li>
          <li><b>Iteration</b> — repeat one or more statements, forming <b>loops</b> (<code>while</code>, <code>do-while</code>, <code>for</code>).</li>
          <li><b>Jump</b> — transfer control in a nonlinear fashion (<code>break</code>, <code>continue</code>, <code>return</code>).</li>
        </ul>
      `,
      why: "Exact 3-category split is a frequent opening short-answer — learn the names and which statements belong in each.",
    },

    {
      id: "if",
      title: "The <code>if</code> Statement",
      body: `
        <p>Java's <b>conditional branch</b>. Routes execution through <b>two paths</b>. General form:</p>
        <pre><code>if (condition) statement1;
else statement2;</code></pre>
        <ul>
          <li>Each <i>statement</i> can be a single statement or a <b>block</b> in curly braces.</li>
          <li>The <b>condition</b> must be an expression of type <code>boolean</code> — Java does not auto-convert <code>int</code> (unlike C).</li>
          <li>The <code>else</code> clause is <b>optional</b>.</li>
        </ul>
      `,
      why: "Two things examiners love: 'condition must be boolean' and 'else is optional'. Lock them in.",
    },

    {
      id: "nested-if",
      title: "Nested <code>if</code> and the Dangling <code>else</code>",
      body: `
        <p>A <b>nested if</b> is an <code>if</code> that is the target of another <code>if</code> or <code>else</code>. The critical rule:</p>
        <blockquote>
          An <code>else</code> always refers to the <b>nearest <code>if</code></b> within the <b>same block</b> that is <b>not already associated with an <code>else</code></b>.
        </blockquote>
        <pre><code>if (i == 10) {
    if (j &lt; 20) a = b;
    if (k &gt; 100) c = d;   // this if is
    else a = c;            //   associated with this else
}
else a = d;                // this else refers to if(i == 10)</code></pre>
        <p>Without braces, the same rule applies — each <code>else</code> pairs with the nearest unmatched <code>if</code>:</p>
        <pre><code>if (i == 10)
    if (j &lt; 20)
        if (k &gt; 100) c = d;
        else a = c;            // pairs with if(k &gt; 100)
    else a = d;                // pairs with if(j &lt; 20)   [VERIFY]</code></pre>
        <p>Writing <code>else</code> when there is no unmatched <code>if</code> in scope is a <b>compile error</b> ('else without if').</p>
      `,
      why: "Dangling-else questions are a recurring exam staple. Read top-down; match each <code>else</code> to the closest unmatched <code>if</code> in the same block.",
    },

    {
      id: "if-else-if-ladder",
      title: "The <code>if-else-if</code> Ladder",
      body: `
        <p>A sequence of nested <code>if</code>s chained through <code>else if</code>:</p>
        <pre><code>if (condition) statement;
else if (condition) statement;
else if (condition) statement;
...
else statement;   // default branch</code></pre>
        <ul>
          <li><code>if</code> conditions are evaluated <b>top-down</b>.</li>
          <li>As soon as one condition is <code>true</code>, its statement runs and the <b>rest of the ladder is skipped</b>.</li>
          <li>If none matches, the final <code>else</code> (if present) executes as the <b>default</b>.</li>
        </ul>
      `,
      why: "Write ladders in the order most-specific → least-specific; the first <code>true</code> wins.",
    },

    {
      id: "switch",
      title: "The Traditional <code>switch</code>",
      body: `
        <p>Java's <b>multiway branch</b>. Often cleaner than a long <code>if-else-if</code> ladder when you are testing one value for equality against several constants.</p>
        <pre><code>switch (expression) {
    case value1:
        // statement sequence
        break;
    case value2:
        // statement sequence
        break;
    ...
    case valueN:
        // statement sequence
        break;
    default:
        // default statement sequence
}</code></pre>

        <h5>Legal types for <code>expression</code></h5>
        <ul>
          <li>Pre-JDK 7: <code>byte</code>, <code>short</code>, <code>int</code>, <code>char</code>, or an <b>enumeration</b>.</li>
          <li>JDK 7+: <b><code>String</code></b> is also allowed.</li>
          <li>JDK 14+ adds enhanced switch with pattern/expression forms (Ch.17). [VERIFY — in slide scope as 'beyond traditional form'.]</li>
        </ul>

        <h5>Rules for <code>case</code> values</h5>
        <ul>
          <li>Each value must be a <b>unique constant expression</b> (usually a literal).</li>
          <li><b>Duplicate case values are not allowed</b> inside the same switch.</li>
          <li>The type of each value must be <b>compatible</b> with the switch expression.</li>
        </ul>

        <h5>Matching and <code>default</code></h5>
        <ul>
          <li>Expression value is compared to each case; first match runs the code that follows.</li>
          <li>If no case matches, <code>default</code> runs — if present. <code>default</code> is <b>optional</b>; with no match and no default, <b>no action</b> is taken.</li>
        </ul>

        <h5>The <code>break</code> inside a switch</h5>
        <ul>
          <li><code>break</code> terminates the case's statement sequence — execution jumps to the first statement <i>after</i> the switch.</li>
          <li><code>break</code> is <b>optional</b>. Omit it and execution <b>falls through</b> into the next case.</li>
        </ul>
      `,
      why: "Most-asked slot of this chapter. Know: legal types, unique constants, fall-through on missing <code>break</code>, optional <code>default</code>.",
    },

    {
      id: "nested-switch",
      title: "Nested <code>switch</code> Statements",
      body: `
        <p>A <code>switch</code> may contain another <code>switch</code> as part of its case body. Because a switch defines its own block, <b>case constants in the inner switch do not conflict</b> with those in the outer switch — the same value may appear in both.</p>
        <pre><code>switch (count) {
    case 1:
        switch (target) {          // nested switch
            case 0:
                System.out.println("target is zero");
                break;
            case 1:                 // no conflict with outer case 1
                System.out.println("target is one");
                break;
        }
        break;
    case 2: // ...
}</code></pre>
      `,
      why: "'Can an inner and outer switch share a case value?' → yes. Each switch is its own scope.",
    },

    {
      id: "switch-summary",
      title: "Switch vs <code>if</code> — Key Differences",
      body: `
        <ul>
          <li><code>switch</code> tests <b>equality only</b> against case constants. <code>if</code> can evaluate <b>any boolean</b> expression (ranges, combinations, etc.).</li>
          <li>No two case constants in the same switch can have the <b>same value</b> (but inner/outer switches may share values).</li>
          <li>A <code>switch</code> is usually <b>more efficient</b> than an equivalent chain of nested <code>if</code>s.</li>
        </ul>
      `,
      why: "'Why pick switch over if?' — equality-only, constants, efficiency. Three-bullet answer.",
    },

    {
      id: "while",
      title: "The <code>while</code> Loop",
      body: `
        <p>Java's <b>most fundamental loop</b>. Repeats while its controlling expression is <code>true</code>:</p>
        <pre><code>while (condition) {
    // body of loop
}</code></pre>
        <ul>
          <li><b>Condition</b> is any <b>boolean</b> expression.</li>
          <li>Body runs <b>as long as</b> the condition is <code>true</code>. When it becomes <code>false</code>, control passes to the statement after the loop.</li>
          <li>Curly braces are optional for a <b>single-statement</b> body.</li>
          <li>The body can be <b>empty</b> — a lone semicolon is a valid (null) statement in Java.</li>
        </ul>

        <pre><code>class While {
    public static void main(String[] args) {
        int n = 10;
        while (n &gt; 0) {
            System.out.println("tick " + n);
            n--;
        }
    }
}
// Output: tick 10 ... tick 1</code></pre>

        <h5>Empty body trick</h5>
        <pre><code>int i = 100, j = 200;
while (++i &lt; --j);   // no body — finds midpoint
System.out.println("Midpoint is " + i);</code></pre>
      `,
      why: "'Body can be empty' and 'condition must be boolean' are classic short-answer bullets.",
    },

    {
      id: "do-while",
      title: "The <code>do-while</code> Loop",
      body: `
        <p>Tests the condition at the <b>bottom</b> of the loop, so the body <b>always runs at least once</b>:</p>
        <pre><code>do {
    // body of loop
} while (condition);</code></pre>
        <ul>
          <li>Each iteration: execute body, <i>then</i> evaluate the condition.</li>
          <li>If <code>true</code>, loop again; else terminate.</li>
          <li><b>Note the semicolon</b> after <code>while (condition)</code>.</li>
        </ul>
        <p>Classic use case: menu loops that must display at least once and re-prompt on invalid input.</p>
      `,
      why: "The 'runs at least once' guarantee is the one line that distinguishes <code>do-while</code> from <code>while</code> on every paper.",
    },

    {
      id: "for",
      title: "The Traditional <code>for</code> Loop",
      body: `
        <p>There are <b>two forms</b> of <code>for</code>: the traditional form (original Java) and the <b>for-each</b> (JDK 5+). Traditional form:</p>
        <pre><code>for (initialization; condition; iteration) {
    // body
}</code></pre>

        <h5>Execution order</h5>
        <ol>
          <li><b>initialization</b> — runs <b>once</b> at the very start; usually sets a loop control variable.</li>
          <li><b>condition</b> — a <b>boolean</b> expression; tested before each iteration. If <code>false</code>, loop terminates.</li>
          <li>body runs.</li>
          <li><b>iteration</b> — runs after each body pass; usually increments/decrements the loop variable.</li>
          <li>Go to step 2.</li>
        </ol>

        <h5>Declaring the loop variable inside the <code>for</code></h5>
        <pre><code>for (int n = 10; n &gt; 0; n--)
    System.out.println("tick " + n);</code></pre>
        <p>Scope of <code>n</code> is limited to the loop — often what you want.</p>
      `,
      why: "Memorize the five-step order — it explains every <code>for</code>-output trace question.",
    },

    {
      id: "for-comma",
      title: "Using the Comma in <code>for</code>",
      body: `
        <p>The initialization and iteration parts of a <code>for</code> can contain <b>multiple expressions separated by commas</b>. Useful when you need two loop variables moving together:</p>
        <pre><code>for (a = 1, b = 4; a &lt; b; a++, b--) {
    System.out.println("a = " + a);
    System.out.println("b = " + b);
}</code></pre>
        <p>The <b>condition</b>, however, is still a single boolean expression.</p>
      `,
      why: "Comma in the for header is a small but clean MCQ — it only goes in init and iteration, not in the condition.",
    },

    {
      id: "for-variations",
      title: "Some <code>for</code> Loop Variations",
      body: `
        <p>Each of the three parts can be almost anything — or nothing — giving flexible loops.</p>

        <h5>Boolean flag as the condition</h5>
        <pre><code>boolean done = false;
for (int i = 1; !done; i++) {
    // ...
    if (interrupted()) done = true;
}</code></pre>

        <h5>Empty parts</h5>
        <pre><code>int i = 0;
boolean done = false;
for ( ; !done; ) {               // init and iteration omitted
    System.out.println("i is " + i);
    if (i == 10) done = true;
    i++;
}</code></pre>

        <h5>Infinite loop</h5>
        <pre><code>for ( ; ; ) {
    // runs forever — no termination condition
}</code></pre>
      `,
      why: "'Which parts of <code>for</code> can be empty?' → all three. And <code>for(;;)</code> is Java's idiomatic infinite loop.",
    },

    {
      id: "for-each",
      title: "The For-Each (Enhanced <code>for</code>) Loop",
      body: `
        <p>A second form of <code>for</code>, added in JDK 5, designed to cycle through a collection (e.g., an array) from <b>start to finish, sequentially</b>. Also called the <b>enhanced for</b>.</p>
        <pre><code>for (type itr-var : collection) statement-block</code></pre>
        <ul>
          <li>Each iteration retrieves the <b>next element</b> into <code>itr-var</code>.</li>
          <li>Loop continues until all elements have been visited.</li>
          <li><code>type</code> must be the <b>same as or compatible with</b> the element type.</li>
        </ul>

        <pre><code>int[] nums = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };
int sum = 0;
for (int x : nums) sum += x;       // for-each form

// Equivalent traditional form
for (int i = 0; i &lt; 10; i++) sum += nums[i];</code></pre>

        <p><code>break</code> works inside a for-each and will stop iteration early — just like in the traditional form.</p>

        <h5>For-each is essentially read-only</h5>
        <p>Assigning to the iteration variable changes only that local variable, <b>not</b> the underlying collection:</p>
        <pre><code>int[] nums = { 1, 2, 3, 4, 5 };
for (int x : nums) {
    System.out.print(x + " ");
    x = x * 10;               // no effect on nums
}
// nums is still { 1, 2, 3, 4, 5 }</code></pre>
      `,
      why: "'For-each is read-only' is the most asked subtlety. If you need to mutate elements, use the indexed for.",
    },

    {
      id: "for-each-multi",
      title: "Iterating Over Multidimensional Arrays",
      body: `
        <p>In Java, multi-dim arrays are <b>arrays of arrays</b>: a 2-D array is an array of 1-D arrays. So a for-each over a 2-D array yields <b>rows</b>, not individual elements. You iterate rows with an outer for-each, and elements with an inner for-each.</p>

        <pre><code>int[][] nums = new int[3][5];
for (int i = 0; i &lt; 3; i++)
    for (int j = 0; j &lt; 5; j++)
        nums[i][j] = (i + 1) * (j + 1);

int sum = 0;
for (int[] x : nums) {          // x is a row (int[])
    for (int y : x) {           // y is an element
        sum += y;
    }
}</code></pre>

        <p>For a 3-D array, the outermost variable is <code>int[][]</code>, next <code>int[]</code>, innermost <code>int</code>.</p>

        <blockquote>
          <b>Rule:</b> when iterating over an N-dimensional array with for-each, the objects obtained are arrays of <b>N−1 dimensions</b>.
        </blockquote>
      `,
      why: "'What type is the iteration variable over an int[3][5]?' → <code>int[]</code> (a row). A favourite MCQ.",
    },

    {
      id: "applying-for-each",
      title: "Applying the Enhanced <code>for</code>",
      body: `
        <p>Classic 'search for a value' — loop, flag, early exit via <code>break</code>:</p>
        <pre><code>int val = 7;
boolean found = false;
for (int x : nums) {
    if (x == val) {
        found = true;
        break;            // stop as soon as we find it
    }
}</code></pre>
        <p>Pairs cleanly with the read-only nature of for-each — you're only reading to decide whether to stop.</p>
      `,
      why: "Textbook pattern: initialise flag, loop, <code>break</code> on hit. Recognise it in MCQs.",
    },

    {
      id: "var-in-for",
      title: "Local Variable Type Inference (<code>var</code>) in <code>for</code>",
      body: `
        <p>Since JDK 10, <code>var</code> lets you declare a local variable without naming its type — the compiler infers it from the initializer. Works in both <code>for</code> forms:</p>
        <pre><code>for (var x = 2.5; x &lt; 100.0; x = x * 2)
    System.out.print(x + " ");
// x inferred as double</code></pre>

        <pre><code>int[] nums = { 1, 2, 3, 4, 5, 6 };
for (var v : nums)
    System.out.print(v + " ");
// v inferred as int</code></pre>
        <p>The inferred type depends on the initializer (traditional <code>for</code>) or the collection element type (for-each).</p>
      `,
      why: "One-line JDK-10 feature. Easy 'which declaration is legal?' MCQ.",
    },

    {
      id: "nested-loops",
      title: "Nested Loops",
      body: `
        <p>Any loop can be the body of another loop. Classic triangle-print pattern:</p>
        <pre><code>for (int i = 0; i &lt; 10; i++) {
    for (int j = i; j &lt; 10; j++)
        System.out.print(".");
    System.out.println();
}</code></pre>
      `,
      why: "Expect nested-loop output traces — follow the outer index, then the inner range.",
    },

    {
      id: "jump-overview",
      title: "Jump Statements — Overview",
      body: `
        <p>Java has <b>three</b> jump statements:</p>
        <ul>
          <li><code>break</code> — exit a loop, exit a <code>switch</code>, or (labeled) exit an arbitrary block.</li>
          <li><code>continue</code> — skip to the next iteration of a loop.</li>
          <li><code>return</code> — return from a method to its caller.</li>
        </ul>
        <p>All three transfer control to another part of the program.</p>
      `,
      why: "'Name the three jump statements' is a free mark. Get it.",
    },

    {
      id: "break-uses",
      title: "The Three Uses of <code>break</code>",
      body: `
        <ol>
          <li>Terminate a statement sequence inside a <code>switch</code>.</li>
          <li>Exit a loop early.</li>
          <li>Act as a <b>'civilized' goto</b> — a <b>labeled break</b> that exits an arbitrary block.</li>
        </ol>
      `,
      why: "Listing all three uses — classic short-answer slot.",
    },

    {
      id: "break-loop",
      title: "Using <code>break</code> to Exit a Loop",
      body: `
        <p>Immediately terminates the loop — skipping the condition test and any remaining body code. Control resumes at the statement <i>after</i> the loop.</p>
        <pre><code>for (int i = 0; i &lt; 100; i++) {
    if (i == 10) break;            // exit early
    System.out.println("i: " + i);
}
System.out.println("Loop complete.");</code></pre>
        <ul>
          <li>Inside <b>nested loops</b>, an unlabeled <code>break</code> exits only the <b>innermost</b> enclosing loop.</li>
          <li>A loop may contain <b>more than one</b> <code>break</code>.</li>
          <li>A <code>break</code> inside a <code>switch</code> affects only that switch — not any loop enclosing the switch.</li>
        </ul>
      `,
      why: "'Break only exits the innermost loop' is the setup for labeled break below.",
    },

    {
      id: "labeled-break",
      title: "<code>break</code> as a Labeled Goto",
      body: `
        <p>The expanded form <code>break <i>label</i>;</code> exits the <b>labeled block</b>, not just the innermost loop or switch. The block need not be a loop — any block can be labeled.</p>

        <h5>How labels work</h5>
        <ul>
          <li>A <b>label</b> is any valid Java identifier followed by a colon, placed at the start of a block.</li>
          <li>The labeled block must <b>enclose</b> the <code>break</code>, though it need not be the immediately enclosing block.</li>
          <li>You <b>cannot</b> break to a label that does not enclose the <code>break</code> — that's a compile error.</li>
          <li>Control resumes at the statement <b>following</b> the labeled block.</li>
        </ul>

        <h5>Nested blocks</h5>
        <pre><code>first: {
    second: {
        third: {
            System.out.println("Before the break.");
            if (t) break second;               // jumps out of 'second'
            System.out.println("This won't execute");
        }
        System.out.println("This won't execute");
    }
    System.out.println("This is after second block.");
}</code></pre>

        <h5>Nested loops — exit them all at once</h5>
        <pre><code>outer: for (int i = 0; i &lt; 3; i++) {
    System.out.print("Pass " + i + ": ");
    for (int j = 0; j &lt; 100; j++) {
        if (j == 10) break outer;               // exit BOTH loops
        System.out.print(j + " ");
    }
    System.out.println("This will not print");
}
System.out.println("Loops complete.");</code></pre>

        <h5>Compile-error example</h5>
        <pre><code>one: for (int i = 0; i &lt; 3; i++) {
    System.out.print("Pass " + i + ": ");
}
for (int j = 0; j &lt; 100; j++) {
    if (j == 10) break one;   // WRONG — 'one' doesn't enclose this break
    System.out.print(j + " ");
}</code></pre>
      `,
      why: "Labeled break is the cleanest way to exit nested loops. Rule: label must <b>enclose</b> the break.",
    },

    {
      id: "continue",
      title: "Using <code>continue</code>",
      body: `
        <p>Forces an <b>early iteration</b>: stop the current pass, skip the rest of the body, and move on.</p>
        <ul>
          <li>In <code>while</code> and <code>do-while</code>: control goes directly back to the <b>conditional expression</b>.</li>
          <li>In <code>for</code>: control goes first to the <b>iteration</b> part, then to the condition.</li>
          <li>Any intermediate code in the loop body is <b>bypassed</b>.</li>
        </ul>

        <pre><code>for (int i = 0; i &lt; 10; i++) {
    System.out.print(i + " ");
    if (i % 2 == 0) continue;     // skip newline on even i
    System.out.println("");
}</code></pre>

        <h5>Labeled <code>continue</code></h5>
        <p>Like <code>break</code>, <code>continue</code> can take a label to name the enclosing loop to jump to the next iteration of:</p>
        <pre><code>outer: for (int i = 0; i &lt; 10; i++) {
    for (int j = 0; j &lt; 10; j++) {
        if (j &gt; i) {
            System.out.println();
            continue outer;         // next i, skip rest of inner
        }
        System.out.print(" " + (i * j));
    }
}
// Prints a lower-triangular multiplication table (0; 0 1; 0 2 4; ...)</code></pre>
      `,
      why: "'Where does control land after continue in a for vs while?' is the tricky MCQ — for loops still run the <i>iteration</i> part first.",
    },

    {
      id: "return",
      title: "The <code>return</code> Statement",
      body: `
        <p>Transfers control back to the <b>caller</b> of the current method. Classified as a jump statement.</p>
        <pre><code>class Return {
    public static void main(String[] args) {
        boolean t = true;
        System.out.println("Before the return.");
        if (t) return;                         // return to caller
        System.out.println("This won't execute.");
    }
}</code></pre>
        <ul>
          <li>In a <code>void</code> method, use <code>return;</code> with no value.</li>
          <li>In a value-returning method, use <code>return expression;</code> where <code>expression</code> is compatible with the declared return type. [VERIFY — slides cover only the <code>void</code> form.]</li>
        </ul>
      `,
      why: "Short and boring, but examiners still ask 'what category is <code>return</code>?' — jump.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-categories",
      title: "Control statement categories",
      headers: ["Category", "Purpose", "Statements"],
      rows: [
        ["Selection",  "Choose a path based on a condition",   "<code>if</code>, <code>switch</code>"],
        ["Iteration",  "Repeat one or more statements (loops)", "<code>while</code>, <code>do-while</code>, <code>for</code> (+ for-each)"],
        ["Jump",       "Transfer control non-linearly",         "<code>break</code>, <code>continue</code>, <code>return</code>"],
      ],
    },
    {
      id: "table-loops",
      title: "Loops compared",
      headers: ["Aspect", "<code>while</code>", "<code>do-while</code>", "<code>for</code> (traditional)", "for-each"],
      rows: [
        ["Condition tested", "Top (before body)", "Bottom (after body)", "Top (before body)", "Implicit (end of collection)"],
        ["Min body runs",    "0",                  "<b>1</b>",             "0",                  "0"],
        ["Header parts",     "1 (condition)",      "1 (condition)",        "3 (init; cond; iter)","type, var, collection"],
        ["Best for",         "Unknown count, condition-driven", "At-least-once (menus, prompts)", "Known count, index-driven", "Visiting every element of a collection"],
        ["Can mutate collection?", "n/a",           "n/a",                  "Yes (via index)",    "<b>No</b> — read-only"],
      ],
    },
    {
      id: "table-switch-vs-if",
      title: "<code>switch</code> vs <code>if</code>-else-if ladder",
      headers: ["Aspect", "<code>switch</code>", "<code>if-else-if</code>"],
      rows: [
        ["Test kind",        "Equality against constants only", "Any boolean expression"],
        ["Expression types", "<code>byte</code>, <code>short</code>, <code>int</code>, <code>char</code>, <code>String</code>, <code>enum</code>", "Anything producing <code>boolean</code>"],
        ["Case values",      "Unique constants only", "Conditions may overlap; first match wins"],
        ["Fall-through",     "Yes — if <code>break</code> omitted", "Never"],
        ["Default branch",   "<code>default:</code> (optional)", "Final <code>else</code>"],
        ["Efficiency",       "Usually faster",     "Slower for many branches"],
      ],
    },
    {
      id: "table-jump",
      title: "Jump statements",
      headers: ["Statement", "Effect", "Labeled form"],
      rows: [
        ["<code>break</code>",    "Exit innermost loop or switch; jumps to statement after it", "<code>break label;</code> — exit the labeled enclosing block"],
        ["<code>continue</code>", "Skip rest of current iteration and proceed to next",         "<code>continue label;</code> — next iteration of the labeled loop"],
        ["<code>return</code>",   "Return from current method to its caller",                   "—"],
      ],
    },
    {
      id: "table-continue-landing",
      title: "Where <code>continue</code> lands, by loop type",
      headers: ["Loop", "After <code>continue</code>, control goes to…"],
      rows: [
        ["<code>while</code>",    "The controlling <b>condition</b>"],
        ["<code>do-while</code>", "The controlling <b>condition</b> (at the bottom)"],
        ["<code>for</code>",      "The <b>iteration</b> expression, then the condition"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases ---------- */
  edgeCases: [
    {
      fact: "<code>if (flag)</code> where <code>flag</code> is an <code>int</code> is a compile error.",
      explain: "Java requires a <code>boolean</code> condition — no auto-convert from int (unlike C). Write <code>if (flag != 0)</code>.",
      link: "if",
    },
    {
      fact: "An <code>else</code> binds to the <b>nearest</b> unmatched <code>if</code> in the same block.",
      explain: "Not to the first one you <i>meant</i> to match. Use braces to make intent explicit and avoid dangling-else bugs.",
      link: "nested-if",
    },
    {
      fact: "Omitting <code>break</code> in a <code>switch</code> causes <b>fall-through</b>.",
      explain: "Execution continues into the next case's code regardless of whether its label matches. Sometimes used on purpose; often a bug.",
      link: "switch",
    },
    {
      fact: "<code>switch</code> on <code>long</code>, <code>float</code>, or <code>double</code> is illegal.",
      explain: "Legal types are <code>byte</code>, <code>short</code>, <code>int</code>, <code>char</code>, <code>String</code>, or an enum. No other primitives.",
      link: "switch",
    },
    {
      fact: "Inner and outer <code>switch</code> statements <b>may share case values</b>.",
      explain: "Each switch defines its own block/scope, so a <code>case 1:</code> in the inner doesn't collide with a <code>case 1:</code> in the outer.",
      link: "nested-switch",
    },
    {
      fact: "<code>do-while</code> requires a semicolon after the <code>while</code> clause.",
      explain: "<code>} while (cond);</code> — missing semicolon is a compile error. Unlike the top-tested <code>while</code>, whose <code>{ }</code> terminates the statement.",
      link: "do-while",
    },
    {
      fact: "An empty loop body is syntactically valid — it's a null statement.",
      explain: "<code>while (++i &lt; --j);</code> and <code>for (i=0; i&lt;n; i++);</code> both have no body. Easy to write by accident — a stray semicolon turns your loop into a no-op.",
      link: "while",
    },
    {
      fact: "Reassigning the for-each variable does NOT change the array.",
      explain: "<code>for (int x : nums) x = x * 10;</code> leaves <code>nums</code> untouched. The variable holds a copy of the element. Use an indexed <code>for</code> to mutate.",
      link: "for-each",
    },
    {
      fact: "For-each over an <code>int[3][5]</code> yields rows of type <code>int[]</code>, not individual ints.",
      explain: "Java's multi-dim arrays are arrays of arrays. N-dim array → each for-each iteration produces an (N−1)-dim object. Nest for-each loops to reach the leaves.",
      link: "for-each-multi",
    },
    {
      fact: "An unlabeled <code>break</code> only exits the <b>innermost</b> loop or switch.",
      explain: "To exit multiple nested loops at once, label the outer loop and use <code>break outerLabel;</code>.",
      link: "break-loop",
    },
    {
      fact: "A labeled <code>break</code> can only target an <b>enclosing</b> label.",
      explain: "<code>break label;</code> where <code>label:</code> is on a sibling (not enclosing) block is a compile error — 'undefined label'.",
      link: "labeled-break",
    },
    {
      fact: "In a <code>for</code>, <code>continue</code> runs the <b>iteration</b> part before the condition.",
      explain: "So <code>continue</code> inside <code>for (int i=0; i&lt;n; i++)</code> still increments <code>i</code>. In <code>while</code>/<code>do-while</code>, control goes straight to the condition — the loop variable is NOT auto-advanced.",
      link: "continue",
    },
    {
      fact: "<code>for ( ; ; ) { ... }</code> is Java's idiomatic infinite loop.",
      explain: "All three parts of a for header can be empty. With no condition, the loop never terminates on its own — exit via <code>break</code> or <code>return</code>.",
      link: "for-variations",
    },
    {
      fact: "<code>break</code> inside a <code>switch</code> does NOT affect any enclosing loop.",
      explain: "It only terminates the switch. To exit the outer loop from within a switch, use a labeled break on the loop.",
      link: "break-uses",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "<code>if (x = 5) { ... }</code>  — assignment instead of comparison.",
      correct: "<code>if (x == 5) { ... }</code>",
      why: "In Java this is a compile error when <code>x</code> is not boolean — unlike C. Still a common C-habit typo.",
    },
    {
      wrong: "Mispairing <code>else</code> in nested <code>if</code>s because of indentation.",
      correct: "Use braces on every branch — indentation is NOT what the compiler reads.",
      why: "<code>else</code> pairs with the nearest unmatched <code>if</code> in the same block, not whichever one your indentation implies.",
    },
    {
      wrong: "Forgetting <code>break</code> between <code>switch</code> cases.",
      correct: "<code>case X: ... break;</code> — or document the fall-through deliberately.",
      why: "Without <code>break</code>, execution falls into the next case. Classic source of 'my switch prints too much' bugs.",
    },
    {
      wrong: "<code>switch (d)</code> where <code>d</code> is <code>double</code>.",
      correct: "Use an <code>if-else-if</code> ladder — or convert to an int-valued key first.",
      why: "Switch only accepts integer-ish types, <code>String</code>, and <code>enum</code>. Floating-point is not allowed.",
    },
    {
      wrong: "<code>while (condition);</code>  <code>{ body }</code>  — accidental empty body.",
      correct: "Remove the stray semicolon: <code>while (condition) { body }</code>.",
      why: "The semicolon makes the while body a null statement, so the <code>{ body }</code> runs exactly once after the loop finishes (or hangs the program forever if the condition is constant).",
    },
    {
      wrong: "<code>do { ... } while (cond)</code>  — missing trailing semicolon.",
      correct: "<code>do { ... } while (cond);</code>",
      why: "<code>do-while</code> is the one loop that ends with a semicolon. Forget it and the compiler complains.",
    },
    {
      wrong: "Using <code>for-each</code> then assigning to the iteration variable to 'update the array'.",
      correct: "Use an indexed <code>for</code>: <code>for (int i=0; i&lt;nums.length; i++) nums[i] = ...;</code>",
      why: "For-each gives you a copy of each element — reassigning it has no effect on the array.",
    },
    {
      wrong: "<code>for (int x : matrix) ...</code> expecting <code>x</code> to be an <code>int</code>.",
      correct: "<code>for (int[] row : matrix) for (int x : row) ...</code>",
      why: "A 2-D array is an array of 1-D arrays. One for-each yields rows, not elements.",
    },
    {
      wrong: "Expecting <code>break;</code> in nested loops to exit both loops.",
      correct: "Label the outer loop: <code>outer: for (...) { for (...) { if (cond) break outer; } }</code>",
      why: "Unlabeled <code>break</code> exits only the innermost loop.",
    },
    {
      wrong: "<code>continue;</code> in a <code>while</code> loop, assuming the loop counter auto-increments.",
      correct: "Update the counter <b>before</b> <code>continue</code>, or use a <code>for</code> loop.",
      why: "In <code>while</code>/<code>do-while</code>, <code>continue</code> jumps straight to the condition. If you forgot to increment first, you loop forever.",
    },
    {
      wrong: "<code>break label;</code> where <code>label:</code> is on a following block, not an enclosing one.",
      correct: "Only an enclosing label is a legal target.",
      why: "Break is not a true goto — it can only jump <i>out</i> of a block that surrounds the break.",
    },
    {
      wrong: "Using <code>return</code> inside a <code>void</code> method with a value: <code>return 0;</code>",
      correct: "<code>return;</code>  in a <code>void</code> method; use <code>return expr;</code> only when the method has a non-void return type.",
      why: "Return expression must match the method's return type. Mismatches are compile errors.",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Three categories of control statements", back: "Selection (<code>if</code>, <code>switch</code>), iteration (<code>while</code>, <code>do-while</code>, <code>for</code>), jump (<code>break</code>, <code>continue</code>, <code>return</code>)." },
    { front: "Two selection statements", back: "<code>if</code> and <code>switch</code>." },
    { front: "<code>if</code> condition type", back: "Must be <code>boolean</code>. No int → boolean conversion in Java." },
    { front: "Dangling-else rule", back: "<code>else</code> pairs with the <b>nearest unmatched <code>if</code></b> in the same block." },
    { front: "if-else-if ladder — how evaluated?", back: "Top-down. First true condition wins; rest is skipped. Optional final <code>else</code> is the default." },
    { front: "Legal switch expression types", back: "<code>byte</code>, <code>short</code>, <code>int</code>, <code>char</code>, <code>enum</code>, <code>String</code> (JDK 7+)." },
    { front: "Case-value rules in a switch", back: "Unique constant expressions, compatible with the switch type. Duplicate cases are a compile error." },
    { front: "Omit <code>break</code> in a switch — what happens?", back: "Fall-through: execution continues into the next case regardless of its label." },
    { front: "Is <code>default</code> required?", back: "No. If absent and no case matches, no action is taken." },
    { front: "Inner/outer switch share a case value?", back: "Yes — each switch has its own block/scope. No conflict." },
    { front: "Switch vs if — key distinction", back: "Switch: equality to constants only. If: any boolean expression. Switch is usually more efficient." },
    { front: "Three iteration statements", back: "<code>while</code>, <code>do-while</code>, <code>for</code>. (Plus the enhanced for-each form of for.)" },
    { front: "Minimum body executions of <code>do-while</code>", back: "1. Condition is at the bottom." },
    { front: "Empty-body loop in Java", back: "Legal — a null statement (<code>;</code>) is a valid body. <code>while (++i &lt; --j);</code> is a complete loop." },
    { front: "Three parts of a traditional <code>for</code>", back: "initialization, condition, iteration — separated by semicolons. init runs once; condition tested before each pass; iteration runs after each pass." },
    { front: "Comma in <code>for</code> header", back: "Allowed in init and iteration to drive multiple variables. The condition is still a single boolean expression." },
    { front: "<code>for (;;)</code>", back: "Infinite loop — all three parts empty. Exit via <code>break</code> or <code>return</code>." },
    { front: "For-each form", back: "<code>for (type v : collection) body</code>. Visits each element in sequence. JDK 5+. Also called the enhanced for." },
    { front: "Why for-each is read-only", back: "The iteration variable is a copy of the element. Assigning to it doesn't update the backing collection." },
    { front: "For-each over N-dim array", back: "Each iteration yields an (N−1)-dim object. For a 2-D array, the variable is a 1-D row." },
    { front: "<code>var</code> in a for loop", back: "Allowed in init and in for-each. Compiler infers the type from the initializer / element type. JDK 10+." },
    { front: "Three uses of <code>break</code>", back: "1) terminate a switch case; 2) exit a loop early; 3) labeled break — exit an enclosing block (civilized goto)." },
    { front: "Unlabeled <code>break</code> in nested loops", back: "Exits only the <b>innermost</b> enclosing loop." },
    { front: "Labeled break — target rule", back: "The label must be on a block that <b>encloses</b> the <code>break</code>. Not an enclosing block → compile error." },
    { front: "Labeled block syntax", back: "<code>label: { ... }</code> — a Java identifier followed by a colon, placed at the start of the block." },
    { front: "<code>continue</code> in <code>while</code>/<code>do-while</code>", back: "Control jumps straight to the <b>condition</b>. Counter is NOT auto-incremented." },
    { front: "<code>continue</code> in <code>for</code>", back: "Runs the <b>iteration</b> part first, then the condition. Counter IS auto-incremented." },
    { front: "<code>continue label;</code>", back: "Jump to the next iteration of the labeled enclosing loop (skipping the remainder of all loops in between)." },
    { front: "<code>return</code> — category", back: "Jump statement. Transfers control back to the caller of the current method." },
    { front: "<code>return</code> in void vs non-void", back: "Void method: <code>return;</code> (no value). Non-void: <code>return expression;</code> where expression matches the declared return type." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Java's three categories of control statements are:",
        options: [
          "Branch, loop, call",
          "Selection, iteration, jump",
          "If, switch, loop",
          "Sequence, selection, repetition",
        ],
        answer: 1,
        why: "Direct from the chapter opener: selection (if, switch), iteration (loops), jump (break/continue/return).",
      },
      {
        q: "The condition in an <code>if</code> statement must be:",
        options: ["An <code>int</code>", "Any expression", "A <code>boolean</code> expression", "A constant"],
        answer: 2,
        why: "Java requires boolean. No auto-conversion from int (unlike C).",
      },
      {
        q: "In <code>if (a) if (b) s1; else s2;</code>, the <code>else</code> is associated with:",
        options: ["<code>if (a)</code>", "<code>if (b)</code>", "Either — a syntax error", "Neither — a compile error"],
        answer: 1,
        why: "<code>else</code> binds to the nearest unmatched <code>if</code>.",
      },
      {
        q: "Which is NOT a legal type for a traditional <code>switch</code> expression?",
        options: ["<code>int</code>", "<code>String</code>", "<code>char</code>", "<code>double</code>"],
        answer: 3,
        why: "Switch accepts byte/short/int/char, String (JDK 7+), and enums. No floating-point.",
      },
      {
        q: "If two cases in a switch have the same value:",
        options: ["Only the first runs", "Only the last runs", "Both run", "Compile error — duplicate case"],
        answer: 3,
        why: "Case constants in the same switch must be unique. Duplicates are a compile error.",
      },
      {
        q: "Omitting <code>break</code> at the end of a case causes:",
        options: ["A compile error", "The default to run", "Fall-through into the next case", "The switch to terminate"],
        answer: 2,
        why: "Execution continues into the next case regardless of its label value.",
      },
      {
        q: "Inside nested switches, the inner and outer switches:",
        options: [
          "Cannot share case values",
          "May share case values — different blocks",
          "Must share the same expression type",
          "Must use the same variable",
        ],
        answer: 1,
        why: "Each switch defines its own block, so inner/outer case constants do not collide.",
      },
      {
        q: "Which loop guarantees its body executes at least once?",
        options: ["<code>for</code>", "<code>while</code>", "<code>do-while</code>", "for-each"],
        answer: 2,
        why: "<code>do-while</code> tests the condition at the bottom.",
      },
      {
        q: "What does <code>while (++i &lt; --j);</code> (note the semicolon) do?",
        options: [
          "Compile error — empty body not allowed",
          "Runs once",
          "An infinite loop",
          "A complete loop with an empty (null-statement) body",
        ],
        answer: 3,
        why: "Semicolon is a null statement — a legal empty body. The loop still iterates until the condition is false.",
      },
      {
        q: "In a traditional <code>for</code> loop, the execution order on iteration 2+ is:",
        options: [
          "init → cond → body → iter",
          "cond → body → iter",
          "body → cond → iter",
          "iter → cond → body",
        ],
        answer: 1,
        why: "init runs once on entry. Each subsequent pass: condition, body, iteration.",
      },
      {
        q: "<code>for ( ; ; ) { ... }</code> is:",
        options: [
          "A compile error",
          "An infinite loop",
          "A loop that runs once",
          "A loop that runs zero times",
        ],
        answer: 1,
        why: "All three parts empty. No condition to become false → never terminates on its own.",
      },
      {
        q: "Given <code>int[] nums = {1,2,3}; for (int x : nums) x = x * 10;</code>, what is <code>nums</code> afterward?",
        options: ["{10, 20, 30}", "{1, 2, 3}", "Empty", "A <code>ConcurrentModificationException</code> is thrown"],
        answer: 1,
        why: "For-each gives you a copy. Assignment to <code>x</code> does not affect the array.",
      },
      {
        q: "For <code>int[][] nums = new int[3][5];</code>, what is the type of the iteration variable in <code>for (??? row : nums)</code>?",
        options: ["<code>int</code>", "<code>int[]</code>", "<code>int[][]</code>", "<code>Object</code>"],
        answer: 1,
        why: "Iterating a 2-D array yields 1-D rows. <code>int[]</code>.",
      },
      {
        q: "An unlabeled <code>break</code> inside two nested <code>for</code> loops:",
        options: [
          "Exits both loops",
          "Exits only the innermost loop",
          "Exits the method",
          "Compile error without a label",
        ],
        answer: 1,
        why: "Only the innermost enclosing loop. Use a labeled break to exit both.",
      },
      {
        q: "<code>outer: for (...) { for (...) { if (cond) break outer; } }</code> — what does <code>break outer;</code> do?",
        options: [
          "Exit only the inner loop",
          "Exit both loops — control resumes after the outer loop",
          "Restart the outer loop",
          "Compile error — labels are not allowed on loops",
        ],
        answer: 1,
        why: "Labeled break jumps out of the labeled enclosing block. Control resumes at the statement after it.",
      },
      {
        q: "In a <code>while</code> loop, after <code>continue</code> executes, control goes to:",
        options: [
          "The start of the body",
          "The next statement after the loop",
          "The condition",
          "The iteration expression",
        ],
        answer: 2,
        why: "In while/do-while, continue jumps directly to the condition. (<code>for</code> runs the iteration part first.)",
      },
      {
        q: "Which statement is a 'jump' statement in Java?",
        options: ["<code>if</code>", "<code>switch</code>", "<code>while</code>", "<code>return</code>"],
        answer: 3,
        why: "Jump = break, continue, return.",
      },
      {
        q: "<code>var</code> used in <code>for (var i = 0; i &lt; 10; i++) { ... }</code>:",
        options: [
          "Is illegal in a <code>for</code> header",
          "Infers <code>int</code> from the literal <code>0</code>",
          "Defaults to <code>Object</code>",
          "Requires an explicit type annotation",
        ],
        answer: 1,
        why: "Local variable type inference (JDK 10+) infers type from the initializer.",
      },
    ],

    short: [
      {
        q: "Name Java's three categories of control statements and give the keywords in each.",
        model: "Java has selection, iteration, and jump statements. <b>Selection</b> chooses a path based on a condition — <code>if</code> and <code>switch</code>. <b>Iteration</b> forms loops that repeat a block — <code>while</code>, <code>do-while</code>, and <code>for</code> (including the for-each form). <b>Jump</b> transfers control non-linearly — <code>break</code>, <code>continue</code>, and <code>return</code>.",
      },
      {
        q: "Explain the dangling-else rule in Java with an example.",
        model: "In nested <code>if</code> statements, an <code>else</code> clause is associated with the nearest <code>if</code> that is in the same block and not already matched to an <code>else</code>. For example: <code>if (a) if (b) s1; else s2;</code> — here <code>else s2</code> binds to <code>if (b)</code>, not <code>if (a)</code>. To force a different pairing, use braces: <code>if (a) { if (b) s1; } else s2;</code>. Because Java doesn't consider indentation, braces are the only reliable way to express intent when nesting ifs.",
      },
      {
        q: "Compare <code>switch</code> and the <code>if-else-if</code> ladder. When is each preferred?",
        model: "A <code>switch</code> tests one expression for <b>equality</b> against a set of unique constant case labels, and is usually more efficient than an equivalent ladder. An <code>if-else-if</code> ladder evaluates arbitrary <b>boolean</b> expressions top-down, so it can handle ranges, compound conditions, and mixed-type tests. Prefer <code>switch</code> when you're branching on a single value of a supported type (byte/short/int/char, String, or enum) against literal constants; prefer the ladder when the branches involve ranges, compound conditions, or non-switchable types like <code>double</code>.",
      },
      {
        q: "Describe the execution order of a traditional <code>for</code> loop and explain what happens if parts are omitted.",
        model: "When the loop begins, the <b>initialization</b> runs once. Then the <b>condition</b> is evaluated; if false, the loop terminates. If true, the <b>body</b> runs, followed by the <b>iteration</b> expression, and control returns to re-evaluate the condition. Any of the three parts may be omitted: initialization and iteration can be left empty with no effect; omitting the condition makes the loop run forever (it's implicitly true). <code>for (;;)</code> is Java's idiomatic infinite loop — it must be exited via <code>break</code> or <code>return</code>.",
      },
      {
        q: "Explain the for-each loop and the difference between iterating over a 1-D and a 2-D array with it.",
        model: "The for-each (enhanced) <code>for</code>, added in JDK 5, has the form <code>for (type v : collection) body</code> and visits each element of the collection in order. For a 1-D array <code>int[] nums</code>, the iteration variable is of type <code>int</code> and holds successive elements. For a 2-D array <code>int[][] m</code>, the outer for-each yields <b>rows</b> of type <code>int[]</code>, not individual elements — because Java's multi-dim arrays are arrays of arrays. You need a nested for-each to reach the leaf values. In general, iterating an N-dim array with for-each produces (N−1)-dim objects. Also, for-each is essentially read-only with respect to the backing collection: assigning to the iteration variable changes only the local copy.",
      },
      {
        q: "Distinguish <code>break</code> and <code>continue</code>, and explain the labeled forms of each.",
        model: "<code>break</code> terminates the enclosing statement — it exits a <code>switch</code> case, or exits a loop, skipping any remaining iterations. An unlabeled <code>break</code> only exits the innermost enclosing loop or switch. The labeled form <code>break label;</code> acts as a 'civilized goto' — it exits the labeled enclosing block (which can be any block, not only a loop) and control resumes at the statement after that block. <code>continue</code>, by contrast, skips the rest of the current iteration and proceeds to the next one; in <code>while</code>/<code>do-while</code> control goes directly to the condition, while in <code>for</code> it runs the iteration expression first, then the condition. The labeled form <code>continue label;</code> jumps to the next iteration of the labeled enclosing loop, skipping any loops nested inside it.",
      },
      {
        q: "List the three uses of <code>break</code> in Java.",
        model: "First, inside a <code>switch</code>, <code>break</code> terminates a case's statement sequence so execution jumps to the statement following the switch (without it, control falls through into the next case). Second, inside a loop, <code>break</code> forces immediate exit — the conditional test and any remaining body code are skipped, and control resumes after the loop. Third, the labeled form <code>break label;</code> serves as a civilized form of <code>goto</code>: it exits an enclosing labeled block — which may be any block, not only a loop or switch — with control resuming at the statement following that block.",
      },
    ],

    past: [],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Categories",
      items: [
        "Selection: <code>if</code>, <code>switch</code>",
        "Iteration: <code>while</code>, <code>do-while</code>, <code>for</code> (+ for-each)",
        "Jump: <code>break</code>, <code>continue</code>, <code>return</code>",
      ],
    },
    {
      title: "<code>if</code> rules",
      items: [
        "Condition must be <code>boolean</code>",
        "<code>else</code> optional",
        "Dangling <code>else</code> → nearest unmatched <code>if</code> in same block",
        "Use braces to force pairing",
      ],
    },
    {
      title: "<code>switch</code> essentials",
      items: [
        "Types: byte, short, int, char, enum, String",
        "Case values: unique constants, compatible type",
        "Missing <code>break</code> → fall-through",
        "<code>default</code> optional",
        "Inner & outer can share case values",
      ],
    },
    {
      title: "Loops compared",
      items: [
        "<code>while</code>: top-tested, 0+ runs",
        "<code>do-while</code>: bottom-tested, 1+ runs, <b>trailing ;</b>",
        "<code>for</code>: init/cond/iter; init once, cond then body then iter",
        "for-each: sequential, read-only, JDK 5+",
      ],
    },
    {
      title: "<code>for</code> tricks",
      items: [
        "Comma in init and iter (not condition)",
        "Any of the 3 parts may be empty",
        "<code>for (;;)</code> → infinite loop",
        "<code>var</code> (JDK 10+) for inferred types",
      ],
    },
    {
      title: "For-each over arrays",
      items: [
        "1-D: variable = element type",
        "2-D int[][] → variable is <code>int[]</code> (row)",
        "N-D → each pass yields (N−1)-D object",
        "Assignment to iter-var does NOT mutate source",
      ],
    },
    {
      title: "<code>break</code>",
      items: [
        "Uses: end switch case / exit loop / labeled goto",
        "Unlabeled → innermost loop or switch only",
        "<code>break label;</code> → exit labeled enclosing block",
        "Label must enclose the break",
      ],
    },
    {
      title: "<code>continue</code>",
      items: [
        "Skip rest of current iteration",
        "<code>while</code>/<code>do-while</code> → jump to condition",
        "<code>for</code> → run iter, then condition",
        "Labeled: next iteration of named loop",
      ],
    },
    {
      title: "<code>return</code>",
      items: [
        "Transfers control to caller",
        "Void: <code>return;</code>",
        "Non-void: <code>return expression;</code>",
        "Jump statement",
      ],
    },
  ],
};

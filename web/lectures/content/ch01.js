/* =============================================================
   Chapter 1 — The History and Evolution of Java
   Source: L01_CH01 slides + Schildt Ch.1 + past term-test questions.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[1] = {
  n: 1,
  title: "The History and Evolution of Java",
  subtitle: "Chapter 1 · Lecture 01",
  pdfPath: "../assets/pdfs/L01_CH01_The_History_and_Evolution_of_Java.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Place Java in the timeline of programming languages (1949 → 2000).",
    "Trace Java's lineage from C and C++ — what it inherited from each.",
    "Explain why Java was created — the original motivation was <b>not</b> the Internet.",
    "Distinguish <b>JDK</b>, <b>JRE</b>, and <b>JVM</b>, and name what each contains.",
    "Describe how <b>bytecode</b> solves both portability and security.",
    "State the role of HotSpot, JIT, <code>jlink</code>, <code>jpackage</code>, servlets, and applets.",
    "Name the four Java platforms (SE, EE, ME, JavaFX).",
    "Recite the 11 Java buzzwords and explain what each means.",
    "Identify the LTS releases and state the current feature-release cadence.",
  ],

  /* ---------- 2. Pre-quiz (activate prior knowledge) ---------- */
  preQuiz: [
    {
      q: "Java was originally designed for…",
      options: ["The Internet", "Consumer electronic devices", "Mobile phones", "Video games"],
      answer: 1,
      why: "Original impetus was a platform-independent language for microwaves, remote controls, etc. Internet success came later.",
    },
    {
      q: "What does a Java compiler (<code>javac</code>) produce?",
      options: ["Native machine code", "Assembly", "Bytecode", "A JAR directly"],
      answer: 2,
      why: "Output is bytecode — portable instructions executed by the JVM.",
    },
    {
      q: "Which is the smallest in scope: JDK, JRE, or JVM?",
      options: ["JDK", "JRE", "JVM", "All equal"],
      answer: 2,
      why: "JVM ⊂ JRE ⊂ JDK. JVM is just the execution engine; JRE adds class libraries; JDK adds dev tools.",
    },
    {
      q: "Java's original project name was:",
      options: ["Elm", "Oak", "Maple", "Pine"],
      answer: 1,
      why: "Oak, renamed to Java in 1995 before the public release.",
    },
    {
      q: "Which of these is <b>not</b> on the official Java buzzwords list?",
      options: ["Robust", "Secure", "Statically-typed", "Multithreaded"],
      answer: 2,
      why: "The 11 buzzwords are: Simple, Secure, Portable, Object-oriented, Robust, Multithreaded, Architecture-neutral, Interpreted, High performance, Distributed, Dynamic. 'Statically-typed' is true of Java but is not on the list.",
    },
  ],

  /* ---------- 3. Theory (stacked subsections) ---------- */
  theory: [
    {
      id: "chronology",
      title: "Chronology of Programming Languages",
      body: `
        <p>Each language in the timeline was built to solve a problem the previous
        generation could not. Java's 1995 birth sits at the end of a long lineage.</p>

        <div class="timeline">
          <div class="timeline-row"><span class="timeline-year">1949</span><span>Assembly Language</span></div>
          <div class="timeline-row"><span class="timeline-year">1957</span><span>Fortran</span></div>
          <div class="timeline-row"><span class="timeline-year">1959</span><span>COBOL</span></div>
          <div class="timeline-row"><span class="timeline-year">1964</span><span>BASIC</span></div>
          <div class="timeline-row"><span class="timeline-year">1970</span><span>Pascal</span></div>
          <div class="timeline-row timeline-emph"><span class="timeline-year">1972</span><span><b>C</b>, SQL</span></div>
          <div class="timeline-row"><span class="timeline-year">1983</span><span>C++, Objective-C</span></div>
          <div class="timeline-row"><span class="timeline-year">1987</span><span>Perl</span></div>
          <div class="timeline-row"><span class="timeline-year">1991</span><span>Python</span></div>
          <div class="timeline-row"><span class="timeline-year">1993</span><span>Ruby</span></div>
          <div class="timeline-row timeline-emph"><span class="timeline-year">1995</span><span><b>JAVA</b>, PHP</span></div>
          <div class="timeline-row"><span class="timeline-year">2000</span><span>C#</span></div>
        </div>

        <p><b>Two fundamental drivers</b> of language evolution:</p>
        <ul>
          <li>To <mark data-term="adapt">adapt</mark> to changing environments and uses.</li>
          <li>To implement <mark data-term="refinement">refinements</mark> and improvements in the art of programming.</li>
        </ul>
      `,
      why: "Exam loves year-to-language and language-to-year pairings. Know 1972 C, 1983 C++, 1995 Java at minimum.",
    },

    {
      id: "lineage",
      title: "Java's Lineage",
      body: `
        <p>Java is a <b>direct descendant of C++</b>, which is itself a direct descendant of C.
        Much of Java's character comes from both parents:</p>
        <ul>
          <li>From <b>C</b>: Java inherits its <mark data-term="syntax">syntax</mark> (<code>{ }</code>, semicolons, type names, operators).</li>
          <li>From <b>C++</b>: Java inherits its <b>object-oriented</b> features (classes, inheritance, polymorphism).</li>
        </ul>
        <blockquote>
          Each innovation in language design was driven by the need to solve a fundamental
          problem that the preceding languages could not solve. <b>Java is no exception.</b>
        </blockquote>
      `,
      why: "Lineage questions are a near-guaranteed short answer. Memorize: syntax from C, OOP influence from C++.",
    },

    {
      id: "c",
      title: "The Birth of Modern Programming: C",
      body: `
        <p>C <i>fundamentally changed how programming was approached</i>.
        It was created to be a <mark data-term="structured">structured</mark>,
        <mark data-term="efficient">efficient</mark>, <mark data-term="high-level">high-level</mark>
        language that could replace assembly for <b>systems programs</b>.</p>

        <h5>Designer trade-offs (memorize — often asked)</h5>
        <ul>
          <li>Ease-of-use <span class="vs">vs</span> power</li>
          <li>Safety <span class="vs">vs</span> efficiency</li>
          <li>Rigidity <span class="vs">vs</span> extensibility</li>
        </ul>

        <h5>Why pre-C languages fell short</h5>
        <ul>
          <li><b>FORTRAN</b> — efficient for scientific code, not for systems.</li>
          <li><b>BASIC</b> — easy to learn, but weak; unstructured, bad for large programs.</li>
          <li><b>Assembly</b> — highly efficient but hard to learn, hard to debug.</li>
          <li><b>BASIC / COBOL / FORTRAN</b> — relied on <mark data-term="goto">GOTO</mark>, producing "<b>spaghetti code</b>".</li>
        </ul>
      `,
      why: "Key keyword: spaghetti code, caused by GOTO. Trade-offs list is exam-ready word for word.",
    },

    {
      id: "cpp",
      title: "C++: The Next Step",
      body: `
        <p>C hit its ceiling at <mark data-term="complexity">complexity</mark> — past a certain program size,
        plain C can't organize the code. The answer was <b>Object-Oriented Programming (OOP)</b>:
        a methodology that organizes complex programs through
        <b>inheritance</b>, <b>encapsulation</b>, and <b>polymorphism</b>.</p>

        <ul>
          <li><b>1979</b> — Bjarne Stroustrup invented the language as <i>"C with Classes"</i>.</li>
          <li><b>1983</b> — renamed to <b>C++</b>.</li>
          <li>C++ is an <mark data-term="enhancement">enhancement</mark> of C, not a replacement.</li>
        </ul>
      `,
      why: "Dates are exam staples: 1979 birth, 1983 rename. Both come up in MCQs.",
    },

    {
      id: "stage",
      title: "The Stage Is Set for Java",
      body: `
        <p>By the early 1990s C++ was dominant and seemed 'perfect'. Then the <b>World Wide Web</b>
        and <b>Internet</b> reached critical mass, creating new requirements C++ could not cleanly
        solve: portability across unknown machines, safety when running untrusted code.
        A new revolution was needed.</p>
      `,
      why: "Framing for why Java was needed. One-line summary: WWW broke C++'s assumptions about a single target machine.",
    },

    {
      id: "creation",
      title: "The Creation of Java",
      body: `
        <p>Java was conceived at <b>Sun Microsystems, Inc.</b> in <b>1991</b> by:</p>
        <ul class="team-list">
          <li><b>James Gosling</b></li>
          <li>Patrick Naughton</li>
          <li>Chris Warth</li>
          <li>Ed Frank</li>
          <li>Mike Sheridan</li>
        </ul>
        <p>It took <b>18 months</b> to build the first working version. Initially named
        <mark data-term="oak">Oak</mark>, it was renamed <b>Java</b> and publicly released in <b>1995</b>.</p>

        <div class="callout callout-surprise">
          <b>Surprise fact (very common exam Q):</b> The original impetus for Java was
          <b>not</b> the Internet. The primary motivation was a <mark data-term="platform-independent">platform-independent</mark>
          (architecture-neutral) language for software <b>embedded in consumer electronic
          devices</b> — microwave ovens, remote controls, etc.
        </div>

        <h5>Java is a programmer's language</h5>
        <ul>
          <li>Designed, tested, and refined by real working programmers.</li>
          <li>Cohesive and logically consistent.</li>
          <li>Except for constraints imposed by the Internet environment, Java gives the programmer full control.</li>
          <li>Good programs reflect good programming; bad programs reflect the opposite.</li>
        </ul>
      `,
      why: "Core fact cluster: who + where + when + why. Year 1991 (conceived), 1995 (released/renamed). 5 names — Gosling leads. Not-for-Internet framing is a classic trap.",
    },

    {
      id: "misconception",
      title: "Misconception: Java vs C++",
      body: `
        <p>Because Java and C++ look similar, it is tempting to call Java <i>"the Internet version of C++"</i>.
        <b>This is wrong.</b></p>
        <ul>
          <li>Java was <b>influenced</b> by C++ but is <b>not an enhanced version</b> of it.</li>
          <li>Java is <b>neither upwardly nor downwardly compatible</b> with C++.</li>
          <li>Java was <b>not designed to replace</b> C++. Both solve different problem sets and will coexist.</li>
        </ul>
      `,
      why: "High-probability true/false MCQ source. 'Java is enhanced C++' → FALSE. 'Java is backward compatible with C++' → FALSE.",
    },

    {
      id: "impact",
      title: "How Java Impacted the Internet",
      body: `
        <h5>Applets</h5>
        <p>Java innovated the <mark data-term="applet">applet</mark> — a special Java program designed to
        be transmitted over the Internet and automatically executed inside a Java-compatible
        web browser.</p>
        <p><b>Phase-out timeline:</b></p>
        <ul>
          <li><b>JDK 9</b> — applet support deprecated (flagged obsolete).</li>
          <li><b>JDK 11</b> — runtime support for applets <b>removed</b>.</li>
          <li><b>JDK 17</b> — entire Applet API deprecated for removal.</li>
        </ul>

        <h5>Security</h5>
        <p>Achieved by confining a Java application to its execution environment,
        preventing it from accessing other parts of the computer. Enforced by the JVM
        through the <mark data-term="sandbox">sandbox</mark>.</p>

        <h5>Portability</h5>
        <p>The same application code must work on all computers. Java's answer:
        <b>bytecode</b>.</p>
      `,
      why: "Applet phase-out dates are a classic MCQ (9 / 11 / 17). The word 'deprecated' means 'available but obsolete — not for new code'.",
    },

    {
      id: "bytecode",
      title: "Java's Magic: The Bytecode",
      body: `
        <p>A Java compiler does <b>not</b> produce executable machine code. It produces
        <mark data-term="bytecode">bytecode</mark> — a highly optimized set of instructions
        designed to be executed by the <b>Java Virtual Machine (JVM)</b>, which itself is
        part of the <b>Java Runtime Environment (JRE)</b>.</p>

        <p>Once a JRE exists for a given system, <b>any Java program can run on it</b>.</p>

        <svg class="diagram" viewBox="0 0 640 150" role="img" aria-label="Java compilation and execution flow">
          <defs>
            <marker id="arrow1" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
            </marker>
          </defs>
          <g font-family="inherit" font-size="13" text-anchor="middle">
            <rect x="10"  y="45" width="100" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <text x="60"  y="72">Hello.java</text>
            <text x="60"  y="90" font-size="11" opacity="0.7">source</text>

            <line x1="112" y1="75" x2="168" y2="75" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow1)"/>
            <text x="140" y="65" font-size="11">javac</text>

            <rect x="170" y="45" width="110" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <text x="225" y="72">Hello.class</text>
            <text x="225" y="90" font-size="11" opacity="0.7">bytecode</text>

            <line x1="282" y1="75" x2="338" y2="75" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow1)"/>
            <text x="310" y="65" font-size="11">java</text>

            <rect x="340" y="45" width="110" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <text x="395" y="72">JVM</text>
            <text x="395" y="90" font-size="11" opacity="0.7">interpret + JIT</text>

            <line x1="452" y1="75" x2="508" y2="75" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow1)"/>

            <rect x="510" y="45" width="120" height="60" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <text x="570" y="72">Native code</text>
            <text x="570" y="90" font-size="11" opacity="0.7">runs on CPU</text>
          </g>
        </svg>

        <p>Because the JVM is in control, it creates a restricted execution environment —
        the <mark data-term="sandbox">sandbox</mark> — that contains the program and prevents
        unrestricted machine access.</p>

        <h5>Interpreter vs JIT</h5>
        <p>The original JVM was a pure <b>interpreter</b> for bytecode — slow.
        <b>Java HotSpot</b> technology added a <mark data-term="jit">Just-In-Time (JIT)</mark> compiler:
        selected bytecode is compiled into native executable code <b>in real time, on a
        piece-by-piece, demand basis</b>. Result: major performance boost without losing portability.</p>
      `,
      why: "The single most load-bearing concept in Lecture 1. Every exam touches it. Phrase to memorize: 'bytecode is the key that solves both portability and security'.",
    },

    {
      id: "hotspot",
      title: "HotSpot Technology — 3 Features",
      body: `
        <ol>
          <li>
            <b>Adaptive compiler.</b> Application starts with an interpreter.
            Running code is analyzed for <b>hot spots</b> (performance-critical portions),
            which HotSpot then compiles natively. Interpretation + selective compilation
            = boost without long startup.
          </li>
          <li>
            <b>Rapid memory allocation and garbage collection.</b> Fast object allocation
            plus modern, state-of-the-art garbage collectors.
          </li>
          <li>
            <b>Thread synchronization.</b> Thread handling designed to scale on large,
            shared-memory, multiprocessor servers.
          </li>
        </ol>
      `,
      why: "Short answer questions often list these three — keep their one-line descriptions ready.",
    },

    {
      id: "platforms",
      title: "The Four Java Platforms",
      body: `
        <p>Every Java platform consists of a <b>JVM</b> + an <b>API</b>
        (a collection of reusable software components).</p>
        <ul>
          <li><b>Java SE</b> (Standard Edition) — core functionality of the language.</li>
          <li><b>Java EE</b> (Enterprise Edition) — built on top of SE; large-scale, multi-tiered, scalable, reliable, secure network applications.</li>
          <li><b>Java ME</b> (Micro Edition) — small-footprint JVM + subset API for small devices (mobile phones).</li>
          <li><b>JavaFX</b> — lightweight UI API for rich internet applications.</li>
        </ul>
      `,
      why: "Four platforms + one-line purpose each = easy exam gift if memorized.",
    },

    {
      id: "jvm-jre-jdk",
      title: "JVM, JRE, JDK — Know the Onion",
      body: `
        <p>These three are <b>nested</b>. Students who confuse them lose easy marks.</p>

        <svg class="diagram" viewBox="0 0 440 260" role="img" aria-label="JDK contains JRE contains JVM nested diagram">
          <g font-family="inherit" font-size="13">
            <rect x="10" y="10" width="420" height="240" rx="14" fill="none" stroke="currentColor" stroke-width="2"/>
            <text x="30" y="34" font-weight="700">JDK</text>
            <text x="30" y="52" font-size="11" opacity="0.7">Development Kit — build + run</text>

            <rect x="30" y="66" width="380" height="130" rx="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/>
            <text x="48" y="88" font-weight="700">JRE</text>
            <text x="48" y="104" font-size="11" opacity="0.7">Runtime Environment — just run</text>

            <rect x="50" y="118" width="170" height="66" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <text x="135" y="148" text-anchor="middle" font-weight="700">JVM</text>
            <text x="135" y="168" text-anchor="middle" font-size="11" opacity="0.7">executes bytecode</text>

            <rect x="235" y="118" width="160" height="66" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <text x="315" y="148" text-anchor="middle" font-weight="700">Class Libraries</text>
            <text x="315" y="168" text-anchor="middle" font-size="11" opacity="0.7">java.*, javax.*</text>

            <text x="30" y="222" font-weight="700">+ Dev tools:</text>
            <text x="130" y="222" opacity="0.9">javac · jar · Javadoc · jdb</text>
          </g>
        </svg>

        <h5>JVM (Java Virtual Machine)</h5>
        <ul>
          <li>An <mark data-term="abstract-machine">abstract computing machine</mark> with an instruction set and memory areas.</li>
          <li>Knows <b>nothing about Java the language</b> — it only knows the <b>class file format</b> (bytecode + symbol table + ancillary info).</li>
          <li>Responsible for Java's <b>cross-platform portability</b> and the small size of compiled code.</li>
          <li><b>JVM is platform-dependent</b> — a different JVM is built for each OS / CPU. (Bytecode is portable; the JVM is not.)</li>
        </ul>

        <h5>JRE (Java Runtime Environment)</h5>
        <ul>
          <li>The software environment in which compiled Java programs run.</li>
          <li>Includes: an implementation of the JVM, class libraries (awt, net, I/O, RMI, …), class loader & bytecode verifier, garbage collector, thread machinery.</li>
          <li>Enough to <b>run</b> Java programs. Not enough to <b>build</b> them.</li>
        </ul>

        <h5>JDK (Java Development Kit)</h5>
        <ul>
          <li>A software development environment used to develop Java applications.</li>
          <li>Includes the <b>JRE</b> (which includes the JVM and JIT), plus:
            <b>javac</b> (compiler), <b>jar</b> (archiver), <b>Javadoc</b> (documentation generator),
            <b>jdb</b> (debugger), and more.</li>
          <li>If you write Java, you need the JDK.</li>
        </ul>
      `,
      why: "This section is worth memorizing word-for-word. Containment relation JVM ⊂ JRE ⊂ JDK + what lives at each layer is a 90% chance short answer.",
    },

    {
      id: "beyond-applets",
      title: "Beyond Applets: jlink & jpackage",
      body: `
        <p>With applets gone, Java needed new ways to ship executables.</p>
        <ul>
          <li><b><code>jlink</code></b> — added in <b>JDK 9</b>. Creates a complete run-time image containing all necessary support for your program (including the JRE).</li>
          <li><b><code>jpackage</code></b> — added in <b>JDK 16</b>. Creates a ready-to-install application bundle.</li>
        </ul>
        <p>Also remember the term <mark data-term="deprecated">deprecated</mark>:
        "still available but flagged as obsolete — do not use for new code".</p>
      `,
      why: "Tool-to-JDK-version mapping is a nice easy MCQ. jlink=9, jpackage=16.",
    },

    {
      id: "servlets",
      title: "Servlets: Java on the Server Side",
      body: `
        <ul>
          <li>A <mark data-term="servlet">servlet</mark> is a small program that executes on the <b>server</b>.</li>
          <li>Used to create <b>dynamically generated content</b> served to the client.</li>
          <li>Offers <b>increased performance</b> over older CGI-style approaches.</li>
          <li>Compiled to bytecode and run by the JVM → highly <b>portable</b>; the same servlet can run in different server environments.</li>
        </ul>
      `,
      why: "Applet = client/browser. Servlet = server. Don't mix.",
    },

    {
      id: "releases",
      title: "A Faster Release Schedule",
      body: `
        <ul>
          <li>Historically, major Java releases were <b>2+ years</b> apart.</li>
          <li>Now each <b>six-month feature release</b> ships whatever is ready (March and September).</li>
          <li>Every <b>three years</b>, a <mark data-term="lts">Long-Term Support (LTS)</mark> release lands, supported well beyond six months.</li>
          <li>LTS roadmap: <b>JDK 11</b> (1st) → <b>JDK 17</b> (2nd) → <b>JDK 25</b> (latest per course material).</li>
        </ul>
      `,
      why: "Dates: 6 months / 3 years / LTS 11-17-25. Expect MCQ on 'first LTS was…' and 'feature releases every…'.",
    },

    {
      id: "buzzwords",
      title: "The 11 Java Buzzwords",
      body: `
        <p>Summed up by the Java team, these describe the final form of the language.
        <b>Memorize all 11</b> and what each means — they are classic short-answer fodder.</p>

        <div class="buzz-grid">
          <div class="buzz"><b>Simple</b><span>Clean syntax; easy for C/C++ programmers to pick up.</span></div>
          <div class="buzz"><b>Secure</b><span>Sandbox + bytecode verifier prevent malicious access.</span></div>
          <div class="buzz"><b>Portable</b><span>Compiled bytecode runs unchanged on any JVM.</span></div>
          <div class="buzz"><b>Object-oriented</b><span>Everything (except primitives) is an object.</span></div>
          <div class="buzz"><b>Robust</b><span>Strong type checking + GC + exceptions prevent common errors.</span></div>
          <div class="buzz"><b>Multithreaded</b><span>Concurrent programming is built into the language.</span></div>
          <div class="buzz"><b>Architecture-neutral</b><span>Code is not tied to any particular CPU.</span></div>
          <div class="buzz"><b>Interpreted</b><span>Bytecode interpreted by the JVM (hybrid with JIT today).</span></div>
          <div class="buzz"><b>High performance</b><span>HotSpot + JIT close the gap to native code.</span></div>
          <div class="buzz"><b>Distributed</b><span>Networking built in (RMI, sockets, URL classes).</span></div>
          <div class="buzz"><b>Dynamic</b><span>Classes loaded on demand at runtime; linkage late-bound.</span></div>
        </div>
      `,
      why: "If you only memorize one list for this lecture, make it this one.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-jdk-jre-jvm",
      title: "JDK vs JRE vs JVM",
      headers: ["Aspect", "JVM", "JRE", "JDK"],
      rows: [
        ["Scope", "Execution engine", "Runtime (JVM + libs)", "Dev kit (JRE + tools)"],
        ["Contains", "Instruction set, memory areas, GC, class loader", "JVM + Java class libraries + bytecode verifier", "JRE + javac, jar, Javadoc, jdb, jlink, jpackage"],
        ["Used by", "Anyone running a Java program", "End-users of Java applications", "Java developers"],
        ["Platform-dependent?", "Yes — one per OS/CPU", "Yes — ships with a JVM", "Yes"],
        ["Can you build code?", "No", "No", "Yes"],
        ["Can you run code?", "Yes (given bytecode)", "Yes", "Yes"],
      ],
    },
    {
      id: "table-java-vs-cpp",
      title: "Java vs C++",
      headers: ["Aspect", "C++", "Java"],
      rows: [
        ["Compile target", "Native machine code", "Bytecode (runs on JVM)"],
        ["Portability", "Recompile per platform", "Compile once, run anywhere"],
        ["Memory management", "Manual (new / delete)", "Automatic (garbage collector)"],
        ["Pointers", "Yes", "No (references only)"],
        ["Multiple inheritance", "Yes (of classes)", "No (interfaces only)"],
        ["Relationship", "—", "Influenced by C++; not compatible with it in either direction"],
      ],
    },
    {
      id: "table-compilation-models",
      title: "Compiled vs Interpreted vs Java (Hybrid)",
      headers: ["Model", "Process", "Speed", "Portability"],
      rows: [
        ["Compiled (C/C++)", "Source → native executable per target", "Fast", "Low — recompile per OS/CPU"],
        ["Interpreted (classic BASIC)", "Source read + executed line by line", "Slow", "High (needs interpreter)"],
        ["Java (hybrid)", "Source → bytecode (once) → JVM interprets, JIT compiles hot paths", "Near native", "High — bytecode is portable"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases (surprising facts) ---------- */
  edgeCases: [
    {
      fact: "Java was originally for microwaves and remote controls, not the Internet.",
      explain: "The Internet-driven impact came later. Original goal: platform-independent code for consumer electronic devices.",
      link: "creation",
    },
    {
      fact: "The original JVM was a pure interpreter — no compilation at runtime.",
      explain: "JIT came later via HotSpot. That's why old Java had a reputation for being 'slow'.",
      link: "bytecode",
    },
    {
      fact: "Bytecode is portable, but the JVM itself is platform-dependent.",
      explain: "There's a different JVM build for Windows x64, Linux ARM, macOS, etc. The magic is: all of them run the same .class files.",
      link: "jvm-jre-jdk",
    },
    {
      fact: "Java and JavaScript are unrelated beyond the name.",
      explain: "JavaScript was named to ride Java's 1995 marketing wave. Different designers, different language families. [VERIFY — not in slides but exam-common.]",
      link: "creation",
    },
    {
      fact: "'Deprecated' ≠ removed.",
      explain: "A deprecated feature is still available but flagged obsolete. Applet support was deprecated in JDK 9, then removed in JDK 11.",
      link: "beyond-applets",
    },
    {
      fact: "Java is not purely object-oriented.",
      explain: "It has 8 primitive types (int, double, boolean, etc.) that are not objects. Wrapper classes (Integer, Double…) exist specifically to object-ify them. [VERIFY — explored in L02/L03.]",
      link: "buzzwords",
    },
    {
      fact: "The Applet API was deprecated for removal in JDK 17 — not just applets themselves.",
      explain: "Runtime support was already gone in JDK 11; in 17 the entire API was flagged for future removal.",
      link: "impact",
    },
    {
      fact: "Java 9 began the modern release cadence, not Java 11.",
      explain: "JDK 9 introduced 6-month feature releases and the module system. JDK 11 was simply the first LTS under the new cadence.",
      link: "releases",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "Java is an improved version of C++.",
      correct: "Java was influenced by C++ but is neither upwardly nor downwardly compatible with it.",
      why: "'Influenced by' ≠ 'enhanced version of'. They solve different problems.",
    },
    {
      wrong: "Java is compiled, so it produces an .exe / machine code.",
      correct: "javac produces bytecode (.class). Only the JVM's JIT turns hot bytecode into native code at runtime.",
      why: "The compile step goes to bytecode, not native. That's the whole portability story.",
    },
    {
      wrong: "Java is either compiled or interpreted.",
      correct: "Java is both — bytecode is interpreted by the JVM and JIT-compiled selectively (hybrid model).",
      why: "Students pick one camp; the exam wants 'both'.",
    },
    {
      wrong: "JRE and JDK are the same thing.",
      correct: "JDK = JRE + development tools (javac, jar, Javadoc, jdb, etc.). JRE alone can only run, not build.",
      why: "Writing 'javac is in the JRE' loses marks. javac lives in the JDK.",
    },
    {
      wrong: "JVM is platform-independent.",
      correct: "Bytecode is platform-independent. The JVM itself is written for a specific OS/CPU.",
      why: "Classic trap — they swap the two.",
    },
    {
      wrong: "Java was designed for the Internet.",
      correct: "Originally designed for consumer electronic devices. The Internet fit came after.",
      why: "Almost every paper asks this. Say 'consumer electronics / embedded devices'.",
    },
    {
      wrong: "Applets still run in modern browsers.",
      correct: "Applet runtime support was removed in JDK 11; the entire API deprecated for removal in JDK 17.",
      why: "Don't write applet examples in 2026 exam answers.",
    },
    {
      wrong: "Servlets run in the browser.",
      correct: "Servlets run on the server. Applets were the browser-side program.",
      why: "Easy to flip the two under exam pressure.",
    },
    {
      wrong: "Java has 10 buzzwords.",
      correct: "Eleven: Simple, Secure, Portable, Object-oriented, Robust, Multithreaded, Architecture-neutral, Interpreted, High performance, Distributed, Dynamic.",
      why: "Students miscount because the slide arranges them in a 2-column table (6 + 5).",
    },
  ],

  /* ---------- 7. Flashcards (term ↔ definition) ---------- */
  flashcards: [
    { front: "Bytecode", back: "Highly optimized, portable instructions produced by javac, executed by the JVM." },
    { front: "JVM", back: "Java Virtual Machine — abstract computing machine that executes bytecode; platform-dependent." },
    { front: "JRE", back: "Java Runtime Environment — JVM + class libraries + class loader + bytecode verifier. Enough to run, not to build." },
    { front: "JDK", back: "Java Development Kit — JRE + dev tools (javac, jar, Javadoc, jdb, jlink, jpackage)." },
    { front: "JIT", back: "Just-In-Time compiler — compiles hot bytecode into native code at runtime for speed." },
    { front: "HotSpot", back: "Oracle's JVM technology providing adaptive compilation, fast GC, and scalable thread sync." },
    { front: "Sandbox", back: "Restricted execution environment created by the JVM to contain untrusted programs." },
    { front: "Applet", back: "Java program transmitted over the Internet and run inside a Java-compatible browser. Deprecated in JDK 9; removed JDK 11; API deprecated for removal in JDK 17." },
    { front: "Servlet", back: "Small Java program that runs on the server to generate dynamic content for clients." },
    { front: "jlink", back: "JDK 9 tool that packages a program with a minimal runtime image (including JRE)." },
    { front: "jpackage", back: "JDK 16 tool that builds a ready-to-install application bundle." },
    { front: "Deprecated", back: "A feature still available but flagged as obsolete — should not be used in new code." },
    { front: "LTS release", back: "Long-Term Support release (every ~3 years). JDK 11, 17, 25." },
    { front: "Feature release", back: "6-month release (March/September) with whatever features are ready." },
    { front: "Java's original name", back: "Oak (1991). Renamed Java in 1995." },
    { front: "Java creators", back: "James Gosling, Patrick Naughton, Chris Warth, Ed Frank, Mike Sheridan — at Sun Microsystems, 1991." },
    { front: "Original motivation for Java", back: "Platform-independent language for software embedded in consumer electronic devices — NOT the Internet." },
    { front: "What Java inherited from C", back: "Syntax." },
    { front: "What Java inherited from C++", back: "Object-oriented features (influenced by, not copied)." },
    { front: "C++ original name and year", back: "'C with Classes' in 1979; renamed C++ in 1983." },
    { front: "The 11 Java buzzwords", back: "Simple · Secure · Portable · Object-oriented · Robust · Multithreaded · Architecture-neutral · Interpreted · High performance · Distributed · Dynamic." },
    { front: "Four Java platforms", back: "Java SE, Java EE, Java ME, JavaFX." },
    { front: "Spaghetti code", back: "Tangled control flow from overuse of GOTO — problem in pre-structured languages (BASIC, COBOL, FORTRAN)." },
    { front: "3 language design trade-offs (C)", back: "Ease-of-use vs power · Safety vs efficiency · Rigidity vs extensibility." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "In which year was Java originally conceived at Sun Microsystems?",
        options: ["1989", "1991", "1993", "1995"],
        answer: 1,
        why: "Conceived 1991, publicly released as 'Java' in 1995.",
      },
      {
        q: "From which language does Java derive its syntax?",
        options: ["C++", "C", "Smalltalk", "Pascal"],
        answer: 1,
        why: "Syntax from C; object-oriented features influenced by C++.",
      },
      {
        q: "The key that allows Java to solve portability and security is:",
        options: ["Garbage collection", "Bytecode", "Generics", "Annotations"],
        answer: 1,
        why: "Bytecode executed by the JVM — platform-independent and sandboxed.",
      },
      {
        q: "JVM stands for:",
        options: ["Java Verified Machine", "Java Virtual Machine", "Java Validator Module", "Java Version Manager"],
        answer: 1,
      },
      {
        q: "Which statement is TRUE?",
        options: [
          "Bytecode is platform-dependent, JVM is platform-independent.",
          "Both bytecode and JVM are platform-independent.",
          "Bytecode is platform-independent, JVM is platform-dependent.",
          "Both bytecode and JVM are platform-dependent.",
        ],
        answer: 2,
        why: "Bytecode is portable; the JVM is built per OS/CPU.",
      },
      {
        q: "Applet runtime support was removed in:",
        options: ["JDK 8", "JDK 9", "JDK 11", "JDK 17"],
        answer: 2,
        why: "Deprecated in 9, removed in 11, API fully deprecated-for-removal in 17.",
      },
      {
        q: "jlink was introduced in:",
        options: ["JDK 8", "JDK 9", "JDK 11", "JDK 16"],
        answer: 1,
      },
      {
        q: "jpackage was introduced in:",
        options: ["JDK 9", "JDK 11", "JDK 14", "JDK 16"],
        answer: 3,
      },
      {
        q: "Which is NOT one of the four Java platforms?",
        options: ["Java SE", "Java EE", "Java CE", "Java ME"],
        answer: 2,
        why: "There is no 'Java CE'. The four are SE, EE, ME, and JavaFX.",
      },
      {
        q: "The first LTS release of Java was:",
        options: ["JDK 8", "JDK 9", "JDK 11", "JDK 17"],
        answer: 2,
        why: "JDK 11 — first LTS under the 6-month cadence.",
      },
      {
        q: "Which programming-language feature was Java designed to include to handle complex programs?",
        options: ["Macros", "Object-orientation", "Pointers", "Goto"],
        answer: 1,
      },
      {
        q: "Original name of Java was:",
        options: ["Green", "Oak", "Elm", "Cedar"],
        answer: 1,
      },
      {
        q: "A servlet executes on the:",
        options: ["Client browser", "Server", "JVM of the user's OS", "Applet container"],
        answer: 1,
      },
      {
        q: "HotSpot's adaptive compiler works by:",
        options: [
          "Compiling all code ahead of time.",
          "Never compiling — pure interpretation.",
          "Interpreting first, then compiling hot spots to native code.",
          "Compiling at install time.",
        ],
        answer: 2,
      },
      {
        q: "Which is NOT on the Java buzzwords list?",
        options: ["Distributed", "Dynamic", "Statically-typed", "Robust"],
        answer: 2,
      },
    ],

    short: [
      {
        q: "State two fundamental reasons why programming languages evolve.",
        model: "(1) To adapt to changing environments and uses. (2) To implement refinements and improvements in the art of programming.",
      },
      {
        q: "Name Java's primary designer and the organization where it was created.",
        model: "James Gosling at Sun Microsystems, Inc., in 1991. Other co-creators: Patrick Naughton, Chris Warth, Ed Frank, Mike Sheridan.",
      },
      {
        q: "What was the original motivation for creating Java? Why was it not the Internet?",
        model: "The primary motivation was a platform-independent (architecture-neutral) language that could be embedded in consumer electronic devices such as microwave ovens and remote controls. The Internet had not yet reached critical mass when the project began in 1991; Java's Internet impact came later, around 1995.",
      },
      {
        q: "Differentiate between JVM, JRE, and JDK.",
        model: "The JVM is the abstract execution engine that runs bytecode. The JRE is the runtime environment and includes the JVM plus the Java class libraries, class loader, and bytecode verifier — enough to run Java programs but not to build them. The JDK is the development kit and includes the JRE plus development tools such as javac, jar, Javadoc, jlink, and jpackage. Relationship: JVM ⊂ JRE ⊂ JDK.",
      },
      {
        q: "Explain how bytecode makes Java both portable and secure.",
        model: "javac compiles Java source into bytecode, not native machine code. Any machine with a JVM can execute the same bytecode — this gives portability (write once, run anywhere). Because the JVM is in control of execution, it enforces a sandbox that restricts what the program can access, giving security by preventing unrestricted access to the host machine.",
      },
      {
        q: "What is the difference between interpretation and JIT compilation inside the JVM?",
        model: "The original JVM was a pure interpreter: it read each bytecode instruction and executed it directly, which is slow. HotSpot adds a Just-In-Time compiler that monitors running code, identifies performance-critical 'hot spots', and compiles those portions into native machine code at runtime, on a piece-by-piece, demand basis. Modern Java is therefore a hybrid: interpretation for cold code + JIT compilation for hot code.",
      },
      {
        q: "List the three main features of Java HotSpot technology.",
        model: "(1) Adaptive compiler — interpreter start-up with selective native compilation of hot spots. (2) Rapid memory allocation and garbage collection. (3) Thread synchronization scalable to large shared-memory multiprocessor servers.",
      },
      {
        q: "Name the four Java platforms and state one use of each.",
        model: "Java SE — core language features for general applications. Java EE — large-scale, multi-tiered, scalable, reliable, and secure enterprise network applications. Java ME — small devices like mobile phones, using a small-footprint JVM and a subset API. JavaFX — rich internet applications with a lightweight user-interface API.",
      },
      {
        q: "State all 11 Java buzzwords.",
        model: "Simple, Secure, Portable, Object-oriented, Robust, Multithreaded, Architecture-neutral, Interpreted, High performance, Distributed, Dynamic.",
      },
      {
        q: "Why was C++ invented, and what problem did it solve?",
        model: "C hit a complexity ceiling: beyond a certain program size, plain C could not organize code effectively. C++ was invented in 1979 by Bjarne Stroustrup as 'C with Classes' (renamed C++ in 1983) and added object-oriented features (inheritance, encapsulation, polymorphism) to manage complexity, while keeping C's efficiency and syntax.",
      },
      {
        q: "What does 'deprecated' mean in Java, and give one example.",
        model: "A deprecated feature is still available but flagged as obsolete and should not be used in new code. Example: applet support was deprecated in JDK 9, run-time support was removed in JDK 11, and the Applet API was deprecated for removal in JDK 17.",
      },
      {
        q: "Why is bytecode portable but the JVM is not?",
        model: "Bytecode is defined by the class file format specification and is the same on every platform. The JVM is the software that implements the specification on a particular operating system and CPU architecture, so there is a distinct JVM for Windows, Linux, macOS, ARM, x64, etc. All those different JVMs execute the same bytecode.",
      },
      {
        q: "Compare an applet and a servlet.",
        model: "An applet is a Java program transmitted over the Internet and run inside a Java-compatible browser on the client side — now removed from Java. A servlet is a small Java program that executes on the server side, produces dynamically generated content served to a client, and is still in active use.",
      },
    ],

    past: [
      {
        source: "TT 2019-20 · Theory Test",
        q: "Write short notes on: (a) Java bytecode, (b) JVM, (c) JIT compiler.",
        hint: "Use the Theory section on Bytecode and JVM/JRE/JDK. Each note: 2–3 lines. Key terms: highly optimized instructions; abstract computing machine executes class files; compiles hot-spot bytecode to native code at runtime. [VERIFY — confirm wording against TT2_Theory_Answers.pdf.]",
      },
      {
        source: "TT 2020-21 · Theory Test",
        q: "Why is Java called a 'platform-independent' language? Explain with reference to bytecode and JVM.",
        hint: "Say: javac → bytecode (class file, platform-independent). JVM per platform reads the same bytecode. Therefore 'write once, run anywhere'.",
      },
      {
        source: "TT 2021-22 · Theory Test",
        q: "Differentiate between JDK, JRE, and JVM with a diagram.",
        hint: "Draw the nested-box diagram (see Theory §JVM, JRE, JDK). Label: JVM = execution engine; JRE = JVM + libraries; JDK = JRE + dev tools.",
      },
      {
        source: "TT 2022 · Theory Test",
        q: "List the Java buzzwords and briefly describe any four.",
        hint: "All 11, then pick four you know best (e.g., Portable, Secure, Object-oriented, Multithreaded) and give one line each.",
      },
      {
        source: "Typical past-paper MCQ",
        q: "Java was originally developed for _____.",
        hint: "'consumer electronic devices' / 'embedded systems' — NOT the Internet.",
      },
    ],
  },

  /* ---------- 9. Cheat sheet (one-viewport cram) ---------- */
  cheatSheet: [
    {
      title: "Dates that matter",
      items: [
        "1972 — C",
        "1979 — 'C with Classes' (renamed C++ in 1983)",
        "1991 — Java conceived at Sun (as 'Oak')",
        "1995 — renamed Java, publicly released",
        "JDK 9 — applet deprecated, jlink added, modular system",
        "JDK 11 — first LTS, applet runtime removed",
        "JDK 16 — jpackage added",
        "JDK 17 — 2nd LTS; Applet API deprecated for removal",
        "JDK 25 — latest LTS (per course material)",
      ],
    },
    {
      title: "People",
      items: [
        "James Gosling (lead)",
        "Patrick Naughton",
        "Chris Warth",
        "Ed Frank",
        "Mike Sheridan",
        "All at Sun Microsystems, Inc.",
      ],
    },
    {
      title: "Onion: JVM ⊂ JRE ⊂ JDK",
      items: [
        "JVM = executes bytecode (platform-dependent)",
        "JRE = JVM + class libs + loader + verifier",
        "JDK = JRE + javac, jar, Javadoc, jdb, jlink, jpackage",
        "Bytecode (.class) is the portable currency",
      ],
    },
    {
      title: "HotSpot × 3",
      items: [
        "Adaptive compiler (interpret + JIT hot spots)",
        "Rapid allocation + GC",
        "Scalable thread synchronization",
      ],
    },
    {
      title: "Four Java platforms",
      items: [
        "Java SE — core",
        "Java EE — enterprise, multi-tier",
        "Java ME — small devices, subset API",
        "JavaFX — rich internet UIs",
      ],
    },
    {
      title: "11 buzzwords",
      items: [
        "Simple · Secure · Portable",
        "Object-oriented · Robust · Multithreaded",
        "Architecture-neutral · Interpreted",
        "High performance · Distributed · Dynamic",
      ],
    },
    {
      title: "Trap answers",
      items: [
        "Original use: consumer electronics (NOT Internet)",
        "Java is hybrid: interpreted AND JIT-compiled",
        "Bytecode portable; JVM not",
        "Servlet = server · Applet = client (removed)",
        "Deprecated ≠ removed",
      ],
    },
  ],
};

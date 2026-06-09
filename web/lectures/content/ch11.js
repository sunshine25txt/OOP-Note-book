/* =============================================================
   Chapter 11 — Multithreaded Programming
   Source: L11_CH11 slides (Md. Eamin Rahman, SUST) + Schildt Ch.11.
   Content marked [VERIFY] goes beyond the slide deck — confirm vs
   your lecturer's emphasis before exam.
   ============================================================= */

window.LECTURE_CONTENT = window.LECTURE_CONTENT || {};
window.LECTURE_CONTENT[11] = {
  n: 11,
  title: "Multithreaded Programming",
  subtitle: "Chapter 11 · Lecture 11",
  pdfPath: "../assets/pdfs/L11_CH11_Multithreaded_Programming.pdf",

  /* ---------- 1. Learning objectives ---------- */
  objectives: [
    "Define a <b>thread</b> as an independent path of execution within a program, and explain why multithreading is a specialised form of <b>multitasking</b>.",
    "Distinguish <b>process-based</b> multitasking (heavyweight, separate address spaces) from <b>thread-based</b> multitasking (lightweight, shared address space).",
    "Contrast the single-threaded <b>event loop</b> model with Java's multithreaded model and explain why blocking does not stall the whole program under multithreading.",
    "Name the six <code>Thread.State</code> values (<code>NEW</code>, <code>RUNNABLE</code>, <code>BLOCKED</code>, <code>WAITING</code>, <code>TIMED_WAITING</code>, <code>TERMINATED</code>) and describe the events that cause transitions.",
    "Explain <b>thread priority</b>: it is an integer hint to the scheduler (not a speed multiplier), and describe <b>context switching</b> under <i>voluntary relinquishment</i> (yield/sleep/block) and <b>preemption</b>.",
    "Describe Java's <b>monitor</b> model — every object has an implicit mutex lock; only one thread may hold it at a time; monitors are <b>reentrant</b> for the owning thread.",
    "Use the <code>Thread</code> class and the <code>Runnable</code> interface to create and start threads; state the two forms of creation and when to prefer each.",
    "Identify the <b>main thread</b> — created automatically by the JVM — and obtain a reference with <code>Thread.currentThread()</code>.",
    "Use <code>Thread.sleep(ms)</code> to pause a thread; know that <code>sleep</code> throws the checked <code>InterruptedException</code>.",
    "Use <code>setName</code>, <code>getName</code>, <code>setPriority</code>, <code>getPriority</code>, <code>isAlive</code>, and <code>join</code> to inspect and coordinate threads.",
    "State the three priority constants — <code>MIN_PRIORITY</code> (1), <code>NORM_PRIORITY</code> (5), <code>MAX_PRIORITY</code> (10).",
    "Explain a <b>race condition</b> with the canonical <code>count++</code> example and show how <code>synchronized</code> methods or <code>synchronized</code> blocks fix it.",
    "Use a <code>synchronized</code> block on an externally-owned object to protect code when you cannot modify the class itself.",
    "Use <code>wait()</code>, <code>notify()</code>, and <code>notifyAll()</code> for <b>interthread communication</b>; state the rule that all three must be called from inside a synchronised context on the same object.",
    "Explain <b>spurious wakeups</b> and state the best-practice pattern: call <code>wait()</code> inside a <code>while</code> loop that rechecks the condition.",
    "Define <b>deadlock</b> and describe the canonical circular-wait scenario (thread A holds X waits for Y, thread B holds Y waits for X).",
    "State that <code>suspend()</code>, <code>resume()</code>, and <code>stop()</code> are <b>deprecated</b> — explain why each is unsafe — and use a <code>volatile</code> flag or <code>interrupt()</code> for a graceful shutdown instead.",
    "Use <code>getState()</code> and <code>Thread.State</code> to inspect a thread for <b>debugging</b>; know it is not a synchronisation mechanism.",
    "Define a <b>factory method</b> for threads — a static method that builds the object, calls <code>start()</code>, and returns it — and explain its readability advantage.",
  ],

  /* ---------- 2. Pre-quiz ---------- */
  preQuiz: [],

  /* ---------- 3. Theory ---------- */
  theory: [
    {
      id: "multithreading-intro",
      title: "What Is a Thread, and Why Multithreading?",
      body: `
        <p>A <b>multithreaded program</b> contains two or more parts that can run <b>concurrently</b>. Each part is a <b>thread</b>, and each thread defines a <i>separate path of execution</i> through the program.</p>

        <ul>
          <li>Multithreading is a specialised form of <b>multitasking</b>, which every modern OS supports.</li>
          <li>Java provides multithreading directly in the language — <code>java.lang.Thread</code>, <code>java.lang.Runnable</code>, <code>synchronized</code>, <code>wait</code>/<code>notify</code> — so it is usable in every Java program without extra libraries.</li>
        </ul>

        <h5>Process-based vs thread-based multitasking</h5>
        <ul>
          <li><b>Process-based</b> multitasking runs entire programs concurrently — a browser, a compiler, and an editor each run in separate <b>processes</b>. Processes are <b>heavyweight</b>, have <b>separate address spaces</b>, and communication between them (IPC) is expensive.</li>
          <li><b>Thread-based</b> multitasking runs multiple paths of execution inside <b>one</b> program. Threads are <b>lightweight</b>, <b>share</b> the same address space, and communicate cheaply. Context switching between threads is much less costly than between processes.</li>
        </ul>

        <h5>Concrete examples</h5>
        <ul>
          <li>A text editor formatting text <i>while</i> printing — two threads in one process.</li>
          <li>A network client downloading in the background while its UI stays responsive.</li>
          <li>An animation loop that sleeps between frames without freezing the rest of the app.</li>
        </ul>
      `,
      why: "Expect one MCQ or one-sentence short-answer on process vs thread. Don't confuse them.",
    },

    {
      id: "single-vs-multi",
      title: "Single-Threaded Event Loop vs Java Multithreading",
      body: `
        <p>A <b>single-threaded</b> runtime uses an <b>event loop</b> that polls an event queue and dispatches each event to a handler.</p>

        <ul>
          <li>Until an event handler <i>returns</i>, nothing else can execute.</li>
          <li>One slow or blocked handler dominates the whole system.</li>
          <li>If the single thread <b>blocks</b> waiting for a resource (disk, network, user input), the entire program stalls.</li>
        </ul>

        <h5>Java's advantage</h5>
        <ul>
          <li>No single polling loop. Each logical activity lives on its own thread.</li>
          <li>When one thread <b>blocks</b>, only <i>that</i> thread pauses — the others continue running.</li>
          <li>Idle CPU time (while waiting for I/O or user input) can be used productively by other threads.</li>
        </ul>

        <h5>Hardware reality</h5>
        <ul>
          <li>On a <b>single-core</b> CPU, threads <i>share</i> the core via time slicing — they do not truly run at the same instant.</li>
          <li>On a <b>multicore</b> CPU, multiple threads can execute <b>simultaneously</b> on different cores.</li>
        </ul>
      `,
      why: "'Why is multithreading better than an event loop?' is a one-paragraph short-answer staple.",
    },

    {
      id: "thread-states",
      title: "Thread Lifecycle — States and Transitions",
      body: `
        <p>A thread can exist in several states during its lifetime. Java models these with the <code>Thread.State</code> <b>enum</b>:</p>

        <table>
          <tr><th>Value</th><th>Meaning</th></tr>
          <tr><td><code>NEW</code></td><td>Thread has been created but not yet started (<code>start()</code> not called).</td></tr>
          <tr><td><code>RUNNABLE</code></td><td>Either currently executing or ready and waiting for a CPU time slice.</td></tr>
          <tr><td><code>BLOCKED</code></td><td>Suspended while waiting to acquire a monitor lock (e.g., trying to enter a <code>synchronized</code> method held by another thread).</td></tr>
          <tr><td><code>WAITING</code></td><td>Suspended by a call to <code>wait()</code> or <code>join()</code> with no timeout — waits indefinitely for an action by another thread.</td></tr>
          <tr><td><code>TIMED_WAITING</code></td><td>Same as <code>WAITING</code> but with a timeout: <code>sleep(ms)</code>, <code>wait(ms)</code>, <code>join(ms)</code>.</td></tr>
          <tr><td><code>TERMINATED</code></td><td>Thread has completed execution — <code>run()</code> returned (normally or via uncaught exception). Cannot restart.</td></tr>
        </table>

        <h5>Lifecycle diagram (in words)</h5>
        <pre><code>      ┌───────────┐
      │    NEW    │
      └─────┬─────┘
            │ start()
            ▼
      ┌───────────┐    wait/sleep/join     ┌─────────────────────┐
      │ RUNNABLE  │ ──────────────────────▶│ WAITING / TIMED_…   │
      │           │ ◀──────────────────────│                     │
      │           │   notify / timeout     └─────────────────────┘
      │           │
      │           │ enter synchronized(x)  ┌───────────┐
      │           │ ──────────────────────▶│  BLOCKED  │
      │           │ ◀──────────────────────│           │
      │           │   lock acquired        └───────────┘
      └─────┬─────┘
            │ run() returns / throws
            ▼
      ┌───────────┐
      │TERMINATED │
      └───────────┘</code></pre>

        <p>Use <code>Thread.State getState()</code> to inspect the current state. Note the <b>caveat</b>: the value may be stale the instant it is returned — never use <code>getState()</code> for synchronisation logic, only for debugging and monitoring.</p>

        <p>Older terminology used by Schildt includes <b>Running</b>, <b>Ready to run</b>, <b>Suspended</b>, <b>Blocked</b>, <b>Terminated</b>. The <code>Thread.State</code> enum collapses <i>running</i> and <i>ready</i> into the single <code>RUNNABLE</code> value.</p>
      `,
      why: "Naming all six <code>Thread.State</code> values and identifying the triggers between them is a near-certain question.",
    },

    {
      id: "priorities-context-switching",
      title: "Priorities and Context Switching",
      body: `
        <p>Every thread has an integer <b>priority</b> that hints to the scheduler which thread should get the CPU next. Priority does <b>not</b> make a thread run <i>faster</i> — it changes <i>when</i> it runs.</p>

        <ul>
          <li>Defined in <code>Thread</code> as <code>static final int</code> constants:
            <ul>
              <li><code>MIN_PRIORITY</code>  = 1</li>
              <li><code>NORM_PRIORITY</code> = 5   <i>(default)</i></li>
              <li><code>MAX_PRIORITY</code>  = 10</li>
            </ul>
          </li>
          <li>Get / set with <code>final int getPriority()</code> and <code>final void setPriority(int level)</code>.</li>
        </ul>

        <h5>Context switching — voluntary relinquishment</h5>
        <p>A running thread gives up the CPU when it:</p>
        <ul>
          <li>Calls <code>Thread.yield()</code> — politely steps aside.</li>
          <li>Calls <code>sleep(ms)</code> — pauses for a fixed time.</li>
          <li><b>Blocks</b> on I/O or on a monitor lock.</li>
        </ul>
        <p>When this happens, the scheduler examines every <i>ready</i> thread and picks the highest-priority one.</p>

        <h5>Context switching — preemption</h5>
        <p>A running thread can be <b>preempted</b> by a higher-priority thread that becomes ready:</p>
        <ul>
          <li>The lower-priority thread is paused immediately.</li>
          <li>The higher-priority thread takes the CPU.</li>
        </ul>
        <p>This is <b>preemptive multitasking</b> — the scheduler is the boss.</p>

        <h5>Practical reality</h5>
        <ul>
          <li>Not all platforms preempt equal-priority threads. On non-preemptive systems, equal-priority threads should occasionally call <code>yield()</code> to stay fair.</li>
          <li>I/O blocking <i>tends</i> to let other threads run, but you cannot rely on it for correctness. Design for portability.</li>
        </ul>
      `,
      why: "'Does a higher priority run faster?' → No — it influences scheduling. The preemption vs relinquishment split is the other popular angle.",
    },

    {
      id: "monitor-model",
      title: "The Monitor Model — Java's Lock",
      body: `
        <p>Concurrent code needs a way to stop two threads from clobbering shared data at once. Java uses the <b>monitor</b> — effectively a <b>mutual-exclusion lock</b>.</p>

        <h5>Key properties</h5>
        <ul>
          <li>Java does <b>not</b> have a separate <code>Monitor</code> class — <b>every object</b> has an implicit monitor.</li>
          <li>Only <b>one thread</b> can own an object's monitor at a time. When a thread acquires it, we say it has <b>entered the monitor</b>.</li>
          <li>Other threads that try to enter are <b>blocked</b> until the monitor is released.</li>
          <li>Monitors are <b>reentrant</b>: a thread that already owns the monitor can enter it again without blocking (e.g., one synchronised method calls another on the same object).</li>
        </ul>

        <h5>How Java acquires and releases monitors</h5>
        <ul>
          <li>Calling a <code>synchronized</code> <b>method</b> on an object automatically acquires that object's monitor on entry and releases it on return.</li>
          <li>A <code>synchronized(obj) { ... }</code> <b>block</b> acquires <code>obj</code>'s monitor for the block and releases it on exit, even if an exception propagates.</li>
        </ul>
      `,
      why: "'Every Java object has a monitor' is the single most-quoted sentence from this chapter.",
    },

    {
      id: "thread-class-runnable",
      title: "<code>Thread</code>, <code>Runnable</code>, and the Main Thread",
      body: `
        <p>Java's multithreading system is built on two pieces:</p>
        <ul>
          <li><b>The <code>Thread</code> class</b> — encapsulates a thread of control.</li>
          <li><b>The <code>Runnable</code> interface</b> — declares the single method <code>public void run()</code>, the code that runs on the thread.</li>
        </ul>

        <h5>Key <code>Thread</code> methods</h5>
        <table>
          <tr><th>Method</th><th>Purpose</th></tr>
          <tr><td><code>getName() / setName(String)</code></td><td>Read / change the thread's name (for debugging).</td></tr>
          <tr><td><code>getPriority() / setPriority(int)</code></td><td>Read / change the scheduling priority.</td></tr>
          <tr><td><code>isAlive()</code></td><td>Returns <code>true</code> while the thread has been started but not yet terminated.</td></tr>
          <tr><td><code>join()</code></td><td>Wait for the thread to die.</td></tr>
          <tr><td><code>run()</code></td><td>Entry point — override this to supply the thread's code.</td></tr>
          <tr><td><code>sleep(long ms)</code></td><td>Pause the <i>current</i> thread for at least <code>ms</code> milliseconds.</td></tr>
          <tr><td><code>start()</code></td><td>Register the thread with the scheduler and call <code>run()</code> in a new path of execution.</td></tr>
        </table>

        <h5>The main thread</h5>
        <p>When a Java program starts, the JVM automatically creates and runs one thread — the <b>main thread</b> — which executes <code>main(String[])</code>.</p>

        <ul>
          <li>Child threads are created from it.</li>
          <li>It is often the last thread to finish.</li>
          <li>It can run shutdown code before the program terminates.</li>
          <li>Obtain a reference with <code>Thread.currentThread()</code> — a static method that returns the currently executing thread.</li>
        </ul>

        <pre><code>class CurrentThreadDemo {
    public static void main(String[] args) {
        Thread t = Thread.currentThread();
        System.out.println("Current thread: " + t);
        t.setName("My Thread");
        System.out.println("After name change: " + t);
        try {
            for (int n = 5; n &gt; 0; n--) {
                System.out.print(n + " ");
                Thread.sleep(1000);
            }
        } catch (InterruptedException e) {
            System.out.println("Main thread interrupted");
        }
    }
}
// Current thread: Thread[#3,main,5,main]
// After name change: Thread[#3,My Thread,5,main]
// 5 4 3 2 1</code></pre>

        <p><code>Thread.sleep</code> declares <code>throws InterruptedException</code> — a checked exception you must catch or re-declare.</p>
      `,
      why: "Know the key <code>Thread</code> methods cold — there are always 1–2 MCQs that come down to recognising which method does what.",
    },

    {
      id: "creating-runnable",
      title: "Creating a Thread — Implementing <code>Runnable</code>",
      body: `
        <p>The simplest way to build a thread is to write a class that <code>implements Runnable</code> and supplies a <code>public void run()</code> method containing the thread's code. Pass an instance to a <code>Thread</code> object and call <code>start()</code>.</p>

        <pre><code>class MyThread implements Runnable {
    public void run() {
        for (int i = 0; i &lt; 5; i++) {
            System.out.println("From MyThread: " + i);
        }
    }
}

public class RunnableDemo {
    public static void main(String[] args) {
        MyThread myRunnable = new MyThread();
        Thread thread = new Thread(myRunnable, "My Runnable Thread");
        thread.start();
        for (int i = 0; i &lt; 5; i++) {
            System.out.println("From main thread: " + i);
        }
    }
}
// From main thread: 0
// From MyThread: 0
// From main thread: 1
// From MyThread: 1
// ... (interleavings vary — both run concurrently)</code></pre>

        <h5>The <code>Thread(Runnable, String)</code> constructor</h5>
        <ul>
          <li>First argument: an instance of a class that implements <code>Runnable</code>.</li>
          <li>Second argument: the thread's name, useful for debugging.</li>
          <li>After construction the thread is in the <code>NEW</code> state. <code>start()</code> moves it to <code>RUNNABLE</code>.</li>
        </ul>

        <blockquote>Do <b>not</b> call <code>run()</code> directly to start a thread — that would run the code on the <i>current</i> thread. You must call <code>start()</code>, which asks the JVM to invoke <code>run()</code> on a new thread.</blockquote>

        <p>The thread terminates when <code>run()</code> returns (normally or via an uncaught exception). Once terminated, a thread cannot be restarted.</p>
      `,
      why: "Code-writing question: 'create two threads using Runnable that each print 0..4 concurrently' — be ready.",
    },

    {
      id: "creating-extend",
      title: "Creating a Thread — Extending <code>Thread</code>",
      body: `
        <p>The alternative is to subclass <code>Thread</code> directly, override <code>run()</code>, construct the subclass, and call <code>start()</code>.</p>

        <pre><code>class MyThread extends Thread {
    MyThread(String name) { super(name); }

    public void run() {
        for (int i = 0; i &lt; 5; i++) {
            System.out.println("From MyThread: " + i);
        }
    }
}

public class ThreadDemo {
    public static void main(String[] args) {
        MyThread thread = new MyThread("My Extended Thread");
        thread.start();
        for (int i = 0; i &lt; 5; i++) {
            System.out.println("From main thread: " + i);
        }
    }
}</code></pre>

        <h5>Runnable vs extending Thread — which one?</h5>
        <p>Both approaches ultimately require overriding <code>run()</code>. The difference is <b>design flexibility</b>.</p>

        <ul>
          <li><b>Extend <code>Thread</code></b> when you actually want to customise thread behaviour itself — override other <code>Thread</code> methods, add per-thread state. Downside: Java supports single inheritance, so your class can no longer extend anything else.</li>
          <li><b>Implement <code>Runnable</code></b> when you only need to define what runs. Your class is still free to extend a domain superclass — cleaner object-oriented design. This is the <b>preferred</b> approach unless you have a specific reason to subclass <code>Thread</code>.</li>
        </ul>

        <h5>Multiple threads</h5>
        <p>Create multiple <code>Runnable</code> (or <code>Thread</code> subclass) instances, construct a <code>Thread</code> for each, and call <code>start()</code> on each. They run concurrently, interleaving however the scheduler sees fit.</p>

        <pre><code>Thread t1 = new Thread(new MyThread(), "Thread 1");
Thread t2 = new Thread(new MyThread(), "Thread 2");
t1.start(); t2.start();</code></pre>
      `,
      why: "'Compare extending Thread vs implementing Runnable' is a recurring short-answer.",
    },

    {
      id: "join-isalive",
      title: "<code>isAlive()</code> and <code>join()</code> — Waiting for a Thread",
      body: `
        <p>Two ways to find out whether another thread has finished.</p>

        <h5><code>boolean isAlive()</code></h5>
        <ul>
          <li>Returns <code>true</code> if the thread has been started and has not yet died.</li>
          <li>Pure <b>status check</b> — returns immediately, does <b>not</b> block.</li>
          <li>Use it when the calling thread wants to keep doing work and only occasionally check on another.</li>
        </ul>

        <pre><code>Thread t = new Thread(new MyThread(), "My Thread");
t.start();
while (t.isAlive()) {
    System.out.println("Waiting for My Thread to finish...");
    Thread.sleep(1000);   // inside try/catch InterruptedException
}
System.out.println("My Thread has finished.");</code></pre>

        <h5><code>void join() throws InterruptedException</code></h5>
        <ul>
          <li>The calling thread <b>waits</b> until the target thread terminates.</li>
          <li>Clean way to <b>synchronise</b> completion — no explicit polling.</li>
          <li>Overloads: <code>join(long millis)</code> and <code>join(long millis, int nanos)</code> wait at most the given time; execution resumes when the thread finishes <i>or</i> the timeout expires.</li>
          <li>Throws the checked <code>InterruptedException</code>.</li>
        </ul>

        <pre><code>Thread t = new Thread(new MyThread(), "My Thread");
t.start();
try {
    t.join();                      // wait for t to finish
} catch (InterruptedException e) {
    System.out.println("Main thread interrupted");
}
System.out.println("My Thread has finished.");</code></pre>

        <p><b>Rule of thumb</b>: <code>join()</code> when you want to block and wait; <code>isAlive()</code> when you just want to peek.</p>
      `,
      why: "<code>isAlive</code> vs <code>join</code> as a two-row compare is a guaranteed short-answer.",
    },

    {
      id: "synchronization",
      title: "Synchronization — Race Conditions and <code>synchronized</code>",
      body: `
        <p>When multiple threads touch the same data without coordination, the result depends on the <b>interleaving</b> of their operations — i.e., on scheduler whim. This is a <b>race condition</b>.</p>

        <h5>The canonical race — <code>count++</code></h5>
        <pre><code>class Counter {
    int count = 0;
    public void increment() { count++; }   // NOT atomic!
}

public static void main(String[] args) throws InterruptedException {
    Counter counter = new Counter();
    Thread t1 = new Thread(() -&gt; { for (int i = 0; i &lt; 1000; i++) counter.increment(); });
    Thread t2 = new Thread(() -&gt; { for (int i = 0; i &lt; 1000; i++) counter.increment(); });
    t1.start(); t2.start();
    t1.join();  t2.join();
    System.out.println("Final count: " + counter.count);    // expected 2000, sees e.g. 1931
}</code></pre>

        <p><code>count++</code> is <b>read → add → write</b>. Two threads interleaving these three steps can lose updates. The observed total is less than 2000 — data corruption.</p>

        <h5>Fix #1 — synchronised method</h5>
        <pre><code>class Counter {
    int count = 0;
    public synchronized void increment() {   // lock on 'this'
        count++;
    }
}
// Final count: 2000</code></pre>

        <p>Entering the method acquires <code>this</code>'s monitor. Any other thread calling <b>any</b> synchronised method on the <i>same instance</i> blocks until the current thread returns. The monitor is released on return (including exception propagation).</p>

        <h5>Fix #2 — synchronised block</h5>
        <p>Useful when you cannot modify the class itself (e.g., third-party code) or when only part of a method needs protection.</p>

        <pre><code>synchronized (objRef) {
    // statements protected by objRef's monitor
}</code></pre>

        <p>Two common flavours:</p>

        <pre><code>// (a) Lock the Counter from inside the class
public void increment() {
    synchronized (this) {
        count++;
    }
}

// (b) Lock from outside — works even when Counter is not synchronised
for (int i = 0; i &lt; 1000; i++) {
    synchronized (counter) {
        counter.increment();
    }
}</code></pre>

        <p>Both produce <code>Final count: 2000</code>. The block form gives <b>finer-grained</b> control — only the enclosed statements are serialised.</p>

        <h5>When you need synchronization</h5>
        <ul>
          <li>Multiple threads read <b>and</b> write the same field.</li>
          <li>A compound action (check-then-act, read-modify-write) must be atomic.</li>
          <li>One thread's writes must be <b>visible</b> to another (synchronised entry/exit also acts as a memory barrier). [VERIFY — JMM detail, not in slide.]</li>
        </ul>
      `,
      why: "The counter race + synchronised-method fix is a standard exam scenario. Be ready to predict the 'before' and 'after' outputs.",
    },

    {
      id: "interthread",
      title: "Interthread Communication — <code>wait</code>, <code>notify</code>, <code>notifyAll</code>",
      body: `
        <p>Synchronisation prevents races but doesn't let threads <i>coordinate</i>. Producers need to wait when the buffer is full; consumers need to wait when it's empty. Polling a flag wastes CPU. Java provides built-in <b>interthread communication</b> on every object.</p>

        <h5>The three methods (defined on <code>Object</code>)</h5>
        <ul>
          <li><code>final void wait() throws InterruptedException</code> — the calling thread <b>releases the monitor</b> and enters the <b>WAITING</b> state.</li>
          <li><code>final void notify()</code> — wakes <b>one</b> thread waiting on the same object.</li>
          <li><code>final void notifyAll()</code> — wakes <b>all</b> threads waiting on the same object; only one will get the monitor, the others block until it's released.</li>
          <li>Timed overloads: <code>wait(long ms)</code> and <code>wait(long ms, int nanos)</code>.</li>
        </ul>

        <h5>The non-negotiable rule</h5>
        <blockquote>All three methods must be called on an object whose monitor the current thread <b>owns</b> — i.e., from inside a <code>synchronized</code> method or <code>synchronized(obj)</code> block. Calling them outside raises <code>IllegalMonitorStateException</code>.</blockquote>

        <h5>Spurious wakeups</h5>
        <p>A waiting thread may, rarely, wake up <b>without</b> any <code>notify</code> / <code>notifyAll</code> — a <b>spurious wakeup</b>. Therefore:</p>

        <blockquote><b>Always</b> call <code>wait()</code> inside a <code>while</code> loop that rechecks the condition.</blockquote>

        <pre><code>synchronized (obj) {
    while (!condition) {
        obj.wait();          // releases monitor; reacquires on wake
    }
    // safe: condition is true AND we hold the monitor
}</code></pre>

        <h5>Broken example — without wait/notify</h5>
        <pre><code>class Q {
    int n;
    synchronized int get()  { System.out.println("Got: " + n); return n; }
    synchronized void put(int n) { this.n = n; System.out.println("Put: " + n); }
}
// Output is a mess of repeated Gets and skipped Puts — no coordination.</code></pre>

        <h5>Fixed example — classic producer/consumer</h5>
        <pre><code>class Q {
    int n;
    boolean valueSet = false;

    synchronized int get() {
        while (!valueSet) {
            try { wait(); } catch (InterruptedException e) { }
        }
        System.out.println("Got: " + n);
        valueSet = false;
        notify();
        return n;
    }

    synchronized void put(int n) {
        while (valueSet) {
            try { wait(); } catch (InterruptedException e) { }
        }
        this.n = n;
        valueSet = true;
        System.out.println("Put: " + n);
        notify();
    }
}
// Put: 0 / Got: 0 / Put: 1 / Got: 1 / ... — perfect alternation.</code></pre>

        <p><code>notify()</code> wakes one waiter at a time; <code>notifyAll()</code> is safer when multiple distinct conditions share a monitor, at the cost of some extra wake-and-recheck work.</p>
      `,
      why: "Producer/consumer with wait/notify is the set-piece long-answer of this chapter. Memorise the structure.",
    },

    {
      id: "deadlock",
      title: "Deadlock",
      body: `
        <p><b>Deadlock</b> is a multitasking error in which two or more threads hold locks on different synchronised objects and each waits for the other to release — <i>forever</i>. It is a <b>circular wait</b>.</p>

        <h5>Canonical scenario</h5>
        <ul>
          <li>Thread A acquires the lock on object <b>X</b>.</li>
          <li>Thread B acquires the lock on object <b>Y</b>.</li>
          <li>Thread A tries to acquire <b>Y</b> → blocks.</li>
          <li>Thread B tries to acquire <b>X</b> → blocks.</li>
          <li>Neither can proceed, neither releases, the program freezes.</li>
        </ul>

        <h5>Why deadlock is hard to debug</h5>
        <ul>
          <li>Occurs only with specific timings — may pass all local testing.</li>
          <li>Can involve more than two threads or more than two locks in complex chains.</li>
          <li>No exception is thrown; CPU usage may be low; the program just <b>freezes</b>.</li>
          <li>Does not resolve automatically — recovery typically means killing the process.</li>
        </ul>

        <h5>Example — the classic A/B pair</h5>
        <pre><code>class A {
    synchronized void foo(B b) {
        String name = Thread.currentThread().getName();
        System.out.println(name + " entered A.foo");
        try { Thread.sleep(100); } catch (InterruptedException e) { }
        System.out.println(name + " trying to call B.last()");
        b.last();                                   // needs B's lock
    }
    synchronized void last() { System.out.println("Inside A.last"); }
}
class B {
    synchronized void bar(A a) {
        String name = Thread.currentThread().getName();
        System.out.println(name + " entered B.bar");
        try { Thread.sleep(100); } catch (InterruptedException e) { }
        System.out.println(name + " trying to call A.last()");
        a.last();                                   // needs A's lock
    }
    synchronized void last() { System.out.println("Inside B.last"); }
}
// Two threads: one calls a.foo(b), another calls b.bar(a).
// Each grabs one lock, sleeps, then tries to grab the other → freeze.</code></pre>

        <h5>Avoidance (high level)</h5>
        <ul>
          <li>Always acquire locks in the same <b>global order</b> — every code path that needs both X and Y takes X first, then Y.</li>
          <li>Use <b>timeouts</b> or <code>tryLock</code> (<code>java.util.concurrent.locks</code>) instead of blocking <code>synchronized</code> when feasible. [VERIFY — beyond slide scope.]</li>
          <li>Keep critical sections <b>short</b>; release locks as soon as possible.</li>
        </ul>
      `,
      why: "'Define deadlock + give an example' is guaranteed on any multithreading paper.",
    },

    {
      id: "deprecated-control",
      title: "Deprecated Thread Control — Why You Must Not Use Them",
      body: `
        <p>Early Java (before Java 2) let callers control other threads with <code>suspend()</code>, <code>resume()</code>, and <code>stop()</code>. All three are now <b>deprecated</b>, annotated <code>@Deprecated(forRemoval = true)</code>, and must not be used.</p>

        <h5>Why <code>suspend()</code> is unsafe</h5>
        <ul>
          <li>A suspended thread still <b>holds every lock</b> it owned.</li>
          <li>Other threads trying to acquire those locks block <b>forever</b>.</li>
          <li>Result: easy deadlock and general instability.</li>
        </ul>

        <h5>Why <code>resume()</code> is deprecated</h5>
        <p><code>resume()</code> is harmless on its own, but it only makes sense paired with <code>suspend()</code>. Since <code>suspend()</code> is unsafe, <code>resume()</code> is unusable.</p>

        <h5>Why <code>stop()</code> is dangerous</h5>
        <ul>
          <li>Terminates the thread <b>immediately</b>, releasing its locks <b>automatically</b>.</li>
          <li>If the thread was mid-update of shared data, the data is left in an <b>inconsistent / corrupted</b> state.</li>
          <li>Other threads may then see the broken state and fail unpredictably.</li>
        </ul>

        <h5>Modern safe approach — self-managed shutdown</h5>
        <p>Don't force a thread to stop. Ask it to stop, and let it exit <b>gracefully</b>. Common pattern: a <code>volatile</code> boolean flag the run-loop checks.</p>

        <pre><code>class MyThread implements Runnable {
    private volatile boolean running = true;

    public void run() {
        while (running) {
            // do work, ideally checking the flag often enough
        }
    }

    public void stopThread() {
        running = false;     // no force, no corruption
    }
}</code></pre>

        <p>For threads that may block (on I/O, <code>sleep</code>, <code>wait</code>, <code>join</code>), call <code>Thread.interrupt()</code> on them — this sets the interrupt status <i>and</i> throws <code>InterruptedException</code> out of any blocking call, giving the thread a chance to finish cleanup and return.</p>
      `,
      why: "'Why is <code>stop()</code> dangerous?' is a one-line high-yield answer. Memorise it.",
    },

    {
      id: "get-state",
      title: "Inspecting a Thread with <code>getState()</code>",
      body: `
        <p><code>Thread.State getState()</code> returns the thread's state at the moment of the call, as a value of the <code>Thread.State</code> enum.</p>

        <pre><code>Thread.State ts = thrd.getState();
if (ts == Thread.State.RUNNABLE) {
    // thread is ready or running
}</code></pre>

        <h5>Critical caveat</h5>
        <p>The returned value can go <b>stale instantly</b> — the thread may transition into another state the next moment. Never use <code>getState()</code> to drive synchronisation logic — that would be racy by definition.</p>

        <h5>What it <i>is</i> good for</h5>
        <ul>
          <li>Debugging.</li>
          <li>Monitoring / profiling tools.</li>
          <li>Logging and diagnostic snapshots.</li>
        </ul>

        <p>For coordination, use <code>join()</code>, <code>wait</code>/<code>notify</code>, or higher-level concurrency primitives — never <code>getState()</code>.</p>
      `,
      why: "'Why shouldn't you synchronise on getState()?' — one-sentence answer: it's stale the moment you get it.",
    },

    {
      id: "factory-method",
      title: "Factory Methods for Threads",
      body: `
        <p>A <b>factory method</b> is typically a <code>static</code> method that returns a ready-to-use object. For threads, a factory method creates the <code>Thread</code>, calls <code>start()</code> on it, and returns it — creating + starting in one step.</p>

        <pre><code>// A factory method that creates and starts a thread.
public static NewThread createAndStart() {
    NewThread myThrd = new NewThread();
    myThrd.t.start();
    return myThrd;
}</code></pre>

        <h5>Before vs after</h5>
        <pre><code>// Traditional — two steps, easy to forget start()
NewThread nt = new NewThread();
nt.t.start();

// With factory method — one step
NewThread nt = NewThread.createAndStart();</code></pre>

        <p>If you don't need the reference afterwards, you can skip the factory entirely:</p>
        <pre><code>new NewThread().t.start();</code></pre>
        <p>But in real applications you usually do want the reference (to <code>join</code>, to inspect, to cancel), so the factory pattern is generally the cleaner option.</p>
      `,
      why: "A one-paragraph short answer defining factory method + showing before/after code is easy marks.",
    },
  ],

  /* ---------- 4. Compare tables ---------- */
  tables: [
    {
      id: "table-process-vs-thread",
      title: "Process-based vs thread-based multitasking",
      headers: ["Aspect", "Process-based", "Thread-based"],
      rows: [
        ["Smallest unit",          "Entire program",                      "Thread within a program"],
        ["Weight",                  "Heavyweight",                        "Lightweight"],
        ["Address space",           "Separate per process",               "Shared within a process"],
        ["Communication",           "IPC — expensive, limited",           "Interthread — inexpensive"],
        ["Context-switch cost",     "High",                                "Low"],
        ["Scheduled by",            "OS",                                 "JVM / OS"],
      ],
    },
    {
      id: "table-thread-states",
      title: "<code>Thread.State</code> — values and triggers",
      headers: ["State", "Meaning", "How entered"],
      rows: [
        ["<code>NEW</code>",             "Created but not started",                            "<code>new Thread(...)</code>"],
        ["<code>RUNNABLE</code>",        "Executing or ready for CPU",                        "<code>start()</code>; waking from wait/sleep/join"],
        ["<code>BLOCKED</code>",         "Waiting to acquire a monitor lock",                  "Trying to enter <code>synchronized</code> held by another thread"],
        ["<code>WAITING</code>",         "Indefinitely waiting for another thread's action",   "<code>wait()</code>, <code>join()</code> (no timeout)"],
        ["<code>TIMED_WAITING</code>",   "Waiting with a timeout",                             "<code>sleep(ms)</code>, <code>wait(ms)</code>, <code>join(ms)</code>"],
        ["<code>TERMINATED</code>",      "Finished execution",                                 "<code>run()</code> returned or threw"],
      ],
    },
    {
      id: "table-thread-methods",
      title: "Key <code>Thread</code> methods",
      headers: ["Method", "Purpose"],
      rows: [
        ["<code>start()</code>",                     "Launch the thread — schedules <code>run()</code> to execute on a new path"],
        ["<code>run()</code>",                       "Entry point; override to supply thread's code"],
        ["<code>sleep(long ms)</code>",               "Pause the CURRENT thread for at least <code>ms</code> (throws <code>InterruptedException</code>)"],
        ["<code>isAlive()</code>",                   "True if started and not yet terminated (non-blocking)"],
        ["<code>join()</code>",                      "Caller waits for this thread to die (blocking; throws <code>InterruptedException</code>)"],
        ["<code>getName() / setName(String)</code>", "Read / change the debug name"],
        ["<code>getPriority() / setPriority(int)</code>", "Read / change scheduling priority (1–10)"],
        ["<code>currentThread()</code>",             "Static — returns the thread running this call"],
        ["<code>getState()</code>",                  "Returns <code>Thread.State</code> — for debugging only"],
        ["<code>interrupt()</code>",                 "Set interrupt status; unblocks sleep/wait/join"],
      ],
    },
    {
      id: "table-priority-constants",
      title: "Thread priority constants",
      headers: ["Constant", "Value", "Notes"],
      rows: [
        ["<code>Thread.MIN_PRIORITY</code>",   "1",   "Lowest"],
        ["<code>Thread.NORM_PRIORITY</code>",  "5",   "<b>Default</b> priority for new threads"],
        ["<code>Thread.MAX_PRIORITY</code>",   "10",  "Highest"],
      ],
    },
    {
      id: "table-runnable-vs-extend",
      title: "Implement <code>Runnable</code> vs extend <code>Thread</code>",
      headers: ["Aspect", "Implements <code>Runnable</code>", "Extends <code>Thread</code>"],
      rows: [
        ["What you override",           "<code>run()</code>",                                    "<code>run()</code> (and optionally others)"],
        ["Can extend another class?",   "<b>Yes</b>",                                            "<b>No</b> — single inheritance is used up"],
        ["Best when",                   "You only want to define the thread's work",            "You want to customise thread behaviour itself"],
        ["OO design",                   "Cleaner separation",                                    "Tighter coupling to <code>Thread</code>"],
        ["Recommended by Schildt?",     "<b>Yes</b>, for most cases",                            "Only when you need to specialise <code>Thread</code>"],
      ],
    },
    {
      id: "table-sync-method-vs-block",
      title: "Synchronised method vs synchronised block",
      headers: ["Aspect", "<code>synchronized</code> method", "<code>synchronized(obj)</code> block"],
      rows: [
        ["Lock acquired",              "The method's owning object (<code>this</code>) — or the <code>Class</code> for static methods", "Whichever object <code>obj</code> you name"],
        ["Granularity",                 "Entire method body",                                                                              "Any range of statements"],
        ["Works on third-party class?", "Only if the class itself is synchronized",                                                        "<b>Yes</b> — you lock from outside"],
        ["Typical use",                 "Protect small, self-contained invariants",                                                        "Fine-grained critical section, multiple locks"],
      ],
    },
    {
      id: "table-wait-notify",
      title: "<code>wait</code> / <code>notify</code> / <code>notifyAll</code>",
      headers: ["Method", "Effect", "Must hold monitor?"],
      rows: [
        ["<code>wait()</code>",         "Release monitor, enter WAITING, wake on notify or (rare) spuriously",    "<b>Yes</b>"],
        ["<code>wait(long ms)</code>", "Same, but also wake when timeout expires",                                "<b>Yes</b>"],
        ["<code>notify()</code>",      "Wake ONE waiting thread (JVM's choice)",                                  "<b>Yes</b>"],
        ["<code>notifyAll()</code>",   "Wake ALL waiting threads; only one will actually get the monitor",        "<b>Yes</b>"],
      ],
    },
    {
      id: "table-deprecated",
      title: "Deprecated control methods — why avoid",
      headers: ["Method", "Danger"],
      rows: [
        ["<code>suspend()</code>",  "Suspended thread retains all its locks → easy deadlock"],
        ["<code>resume()</code>",   "Only useful with <code>suspend()</code>, which is unsafe"],
        ["<code>stop()</code>",     "Abrupt termination releases locks mid-update → inconsistent / corrupt shared data"],
      ],
    },
  ],

  /* ---------- 5. Edge Cases ---------- */
  edgeCases: [
    {
      fact: "<code>start()</code> runs the code on a new thread; <code>run()</code> called directly runs it on the current thread.",
      explain: "Direct <code>run()</code> invocation bypasses the JVM's thread machinery — you get a normal method call. <code>start()</code> is what schedules <code>run()</code> as a fresh path of execution.",
      link: "creating-runnable",
    },
    {
      fact: "A thread cannot be restarted after it terminates.",
      explain: "Once <code>run()</code> returns (or throws), the thread is in <code>TERMINATED</code>. Calling <code>start()</code> again throws <code>IllegalThreadStateException</code>.",
      link: "thread-states",
    },
    {
      fact: "Higher thread priority does NOT make a thread run faster.",
      explain: "Priority only influences when the scheduler picks the thread to run. On a busy CPU a high-priority thread runs <i>more often</i>, not <i>faster per cycle</i>.",
      link: "priorities-context-switching",
    },
    {
      fact: "Thread priorities are portable in theory but implementation-dependent in practice.",
      explain: "The OS scheduler has the last word. On some platforms, equal-priority threads are not preempted at all — hence the advice to call <code>yield()</code> for fairness.",
      link: "priorities-context-switching",
    },
    {
      fact: "Monitors are <b>reentrant</b>.",
      explain: "The thread that already holds an object's monitor can re-enter any synchronised method or block on that object without blocking itself — essential for synchronised methods calling other synchronised methods on the same object.",
      link: "monitor-model",
    },
    {
      fact: "<code>sleep()</code> pauses the CURRENT thread only.",
      explain: "It is <code>static</code>. Calling <code>t.sleep(1000)</code> on another thread object still pauses the thread that <i>called</i> it, not <code>t</code>. Don't let the syntax mislead you.",
      link: "thread-class-runnable",
    },
    {
      fact: "<code>Thread.sleep</code> and <code>join</code> throw <code>InterruptedException</code> — a checked exception.",
      explain: "You must catch or declare it. The exception also clears the thread's interrupted flag.",
      link: "join-isalive",
    },
    {
      fact: "<code>wait</code>, <code>notify</code>, and <code>notifyAll</code> MUST be called from inside a synchronised block on the SAME object.",
      explain: "Otherwise the JVM throws <code>IllegalMonitorStateException</code>. The methods belong to <code>Object</code>, not <code>Thread</code>.",
      link: "interthread",
    },
    {
      fact: "<code>wait()</code> releases the monitor. <code>sleep()</code> does NOT.",
      explain: "A sleeping thread keeps every lock it holds — that is why <code>sleep</code> inside a synchronised block doesn't let other threads in. <code>wait()</code> explicitly gives up the monitor so another thread can notify.",
      link: "interthread",
    },
    {
      fact: "A waiting thread can wake up <i>spuriously</i>, without any notify.",
      explain: "Modern JVMs allow (rare) unexplained wakeups. Always wrap <code>wait()</code> in a <code>while (!condition)</code> loop that rechecks.",
      link: "interthread",
    },
    {
      fact: "<code>notify()</code> wakes ONE waiter; the JVM chooses which.",
      explain: "If several threads wait on the same object, <code>notify</code> picks one — you don't control which. Use <code>notifyAll()</code> when multiple distinct conditions share a monitor.",
      link: "interthread",
    },
    {
      fact: "Synchronising on a literal <code>String</code> or a boxed <code>Integer</code> is dangerous.",
      explain: "Those objects may be interned or cached and shared across unrelated code — another class could lock the same object by coincidence. Synchronise on a dedicated private <code>final</code> <code>Object</code> field. [VERIFY — standard Java guidance.]",
      link: "synchronization",
    },
    {
      fact: "<code>getState()</code> is debug-only — its result is stale the moment it returns.",
      explain: "The thread may transition to another state before your next line of code. Never use it to decide whether to proceed or not.",
      link: "get-state",
    },
    {
      fact: "<code>suspend()</code> doesn't release locks; <code>stop()</code> releases them too aggressively.",
      explain: "Both are deprecated. <code>suspend()</code> causes deadlocks because it freezes a locked thread; <code>stop()</code> mid-update leaves shared data inconsistent.",
      link: "deprecated-control",
    },
    {
      fact: "A graceful-shutdown flag should be declared <code>volatile</code>.",
      explain: "Without <code>volatile</code>, the writing thread's update might not be visible to the running thread, which could loop forever on a stale cached copy.",
      link: "deprecated-control",
    },
    {
      fact: "On a single-core CPU, threads don't truly run simultaneously — they share via time slicing.",
      explain: "The <i>appearance</i> of concurrency comes from rapid context switches. On multicore CPUs, multiple threads can genuinely execute in parallel.",
      link: "single-vs-multi",
    },
    {
      fact: "Every class implicitly has access to <code>wait</code>/<code>notify</code>/<code>notifyAll</code> — they're defined on <code>Object</code>.",
      explain: "That's why you can call <code>lock.wait()</code> on any reference, not just special lock classes. Ch.8's <code>Object</code> section already hinted at this.",
      link: "interthread",
    },
  ],

  /* ---------- 6. Common Mistakes ---------- */
  commonMistakes: [
    {
      wrong: "Calling <code>thread.run()</code> directly to launch a new thread.",
      correct: "Call <code>thread.start()</code>. <code>start()</code> schedules <code>run()</code> on a new path of execution; <code>run()</code> by itself is a plain method call on the current thread.",
      why: "Only <code>start()</code> asks the JVM to create a new OS-level thread.",
    },
    {
      wrong: "Calling <code>t.start()</code> twice on the same thread.",
      correct: "Build a new <code>Thread</code> object — threads aren't reusable.",
      why: "A terminated thread cannot be restarted; a second <code>start()</code> call on any started thread throws <code>IllegalThreadStateException</code>.",
    },
    {
      wrong: "Writing <code>Thread.sleep(1000);</code> without handling <code>InterruptedException</code>.",
      correct: "Wrap in <code>try/catch (InterruptedException e)</code> or declare <code>throws InterruptedException</code>.",
      why: "It's a checked exception — the compiler refuses to let you silently ignore it.",
    },
    {
      wrong: "Assuming <code>t.sleep(1000)</code> pauses thread <code>t</code>.",
      correct: "<code>sleep</code> is <code>static</code> — it pauses the thread that CALLS it, regardless of the receiver.",
      why: "The IDE or compiler may warn, but the semantics are always 'pause me'.",
    },
    {
      wrong: "Using <code>synchronized</code> on a local variable or a <code>String</code> literal.",
      correct: "Synchronise on <code>this</code> or on a dedicated <code>private final Object lock = new Object();</code> held by the class.",
      why: "Local variables vanish before other threads can see them; interned Strings are shared, so unrelated code may lock the same object by accident.",
    },
    {
      wrong: "Calling <code>wait()</code> outside any <code>synchronized</code> block.",
      correct: "Wrap the call in <code>synchronized (obj)</code> (or in a synchronised method on <code>obj</code>) and call <code>obj.wait()</code>.",
      why: "Without holding <code>obj</code>'s monitor, the JVM throws <code>IllegalMonitorStateException</code>.",
    },
    {
      wrong: "Using <code>if (!condition) obj.wait();</code>.",
      correct: "Use <code>while (!condition) obj.wait();</code>.",
      why: "Spurious wakeups and 'notify without state change' can wake the thread while the condition is still false. Always recheck in a loop.",
    },
    {
      wrong: "Calling <code>sleep()</code> when what you mean is 'wait until this condition is true'.",
      correct: "Use <code>wait()</code> + <code>notify()</code> — the thread relinquishes the monitor and wakes on an explicit signal, not a timer.",
      why: "<code>sleep</code> keeps every lock and wakes on a clock, not an event — it's the wrong primitive for coordination.",
    },
    {
      wrong: "Forgetting to synchronise all accesses to shared data — only the writes, not the reads.",
      correct: "Protect both reads and writes; or use <code>volatile</code> for simple single-variable visibility; or use atomic classes from <code>java.util.concurrent.atomic</code>.",
      why: "Without synchronisation, a reader may see stale cached values or torn writes — the correctness problem is subtle but real.",
    },
    {
      wrong: "Acquiring locks in different orders in different code paths.",
      correct: "Pick a <b>global lock order</b> and stick to it everywhere — always X before Y, never Y before X.",
      why: "Mixed acquisition order is the classic recipe for deadlock.",
    },
    {
      wrong: "Using <code>suspend()</code>, <code>resume()</code>, or <code>stop()</code> to control threads.",
      correct: "Use a <code>volatile boolean</code> flag and/or <code>Thread.interrupt()</code> for cooperative shutdown.",
      why: "All three are deprecated and unsafe — suspend holds locks, stop leaves data corrupt.",
    },
    {
      wrong: "Using <code>getState()</code> to decide whether to proceed: <code>if (t.getState() == RUNNABLE) ...</code>.",
      correct: "Use <code>join()</code> or <code>wait</code>/<code>notify</code> for coordination. <code>getState()</code> is for debugging.",
      why: "The returned state is stale the moment it returns — any decision based on it is racy.",
    },
    {
      wrong: "Calling <code>notifyAll()</code> without changing the shared state first.",
      correct: "Update the condition variable INSIDE the synchronised block, <i>then</i> call <code>notify()</code>/<code>notifyAll()</code>.",
      why: "Woken threads recheck their condition. If nothing changed, they just <code>wait()</code> again — wasteful churn.",
    },
    {
      wrong: "Extending <code>Thread</code> when all you want is some code to run concurrently.",
      correct: "Implement <code>Runnable</code> — keeps single-inheritance available for real OO design.",
      why: "Extending <code>Thread</code> ties you to it permanently. Prefer composition over inheritance.",
    },
    {
      wrong: "Ignoring <code>InterruptedException</code> with an empty catch block.",
      correct: "At minimum, restore the interrupt flag: <code>Thread.currentThread().interrupt();</code>. Usually you should exit the loop or rethrow.",
      why: "Silently swallowing the interrupt means the caller who asked you to stop has no way to enforce it.",
    },
    {
      wrong: "Synchronising on the thread object itself: <code>synchronized (thread) { ... }</code>.",
      correct: "Synchronise on the <b>shared data</b> you're protecting, or a dedicated lock object.",
      why: "<code>Thread</code> objects are used internally by <code>join()</code>; locking on them can interfere with JVM behaviour. [VERIFY]",
    },
  ],

  /* ---------- 7. Flashcards ---------- */
  flashcards: [
    { front: "Thread (one-line definition)", back: "An independent path of execution within a program. A multithreaded program has two or more threads running concurrently, each with its own stack but sharing the process's heap." },
    { front: "Process-based vs thread-based multitasking", back: "Process-based: whole programs, heavyweight, separate address spaces, expensive IPC. Thread-based: paths within one program, lightweight, shared address space, cheap communication." },
    { front: "Six Thread.State values", back: "<code>NEW</code>, <code>RUNNABLE</code>, <code>BLOCKED</code>, <code>WAITING</code>, <code>TIMED_WAITING</code>, <code>TERMINATED</code>." },
    { front: "Thread priority constants", back: "<code>MIN_PRIORITY</code>=1, <code>NORM_PRIORITY</code>=5 (default), <code>MAX_PRIORITY</code>=10. Priority hints the scheduler — it doesn't make a thread run faster." },
    { front: "Two ways a thread gives up the CPU", back: "<b>Voluntary</b>: <code>yield()</code>, <code>sleep()</code>, or blocks on I/O or a lock. <b>Preemption</b>: a higher-priority thread becomes ready and takes over." },
    { front: "Monitor (Java)", back: "Java's mutual-exclusion lock. Every object has one. Only one thread can hold it at a time; monitors are reentrant for the owning thread. Acquired by entering a <code>synchronized</code> method or block; released on exit." },
    { front: "Two ways to create a thread", back: "(1) Implement <code>Runnable</code> and pass the instance to a <code>new Thread(runnable, name)</code>. (2) Subclass <code>Thread</code> and override <code>run()</code>. Start either with <code>start()</code>." },
    { front: "Main thread", back: "The thread created automatically by the JVM that runs <code>main(String[])</code>. Obtain a reference with <code>Thread.currentThread()</code>." },
    { front: "<code>start()</code> vs <code>run()</code>", back: "<code>start()</code> launches the thread — schedules <code>run()</code> on a new path of execution. Calling <code>run()</code> directly just runs the code on the current thread." },
    { front: "<code>isAlive()</code> vs <code>join()</code>", back: "<code>isAlive()</code>: non-blocking status check — true if started and not terminated. <code>join()</code>: blocks the caller until the target thread dies. <code>join(ms)</code> takes a timeout." },
    { front: "Race condition (one line)", back: "Unsynchronised concurrent access to shared data where the outcome depends on timing — e.g., two threads each doing <code>count++</code> losing updates." },
    { front: "Synchronised method vs synchronised block", back: "Method: locks the owning object (<code>this</code>) for the entire body. Block: <code>synchronized(obj) { ... }</code> locks whatever object you name, only for the enclosed statements — useful with third-party classes or for fine-grained control." },
    { front: "wait / notify / notifyAll — where?", back: "Defined on <code>Object</code>, so every class has them. Must be called while holding the monitor of the object you call them on — inside a <code>synchronized</code> method or block — otherwise <code>IllegalMonitorStateException</code>." },
    { front: "Does <code>sleep()</code> release the monitor?", back: "No. The sleeping thread keeps every lock it holds. Only <code>wait()</code> releases the monitor." },
    { front: "Spurious wakeup", back: "A rare wake-up of a waiting thread without <code>notify</code>/<code>notifyAll</code>. Always wrap <code>wait()</code> in <code>while (!condition)</code> to recheck on wake." },
    { front: "Deadlock", back: "Two or more threads each hold a lock the other needs and wait for each other forever — a circular wait. Hard to reproduce; no exception is thrown; the program freezes." },
    { front: "Why are suspend/resume/stop deprecated?", back: "<code>suspend()</code>: holds locks, causing deadlock. <code>stop()</code>: forcibly releases locks mid-update, leaving data corrupt. <code>resume()</code>: only useful with suspend, which is unsafe." },
    { front: "Safe shutdown pattern", back: "Cooperative: a <code>volatile boolean running</code> flag the run-loop checks, plus <code>Thread.interrupt()</code> to unblock any <code>sleep</code>/<code>wait</code>/<code>join</code>." },
    { front: "Purpose of <code>getState()</code>", back: "Debugging and monitoring only. The returned value is stale immediately — do NOT use it for synchronisation." },
    { front: "Thread factory method", back: "A static method that builds a thread, calls <code>start()</code>, and returns the object — creates + starts in one step. Makes calling code cleaner." },
  ],

  /* ---------- 8. Exam Questions ---------- */
  examQuestions: {
    mcq: [
      {
        q: "Java's multithreading is best described as:",
        options: [
          "Process-based multitasking",
          "A specialised form of multitasking where each thread is an independent path of execution",
          "Parallel execution that always runs on multiple cores",
          "Cooperative multitasking using a single event loop",
        ],
        answer: 1,
        why: "Threads are independent paths of execution within one program — a specialised form of multitasking.",
      },
      {
        q: "Which is TRUE of threads compared to processes?",
        options: [
          "Threads have separate address spaces",
          "Threads are heavyweight and expensive to switch",
          "Threads share the same address space and switch cheaply",
          "Threads cannot communicate with each other",
        ],
        answer: 2,
        why: "Threads share memory and are cheap to context-switch. That's why interthread communication is inexpensive.",
      },
      {
        q: "The default priority of a newly created thread is:",
        options: ["1", "5", "10", "0"],
        answer: 1,
        why: "<code>NORM_PRIORITY</code> = 5.",
      },
      {
        q: "Which statement about thread priorities is TRUE?",
        options: [
          "A higher-priority thread always finishes its work before a lower-priority thread",
          "Priority is a hint to the scheduler — it affects which thread is picked to run, not how fast it runs",
          "Java guarantees strict priority-based preemption on all platforms",
          "Priority determines how many CPU cores a thread can use",
        ],
        answer: 1,
        why: "Priority is advisory and its effect depends on the platform scheduler.",
      },
      {
        q: "Which <code>Thread.State</code> describes a thread that has called <code>sleep(1000)</code>?",
        options: ["<code>BLOCKED</code>", "<code>WAITING</code>", "<code>TIMED_WAITING</code>", "<code>RUNNABLE</code>"],
        answer: 2,
        why: "<code>sleep(ms)</code> → <code>TIMED_WAITING</code>. <code>BLOCKED</code> is for waiting on a monitor lock; <code>WAITING</code> is indefinite (no timeout).",
      },
      {
        q: "Which method must you call to actually start a thread's concurrent execution?",
        options: ["<code>run()</code>", "<code>start()</code>", "<code>launch()</code>", "<code>execute()</code>"],
        answer: 1,
        why: "<code>start()</code> schedules <code>run()</code> on a new thread. Calling <code>run()</code> directly executes on the current thread.",
      },
      {
        q: "What happens if you call <code>start()</code> twice on the same thread?",
        options: [
          "Nothing — the second call is ignored",
          "The thread restarts from the beginning",
          "An <code>IllegalThreadStateException</code> is thrown",
          "Two new threads begin executing",
        ],
        answer: 2,
        why: "A thread is single-use. A terminated thread cannot be restarted; even calling <code>start</code> on an already-started thread throws.",
      },
      {
        q: "Which method blocks the caller until the target thread terminates?",
        options: ["<code>isAlive()</code>", "<code>sleep()</code>", "<code>join()</code>", "<code>yield()</code>"],
        answer: 2,
        why: "<code>join()</code> waits for the target thread to die. <code>isAlive</code> is a non-blocking status check.",
      },
      {
        q: "Which exception must be handled when calling <code>Thread.sleep</code> or <code>join</code>?",
        options: [
          "<code>IllegalMonitorStateException</code>",
          "<code>RuntimeException</code>",
          "<code>InterruptedException</code>",
          "<code>IOException</code>",
        ],
        answer: 2,
        why: "Both methods declare <code>throws InterruptedException</code>, a checked exception.",
      },
      {
        q: "Where in <code>Object</code> does <code>wait()</code> actually live?",
        options: [
          "In <code>Thread</code>, not <code>Object</code>",
          "In <code>Object</code>, available to every class",
          "In <code>Runnable</code>",
          "In <code>java.util.concurrent</code>",
        ],
        answer: 1,
        why: "<code>wait</code>/<code>notify</code>/<code>notifyAll</code> are defined on <code>Object</code>, so every class inherits them.",
      },
      {
        q: "Which of these must be TRUE when calling <code>obj.wait()</code>?",
        options: [
          "The current thread must hold <code>obj</code>'s monitor",
          "The current thread must be the main thread",
          "<code>obj</code> must be a <code>Thread</code>",
          "The call must be inside a <code>finally</code> block",
        ],
        answer: 0,
        why: "Otherwise the JVM throws <code>IllegalMonitorStateException</code>.",
      },
      {
        q: "What does <code>wait()</code> do to the monitor?",
        options: [
          "Holds it throughout the wait",
          "Releases it while waiting, reacquires it on wake",
          "Frees it permanently",
          "Transfers it to another named thread",
        ],
        answer: 1,
        why: "This is the key difference from <code>sleep()</code> — <code>wait</code> gives up the lock so another thread can notify.",
      },
      {
        q: "Which pattern protects against spurious wakeups?",
        options: [
          "<code>if (!condition) obj.wait();</code>",
          "<code>while (!condition) obj.wait();</code>",
          "<code>obj.notify(); obj.wait();</code>",
          "<code>obj.wait(); if (condition) return;</code>",
        ],
        answer: 1,
        why: "Wrap <code>wait()</code> in a <code>while</code> loop that rechecks the condition on every wake.",
      },
      {
        q: "<code>notify()</code> versus <code>notifyAll()</code>:",
        options: [
          "<code>notify()</code> wakes all waiters; <code>notifyAll()</code> wakes one",
          "<code>notify()</code> wakes one waiter; <code>notifyAll()</code> wakes all waiters",
          "Both wake exactly one; the difference is whether they also release the monitor",
          "Neither actually wakes anything; they both just log a message",
        ],
        answer: 1,
        why: "<code>notify()</code> wakes a single (JVM-chosen) waiter; <code>notifyAll()</code> wakes every waiter (but only one gets the monitor).",
      },
      {
        q: "Deadlock occurs when:",
        options: [
          "A thread sleeps for too long",
          "Two threads each hold a lock the other needs and wait for each other forever",
          "A priority-1 thread preempts a priority-10 thread",
          "An exception is thrown inside a synchronised block",
        ],
        answer: 1,
        why: "Classic circular-wait definition.",
      },
      {
        q: "Which methods on <code>Thread</code> are deprecated and should not be used?",
        options: [
          "<code>start()</code>, <code>run()</code>, <code>join()</code>",
          "<code>getState()</code>, <code>getName()</code>, <code>setPriority()</code>",
          "<code>suspend()</code>, <code>resume()</code>, <code>stop()</code>",
          "<code>wait()</code>, <code>notify()</code>, <code>notifyAll()</code>",
        ],
        answer: 2,
        why: "All three are deprecated. <code>suspend</code> holds locks, <code>stop</code> corrupts data, and <code>resume</code> depends on the unsafe <code>suspend</code>.",
      },
      {
        q: "A graceful-shutdown flag shared between threads should be declared:",
        options: ["<code>static</code>", "<code>final</code>", "<code>volatile</code>", "<code>transient</code>"],
        answer: 2,
        why: "<code>volatile</code> ensures writes are visible across threads without full synchronisation.",
      },
      {
        q: "Which of the following is the PREFERRED way to create a thread for most application code?",
        options: [
          "Extend <code>Thread</code> so you can override all its methods",
          "Implement <code>Runnable</code> and pass it to a <code>Thread</code>",
          "Subclass <code>Object</code> and call <code>start</code>",
          "Use <code>System.startThread()</code>",
        ],
        answer: 1,
        why: "Implementing <code>Runnable</code> keeps single-inheritance available and separates 'what runs' from 'how it runs'.",
      },
      {
        q: "What does <code>Thread.currentThread()</code> return?",
        options: [
          "The first thread created by the program",
          "A reference to the currently executing thread",
          "The main thread, always",
          "A new thread",
        ],
        answer: 1,
        why: "Static method that returns whichever thread is executing the call.",
      },
      {
        q: "Which statement about <code>getState()</code> is TRUE?",
        options: [
          "It is a reliable basis for synchronisation",
          "It should only be used for debugging or monitoring",
          "It pauses the thread while returning",
          "It sets the state as well as reading it",
        ],
        answer: 1,
        why: "The returned state may be stale immediately — safe only as a debug snapshot.",
      },
    ],

    short: [
      {
        q: "Define multithreading. Contrast process-based and thread-based multitasking.",
        model: "Multithreading is a form of concurrent execution in which a single program contains two or more independent paths of execution — <b>threads</b> — running concurrently. It is a specialised kind of <b>multitasking</b>. Process-based multitasking runs whole programs in parallel: each process has its own address space, is heavyweight, and communicates with other processes through expensive mechanisms like IPC. Context switching between processes is costly. Thread-based multitasking runs multiple paths inside a single program: threads share the same address space and heap, are lightweight, and communicate cheaply through shared memory. Context switching between threads is fast. Java supports thread-based multitasking directly via <code>Thread</code>, <code>Runnable</code>, and <code>synchronized</code>.",
      },
      {
        q: "Explain the six states of the <code>Thread.State</code> enumeration and what triggers each transition.",
        model: "Java models a thread's lifecycle with six <code>Thread.State</code> values. <b><code>NEW</code></b>: the thread object has been constructed but <code>start()</code> has not been called. <b><code>RUNNABLE</code></b>: the thread is either executing or ready to execute whenever the scheduler gives it CPU time; it was reached by calling <code>start()</code> or by returning from a wait/sleep/blocked state. <b><code>BLOCKED</code></b>: waiting to acquire a monitor lock held by another thread — e.g., trying to enter a <code>synchronized</code> method. <b><code>WAITING</code></b>: suspended indefinitely because of <code>Object.wait()</code> (no timeout) or <code>Thread.join()</code> (no timeout); needs another thread's action to wake it. <b><code>TIMED_WAITING</code></b>: suspended with a deadline — <code>sleep(ms)</code>, <code>wait(ms)</code>, <code>join(ms)</code> — and wakes when the timeout expires or the event occurs. <b><code>TERMINATED</code></b>: <code>run()</code> has completed, normally or via an uncaught exception. A terminated thread cannot be restarted.",
      },
      {
        q: "Explain thread priorities in Java. What do the constants mean, and how does priority affect scheduling?",
        model: "Every Java thread has an integer priority in the range 1 to 10, controlled via <code>setPriority(int)</code> / <code>getPriority()</code>. The <code>Thread</code> class defines three constants: <code>MIN_PRIORITY</code> (1), <code>NORM_PRIORITY</code> (5, the default), and <code>MAX_PRIORITY</code> (10). Priority is a <b>hint</b> to the scheduler — it influences <i>when</i> a thread runs, not <i>how fast</i>. In theory, higher-priority threads receive CPU time preferentially and can <b>preempt</b> lower-priority threads that are currently running. In practice, the effect depends on the underlying OS scheduling model: some platforms don't preempt between equal-priority threads, so portable code should not rely on priority for correctness. As a workaround, equal-priority threads can call <code>Thread.yield()</code> occasionally to give peers a turn.",
      },
      {
        q: "Explain Java's monitor model, and describe what happens when a thread enters a <code>synchronized</code> method.",
        model: "Java uses <b>monitors</b> for mutual exclusion. Every object has an associated implicit <b>monitor</b> — effectively a mutex lock. Only one thread at a time can own an object's monitor; other threads attempting to enter must wait (they move to <code>BLOCKED</code>). Monitors are <b>reentrant</b>: the thread that already holds the monitor can re-enter synchronised code on the same object without blocking — important because one synchronised method often calls another. When a thread invokes a <code>synchronized</code> method, it automatically acquires the monitor of the method's owning object on entry; it releases the monitor on return, whether the method exits normally or propagates an exception. Other threads trying to call <b>any</b> synchronised method on the <i>same instance</i> must wait. Static synchronised methods lock the class's <code>Class</code> object instead.",
      },
      {
        q: "Show two ways to create a thread in Java and state when to prefer each.",
        model: "<b>(1) Implement <code>Runnable</code>.</b> Write a class that implements <code>Runnable</code> and supplies <code>public void run()</code>; pass an instance to a <code>Thread</code> and call <code>start()</code>:<pre><code>class MyTask implements Runnable {\n    public void run() { /* work */ }\n}\nThread t = new Thread(new MyTask(), \"my-task\");\nt.start();</code></pre><b>(2) Extend <code>Thread</code>.</b> Subclass <code>Thread</code>, override <code>run()</code>, instantiate, and call <code>start()</code>:<pre><code>class MyThread extends Thread {\n    public void run() { /* work */ }\n}\nnew MyThread().start();</code></pre> Prefer <b>implementing <code>Runnable</code></b> whenever you only need to define <i>what the thread does</i> — your class can then still extend a domain superclass, giving cleaner object-oriented design. Prefer <b>extending <code>Thread</code></b> only when you genuinely want to specialise thread behaviour by overriding other <code>Thread</code> methods, accepting that single-inheritance precludes extending anything else.",
      },
      {
        q: "Explain the difference between <code>isAlive()</code> and <code>join()</code>. Give a use case for each.",
        model: "Both methods are ways for one thread to know when another has finished. <code>isAlive()</code> is a <b>non-blocking status check</b> that returns <code>true</code> while the target thread has been started but has not yet terminated — useful inside a loop where the caller wants to keep doing other work and occasionally ask 'is it done yet?'. <code>join()</code> <b>blocks</b> the calling thread until the target thread terminates — it's a clean synchronisation primitive when the caller has nothing else to do but wait. It also has timed overloads (<code>join(ms)</code> and <code>join(ms, ns)</code>) that return when the thread finishes or the timeout expires, whichever is sooner. Both <code>join</code> overloads declare <code>throws InterruptedException</code>. Use <code>isAlive()</code> for lightweight polling/logging; use <code>join()</code> for straight 'wait until done' synchronisation.",
      },
      {
        q: "What is a race condition? Demonstrate one with the <code>count++</code> example and show how synchronisation fixes it.",
        model: "A <b>race condition</b> is unsynchronised concurrent access to shared data, where the outcome depends on thread interleaving. The canonical example: two threads each increment a shared counter 1000 times; the expected final value is 2000, but the observed value is lower (e.g., 1931) because <code>count++</code> is actually three operations — <i>read</i>, <i>add</i>, <i>write</i>. Two threads can each read the same value, each add one, and each write back the same result, losing one update.<br><br>Fix: make the increment atomic with synchronisation.<br><pre><code>class Counter {\n    int count = 0;\n    public synchronized void increment() { count++; }\n}</code></pre> Entering the method acquires <code>this</code>'s monitor; no other thread can run <b>any</b> synchronised method on the same <code>Counter</code> instance until the current call returns. With the fix, the final count is reliably 2000. Alternatively, you can use a synchronised block — <code>synchronized (counter) { counter.increment(); }</code> from the caller — which is useful when you cannot modify the <code>Counter</code> class itself.",
      },
      {
        q: "Describe <code>wait()</code>, <code>notify()</code>, and <code>notifyAll()</code>. State the rules about when they may be called.",
        model: "These three methods live on <code>Object</code>, so every class inherits them. They are the basis of <b>interthread communication</b>. A thread inside a <code>synchronized</code> region on object <code>obj</code> can call <code>obj.wait()</code>, which <b>releases <code>obj</code>'s monitor</b> and moves the thread to the <code>WAITING</code> state. Some other thread (also inside a synchronised region on <code>obj</code>) later calls <code>obj.notify()</code>, which wakes one waiter, or <code>obj.notifyAll()</code>, which wakes every waiter (though only one will actually reacquire the monitor). The woken thread re-enters the monitor and continues after its <code>wait()</code>. <b>Rules</b>: (1) the calling thread must already hold <code>obj</code>'s monitor, or the JVM throws <code>IllegalMonitorStateException</code>; (2) <code>wait()</code> declares <code>throws InterruptedException</code>; (3) a waiter may wake <b>spuriously</b>, so <code>wait()</code> must be called inside a <code>while (!condition)</code> loop that rechecks the predicate after waking.",
      },
      {
        q: "Define deadlock and describe a scenario in which it arises. How can it be avoided?",
        model: "A <b>deadlock</b> is a situation where two or more threads each hold a lock the other(s) need and wait for each other indefinitely — a <b>circular wait</b> that cannot break on its own. Scenario: Thread A holds the lock on object X and tries to acquire the lock on object Y; Thread B holds the lock on Y and tries to acquire the lock on X. Each waits for the other forever. Symptoms: no exception is thrown; CPU usage may be low; the program simply <b>freezes</b>. Deadlock is notoriously hard to debug because it depends on specific timing, may never appear in testing, and can involve more than two threads and more than two locks. <b>Avoidance</b> is principally about discipline: pick a <b>global lock-acquisition order</b> and take locks in that order everywhere (always X before Y). Supplementary techniques include keeping critical sections short, releasing locks quickly, using timed lock acquisition (<code>tryLock</code> from <code>java.util.concurrent.locks</code>), and reducing the amount of shared mutable state altogether.",
      },
      {
        q: "Why are <code>suspend()</code>, <code>resume()</code>, and <code>stop()</code> deprecated? What should you use instead?",
        model: "All three were part of the original Java 1.0 API but are now deprecated and annotated for removal. <b><code>suspend()</code></b> pauses a thread without releasing any locks it holds, so any thread needing those locks blocks forever — a quick path to deadlock and general instability. <b><code>resume()</code></b> itself is harmless, but it is useful only in conjunction with <code>suspend()</code>, which is unsafe; so <code>resume()</code> is effectively unusable. <b><code>stop()</code></b> terminates a thread abruptly and releases its locks automatically — but if the thread was halfway through updating shared data, that data is left in an inconsistent or corrupted state, and other threads will subsequently see and act on the broken state, producing unpredictable failures. The modern, safe approach is <b>cooperative shutdown</b>: the thread checks its own state periodically, typically through a <code>volatile boolean</code> flag that an outside caller can flip, and exits gracefully. For threads blocked in <code>sleep</code>, <code>wait</code>, or <code>join</code>, calling <code>Thread.interrupt()</code> on them unblocks the call with <code>InterruptedException</code>, letting them finish cleanup and return.",
      },
      {
        q: "What is <code>getState()</code> for, and why must it not be used for synchronisation logic?",
        model: "<code>Thread.State getState()</code> returns the thread's current state at the moment of the call as a <code>Thread.State</code> enum value. It is intended for <b>debugging, monitoring, and profiling</b>: listing thread states in a dashboard, logging diagnostics, or analysing runtime behaviour. The return value, however, becomes <b>stale instantly</b> — the thread can transition to another state between the call and your next instruction. Any coordination logic that branches on <code>getState()</code> would therefore be inherently racy: by the time you act on the value, it may no longer reflect reality. For synchronisation, use the mechanisms designed for it — <code>join()</code>, <code>wait</code>/<code>notify</code>, atomic classes, or higher-level primitives from <code>java.util.concurrent</code> — not <code>getState()</code>.",
      },
      {
        q: "What is a factory method, and why is it useful for thread creation?",
        model: "A <b>factory method</b> is a method that constructs and returns an object, usually declared <code>static</code>. For threads, a factory method encapsulates object creation plus the <code>start()</code> call into a single operation, so the caller cannot accidentally forget to start the thread:<pre><code>public static NewThread createAndStart() {\n    NewThread myThrd = new NewThread();\n    myThrd.t.start();\n    return myThrd;\n}</code></pre> The caller uses it as <code>NewThread nt = NewThread.createAndStart();</code> — one line instead of the two-step 'construct, then <code>start</code>'. It yields cleaner client code, centralises any extra setup (names, priorities, daemon flag), and makes the invariant 'created implies running' explicit. If the caller doesn't need the reference at all, a one-liner <code>new NewThread().t.start();</code> is also acceptable, but in real applications you usually do need the reference — for <code>join</code>, inspection, or cancellation — so the factory pattern is generally preferred.",
      },
    ],

    past: [],
  },

  /* ---------- 9. Cheat sheet ---------- */
  cheatSheet: [
    {
      title: "Basics",
      items: [
        "Thread = independent path of execution",
        "Multithreading = specialised form of multitasking",
        "Processes: heavy, separate address space",
        "Threads: light, shared address space",
      ],
    },
    {
      title: "<code>Thread.State</code>",
      items: [
        "<code>NEW</code> — not started",
        "<code>RUNNABLE</code> — running or ready",
        "<code>BLOCKED</code> — waiting for lock",
        "<code>WAITING</code> — wait/join (no timeout)",
        "<code>TIMED_WAITING</code> — sleep/wait(ms)/join(ms)",
        "<code>TERMINATED</code> — done",
      ],
    },
    {
      title: "Priorities",
      items: [
        "<code>MIN_PRIORITY</code> = 1",
        "<code>NORM_PRIORITY</code> = 5 (default)",
        "<code>MAX_PRIORITY</code> = 10",
        "Hint only — NOT speed multiplier",
        "Preemption + voluntary relinquishment",
      ],
    },
    {
      title: "Creating threads",
      items: [
        "1. <code>implements Runnable</code> → pass to <code>new Thread(r, name)</code>",
        "2. <code>extends Thread</code> → override <code>run()</code>",
        "Always call <code>start()</code>, NEVER <code>run()</code> directly",
        "Prefer Runnable — keeps single-inheritance free",
      ],
    },
    {
      title: "Main thread",
      items: [
        "Created by JVM automatically",
        "Runs <code>main(String[])</code>",
        "<code>Thread.currentThread()</code> → reference",
        "Often last to finish",
      ],
    },
    {
      title: "Core methods",
      items: [
        "<code>start()</code> / <code>run()</code>",
        "<code>sleep(ms)</code> — static, pauses caller",
        "<code>isAlive()</code> — non-blocking",
        "<code>join()</code> — blocks until target dies",
        "<code>getName</code>/<code>setName</code>, <code>getPriority</code>/<code>setPriority</code>",
      ],
    },
    {
      title: "Monitors",
      items: [
        "Every object has one implicit monitor",
        "Only 1 thread holds it at a time",
        "Reentrant for owning thread",
        "Released on method return / block exit / exception",
      ],
    },
    {
      title: "Synchronisation",
      items: [
        "<code>synchronized void m() { ... }</code> → lock on <code>this</code>",
        "<code>synchronized(obj) { ... }</code> → lock on <code>obj</code>",
        "Block version works with third-party classes",
        "Fixes race conditions (<code>count++</code> classic)",
      ],
    },
    {
      title: "<code>wait</code> / <code>notify</code> / <code>notifyAll</code>",
      items: [
        "Defined on <code>Object</code>",
        "MUST hold monitor or → <code>IllegalMonitorStateException</code>",
        "<code>wait</code> RELEASES monitor; <code>sleep</code> does NOT",
        "Use <code>while (!condition) wait();</code>",
        "<code>notifyAll</code> safer with multiple conditions",
      ],
    },
    {
      title: "Spurious wakeup",
      items: [
        "Rare wake without notify",
        "Always recheck with <code>while</code>",
        "Never assume single <code>if</code> enough",
      ],
    },
    {
      title: "Deadlock",
      items: [
        "Circular wait on locks",
        "No exception; program freezes",
        "Hard to reproduce",
        "Avoid: global lock ordering",
      ],
    },
    {
      title: "Deprecated — DO NOT USE",
      items: [
        "<code>suspend()</code> — holds locks → deadlock",
        "<code>stop()</code> — corrupts shared data",
        "<code>resume()</code> — pairs with unsafe suspend",
        "Use <code>volatile</code> flag + <code>interrupt()</code>",
      ],
    },
    {
      title: "Inspection",
      items: [
        "<code>getState()</code> → <code>Thread.State</code>",
        "DEBUG ONLY — value goes stale",
        "Never base coordination on it",
        "Use <code>join</code>/<code>wait</code> instead",
      ],
    },
    {
      title: "Factory method",
      items: [
        "Static method: build + <code>start()</code> + return",
        "One-step thread creation",
        "Cleaner than two-liner",
        "Prefer when you need the reference",
      ],
    },
  ],
};

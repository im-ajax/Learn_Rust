/* Part 7: Concurrency */
CH.push({
 id: 'threads', p: 7, t: 'Threads: many jobs at once', en: 'Threads', lv: 2, min: 30,
 kid: '<p>If Mum cooks alone, the rice, the lentils and the fish are done one after another, which takes ages. But if Dad cooks the lentils, Sister fries the fish and Mum puts the rice on, everyone works <b>at the same time</b>! Each cook is a <b>thread</b>. The trouble starts when two people salt the same pot at once; the Rust compiler stops that kind of squabble in advance. This is called <b>fearless concurrency</b>.</p>',
 goals: ['thread::spawn and JoinHandle::join', 'Why you need a move closure', 'Getting a value back from a thread', 'Scoped threads: threads that borrow', 'Concurrency vs parallelism, and what a data race is'],
 b: [
  {scene: {t: 'spawn and join, on a timeline', w: 600, h: 250, code: `let h = thread::spawn(|| {
    for i in 1..=3 { println!("thread {i}"); }
});
for i in 1..=2 { println!("main {i}"); }
h.join().unwrap();
println!("all done");`, frames: [
   F(0, '<code>spawn</code> opens a new OS thread and lets the closure run there. main doesn\'t stop: it moves straight on to the next line.', [T('l1', 20, 70, 'main', 's', 15), T('l2', 20, 160, 'thread', 'g', 15), A('m1', 80, 65, 250, 65, 's'), B('sp', 150, 90, 40, 30, '⑂', 'y'), A('t1', 170, 155, 250, 155, 'g')]),
   F(3, 'Now two threads run <b>at the same time</b>. Whose line prints first is decided by the OS scheduler, and it may differ every run!', [T('l1', 20, 70, 'main', 's', 15), T('l2', 20, 160, 'thread', 'g', 15), A('m1', 80, 65, 420, 65, 's'), A('t1', 170, 155, 500, 155, 'g'), B('a', 230, 40, 80, 30, 'main 1', 's'), B('b', 260, 130, 80, 30, 'thread 1', 'g'), B('c', 330, 40, 80, 30, 'main 2', 's'), B('d', 360, 130, 80, 30, 'thread 2', 'g')]),
   F(4, '<code>join()</code>: main waits until the thread finishes. Without join, the whole program stops as soon as main ends, and the thread\'s remaining work is lost!', [T('l1', 20, 70, 'main', 's', 15), T('l2', 20, 160, 'thread', 'g', 15), A('m1', 80, 65, 420, 65, 's'), B('w', 420, 50, 90, 30, 'waiting…', 'y'), A('t1', 170, 155, 500, 155, 'g'), B('d', 440, 130, 80, 30, 'thread 3', 'g'), A('j', 510, 140, 510, 85, 'y')]),
   F(5, 'The thread is done and join returns <code>Ok(())</code> (<code>Err</code> if the thread panicked). Now main carries on safely.', [T('l1', 20, 70, 'main', 's', 15), A('m1', 80, 65, 560, 65, 's'), B('e', 500, 90, 90, 30, 'all done', 'g')])
  ]}},
  {code: 'threads1.rs', t: 'spawn, join, move, returning a value'},
  {warn: 'Without move, <code>thread::spawn(|| println!("{:?}", v))</code> gives <code>E0373: closure may outlive the current function, but it borrows `v`</code>. The reason: the thread could live longer than main, by which time v would be dead. With <code>move ||</code>, ownership of v goes to the thread. (The compiler suggests this itself.)'},
  {h2: 'Scoped threads (Rust 1.63+)'},
  {p: '<code>thread::scope</code> guarantees that every thread inside it is joined before the scope ends. So the threads can <b>borrow</b> local data, with no move or Arc!'},
  {code: 'threads2.rs', t: 'Splitting work with scope: a parallel sum'},
  {table: [['Term', 'Meaning'], ['Concurrency', 'Many tasks make progress over the same period of time (they may take turns on one core)'], ['Parallelism', 'Many tasks literally run at the same instant (several cores)'], ['Data race', 'Two threads touch the same memory at once, at least one writing, without any coordination: undefined behaviour. Impossible in safe Rust!'], ['Race condition', 'The result depends on timing (who goes first): a logic bug that even Rust can\'t fully prevent'], ['Deadlock', 'Two threads wait forever for each other\'s locks']]},
  {deep: '<p><code>std::thread</code> creates a real OS thread for each thread (the 1:1 model), with a default stack of 2 MiB (changeable with <code>thread::Builder::new().stack_size(..)</code>, which can also name it). Thousands of threads are expensive; use a thread pool (rayon) or async (the last chapter of this part) instead. <code>thread::available_parallelism()</code> gives the number of cores.</p><p>How does Rust make data races impossible? Two marker traits: <b>Send</b> (safe to move ownership to another thread) and <b>Sync</b> (safe to share <code>&amp;T</code> between threads). <code>spawn</code>\'s signature is <code>F: FnOnce() -&gt; T + Send + \'static</code>, so if anything inside the closure isn\'t Send it doesn\'t compile. These are auto traits: a struct is Send if all its fields are. Exceptions: Rc (!Send), RefCell/Cell (!Sync), raw pointers.</p>'}
 ],
 prac: {q: '<p>Count the primes from 1 to 1,000,000 by splitting the work across 4 threads (with scoped threads). Each thread returns the count for its part; add them up at the end. Check the result against a single-threaded run.</p>', sol: 'threads_prac.rs'},
 quiz: [
  {q: 'What does join() do?', o: ['Creates a thread', 'Waits until the thread finishes', 'Kills the thread', 'Nothing'], a: 1, e: 'It returns a Result.'},
  {q: 'Why move in spawn?', o: ['Speed', 'The thread may live longer, so borrowing is unsafe', 'Style', 'Not needed'], a: 1, e: "It needs 'static."},
  {q: 'The advantage of scoped threads?', o: ['Faster', 'They can borrow local data', 'More threads since no join is needed', 'async'], a: 1, e: 'Guaranteed join at the end of the scope.'},
  {q: 'Data races in safe Rust?', o: ['Possible', 'The compiler prevents them'], a: 1, e: 'Send/Sync + the borrow checker.'}
 ]
});

CH.push({
 id: 'channels', p: 7, t: 'Channels: sending letters between threads', en: 'Message passing', lv: 2, min: 25,
 kid: '<p>Think of the school letterbox: lots of students can drop letters in (<b>senders</b>), but only one person, the office clerk, opens the box and reads them (<b>the receiver</b>). Once you have dropped a letter in, it is no longer yours! This is how threads talk safely: "don\'t communicate by sharing memory; share memory by communicating."</p>',
 goals: ['mpsc::channel: Sender, Receiver', 'send, recv, and the receiver as an iterator', 'Multiple producers (cloning the Sender)', 'When a channel closes', 'sync_channel: a bounded buffer (backpressure)', 'The worker pool pattern'],
 b: [
  {scene: {t: 'mpsc: many senders, one receiver', w: 600, h: 260, frames: [
   F(-1, '<code>let (tx, rx) = mpsc::channel();</code>: a pipe with tx (the transmitter) at one end and rx (the receiver) at the other.', [B('tx', 30, 100, 110, 50, 'tx', 'g', 'Sender'), B('pipe', 160, 105, 280, 40, '', 'm', 'queue (FIFO)', .6), B('rx', 460, 100, 110, 50, 'rx', 's', 'Receiver')]),
   F(-1, 'tx is cloned and given to two threads (multi-producer). Each one calls <code>send()</code>: the value is moved into the pipe.', [B('tx1', 30, 40, 110, 44, 'tx (thread 1)', 'g'), B('tx2', 30, 170, 110, 44, 'tx2 (thread 2)', 'y'), A('a1', 140, 62, 200, 115, 'g'), A('a2', 140, 192, 200, 135, 'y'), B('pipe', 160, 105, 280, 40, '', 'm', '', .6), B('m1', 210, 110, 60, 30, '"hi"', 'g'), B('m2', 290, 110, 60, 30, '42', 'y'), B('rx', 460, 100, 110, 50, 'rx', 's')]),
   F(-1, 'In main, <code>for msg in rx</code> takes the messages out one by one as soon as they arrive, in the order they were sent. If the queue is empty, recv waits (blocks).', [B('tx1', 30, 40, 110, 44, 'tx', 'g'), B('tx2', 30, 170, 110, 44, 'tx2', 'y'), B('pipe', 160, 105, 280, 40, '', 'm', '', .6), B('m2', 330, 110, 60, 30, '42', 'y'), B('rx', 460, 100, 110, 50, 'rx', 's'), B('got', 460, 180, 110, 40, '"hi" ✓', 'g')]),
   F(-1, 'When every Sender has been dropped, the channel closes: <code>recv()</code> returns <code>Err</code> and the for loop stops by itself. ⚠ Don\'t forget to drop main\'s own tx too, or the loop will wait forever!', [B('tx1', 30, 40, 110, 44, 'tx (gone)', 'm', '', .3), B('tx2', 30, 170, 110, 44, 'tx2 (gone)', 'm', '', .3), B('pipe', 160, 105, 280, 40, 'empty and closed', 'm', '', .6), B('rx', 460, 100, 110, 50, 'rx', 's'), T('e', 515, 190, 'loop done ✓', 'g', 15, 'middle')])
  ]}},
  {code: 'channels1.rs', t: 'The basics of channels'},
  {code: 'channels2.rs', t: 'A worker pool: Arc<Mutex<Receiver>> and sync_channel'},
  {warn: '1. Using v after <code>send(v)</code> gives <code>borrow of moved value</code>: once the letter is posted it isn\'t yours. That is what guarantees two threads never touch the same data at once.<br>2. There is only one Receiver (mpsc = multi-producer, <b>single</b>-consumer). For many consumers, use <code>Arc&lt;Mutex&lt;Receiver&gt;&gt;</code>, or the <code>crossbeam-channel</code> crate (mpmc, <code>select!</code>).'},
  {deep: '<p><code>channel()</code> has an unbounded buffer: if the producer is faster, memory keeps growing. <code>sync_channel(n)</code> is bounded: when the buffer is full, <code>send</code> blocks (backpressure); <code>sync_channel(0)</code> is a "rendezvous": the hand-over only happens when sender and receiver meet. There are also <code>try_recv</code> (doesn\'t block) and <code>recv_timeout</code>.</p><p>Since Rust 1.67, std\'s mpsc uses crossbeam\'s algorithm inside: fast and lock-free. In async code don\'t use std channels; use <code>tokio::sync::mpsc</code>/<code>oneshot</code>/<code>broadcast</code>/<code>watch</code>, otherwise recv blocks the whole executor thread.</p>'}
 ],
 prac: {q: '<p>Build a pipeline: thread A sends the numbers 1–20 → thread B squares each one and sends it on through the next channel → thread C keeps only the even squares → main prints their sum at the end. Each stage is connected by its own channel.</p>', sol: 'channels_prac.rs'},
 quiz: [
  {q: 'What does mpsc mean?', o: ['many producer single consumer', 'multi-producer, single-consumer', 'memory pass', 'mutex'], a: 1, e: 'Several Senders, one Receiver.'},
  {q: 'What happens to a value after send?', o: ['Copied', 'Moved', 'Borrowed', 'Cloned'], a: 1, e: 'Ownership goes with it.'},
  {q: 'When does for msg in rx stop?', o: ['Never', 'When every Sender has been dropped', 'After 10', 'On a timeout'], a: 1, e: 'The channel is closed.'},
  {q: 'To keep the buffer bounded?', o: ['channel()', 'sync_channel(n)', 'Vec', 'Mutex'], a: 1, e: 'Backpressure.'}
 ]
});

CH.push({
 id: 'shared', p: 7, t: 'Shared state: Arc, Mutex, atomics', en: 'Shared state', lv: 3, min: 35,
 kid: '<p>The school has just one bathroom. When you go in you lock the door (<b>lock</b>), and when you come out you unlock it (<b>unlock</b>). While the door is locked, the others wait in line. Rust\'s <b>Mutex</b> is exactly that door, and the fun part is that it unlocks itself as soon as you leave, so you can\'t forget!</p>',
 goals: ['Arc: a thread-safe Rc', 'Mutex&lt;T&gt;, lock() and MutexGuard (animation)', 'The Arc&lt;Mutex&lt;T&gt;&gt; pattern', 'RwLock: many readers or one writer', 'Atomic types', 'Send / Sync in depth', 'Deadlocks and poisoning', 'OnceLock, LazyLock, Condvar, Barrier at a glance'],
 b: [
  {scene: {t: 'Arc<Mutex<i32>>: 10 threads, one counter', w: 600, h: 260, code: `let counter = Arc::new(Mutex::new(0));
let c = Arc::clone(&counter);
thread::spawn(move || {
    let mut n = c.lock().unwrap();
    *n += 1;
}); // guard dropped → unlocked`, frames: [
   F(0, 'One box on the heap: Arc\'s (atomic) count, and inside it a Mutex guarding the real value 0.', [B('arc', 300, 40, 270, 170, '', 'y', 'Arc (strong=1)'), B('mx', 330, 80, 210, 110, '0', 'r', 'Mutex 🔓')]),
   F(1, '<code>Arc::clone</code> for each thread: the same box, and the count goes up (atomically here, so it is thread-safe).', [B('t1', 30, 40, 130, 44, 'thread 1', 'g'), B('t2', 30, 110, 130, 44, 'thread 2', 's'), B('t3', 30, 180, 130, 44, 'thread 3', 's'), A('p1', 160, 62, 300, 100, 'g'), A('p2', 160, 132, 300, 125, 's'), A('p3', 160, 202, 300, 150, 's'), B('arc', 300, 40, 270, 170, '', 'y', 'Arc (strong=4)'), B('mx', 330, 80, 210, 110, '0', 'r', 'Mutex 🔓')]),
   F(3, 'Thread 1 calls <code>lock()</code>: the door locks 🔒. It gets a <code>MutexGuard</code>: while the guard exists, only it can touch the value. Threads 2 and 3 have called lock() and are waiting.', [B('t1', 30, 40, 130, 44, 'thread 1 🔑', 'g'), B('t2', 30, 110, 130, 44, 'thread 2 ⏳', 'm'), B('t3', 30, 180, 130, 44, 'thread 3 ⏳', 'm'), A('p1', 160, 62, 330, 110, 'g'), B('arc', 300, 40, 270, 170, '', 'y', 'Arc'), B('mx', 330, 80, 210, 110, '0 → 1', 'g', 'Mutex 🔒')]),
   F(5, 'The closure ends → the guard is dropped → <b>it unlocks by itself</b> 🔓 (RAII). Now thread 2 goes in. Forgetting to unlock is impossible!', [B('t1', 30, 40, 130, 44, 'thread 1 ✓', 'm', '', .4), B('t2', 30, 110, 130, 44, 'thread 2 🔑', 'g'), B('t3', 30, 180, 130, 44, 'thread 3 ⏳', 'm'), A('p2', 160, 132, 330, 140, 'g'), B('arc', 300, 40, 270, 170, '', 'y', 'Arc'), B('mx', 330, 80, 210, 110, '1 → 2', 'g', 'Mutex 🔒')]),
   F(-1, 'After joining every thread: exactly 10. No update was lost. Without the Mutex (if it compiled), two threads could both "read 0, write 1" and lose an update.', [B('arc', 300, 40, 270, 170, '', 'y', 'Arc (strong=1)'), B('mx', 330, 80, 210, 110, '10 ✓', 'g', 'Mutex 🔓')])
  ]}},
  {code: 'shared1.rs', t: 'Arc<Mutex>, RwLock, atomics: a counter three ways'},
  {table: [['Tool', 'When', 'Cost'], ['<code>Arc&lt;T&gt;</code> (T immutable)', 'Sharing read-only data (config)', 'An atomic count'], ['<code>Mutex&lt;T&gt;</code>', 'Changing any data, one at a time', 'lock/unlock'], ['<code>RwLock&lt;T&gt;</code>', 'Many more reads than writes', 'Heavier than a Mutex, but many readers at once'], ['<code>AtomicUsize</code> etc.', 'A single number/flag', 'The lightest, no lock'], ['channel', 'Handing over ownership, pipelines', 'A queue'], ['<code>OnceLock</code>/<code>LazyLock</code>', 'A global created once', 'Only the first time']]},
  {code: 'shared2.rs', t: 'Send/Sync errors, avoiding deadlock, OnceLock, LazyLock, Condvar'},
  {warn: '1. <b>Deadlock</b>: thread 1 locks A and wants B, thread 2 locks B and wants A → they wait forever. Rust doesn\'t prevent this! The rule: everyone takes locks in the same order, and keep guards in scopes as small as possible.<br><b>Real examples</b> (both happened while writing this site\'s code!): <code>println!("{} {}", *a.lock().unwrap(), *a.lock().unwrap() + 1)</code>: the format\'s temporary guard lives for the whole line, so the second lock() waits forever for the first. Another: <code>(0..3).map(spawn).map(join)</code>: because iterators are lazy, it spawns one thread and joins it before the next one is ever created; in "everyone together" code like a Barrier, the program hangs. <code>collect()</code> the handles first.<br>2. Locking the same Mutex twice on one thread deadlocks (or panics): std\'s Mutex isn\'t re-entrant.<br>3. With <code>let x = m.lock().unwrap().len();</code> the guard is dropped at the end of the line. But in <code>match m.lock().unwrap().pop() { … }</code> the guard lives for the whole match (temporary lifetime), so locking again inside deadlocks. The 2024 edition changed this somewhat for <code>if let</code>.<br>4. If a thread panics while holding a lock, the Mutex becomes "poisoned": the next <code>lock()</code> returns <code>Err</code>. <code>unwrap()</code> turns that into a panic; if you want, <code>into_inner()</code> recovers the data.'},
  {deep: '<p><b>Atomic ordering:</b> <code>Relaxed</code> only guarantees atomicity for that one variable (enough for a counter). <code>Release</code> (on a write) paired with <code>Acquire</code> (on a read) creates a "happens-before" relationship: every write before the Release is visible after the Acquire. This is the key technique for publishing data with a flag. <code>SeqCst</code> gives a single global order across all threads: the safest, slightly slower. When in doubt, use SeqCst or a Mutex. Mara Bos\'s book <i>Rust Atomics and Locks</i> is the best reference on this (free online).</p><p><b>The definition of Send/Sync:</b> <code>T: Sync</code> ⇔ <code>&amp;T: Send</code>. A Mutex&lt;T&gt; is Sync if T: Send, so a Mutex makes even a !Sync type (like Cell) thread-safe. <code>MutexGuard</code> is !Send: the thread that took the lock must release it, which is why holding a std MutexGuard across an <code>.await</code> makes the future non-Send. The <code>parking_lot</code> crate gives a faster, poison-free Mutex; <code>dashmap</code> is a concurrent HashMap.</p>'}
 ],
 prac: {q: '<p>A bank simulation: three accounts in an <code>Arc&lt;Mutex&lt;HashMap&lt;String, i64&gt;&gt;&gt;</code>. 8 threads each transfer 1 taka 1000 times between two random accounts (pseudo-random, from the thread number and loop number). At the end, check that the total amount of money hasn\'t changed. Also count the total number of transfers with an <code>AtomicU64</code>.</p>', sol: 'shared_prac.rs'},
 quiz: [
  {q: 'The difference between Rc and Arc?', o: ['Arc\'s count is atomic and thread-safe', 'Arc is faster', 'Arc allows changes', 'No difference'], a: 0, e: 'At the cost of being a bit slower.'},
  {q: 'When does a Mutex unlock?', o: ['When you call unlock()', 'When the MutexGuard is dropped', 'When the thread ends', 'Never'], a: 1, e: 'RAII.'},
  {q: 'Lots of reads, few writes: which one?', o: ['Mutex', 'RwLock', 'Cell', 'channel'], a: 1, e: 'Many readers at once.'},
  {q: 'Does Rust prevent deadlocks?', o: ['Yes', 'No: it prevents data races, not deadlocks'], a: 1, e: 'You must keep the lock order yourself.'},
  {q: 'The lightest option for just one counter?', o: ['Mutex<u64>', 'AtomicU64', 'RwLock', 'channel'], a: 1, e: 'Lock-free.'}
 ]
});

CH.push({
 id: 'async', p: 7, t: 'Async/await: doing other work while waiting', en: 'Async Rust & Tokio', lv: 3, min: 45,
 kid: '<p>One waiter and 10 tables. A silly waiter takes the order at the first table and stands in front of the kitchen until the food is ready, while the other 9 tables wait. A smart waiter hands the order to the kitchen and goes to the next table, and when the food is ready a bell rings and he comes back. <b>async</b> is that smart waiter: one person (one thread) handling a thousand jobs, because he never just sits there <b>while waiting</b>.</p>',
 goals: ['Why async: I/O-bound vs CPU-bound', 'What a Future is, and why it is lazy', 'async fn and .await', 'Executors/runtimes: Tokio (animation + lab)', 'join!, spawn, select!, timeout', 'Async channels and Mutexes', 'The ideas behind Pin and poll', 'A common mistake: blocking code'],
 b: [
  {lab: 'async'},
  {h2: 'Threads or async?'},
  {cmp: [['Threads', 'An OS thread for each task (~2 MiB stack). Great for CPU-heavy work (real parallelism). 10,000 connections = 10,000 threads = trouble.'], ['async', 'Each task is a small state machine (a few hundred bytes). Hundreds of thousands of tasks on a handful of threads. Best for wait-heavy work like network, disk and timers. No advantage for CPU-heavy work.']]},
  {h2: 'Future: "a value will be available in the future"'},
  {code: 'future_def.txt', t: 'std::future::Future (simplified)', norun: true},
  {p: 'Calling an <code>async fn</code> <b>doesn\'t run</b> the code: it only creates a Future (a lazy recipe). It only starts running when you <code>.await</code> it or <code>spawn</code> it on a runtime. In Rust a Future doesn\'t run by itself: an <b>executor</b> (runtime) moves it forward by <code>poll</code>ing it again and again. std has no runtime; the most popular one is <b>Tokio</b>.'},
  {scene: {t: 'How an executor runs three tasks on one thread', w: 600, h: 270, frames: [
   F(-1, 'Three tasks: A (downloading from the network), B (reading a file), C (a 3-second timer). The executor has a "ready" queue.', [B('ex', 210, 20, 180, 50, 'Executor', 'y', '1 thread'), B('a', 30, 130, 150, 50, 'Task A', 's', 'ready'), B('b', 225, 130, 150, 50, 'Task B', 's', 'ready'), B('c', 420, 130, 150, 50, 'Task C', 's', 'ready')]),
   F(-1, 'The executor <code>poll</code>s A. A runs until it reaches an <code>.await</code>: the network data hasn\'t arrived yet → it returns <code>Poll::Pending</code> and tells the OS "call my waker when the data arrives".', [B('ex', 210, 20, 180, 50, 'Executor', 'y'), A('p', 260, 70, 120, 130, 'y'), B('a', 30, 130, 150, 50, 'Task A', 'm', 'Pending 💤'), B('b', 225, 130, 150, 50, 'Task B', 's', 'ready'), B('c', 420, 130, 150, 50, 'Task C', 's', 'ready')]),
   F(-1, 'The thread doesn\'t sit idle! It immediately polls B, then C. They also return Pending at their awaits. Now everyone is waiting, so the thread sleeps (no CPU cost).', [B('ex', 210, 20, 180, 50, 'Executor 😴', 'm'), B('a', 30, 130, 150, 50, 'Task A', 'm', 'Pending'), B('b', 225, 130, 150, 50, 'Task B', 'm', 'Pending'), B('c', 420, 130, 150, 50, 'Task C', 'm', 'Pending')]),
   F(-1, 'The network card: "A\'s data has arrived!" → waker.wake() → A goes back into the ready queue. The executor wakes up and polls A again; A carries on from exactly where it stopped.', [B('ex', 210, 20, 180, 50, 'Executor', 'y'), B('os', 20, 220, 170, 40, '🔔 data arrived', 'g'), A('w', 105, 220, 105, 180, 'g'), B('a', 30, 130, 150, 50, 'Task A', 'g', 'ready → running'), A('p', 260, 70, 120, 130, 'g'), B('b', 225, 130, 150, 50, 'Task B', 'm', 'Pending'), B('c', 420, 130, 150, 50, 'Task C', 'm', 'Pending')]),
   F(-1, 'A finishes: <code>Poll::Ready(value)</code>. This is how one thread takes turns running thousands of tasks: cooperative multitasking. The condition: every task must regularly stop at an await.', [B('ex', 210, 20, 180, 50, 'Executor', 'y'), B('a', 30, 130, 150, 50, 'Task A ✓', 'g', 'Ready'), B('b', 225, 130, 150, 50, 'Task B', 'y', 'running'), B('c', 420, 130, 150, 50, 'Task C', 'm', 'Pending')])
  ]}},
  {h2: 'Getting started with Tokio'},
  {code: 'cargo_tokio.txt', t: 'Cargo.toml', norun: true},
  {code: 'async1.rs', t: 'async fn, .await, join!, spawn: timing it'},
  {code: 'async2.rs', t: 'select!, timeout, async channels, async Mutex, spawn_blocking'},
  {warn: '1. <b>No blocking calls inside async</b>: <code>std::thread::sleep</code>, heavy loops and std\'s file/network I/O block the executor thread, stopping every task on it. Use <code>tokio::time::sleep</code>, <code>tokio::fs</code>, and <code>spawn_blocking</code> for CPU-heavy work.<br>2. Forget <code>.await</code> and nothing runs; the compiler warns: <code>futures do nothing unless you `.await` or poll them</code>.<br>3. A future given to <code>tokio::spawn</code> must be <code>Send + \'static</code>: holding an Rc or a std MutexGuard across an <code>.await</code> gives <code>future cannot be sent between threads safely</code>.<br>4. Forget <code>#[tokio::main]</code> on main and you get: <code>`main` function is not allowed to be `async`</code>.'},
  {deep: '<p><b>What is an async fn really?</b> The compiler turns every async fn into an enum-based state machine: each <code>.await</code> is a state, and the local variables that live across an await become fields of that state. A Future\'s size = the size of its largest state. There is no heap allocation (zero-cost) unless you <code>Box::pin</code> it.</p><p><b>Why Pin?</b> In the state machine, one local may hold a reference to another local (self-referential). If the Future moved in memory, that reference would point to the wrong place. <code>Pin&lt;&amp;mut Self&gt;</code> guarantees the Future won\'t move once polling has started. Most types are <code>Unpin</code> (safe to move), so Pin is mostly a headache for Future library authors. To poll something yourself, use <code>tokio::pin!</code> or <code>std::pin::pin!</code>.</p><p><b>Cancellation:</b> dropping a Future cancels it: the losing branch of select! is dropped. So be careful with half-finished state between awaits ("cancel safety"). Since Rust 1.75 you can write <code>async fn</code> in traits, and since 1.85 async closures (<code>async || {}</code>) are stable. Other runtimes: <code>smol</code>, <code>embassy</code> (embedded).</p>'}
 ],
 prac: {q: '<p>Simulate a "website checker" with Tokio: 5 site names, each with a fake latency (ms). Check them all at once (<code>JoinSet</code> or spawn), with a 300 ms timeout each. Show which are OK and which timed out, and whether the total time is close to the slowest one (running them in sequence would take the sum).</p>', sol: 'async_prac.rs'},
 quiz: [
  {q: 'Does calling an async fn run the code?', o: ['Yes', 'No, it creates a Future: you need await/spawn'], a: 1, e: 'Futures are lazy.'},
  {q: 'What is async most useful for?', o: ['CPU-heavy calculations', 'Lots of I/O waiting (network)', 'Small scripts', 'Drawing GUIs'], a: 1, e: 'Other work happens while waiting.'},
  {q: 'std::thread::sleep inside async?', o: ['Fine', 'Blocks the whole executor thread: use tokio::time::sleep', 'Faster', 'Compile error'], a: 1, e: 'No blocking.'},
  {q: 'What does join!(a, b) do?', o: ['One after the other', 'Runs both at once and waits for both', 'Whichever finishes first', 'Creates threads'], a: 1, e: 'select! = whichever is first.'},
  {q: 'CPU-heavy work from async code?', o: ['Directly', 'spawn_blocking or rayon', 'With await', 'Impossible'], a: 1, e: 'To keep the executor free.'}
 ]
});

/* Part 7: Concurrency */
CH.push({
 id: 'threads', p: 7, t: 'থ্রেড: একসাথে অনেক কাজ', en: 'Threads', lv: 2, min: 30,
 kid: '<p>মা একা রান্না করলে ভাত, ডাল, মাছ — একটার পর একটা, অনেক সময় লাগে। কিন্তু বাবা ডাল রাঁধছে, দিদি মাছ ভাজছে, মা ভাত বসাচ্ছে — সবাই <b>একসাথে</b>! প্রত্যেক রাঁধুনি একটা <b>থ্রেড</b>। সমস্যা হয় যখন দুজন একই হাঁড়িতে একসাথে নুন দেয় — রাস্ট কম্পাইলার আগে থেকেই এমন ঝগড়া আটকে দেয়। একে বলে <b>fearless concurrency</b>।</p>',
 goals: ['thread::spawn আর JoinHandle::join', 'কেন move closure লাগে', 'থ্রেড থেকে মান ফেরত পাওয়া', 'scoped thread: ধার নিয়েই থ্রেড', 'concurrency বনাম parallelism, data race কী'],
 b: [
  {scene: {t: 'spawn আর join: সময়রেখায় দেখা', w: 600, h: 250, code: `let h = thread::spawn(|| {
    for i in 1..=3 { println!("thread {i}"); }
});
for i in 1..=2 { println!("main {i}"); }
h.join().unwrap();
println!("all done");`, frames: [
   F(0, '<code>spawn</code> একটি নতুন OS থ্রেড খোলে আর closure-টা সেখানে চালাতে দেয়। main থেমে থাকে না — সাথে সাথে পরের লাইনে চলে যায়।', [T('l1', 20, 70, 'main', 's', 15), T('l2', 20, 160, 'থ্রেড', 'g', 15), A('m1', 80, 65, 250, 65, 's'), B('sp', 150, 90, 40, 30, '⑂', 'y'), A('t1', 170, 155, 250, 155, 'g')]),
   F(3, 'এখন দুটি থ্রেড <b>একসাথে</b> চলছে। কার লাইন আগে প্রিন্ট হবে, তা OS-এর scheduler ঠিক করে — প্রতিবার আলাদা হতে পারে!', [T('l1', 20, 70, 'main', 's', 15), T('l2', 20, 160, 'থ্রেড', 'g', 15), A('m1', 80, 65, 420, 65, 's'), A('t1', 170, 155, 500, 155, 'g'), B('a', 230, 40, 80, 30, 'main 1', 's'), B('b', 260, 130, 80, 30, 'থ্রেড 1', 'g'), B('c', 330, 40, 80, 30, 'main 2', 's'), B('d', 360, 130, 80, 30, 'থ্রেড 2', 'g')]),
   F(4, '<code>join()</code>: main অপেক্ষা করে যতক্ষণ না থ্রেডটি শেষ হয়। join না করলে main শেষ হলেই পুরো প্রোগ্রাম থামে — থ্রেডের বাকি কাজ হারিয়ে যায়!', [T('l1', 20, 70, 'main', 's', 15), T('l2', 20, 160, 'থ্রেড', 'g', 15), A('m1', 80, 65, 420, 65, 's'), B('w', 420, 50, 90, 30, 'অপেক্ষা…', 'y'), A('t1', 170, 155, 500, 155, 'g'), B('d', 440, 130, 80, 30, 'থ্রেড 3', 'g'), A('j', 510, 140, 510, 85, 'y')]),
   F(5, 'থ্রেড শেষ, join ফিরে এলো <code>Ok(())</code> (থ্রেড panic করলে <code>Err</code>)। এখন main নিশ্চিন্তে এগোয়।', [T('l1', 20, 70, 'main', 's', 15), A('m1', 80, 65, 560, 65, 's'), B('e', 500, 90, 90, 30, 'সব শেষ', 'g')])
  ]}},
  {code: 'threads1.rs', t: 'spawn, join, move, মান ফেরত'},
  {warn: 'move ছাড়া <code>thread::spawn(|| println!("{:?}", v))</code> লিখলে এরর <code>E0373: closure may outlive the current function, but it borrows `v`</code>। কারণ: থ্রেড main-এর চেয়ে বেশি সময় বাঁচতে পারে, আর তখন v মরে যাবে। <code>move ||</code> দিলে v-এর মালিকানা থ্রেডে চলে যায়। (কম্পাইলার নিজেই সাজেশন দেয়।)'},
  {h2: 'Scoped thread (Rust 1.63+)'},
  {p: '<code>thread::scope</code> নিশ্চিত করে যে scope শেষ হওয়ার আগে ভেতরের সব থ্রেড join হবে। তাই থ্রেডগুলো লোকাল ডেটা <b>ধার</b> নিতে পারে — move বা Arc ছাড়াই!'},
  {code: 'threads2.rs', t: 'scope দিয়ে কাজ ভাগ করা: সমান্তরাল যোগফল'},
  {table: [['শব্দ', 'মানে'], ['Concurrency', 'অনেক কাজ একই সময়কালে এগোচ্ছে (এক কোরেও পালা করে হতে পারে)'], ['Parallelism', 'অনেক কাজ আক্ষরিক অর্থে একই মুহূর্তে চলছে (একাধিক কোর)'], ['Data race', 'দুটি থ্রেড একই মেমরিতে একসাথে, অন্তত একটি লিখছে, কোনো সমন্বয় ছাড়া — অনির্ধারিত আচরণ। নিরাপদ রাস্টে অসম্ভব!'], ['Race condition', 'ফলাফল সময়ের উপর নির্ভর করে (যেমন কে আগে) — লজিকের বাগ; রাস্টও পুরোপুরি আটকাতে পারে না'], ['Deadlock', 'দুজন একে অপরের লকের জন্য চিরকাল অপেক্ষা']]},
  {deep: '<p><code>std::thread</code> প্রতিটি থ্রেডের জন্য একটি সত্যিকারের OS থ্রেড বানায় (1:1 মডেল), ডিফল্ট stack ২ MiB (<code>thread::Builder::new().stack_size(..)</code> দিয়ে বদলানো যায়, নামও দেওয়া যায়)। হাজার হাজার থ্রেড ব্যয়বহুল — তখন thread pool (rayon) বা async (এই অংশের শেষ অধ্যায়)। <code>thread::available_parallelism()</code> কোর সংখ্যা দেয়।</p><p>রাস্ট কীভাবে data race অসম্ভব করে? দুটি marker trait: <b>Send</b> (মালিকানা অন্য থ্রেডে পাঠানো নিরাপদ) আর <b>Sync</b> (<code>&amp;T</code> একাধিক থ্রেডে শেয়ার করা নিরাপদ)। <code>spawn</code>-এর সিগনেচার <code>F: FnOnce() -&gt; T + Send + \'static</code> — closure-এর ভেতরের সবকিছু Send না হলে কম্পাইল হয় না। এগুলো auto trait: সব ফিল্ড Send হলে struct-ও Send। ব্যতিক্রম: Rc (!Send), RefCell/Cell (!Sync), raw pointer।</p>'}
 ],
 prac: {q: '<p>১ থেকে ১০,০০,০০০ পর্যন্ত মৌলিক সংখ্যা গুনুন, কাজটি ৪টি থ্রেডে ভাগ করে (scoped thread দিয়ে)। প্রতিটি থ্রেড তার অংশের গণনা ফেরত দেবে; শেষে যোগ করুন। একক থ্রেডের ফলের সাথে মিলিয়ে দেখুন।</p>', sol: 'threads_prac.rs'},
 quiz: [
  {q: 'join() কী করে?', o: ['থ্রেড বানায়', 'থ্রেড শেষ হওয়া পর্যন্ত অপেক্ষা', 'থ্রেড মারে', 'কিছু না'], a: 1, e: 'Result ফেরত দেয়।'},
  {q: 'spawn-এ move কেন?', o: ['গতি', 'থ্রেড বেশি সময় বাঁচতে পারে, ধার অনিরাপদ', 'স্টাইল', 'লাগে না'], a: 1, e: "'static চাই।"},
  {q: 'scoped thread-এর সুবিধা?', o: ['দ্রুত', 'লোকাল ডেটা ধার নেওয়া যায়', 'join লাগে না বলে বেশি থ্রেড', 'async'], a: 1, e: 'scope শেষে নিশ্চিত join।'},
  {q: 'Data race নিরাপদ রাস্টে?', o: ['সম্ভব', 'কম্পাইলার আটকায়'], a: 1, e: 'Send/Sync + borrow checker।'}
 ]
});

CH.push({
 id: 'channels', p: 7, t: 'Channel: থ্রেডের মধ্যে চিঠি পাঠানো', en: 'Message passing', lv: 2, min: 25,
 kid: '<p>স্কুলের ডাকবাক্সের কথা ভাবো: অনেক ছাত্র চিঠি ফেলতে পারে (<b>sender</b>), কিন্তু একজনই — অফিসের দিদি — বাক্স খুলে চিঠি পড়েন (<b>receiver</b>)। চিঠি একবার ফেলে দিলে সেটা আর তোমার না! থ্রেডরা এভাবেই নিরাপদে কথা বলে: "মেমরি শেয়ার করে যোগাযোগ নয়, যোগাযোগ করে মেমরি শেয়ার করো।"</p>',
 goals: ['mpsc::channel: Sender, Receiver', 'send, recv, receiver-কে iterator হিসেবে', 'একাধিক producer (Sender clone)', 'channel কখন বন্ধ হয়', 'sync_channel: সীমিত বাফার (backpressure)', 'worker pool প্যাটার্ন'],
 b: [
  {scene: {t: 'mpsc: অনেক প্রেরক, এক প্রাপক', w: 600, h: 260, frames: [
   F(-1, '<code>let (tx, rx) = mpsc::channel();</code> — একটা পাইপ: tx (transmitter) এক মাথা, rx (receiver) অন্য মাথা।', [B('tx', 30, 100, 110, 50, 'tx', 'g', 'Sender'), B('pipe', 160, 105, 280, 40, '', 'm', 'কিউ (FIFO)', .6), B('rx', 460, 100, 110, 50, 'rx', 's', 'Receiver')]),
   F(-1, 'tx clone করে দুটি থ্রেডকে দেওয়া হলো (multi-producer)। প্রত্যেকে <code>send()</code> করে — মান move হয়ে পাইপে ঢোকে।', [B('tx1', 30, 40, 110, 44, 'tx (থ্রেড ১)', 'g'), B('tx2', 30, 170, 110, 44, 'tx2 (থ্রেড ২)', 'y'), A('a1', 140, 62, 200, 115, 'g'), A('a2', 140, 192, 200, 135, 'y'), B('pipe', 160, 105, 280, 40, '', 'm', '', .6), B('m1', 210, 110, 60, 30, '"hi"', 'g'), B('m2', 290, 110, 60, 30, '42', 'y'), B('rx', 460, 100, 110, 50, 'rx', 's')]),
   F(-1, 'main-এ <code>for msg in rx</code> — বার্তা আসা মাত্র একে একে বের হয়, পাঠানোর ক্রমে। কিউ খালি থাকলে recv অপেক্ষা (block) করে।', [B('tx1', 30, 40, 110, 44, 'tx', 'g'), B('tx2', 30, 170, 110, 44, 'tx2', 'y'), B('pipe', 160, 105, 280, 40, '', 'm', '', .6), B('m2', 330, 110, 60, 30, '42', 'y'), B('rx', 460, 100, 110, 50, 'rx', 's'), B('got', 460, 180, 110, 40, '"hi" ✓', 'g')]),
   F(-1, 'সব Sender ড্রপ হলে channel বন্ধ: <code>recv()</code> <code>Err</code> দেয়, আর for লুপ নিজে থেকে থামে। ⚠ main-এর নিজের tx-ও ড্রপ করতে ভুলবেন না, নইলে লুপ চিরকাল অপেক্ষা করবে!', [B('tx1', 30, 40, 110, 44, 'tx (গেল)', 'm', '', .3), B('tx2', 30, 170, 110, 44, 'tx2 (গেল)', 'm', '', .3), B('pipe', 160, 105, 280, 40, 'খালি ও বন্ধ', 'm', '', .6), B('rx', 460, 100, 110, 50, 'rx', 's'), T('e', 515, 190, 'লুপ শেষ ✓', 'g', 15, 'middle')])
  ]}},
  {code: 'channels1.rs', t: 'channel-এর মূল ব্যবহার'},
  {code: 'channels2.rs', t: 'worker pool: Arc<Mutex<Receiver>> আর sync_channel'},
  {warn: '১. <code>send(v)</code>-এর পরে v ব্যবহার করলে এরর <code>borrow of moved value</code> — চিঠি ফেলে দিলে আর তোমার না। এটাই নিশ্চিত করে যে দুই থ্রেড একই ডেটা একসাথে ছোঁবে না।<br>২. Receiver একটাই (mpsc = multi-producer, <b>single</b>-consumer)। অনেক consumer চাইলে <code>Arc&lt;Mutex&lt;Receiver&gt;&gt;</code>, অথবা <code>crossbeam-channel</code> crate (mpmc, <code>select!</code>)।'},
  {deep: '<p><code>channel()</code> অসীম বাফার — producer দ্রুত হলে মেমরি ফুলতে থাকে। <code>sync_channel(n)</code> সীমিত: বাফার ভর্তি হলে <code>send</code> block করে (backpressure); <code>sync_channel(0)</code> হলো "rendezvous" — প্রেরক আর প্রাপক একসাথে মিলিত হলেই হস্তান্তর। <code>try_recv</code> (block করে না), <code>recv_timeout</code> আছে।</p><p>Rust 1.67 থেকে std-এর mpsc ভেতরে crossbeam-এর অ্যালগরিদম ব্যবহার করে — দ্রুত ও lock-free। async কোডে std channel নয়, <code>tokio::sync::mpsc</code>/<code>oneshot</code>/<code>broadcast</code>/<code>watch</code> ব্যবহার করুন — নইলে recv পুরো executor থ্রেড আটকে দেবে।</p>'}
 ],
 prac: {q: '<p>একটি pipeline বানান: থ্রেড A ১–২০ সংখ্যা পাঠায় → থ্রেড B প্রতিটির বর্গ করে পরের channel-এ পাঠায় → থ্রেড C শুধু জোড় বর্গগুলো রাখে → main শেষে যোগফল প্রিন্ট করে। প্রতিটি ধাপ নিজের channel দিয়ে যুক্ত।</p>', sol: 'channels_prac.rs'},
 quiz: [
  {q: 'mpsc মানে?', o: ['many producer single consumer', 'multi-producer, single-consumer', 'memory pass', 'mutex'], a: 1, e: 'একাধিক Sender, এক Receiver।'},
  {q: 'send-এর পর মানের কী হয়?', o: ['কপি', 'move', 'ধার', 'clone'], a: 1, e: 'মালিকানা চলে যায়।'},
  {q: 'for msg in rx কখন থামে?', o: ['কখনো না', 'সব Sender ড্রপ হলে', '১০টা পরে', 'timeout-এ'], a: 1, e: 'channel বন্ধ।'},
  {q: 'বাফার সীমিত রাখতে?', o: ['channel()', 'sync_channel(n)', 'Vec', 'Mutex'], a: 1, e: 'backpressure।'}
 ]
});

CH.push({
 id: 'shared', p: 7, t: 'শেয়ার করা অবস্থা: Arc, Mutex, Atomic', en: 'Shared state', lv: 3, min: 35,
 kid: '<p>স্কুলের একটাই বাথরুম। ঢোকার সময় দরজা বন্ধ করো (<b>lock</b>), বের হলে খুলে দাও (<b>unlock</b>)। দরজা বন্ধ থাকলে বাকিরা লাইনে অপেক্ষা করে। রাস্টের <b>Mutex</b> ঠিক এই দরজা — আর মজার ব্যাপার, তুমি বের হলেই দরজা নিজে থেকে খুলে যায়, ভুলে যাওয়ার সুযোগ নেই!</p>',
 goals: ['Arc: থ্রেড-নিরাপদ Rc', 'Mutex&lt;T&gt;, lock() আর MutexGuard (অ্যানিমেশন)', 'Arc&lt;Mutex&lt;T&gt;&gt; প্যাটার্ন', 'RwLock: অনেক পাঠক বা এক লেখক', 'Atomic টাইপ', 'Send / Sync গভীরে', 'Deadlock আর poisoning', 'OnceLock, LazyLock, Condvar, Barrier এক নজরে'],
 b: [
  {scene: {t: 'Arc<Mutex<i32>>: ১০টি থ্রেড, একটি কাউন্টার', w: 600, h: 260, code: `let counter = Arc::new(Mutex::new(0));
let c = Arc::clone(&counter);
thread::spawn(move || {
    let mut n = c.lock().unwrap();
    *n += 1;
}); // guard ড্রপ → আনলক`, frames: [
   F(0, 'Heap-এ একটি বাক্স: Arc-এর কাউন্ট (atomic) আর ভেতরে Mutex যা আসল মান 0-কে পাহারা দেয়।', [B('arc', 300, 40, 270, 170, '', 'y', 'Arc (strong=1)'), B('mx', 330, 80, 210, 110, '0', 'r', 'Mutex 🔓')]),
   F(1, 'প্রতিটি থ্রেডের জন্য <code>Arc::clone</code> — একই বাক্স, কাউন্ট বাড়ে (এখানে atomic ভাবে, তাই থ্রেড-নিরাপদ)।', [B('t1', 30, 40, 130, 44, 'থ্রেড ১', 'g'), B('t2', 30, 110, 130, 44, 'থ্রেড ২', 's'), B('t3', 30, 180, 130, 44, 'থ্রেড ৩', 's'), A('p1', 160, 62, 300, 100, 'g'), A('p2', 160, 132, 300, 125, 's'), A('p3', 160, 202, 300, 150, 's'), B('arc', 300, 40, 270, 170, '', 'y', 'Arc (strong=4)'), B('mx', 330, 80, 210, 110, '0', 'r', 'Mutex 🔓')]),
   F(3, 'থ্রেড ১ <code>lock()</code> করল: দরজা বন্ধ 🔒। পেল একটি <code>MutexGuard</code> — যতক্ষণ guard আছে, শুধু সে-ই মান ছুঁতে পারে। থ্রেড ২ ও ৩ lock() ডেকে অপেক্ষা করছে।', [B('t1', 30, 40, 130, 44, 'থ্রেড ১ 🔑', 'g'), B('t2', 30, 110, 130, 44, 'থ্রেড ২ ⏳', 'm'), B('t3', 30, 180, 130, 44, 'থ্রেড ৩ ⏳', 'm'), A('p1', 160, 62, 330, 110, 'g'), B('arc', 300, 40, 270, 170, '', 'y', 'Arc'), B('mx', 330, 80, 210, 110, '0 → 1', 'g', 'Mutex 🔒')]),
   F(5, 'closure শেষ → guard ড্রপ → <b>নিজে থেকে unlock</b> 🔓 (RAII)। এবার থ্রেড ২ ঢোকে। unlock করতে ভুলে যাওয়া অসম্ভব!', [B('t1', 30, 40, 130, 44, 'থ্রেড ১ ✓', 'm', '', .4), B('t2', 30, 110, 130, 44, 'থ্রেড ২ 🔑', 'g'), B('t3', 30, 180, 130, 44, 'থ্রেড ৩ ⏳', 'm'), A('p2', 160, 132, 330, 140, 'g'), B('arc', 300, 40, 270, 170, '', 'y', 'Arc'), B('mx', 330, 80, 210, 110, '1 → 2', 'g', 'Mutex 🔒')]),
   F(-1, 'সব থ্রেড join করার পর: ঠিক ১০। কোনো আপডেট হারায়নি। Mutex ছাড়া (যদি কম্পাইল হত) দুজন একসাথে "0 পড়ে 1 লিখে" একটা আপডেট হারিয়ে ফেলতে পারত।', [B('arc', 300, 40, 270, 170, '', 'y', 'Arc (strong=1)'), B('mx', 330, 80, 210, 110, '10 ✓', 'g', 'Mutex 🔓')])
  ]}},
  {code: 'shared1.rs', t: 'Arc<Mutex>, RwLock, Atomic — তিন উপায়ে কাউন্টার'},
  {table: [['টুল', 'কখন', 'খরচ'], ['<code>Arc&lt;T&gt;</code> (T অপরিবর্তনীয়)', 'শুধু-পড়া ডেটা ভাগাভাগি (কনফিগ)', 'atomic কাউন্ট'], ['<code>Mutex&lt;T&gt;</code>', 'যেকোনো ডেটা বদলাতে, একজন করে', 'lock/unlock'], ['<code>RwLock&lt;T&gt;</code>', 'পড়া অনেক বেশি, লেখা কম', 'Mutex-এর চেয়ে ভারী, কিন্তু একসাথে অনেক পাঠক'], ['<code>AtomicUsize</code> ইত্যাদি', 'একটি সংখ্যা/flag', 'সবচেয়ে হালকা, lock নেই'], ['channel', 'মালিকানা হস্তান্তর, pipeline', 'কিউ'], ['<code>OnceLock</code>/<code>LazyLock</code>', 'একবার তৈরি গ্লোবাল', 'প্রথমবার শুধু']]},
  {code: 'shared2.rs', t: 'Send/Sync এরর, deadlock এড়ানো, OnceLock, LazyLock, Condvar'},
  {warn: '১. <b>Deadlock</b>: থ্রেড ১ A লক করে B চায়, থ্রেড ২ B লক করে A চায় → চিরকাল অপেক্ষা। রাস্ট এটা আটকায় না! নিয়ম: সবাই একই ক্রমে লক নিন, আর guard যত ছোট স্কোপে সম্ভব রাখুন।<br><b>বাস্তব উদাহরণ</b> (এই সাইটের কোড লিখতে গিয়েই ঘটেছিল!): <code>println!("{} {}", *a.lock().unwrap(), *a.lock().unwrap() + 1)</code> — format-এর অস্থায়ী guard পুরো লাইনজুড়ে বাঁচে, তাই দ্বিতীয় lock() প্রথমটার জন্য অপেক্ষা করে চিরকাল আটকে থাকে। আরেকটি: <code>(0..3).map(spawn).map(join)</code> — iterator lazy বলে একটা থ্রেড spawn করেই join করে, পরেরটা কখনো আসে না; Barrier-এর মতো "সবাই একসাথে" কোডে প্রোগ্রাম থেমে যায়। আগে <code>collect()</code> করুন।<br>২. একই থ্রেডে একই Mutex দুবার lock করলে deadlock (বা panic) — std-এর Mutex re-entrant নয়।<br>৩. <code>let x = m.lock().unwrap().len();</code> — guard লাইনের শেষেই ড্রপ হয়। কিন্তু <code>match m.lock().unwrap().pop() { … }</code>-এ পুরো match চলাকালীন guard থাকে (temporary lifetime) — ভেতরে আবার lock করলে deadlock। ২০২৪ এডিশনে <code>if let</code>-এর ক্ষেত্রে এটা কিছুটা সংশোধিত হয়েছে।<br>৪. lock ধরে থাকা থ্রেড panic করলে Mutex "poisoned" হয়: পরের <code>lock()</code> <code>Err</code> দেয়। <code>unwrap()</code> এটাকে panic-এ বদলায়; চাইলে <code>into_inner()</code> দিয়ে ডেটা উদ্ধার করা যায়।'},
  {deep: '<p><b>Atomic ordering:</b> <code>Relaxed</code> শুধু ওই একটি ভ্যারিয়েবলের পরমাণুতা নিশ্চিত করে (কাউন্টারের জন্য যথেষ্ট)। <code>Release</code> (লেখায়) + <code>Acquire</code> (পড়ায়) জোড়া একটি "happens-before" সম্পর্ক তৈরি করে: Release-এর আগের সব লেখা Acquire-এর পরে দেখা যাবে — flag দিয়ে ডেটা প্রকাশের মূল কৌশল। <code>SeqCst</code> সব থ্রেডে একটি একক বৈশ্বিক ক্রম দেয় — সবচেয়ে নিরাপদ, সামান্য ধীর। সন্দেহ থাকলে SeqCst বা Mutex। Mara Bos-এর বই <i>Rust Atomics and Locks</i> এই বিষয়ের সেরা রেফারেন্স (অনলাইনে ফ্রি)।</p><p><b>Send/Sync-এর সংজ্ঞা:</b> <code>T: Sync</code> ⇔ <code>&amp;T: Send</code>। Mutex&lt;T&gt; Sync হয় যদি T: Send — তাই Mutex একটি !Sync টাইপকেও (যেমন Cell) থ্রেড-নিরাপদ করে তোলে। <code>MutexGuard</code> !Send — যে থ্রেড lock নিয়েছে, তাকেই ছাড়তে হবে; তাই async কোডে <code>.await</code>-এর পার পর্যন্ত std MutexGuard ধরে রাখলে future Send হয় না। <code>parking_lot</code> crate দ্রুত ও poison-মুক্ত Mutex দেয়; <code>dashmap</code> concurrent HashMap।</p>'}
 ],
 prac: {q: '<p>একটি ব্যাংক সিমুলেশন: <code>Arc&lt;Mutex&lt;HashMap&lt;String, i64&gt;&gt;&gt;</code>-এ তিনটি অ্যাকাউন্ট। ৮টি থ্রেড প্রতিটি ১০০০ বার এলোমেলো দুই অ্যাকাউন্টের মধ্যে ১ টাকা ট্রান্সফার করে (ছদ্ম-এলোমেলো: থ্রেড নম্বর আর লুপ নম্বর দিয়ে)। শেষে মোট টাকা অপরিবর্তিত কি না যাচাই করুন। সাথে একটি <code>AtomicU64</code> দিয়ে মোট ট্রান্সফার সংখ্যা গুনুন।</p>', sol: 'shared_prac.rs'},
 quiz: [
  {q: 'Rc আর Arc-এর পার্থক্য?', o: ['Arc-এর কাউন্ট atomic, থ্রেড-নিরাপদ', 'Arc দ্রুত', 'Arc বদলাতে দেয়', 'কোনো পার্থক্য নেই'], a: 0, e: 'বিনিময়ে একটু ধীর।'},
  {q: 'Mutex কখন unlock হয়?', o: ['unlock() ডাকলে', 'MutexGuard ড্রপ হলে', 'থ্রেড শেষে', 'কখনো না'], a: 1, e: 'RAII।'},
  {q: 'পড়া বেশি, লেখা কম — কোনটা?', o: ['Mutex', 'RwLock', 'Cell', 'channel'], a: 1, e: 'একসাথে অনেক পাঠক।'},
  {q: 'রাস্ট কি deadlock আটকায়?', o: ['হ্যাঁ', 'না — data race আটকায়, deadlock নয়'], a: 1, e: 'লকের ক্রম নিজে মানতে হবে।'},
  {q: 'শুধু একটি কাউন্টারের জন্য সবচেয়ে হালকা?', o: ['Mutex<u64>', 'AtomicU64', 'RwLock', 'channel'], a: 1, e: 'lock-free।'}
 ]
});

CH.push({
 id: 'async', p: 7, t: 'Async/Await: অপেক্ষার সময় অন্য কাজ', en: 'Async Rust & Tokio', lv: 3, min: 45,
 kid: '<p>একজন ওয়েটার আর ১০টা টেবিল। বোকা ওয়েটার প্রথম টেবিলে অর্ডার নিয়ে রান্নাঘরের সামনে দাঁড়িয়ে থাকে যতক্ষণ না খাবার আসে — বাকি ৯ টেবিল অপেক্ষা করে। বুদ্ধিমান ওয়েটার অর্ডার রান্নাঘরে দিয়ে পরের টেবিলে যায়, আর খাবার তৈরি হলে ঘণ্টা বাজে, তখন ফিরে আসে। <b>async</b> হলো সেই বুদ্ধিমান ওয়েটার: একজন মানুষ (একটা থ্রেড), কিন্তু হাজার কাজ সামলায়, কারণ <b>অপেক্ষার সময়</b> সে বসে থাকে না।</p>',
 goals: ['কেন async: I/O-bound বনাম CPU-bound', 'Future কী, কেন lazy', 'async fn আর .await', 'Executor/Runtime: Tokio (অ্যানিমেশন + ল্যাব)', 'join!, spawn, select!, timeout', 'async channel, Mutex', 'Pin আর poll-এর ধারণা', 'সাধারণ ভুল: blocking কোড'],
 b: [
  {lab: 'async'},
  {h2: 'থ্রেড নাকি async?'},
  {cmp: [['থ্রেড', 'প্রতিটি কাজের জন্য OS থ্রেড (~২ MiB stack)। CPU-ভারী কাজে দারুণ (সত্যিকারের parallelism)। ১০,০০০ সংযোগ = ১০,০০০ থ্রেড = সমস্যা।'], ['async', 'প্রতিটি কাজ একটি ছোট state machine (কয়েকশো বাইট)। অল্প কয়েকটা থ্রেডে লাখো কাজ। নেটওয়ার্ক/ডিস্ক/টাইমারের মতো অপেক্ষা-ভারী কাজে সেরা। CPU-ভারী কাজে সুবিধা নেই।']]},
  {h2: 'Future: "ভবিষ্যতে একটা মান পাওয়া যাবে"'},
  {code: 'future_def.txt', t: 'std::future::Future (সরলীকৃত)', norun: true},
  {p: 'একটি <code>async fn</code> ডাকলে কোড <b>চলে না</b> — শুধু একটি Future তৈরি হয় (একটা অলস রেসিপি)। <code>.await</code> করলে, অথবা runtime-এ <code>spawn</code> করলে, তবেই চলতে শুরু করে। রাস্টে Future একা চলে না: একটি <b>executor</b> (runtime) তাকে বারবার <code>poll</code> করে এগিয়ে নেয়। std-এ runtime নেই; সবচেয়ে জনপ্রিয় <b>Tokio</b>।'},
  {scene: {t: 'Executor কীভাবে একটা থ্রেডে তিনটি কাজ চালায়', w: 600, h: 270, frames: [
   F(-1, 'তিনটি task: A (নেটওয়ার্ক থেকে ডাউনলোড), B (ফাইল পড়া), C (৩ সেকেন্ডের টাইমার)। Executor-এর কাছে আছে একটি "প্রস্তুত" কিউ।', [B('ex', 210, 20, 180, 50, 'Executor', 'y', '১টি থ্রেড'), B('a', 30, 130, 150, 50, 'Task A', 's', 'ready'), B('b', 225, 130, 150, 50, 'Task B', 's', 'ready'), B('c', 420, 130, 150, 50, 'Task C', 's', 'ready')]),
   F(-1, 'Executor A-কে <code>poll</code> করে। A চলতে চলতে <code>.await</code>-এ পৌঁছায়: নেটওয়ার্কে ডেটা এখনো আসেনি → <code>Poll::Pending</code> ফেরত দেয়, আর OS-কে বলে রাখে "ডেটা এলে আমার waker ডেকো"।', [B('ex', 210, 20, 180, 50, 'Executor', 'y'), A('p', 260, 70, 120, 130, 'y'), B('a', 30, 130, 150, 50, 'Task A', 'm', 'Pending 💤'), B('b', 225, 130, 150, 50, 'Task B', 's', 'ready'), B('c', 420, 130, 150, 50, 'Task C', 's', 'ready')]),
   F(-1, 'থ্রেড বসে থাকে না! সাথে সাথে B-কে poll করে, তারপর C। তারাও নিজেদের await-এ Pending দেয়। এখন সবাই অপেক্ষায় — থ্রেড ঘুমায় (CPU খরচ নেই)।', [B('ex', 210, 20, 180, 50, 'Executor 😴', 'm'), B('a', 30, 130, 150, 50, 'Task A', 'm', 'Pending'), B('b', 225, 130, 150, 50, 'Task B', 'm', 'Pending'), B('c', 420, 130, 150, 50, 'Task C', 'm', 'Pending')]),
   F(-1, 'নেটওয়ার্ক কার্ড: "A-র ডেটা এসেছে!" → waker.wake() → A আবার ready কিউতে। Executor জেগে A-কে আবার poll করে; A যেখানে থেমেছিল সেখান থেকেই চলে।', [B('ex', 210, 20, 180, 50, 'Executor', 'y'), B('os', 20, 220, 170, 40, '🔔 ডেটা এলো', 'g'), A('w', 105, 220, 105, 180, 'g'), B('a', 30, 130, 150, 50, 'Task A', 'g', 'ready → চলছে'), A('p', 260, 70, 120, 130, 'g'), B('b', 225, 130, 150, 50, 'Task B', 'm', 'Pending'), B('c', 420, 130, 150, 50, 'Task C', 'm', 'Pending')]),
   F(-1, 'A শেষ: <code>Poll::Ready(মান)</code>। এভাবে একটি থ্রেড হাজারো কাজ পালা করে চালায় — এটাই cooperative multitasking। শর্ত: প্রতিটি task যেন নিয়মিত await-এ থামে।', [B('ex', 210, 20, 180, 50, 'Executor', 'y'), B('a', 30, 130, 150, 50, 'Task A ✓', 'g', 'Ready'), B('b', 225, 130, 150, 50, 'Task B', 'y', 'চলছে'), B('c', 420, 130, 150, 50, 'Task C', 'm', 'Pending')])
  ]}},
  {h2: 'Tokio দিয়ে শুরু'},
  {code: 'cargo_tokio.txt', t: 'Cargo.toml', norun: true},
  {code: 'async1.rs', t: 'async fn, .await, join!, spawn — সময় মেপে দেখা'},
  {code: 'async2.rs', t: 'select!, timeout, async channel, async Mutex, spawn_blocking'},
  {warn: '১. <b>Async-এর ভেতরে blocking কল নিষেধ</b>: <code>std::thread::sleep</code>, ভারী লুপ, std-এর ফাইল/নেটওয়ার্ক I/O executor থ্রেডটাকে আটকে দেয় — সেই থ্রেডের সব task থেমে যায়। ব্যবহার করুন <code>tokio::time::sleep</code>, <code>tokio::fs</code>, আর CPU-ভারী কাজের জন্য <code>spawn_blocking</code>।<br>২. <code>.await</code> ভুলে গেলে কিছুই চলে না — কম্পাইলার সতর্ক করে: <code>futures do nothing unless you `.await` or poll them</code>।<br>৩. <code>tokio::spawn</code>-এর future-কে <code>Send + \'static</code> হতে হয়: Rc বা std MutexGuard <code>.await</code>-এর পারে ধরে রাখলে এরর <code>future cannot be sent between threads safely</code>।<br>৪. main-এ <code>#[tokio::main]</code> ভুলে গেলে এরর: <code>`main` function is not allowed to be `async`</code>।'},
  {deep: '<p><b>async fn আসলে কী?</b> কম্পাইলার প্রতিটি async fn-কে একটি enum-ভিত্তিক state machine-এ রূপান্তর করে: প্রতিটি <code>.await</code> একটি state, আর await-এর পার পর্যন্ত বেঁচে থাকা লোকাল ভ্যারিয়েবলগুলো সেই state-এর ফিল্ড। Future-এর আকার = সবচেয়ে বড় state-এর আকার। কোনো heap বরাদ্দ নেই (zero-cost) — যদি না আপনি <code>Box::pin</code> করেন।</p><p><b>Pin কেন?</b> state machine-এ একটি লোকাল আরেকটি লোকালের রেফারেন্স রাখতে পারে (self-referential)। Future মেমরিতে সরে গেলে সেই রেফারেন্স ভুল জায়গা নির্দেশ করবে। <code>Pin&lt;&amp;mut Self&gt;</code> নিশ্চয়তা দেয় যে poll শুরুর পর Future আর সরবে না। বেশিরভাগ টাইপ <code>Unpin</code> (সরানো নিরাপদ), তাই Pin শুধু Future লাইব্রেরি লেখকদের মাথাব্যথা। নিজে poll করতে <code>tokio::pin!</code> বা <code>std::pin::pin!</code>।</p><p><b>Cancellation:</b> একটি Future ড্রপ করলেই তা বাতিল — select!-এ হেরে যাওয়া শাখা ড্রপ হয়। তাই await-এর মাঝে আধা-সম্পন্ন অবস্থা নিয়ে সাবধান ("cancel safety")। Rust 1.75 থেকে trait-এ <code>async fn</code> লেখা যায়, 1.85 থেকে async closure (<code>async || {}</code>) স্টেবল। অন্য runtime: <code>smol</code>, <code>embassy</code> (embedded)।</p>'}
 ],
 prac: {q: '<p>Tokio দিয়ে একটি "ওয়েবসাইট চেকার" সিমুলেট করুন: ৫টি সাইটের নাম আর প্রত্যেকটির নকল লেটেন্সি (ms)। সবগুলো একসাথে চেক করুন (<code>JoinSet</code> বা spawn), প্রতিটিতে ৩০০ ms timeout। কোনটা OK, কোনটা timeout — আর মোট সময় সবচেয়ে ধীরটার কাছাকাছি কি না (ক্রমানুসারে চালালে যোগফল হতো) দেখান।</p>', sol: 'async_prac.rs'},
 quiz: [
  {q: 'async fn ডাকলেই কি কোড চলে?', o: ['হ্যাঁ', 'না, Future তৈরি হয় — await/spawn লাগে'], a: 1, e: 'Future lazy।'},
  {q: 'Async কোন কাজে সবচেয়ে উপকারী?', o: ['CPU-ভারী হিসাব', 'অনেক I/O অপেক্ষা (নেটওয়ার্ক)', 'ছোট স্ক্রিপ্ট', 'GUI আঁকা'], a: 1, e: 'অপেক্ষার সময় অন্য কাজ।'},
  {q: 'async-এর ভেতরে std::thread::sleep?', o: ['ঠিক আছে', 'পুরো executor থ্রেড আটকে দেয় — tokio::time::sleep ব্যবহার করুন', 'দ্রুত', 'কম্পাইল এরর'], a: 1, e: 'blocking নিষেধ।'},
  {q: 'join!(a, b) কী করে?', o: ['একটার পর একটা', 'দুটো একসাথে চালায়, দুটোর জন্যই অপেক্ষা', 'যেটা আগে শেষ', 'থ্রেড বানায়'], a: 1, e: 'select! = যেটা আগে।'},
  {q: 'CPU-ভারী কাজ async কোড থেকে?', o: ['সরাসরি', 'spawn_blocking বা rayon', 'await দিয়ে', 'অসম্ভব'], a: 1, e: 'executor মুক্ত রাখতে।'}
 ]
});

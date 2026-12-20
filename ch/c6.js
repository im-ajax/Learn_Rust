/* Part 6: স্মার্ট পয়েন্টার ও মেমরি */
CH.push({
 id: 'box', p: 6, t: 'Box&lt;T&gt;: Heap-এ একটি বাক্স', en: 'Box, Deref, Drop', lv: 2, min: 25,
 kid: '<p>তোমার পড়ার টেবিল (Stack) ছোট — বড় খেলনার ঘর সেখানে রাখা যায় না। তাই ঘরটা রাখলে গুদামে (Heap), আর টেবিলে রাখলে শুধু একটা <b>চিরকুট</b>: "খেলনার ঘর আছে গুদামের ৭ নম্বর তাকে"। <code>Box</code> হলো সেই চিরকুট — ছোট্ট, কিন্তু বড় জিনিসের ঠিকানা জানে। আর চিরকুট ফেলে দিলে গুদামের জিনিসও পরিষ্কার হয়ে যায়!</p>',
 goals: ['Box কী, কখন লাগে (৩টি কারণ)', 'রিকার্সিভ টাইপ: linked list, tree', 'Deref: <code>*</code> আর auto-deref', 'Deref coercion: <code>&amp;Box&lt;String&gt;</code> → <code>&amp;str</code>', 'Drop ক্রম আর mem::drop'],
 b: [
  {scene: {t: 'Box::new(5): Stack-এ পয়েন্টার, Heap-এ মান', w: 600, h: 230, code: `let a = 5;
let b = Box::new(5);
let c = *b + a;
} // b ফেলে দেওয়া হলো`, frames: [
   F(0, '<code>a</code> একটি সাধারণ i32: সরাসরি Stack-এ, ৪ বাইট।', [T('sh', 120, 24, 'STACK', 'm', 14, 'middle'), T('hh', 450, 24, 'HEAP', 'm', 14, 'middle'), B('a', 40, 40, 160, 50, 'a = 5', 's', 'i32')]),
   F(1, '<code>Box::new(5)</code>: Heap-এ ৪ বাইট জায়গা নিয়ে সেখানে 5 রাখে; Stack-এ থাকে শুধু ৮ বাইটের ঠিকানা।', [T('sh', 120, 24, 'STACK', 'm', 14, 'middle'), T('hh', 450, 24, 'HEAP', 'm', 14, 'middle'), B('a', 40, 40, 160, 50, 'a = 5', 's', 'i32'), B('b', 40, 110, 160, 50, 'b = 0x7f…', 'y', 'Box<i32>'), A('p', 200, 135, 380, 135, 'y'), B('h', 380, 110, 140, 50, '5', 'r')]),
   F(2, '<code>*b</code> (dereference) চিরকুট ধরে গুদামে গিয়ে মান নিয়ে আসে। Box প্রায় সাধারণ মানের মতোই ব্যবহার করা যায়।', [B('a', 40, 40, 160, 50, 'a = 5', 's'), B('b', 40, 110, 160, 50, 'b = 0x7f…', 'y'), A('p', 200, 135, 380, 135, 'g'), B('h', 380, 110, 140, 50, '5', 'g'), B('c', 40, 175, 160, 44, 'c = 10', 's')]),
   F(3, 'স্কোপ শেষে <code>b</code>-এর Drop চলে: আগে Heap-এর জায়গা ফেরত, তারপর Stack থেকে পয়েন্টার মুছে যায়। কোনো free() লিখতে হয় না, কোনো leak নেই।', [B('a', 40, 40, 160, 50, 'a', 'm', '', .3), B('b', 40, 110, 160, 50, 'b', 'm', 'dropped', .3), B('h', 380, 110, 140, 50, 'মুক্ত', 'm', '', .3)])
  ]}},
  {h2: 'Box কখন লাগে'},
  {ol: ['<b>আকার কম্পাইল টাইমে অজানা</b> — যেমন রিকার্সিভ টাইপ (নিজের ভেতরে নিজে)।', '<b>বড় ডেটা move করতে</b> কপি ছাড়া — শুধু ৮ বাইটের পয়েন্টার সরে।', '<b>Trait object</b> — <code>Box&lt;dyn Trait&gt;</code>, "যেকোনো টাইপ যা এই trait পারে"।']},
  {code: 'box1.rs', t: 'রিকার্সিভ enum: Cons list আর বাইনারি ট্রি'},
  {warn: '<code>enum List { Cons(i32, List), Nil }</code> লিখলে এরর <code>E0072: recursive type `List` has infinite size</code> — কম্পাইলার আকার বের করতে গিয়ে অসীম লুপে পড়ে। <code>Box&lt;List&gt;</code> দিলে ভেতরের অংশ শুধু একটি পয়েন্টার (৮ বাইট), তাই আকার নির্দিষ্ট।'},
  {h2: 'Deref: স্মার্ট পয়েন্টারের জাদু'},
  {code: 'box2.rs', t: 'নিজের MyBox, Deref, deref coercion, Drop'},
  {deep: '<p><b>Deref coercion</b>: যখন <code>&amp;T</code> দরকার কিন্তু আপনি <code>&amp;U</code> দিলেন আর <code>U: Deref&lt;Target = T&gt;</code>, কম্পাইলার নিজেই <code>.deref()</code> যতবার দরকার ডাকে — কম্পাইল টাইমে, রানটাইম খরচ নেই। তাই <code>&amp;Box&lt;String&gt;</code> → <code>&amp;String</code> → <code>&amp;str</code> নিজে থেকে হয়। <code>DerefMut</code> দিয়ে <code>&amp;mut</code>-এর জন্যও; আর <code>&amp;mut T</code> থেকে <code>&amp;U</code>-তে যাওয়া যায়, উল্টো নয়।</p><p><code>Box&lt;T&gt;</code>-এর আকার এক পয়েন্টার, আর null হতে পারে না — তাই <code>Option&lt;Box&lt;T&gt;&gt;</code>-ও ৮ বাইট (niche optimization, এই অংশের শেষ অধ্যায়ে)। Box থেকে মান বের করা যায় <code>*b</code> দিয়ে move করে (Box-এর বিশেষ ক্ষমতা)। <code>Box::leak</code> মেমরি চিরকাল রেখে <code>&amp;\'static mut T</code> দেয়; <code>Box&lt;[T]&gt;</code> আর <code>Box&lt;str&gt;</code> capacity ছাড়া Vec/String — শুধু-পড়া বড় ডেটার জন্য ১৬ বাইট।</p>'}
 ],
 prac: {q: '<p>একটি বাইনারি সার্চ ট্রি বানান: <code>enum Tree { Leaf, Node(Box&lt;Tree&gt;, i32, Box&lt;Tree&gt;) }</code>। মেথড: <code>insert</code> (ছোট বামে, বড় ডানে), <code>contains</code>, <code>inorder</code> (সাজানো Vec ফেরত), <code>depth</code>।</p>', sol: 'box_prac.rs'},
 quiz: [
  {q: 'Box<i32> Stack-এ কত বাইট নেয় (৬৪-বিট)?', o: ['4', '8', '16', '0'], a: 1, e: 'শুধু পয়েন্টার।'},
  {q: 'রিকার্সিভ enum-এ Box কেন লাগে?', o: ['গতির জন্য', 'আকার অসীম না হতে', 'থ্রেডের জন্য', 'লাগে না'], a: 1, e: 'পয়েন্টারের আকার নির্দিষ্ট।'},
  {q: '&Box<String> কে &str চাওয়া ফাংশনে দেওয়া যায়?', o: ['না', 'হ্যাঁ, deref coercion', 'শুধু clone করে', 'unsafe দিয়ে'], a: 1, e: 'স্বয়ংক্রিয় deref চেইন।'},
  {q: 'Drop আগে চালাতে?', o: ['x.drop()', 'std::mem::drop(x)', 'free(x)', 'অসম্ভব'], a: 1, e: 'x.drop() সরাসরি নিষেধ।'}
 ]
});

CH.push({
 id: 'rc', p: 6, t: 'Rc, RefCell, Weak: ভাগাভাগির মালিকানা', en: 'Rc, RefCell, Weak, Cell', lv: 3, min: 40,
 kid: '<p>ক্লাসে একটা টিভি আছে। সবাই দেখছে। শেষ যে ছাত্রটা ক্লাস থেকে বের হবে, সে টিভি বন্ধ করবে — তার আগে নয়! <b>Rc</b> ঠিক এভাবে গোনে কতজন দেখছে। আর <b>RefCell</b> হলো একটা খাতা যেটায় "এক সময়ে একজন লিখবে" নিয়ম মানা হয় — কিন্তু নিয়ম পাহারা দেয় ক্লাস চলার সময়ের মনিটর, আগে থেকে শিক্ষক নন।</p>',
 goals: ['Rc&lt;T&gt;: একাধিক মালিক, reference count (অ্যানিমেশন)', 'Interior mutability: Cell আর RefCell', 'Rc&lt;RefCell&lt;T&gt;&gt; প্যাটার্ন', 'রেফারেন্স সাইকেল আর memory leak', 'Weak&lt;T&gt; দিয়ে সাইকেল ভাঙা (parent-child tree)', 'পয়েন্টার ল্যাব'],
 b: [
  {p: 'মালিকানার নিয়ম বলে প্রতিটি মানের <b>একজন</b> মালিক। কিন্তু কিছু ক্ষেত্রে স্বাভাবিকভাবেই একাধিক মালিক থাকে: একটা গ্রাফের নোড অনেক এজের, একটা শেয়ার করা কনফিগ অনেক অংশের। তখন <code>Rc</code> (Reference Counted)।'},
  {scene: {t: 'Rc: কাউন্ট বাড়ে-কমে, শূন্যে Drop', w: 600, h: 260, code: `let a = Rc::new(String::from("টিভি"));
let b = Rc::clone(&a);
{ let c = Rc::clone(&a); }
drop(a);
drop(b);`, frames: [
   F(0, '<code>Rc::new</code> Heap-এ একটি বাক্স বানায়: ভেতরে মান আর দুটি কাউন্টার (strong, weak)। strong = 1।', [B('a', 30, 40, 130, 46, 'a', 's', 'Rc'), A('pa', 160, 63, 340, 100, 's'), B('h', 340, 60, 230, 110, '"টিভি"', 'r', 'Heap: strong=1'), T('n', 455, 200, 'strong_count = 1', 'y', 16, 'middle')]),
   F(1, '<code>Rc::clone</code> কোনো ডেটা কপি করে না! শুধু কাউন্ট বাড়ায় আর একটি নতুন পয়েন্টার দেয়। খুব সস্তা।', [B('a', 30, 40, 130, 46, 'a', 's'), B('b', 30, 110, 130, 46, 'b', 's'), A('pa', 160, 63, 340, 100, 's'), A('pb', 160, 133, 340, 120, 's'), B('h', 340, 60, 230, 110, '"টিভি"', 'r', 'Heap: strong=2'), T('n', 455, 200, 'strong_count = 2', 'y', 16, 'middle')]),
   F(2, 'ভেতরের স্কোপে c এলো (৩), স্কোপ শেষে c-এর Drop কাউন্ট কমাল (২)। মান অক্ষত।', [B('a', 30, 40, 130, 46, 'a', 's'), B('b', 30, 110, 130, 46, 'b', 's'), B('c', 30, 180, 130, 46, 'c (গেল)', 'm', '', .35), A('pa', 160, 63, 340, 100, 's'), A('pb', 160, 133, 340, 120, 's'), B('h', 340, 60, 230, 110, '"টিভি"', 'r', 'Heap: strong=2'), T('n', 455, 200, '৩ → ২', 'y', 16, 'middle')]),
   F(3, 'a ফেলে দেওয়া হলো: কাউন্ট ১। b এখনো দেখছে, তাই টিভি চালু।', [B('a', 30, 40, 130, 46, 'a (গেল)', 'm', '', .35), B('b', 30, 110, 130, 46, 'b', 's'), A('pb', 160, 133, 340, 120, 's'), B('h', 340, 60, 230, 110, '"টিভি"', 'r', 'Heap: strong=1'), T('n', 455, 200, 'strong_count = 1', 'y', 16, 'middle')]),
   F(4, 'শেষ মালিক b গেল: কাউন্ট ০ → এবার সত্যিই String ড্রপ হয় আর Heap মুক্ত হয়। "শেষজন বাতি নেভায়।"', [B('b', 30, 110, 130, 46, 'b (গেল)', 'm', '', .35), B('h', 340, 60, 230, 110, 'মুক্ত', 'm', 'strong=0', .35), T('n', 455, 200, 'Drop! ✓', 'g', 18, 'middle')])
  ]}},
  {code: 'rc1.rs', t: 'Rc দিয়ে শেয়ার করা লিস্ট'},
  {h2: 'Interior mutability: &self দিয়েও বদলানো'},
  {p: 'Rc শুধু শেয়ার করা (<code>&amp;</code>) অ্যাক্সেস দেয় — বদলানো যায় না। কিন্তু কখনো কখনো শেয়ার করা জিনিসও বদলাতে হয়। সমাধান: এমন টাইপ যারা ধার নেওয়ার নিয়ম <b>রানটাইমে</b> যাচাই করে।'},
  {table: [['টাইপ', 'কী রাখে', 'কীভাবে বদলায়', 'ভুল করলে'], ['<code>Cell&lt;T&gt;</code>', 'Copy টাইপ (সাধারণত)', '<code>get()</code> / <code>set()</code> — মান কপি করে, রেফারেন্স দেয় না', 'ভুলের সুযোগই নেই'], ['<code>RefCell&lt;T&gt;</code>', 'যেকোনো T', '<code>borrow()</code> / <code>borrow_mut()</code> — রানটাইমে গোনে', '<b>panic</b>: already borrowed'], ['<code>Mutex&lt;T&gt;</code>', 'যেকোনো T, থ্রেড-নিরাপদ', '<code>lock()</code>', 'অপেক্ষা করে (অংশ ৭)'], ['<code>OnceCell&lt;T&gt;</code>', 'একবার সেট হয়', '<code>get_or_init()</code>', 'দ্বিতীয় set ব্যর্থ']]},
  {code: 'rc2.rs', t: 'Cell, RefCell, Rc<RefCell<T>>, আর রানটাইম panic'},
  {lab: 'pointer'},
  {h2: 'সাইকেল আর Weak'},
  {scene: {t: 'রেফারেন্স সাইকেল: কাউন্ট কখনো শূন্য হয় না', w: 600, h: 240, frames: [
   F(-1, 'a আর b দুটি Rc নোড। a → b নির্দেশ করে।', [B('a', 60, 80, 160, 60, 'a', 's', 'strong=1'), B('b', 380, 80, 160, 60, 'b', 's', 'strong=2'), A('ab', 220, 100, 380, 100, 's')]),
   F(-1, 'এখন b → a-ও করা হলো (RefCell দিয়ে)। দুজনেরই strong=2।', [B('a', 60, 80, 160, 60, 'a', 's', 'strong=2'), B('b', 380, 80, 160, 60, 'b', 's', 'strong=2'), A('ab', 220, 100, 380, 100, 's'), A('ba', 380, 125, 220, 125, 'r')]),
   F(-1, 'main শেষ: ভ্যারিয়েবল a আর b ড্রপ হলো, প্রত্যেকের কাউন্ট ২ → ১। কিন্তু শূন্য হয়নি! একে অপরকে ধরে রেখেছে — মেমরি কখনো মুক্ত হবে না। এটা <b>memory leak</b> (রাস্টে "নিরাপদ" বলে গণ্য, কিন্তু খারাপ)।', [B('a', 60, 80, 160, 60, 'নোড A', 'r', 'strong=1 😱'), B('b', 380, 80, 160, 60, 'নোড B', 'r', 'strong=1 😱'), A('ab', 220, 100, 380, 100, 'r'), A('ba', 380, 125, 220, 125, 'r')]),
   F(-1, 'সমাধান: একদিকের তীর <b>Weak</b> করুন। Weak কাউন্ট বাড়ায় না (strong নয়), তাই মালিকানা দাবি করে না। ব্যবহার করতে <code>upgrade()</code> → <code>Option&lt;Rc&gt;</code> (মান মরে গেলে None)। নিয়ম: parent → child = Rc, child → parent = Weak।', [B('a', 60, 80, 160, 60, 'parent', 's', 'strong=1'), B('b', 380, 80, 160, 60, 'child', 's', 'strong=1'), A('ab', 220, 100, 380, 100, 's'), A('ba', 380, 125, 220, 125, 'm'), T('w', 300, 170, 'Weak (কাউন্ট বাড়ায় না)', 'm', 14, 'middle'), T('ok', 300, 215, 'সব ঠিকমতো ড্রপ হবে ✓', 'g', 16, 'middle')])
  ]}},
  {code: 'rc3.rs', t: 'Weak দিয়ে parent-child ট্রি'},
  {warn: '১. <code>Rc</code> থ্রেড-নিরাপদ নয় (কাউন্টার সাধারণ সংখ্যা)। থ্রেডে পাঠাতে চাইলে এরর: <code>Rc&lt;…&gt; cannot be sent between threads safely</code> — তখন <code>Arc</code> (অংশ ৭)।<br>২. <code>RefCell</code>-এর <code>borrow_mut()</code> ধরে রেখে আবার <code>borrow()</code> করলে কম্পাইল হবে, কিন্তু চলার সময় panic। guard যত ছোট স্কোপে রাখা যায়, তত ভালো; নিরাপদে চেষ্টা করতে <code>try_borrow_mut()</code>।<br>৩. <code>Rc&lt;RefCell&lt;T&gt;&gt;</code> প্রথম পছন্দ নয় — অন্য ভাষার নকশা নকল করার সময় এটাই বেশি আসে। প্রায়ই ইনডেক্স-ভিত্তিক নকশা (<code>Vec&lt;Node&gt;</code> + <code>usize</code> id) সহজ ও দ্রুত।'},
  {deep: '<p>Rc-এর Heap বাক্স (<code>RcBox</code>) = strong count + weak count + মান। <code>Rc::clone</code> শুধু strong += 1 (atomic নয়, তাই Arc-এর চেয়ে দ্রুত)। strong শূন্য হলে মান drop হয়, কিন্তু বাক্সের মেমরি থাকে যতক্ষণ weak > 0 (যাতে Weak নিরাপদে "মরে গেছে" জানাতে পারে)। <code>Rc::try_unwrap</code> শেষ মালিক হলে মান ফেরত দেয়; <code>Rc::make_mut</code> clone-on-write: একমাত্র মালিক হলে সরাসরি বদলায়, নইলে কপি করে।</p><p>সব interior mutability-র মূলে <code>UnsafeCell&lt;T&gt;</code> — একমাত্র বৈধ উপায় <code>&amp;T</code> থেকে <code>*mut T</code> পাওয়ার। কম্পাইলার UnsafeCell দেখলে "&amp; মানে অপরিবর্তনীয়" অনুমানটি বাদ দেয়। <code>RefCell</code> ভেতরে একটি isize রাখে: ধনাত্মক = কতজন পড়ছে, -1 = একজন লিখছে; <code>Ref</code>/<code>RefMut</code> guard-এর Drop কাউন্ট ফিরিয়ে দেয়। Cell আর RefCell <code>!Sync</code> — থ্রেডে শেয়ার করা যায় না।</p>'}
 ],
 prac: {q: '<p>একটি ছোট সোশ্যাল নেটওয়ার্ক মডেল করুন: <code>struct User { name: String, friends: RefCell&lt;Vec&lt;Weak&lt;User&gt;&gt;&gt; }</code>, ব্যবহারকারীরা <code>Rc&lt;User&gt;</code>-এ। <code>befriend(a, b)</code> দুজনকে একে অপরের বন্ধু করে (Weak দিয়ে, যাতে সাইকেল না হয়)। একজন ব্যবহারকারী ড্রপ হলে অন্যের বন্ধু তালিকায় সে "মুছে যাওয়া" দেখাবে।</p>', sol: 'rc_prac.rs'},
 quiz: [
  {q: 'Rc::clone কী করে?', o: ['ডেটা গভীর কপি', 'শুধু কাউন্ট বাড়ায়', 'মান move', 'থ্রেড বানায়'], a: 1, e: 'খুব সস্তা।'},
  {q: 'RefCell-এ দুটি borrow_mut একসাথে হলে?', o: ['কম্পাইল এরর', 'রানটাইম panic', 'চলে যায়', 'deadlock'], a: 1, e: 'নিয়ম রানটাইমে যাচাই।'},
  {q: 'রেফারেন্স সাইকেল ভাঙতে?', o: ['Box', 'Weak', 'Cell', 'clone'], a: 1, e: 'Weak কাউন্ট বাড়ায় না।'},
  {q: 'Weak থেকে মান পেতে?', o: ['*w', 'w.upgrade() → Option<Rc>', 'w.get()', 'w.borrow()'], a: 1, e: 'মান মরে গেলে None।'},
  {q: 'Rc কে থ্রেডে পাঠানো যায়?', o: ['হ্যাঁ', 'না, Arc লাগবে'], a: 1, e: 'Rc: !Send।'}
 ]
});

CH.push({
 id: 'layout', p: 6, t: 'মেমরি লেআউট: বাইট গুনে দেখা', en: 'Memory layout', lv: 3, min: 25,
 kid: '<p>একটা স্যুটকেসে জামাকাপড় ভরছ। বড় জিনিস আগে রাখলে কম জায়গা লাগে; এলোমেলো রাখলে মাঝে মাঝে ফাঁকা জায়গা থেকে যায়। কম্পিউটারের মেমরিতেও তাই হয়! প্রতিটি টাইপের একটা "নিয়মিত মাপ" (alignment) আছে, আর রাস্ট বুদ্ধি করে ফিল্ডগুলো সাজিয়ে জায়গা বাঁচায়।</p>',
 goals: ['size_of আর align_of', 'padding কেন হয়, রাস্ট কীভাবে ফিল্ড সাজায়', 'enum-এর আকার আর niche optimization', 'fat pointer: &[T], &str, &dyn Trait', 'ZST: শূন্য বাইটের টাইপ', '#[repr(C)] কখন'],
 b: [
  {lab: 'sizes'},
  {code: 'layout1.rs', t: 'size_of দিয়ে সব মাপা (৬৪-বিট মেশিনে আসল ফলাফল)'},
  {scene: {t: 'Padding: ফিল্ডের ক্রমে আকার বদলায় (repr(C)-তে)', w: 600, h: 250, frames: [
   F(-1, '<code>#[repr(C)] struct A { a: u8, b: u32, c: u8 }</code> — C-এর মতো লেখার ক্রমেই রাখতে হবে। u32-কে ৪-এর গুণিতক ঠিকানায় বসতে হয় (alignment ৪)।', [T('l', 20, 30, 'বাইট: 0 1 2 3 4 5 6 7 8 9 10 11', 'm', 13), B('a', 20, 50, 40, 46, 'a', 's'), B('p1', 60, 50, 120, 46, 'ফাঁকা ×3', 'm', '', .5), B('b', 180, 50, 160, 46, 'b: u32', 'g'), B('c', 340, 50, 40, 46, 'c', 's'), B('p2', 380, 50, 120, 46, 'ফাঁকা ×3', 'm', '', .5), T('t', 20, 140, 'মোট ১২ বাইট — তার মধ্যে ৬ বাইট নষ্ট!', 'r', 16)]),
   F(-1, 'শেষেও padding কেন? কারণ struct-এর আকার তার alignment-এর (৪) গুণিতক হতে হয় — নইলে অ্যারেতে পরের উপাদানের b ভুল ঠিকানায় পড়বে।', [B('a', 20, 50, 40, 46, 'a', 's'), B('p1', 60, 50, 120, 46, 'ফাঁকা', 'm', '', .5), B('b', 180, 50, 160, 46, 'b', 'g'), B('c', 340, 50, 40, 46, 'c', 's'), B('p2', 380, 50, 120, 46, 'ফাঁকা', 'y', 'অ্যারের জন্য'), T('t', 20, 140, '[A; 2] → দ্বিতীয়টি শুরু হয় ঠিকানা ১২-এ (৪-এর গুণিতক) ✓', 'y', 14)]),
   F(-1, 'সাধারণ রাস্ট struct (<code>repr(Rust)</code>): কম্পাইলার নিজেই ফিল্ড সাজাতে পারে — বড়টা আগে: b, a, c। এখন মাত্র ৮ বাইট!', [B('b', 20, 50, 160, 46, 'b: u32', 'g'), B('a', 180, 50, 40, 46, 'a', 's'), B('c', 220, 50, 40, 46, 'c', 's'), B('p2', 260, 50, 80, 46, 'ফাঁকা ×2', 'm', '', .5), T('t', 20, 140, 'মোট ৮ বাইট — ৩৩% কম ✓', 'g', 16), T('t2', 20, 175, 'তাই রাস্টে ফিল্ডের ক্রম মেমরিতে নিশ্চিত নয়', 'm', 13)])
  ]}},
  {h2: 'Niche optimization'},
  {p: 'কিছু টাইপের এমন বিট-প্যাটার্ন আছে যা কখনো বৈধ নয় — যেমন রেফারেন্স কখনো null (0) নয়, <code>bool</code> শুধু 0 বা 1, <code>char</code> ০x১০FFFF-এর বেশি নয়, <code>NonZeroU32</code> কখনো 0 নয়। এই "অবৈধ জায়গা" (niche) ব্যবহার করে enum তার ভ্যারিয়েন্ট চিহ্নিত করে — আলাদা ট্যাগ বাইট লাগে না। তাই <code>Option&lt;&amp;T&gt;</code> = ৮ বাইট, <code>Option&lt;Box&lt;T&gt;&gt;</code> = ৮, <code>Option&lt;bool&gt;</code> = ১। C-এর null pointer-এর মতোই দক্ষ, কিন্তু নিরাপদ!'},
  {code: 'layout2.rs', t: 'niche, fat pointer, ZST, repr'},
  {table: [['টাইপ', 'আকার (৬৪-বিট)', 'কেন'], ['<code>&amp;T</code>, <code>Box&lt;T&gt;</code>', '8', 'একটি ঠিকানা'], ['<code>&amp;[T]</code>, <code>&amp;str</code>', '16', 'ঠিকানা + দৈর্ঘ্য (fat)'], ['<code>&amp;dyn Trait</code>', '16', 'ঠিকানা + vtable (fat)'], ['<code>String</code>, <code>Vec&lt;T&gt;</code>', '24', 'ঠিকানা + capacity + length'], ['<code>Option&lt;Box&lt;T&gt;&gt;</code>', '8', 'niche: null = None'], ['<code>Option&lt;u64&gt;</code>', '16', 'niche নেই → ট্যাগ + padding'], ['<code>()</code>, খালি struct', '0', 'ZST'], ['<code>Result&lt;u32, ()&gt;</code>', '8', 'ট্যাগ ৪ + মান ৪']]},
  {tip: 'বড় enum-এর একটি ভ্যারিয়েন্ট অনেক বড় হলে সবগুলো ভ্যারিয়েন্টই সেই আকার নেয়। Clippy-এর <code>large_enum_variant</code> সতর্কতা দেখলে বড় ভ্যারিয়েন্টের ডেটা <code>Box</code>-এ রাখুন।', tt: 'পারফরম্যান্স টিপ'},
  {deep: '<p><code>#[repr(C)]</code>: C-এর মতো লেআউট নিশ্চিত — FFI-তে বাধ্যতামূলক। <code>#[repr(u8)]</code> enum-এর ট্যাগের টাইপ ঠিক করে। <code>#[repr(transparent)]</code> একটি-ফিল্ডের wrapper-কে ভেতরের টাইপের সমান লেআউট দেয় (newtype FFI-তে)। <code>#[repr(packed)]</code> padding বাদ দেয়, কিন্তু unaligned ফিল্ডের রেফারেন্স নেওয়া নিষেধ। <code>#[repr(align(64))]</code> cache-line alignment দেয় — থ্রেডের মধ্যে false sharing এড়াতে।</p><p>ZST (zero-sized type) যেমন <code>()</code>, <code>PhantomData</code>, unit struct — এদের জন্য কোনো মেমরি বরাদ্দ হয় না: <code>HashMap&lt;K, ()&gt;</code> কার্যত একটি HashSet, আর <code>Vec&lt;()&gt;</code> শুধু একটি কাউন্টার। লেআউট ডিবাগ করতে nightly-তে <code>-Zprint-type-sizes</code>, অথবা <code>std::mem::offset_of!(Struct, field)</code> (স্টেবল)।</p>'}
 ],
 prac: {q: '<p>অনুমান করুন, তারপর <code>size_of</code> দিয়ে যাচাই করুন: (১) <code>(u8, u64, u8)</code> (২) <code>Option&lt;char&gt;</code> (৩) <code>Option&lt;Option&lt;bool&gt;&gt;</code> (৪) <code>[u16; 3]</code> (৫) <code>enum E { A(u8), B(u64) }</code> (৬) <code>Option&lt;String&gt;</code>। কোনটায় niche কাজ করল?</p>', sol: 'layout_prac.rs'},
 quiz: [
  {q: '&str-এর আকার?', o: ['8', '16', '24', '4'], a: 1, e: 'ঠিকানা + দৈর্ঘ্য।'},
  {q: 'Option<&T> কত বাইট?', o: ['9', '16', '8', '1'], a: 2, e: 'niche: null = None।'},
  {q: 'রাস্ট নিজে struct-এর ফিল্ড সাজায় কেন?', o: ['সুন্দর দেখাতে', 'padding কমাতে', 'নিরাপত্তা', 'সাজায় না'], a: 1, e: 'repr(C)-তে সাজায় না।'},
  {q: 'FFI-তে struct-এ কী দিতে হয়?', o: ['#[derive(C)]', '#[repr(C)]', 'unsafe', 'Box'], a: 1, e: 'C-এর লেআউট নিশ্চিত।'}
 ]
});

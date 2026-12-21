/* Part 4: স্ট্যান্ডার্ড লাইব্রেরি */
CH.push({
 id: 'vec', p: 4, t: 'Vec: বাড়তে-কমতে পারা তালিকা', en: 'Vec<T>', lv: 1, min: 25,
 kid: '<p>Array ছিল ডিমের ট্রের মতো — খোপ সংখ্যা স্থির। <b>Vec</b> হলো জাদুর ব্যাগ: জিনিস ঢোকাতে থাকো, ব্যাগ নিজেই বড় হয়ে যায়! আসলে ভেতরে ব্যাগ ভরে গেলে সে একটা দ্বিগুণ বড় ব্যাগ আনে, সব জিনিস নতুন ব্যাগে সরায়, আর পুরনোটা ফেরত দেয়।</p>',
 goals: ['Vec তৈরির নানা উপায়', 'push, pop, insert, remove, get, len', 'len আর capacity: ভেতরে কীভাবে বড় হয় (অ্যানিমেশন ও ল্যাব)', 'ঘোরা, sort, dedup, retain, contains', 'কেন ঘোরার সময় push নিষেধ'],
 b: [
  {code: 'vec1.rs', t: 'Vec-এর সব দরকারি কাজ'},
  {lab: 'vec'},
  {scene: {t: 'Vec ভরে গেলে কী হয় — আর কেন &v[0] ধরে রেখে push করা যায় না', w: 600, h: 250, code: `let mut v = vec![1, 2];  // cap 2
let first = &v[0];
v.push(3);  // এরর হতো!
println!("{}", first);`, frames: [
   F(0, 'v: len 2, capacity 2 — দুটো খোপই ভরা।', [B('v', 20, 100, 170, 54, 'v', 'r', 'ptr · len 2 · cap 2'), B('h0', 300, 40, 60, 44, '1', 's'), B('h1', 362, 40, 60, 44, '2', 's'), A('av', 190, 120, 300, 66, 's')]),
   F(1, '<code>first = &amp;v[0]</code> — first সরাসরি Heap-এর প্রথম খোপের দিকে ইশারা করছে।', [B('v', 20, 100, 170, 54, 'v', 'r', 'ptr · len 2 · cap 2'), B('h0', 300, 40, 60, 44, '1', 'g'), B('h1', 362, 40, 60, 44, '2', 's'), A('av', 190, 120, 300, 66, 's'), B('f', 20, 190, 170, 44, 'first: &i32', 'g'), A('af', 190, 205, 330, 84, 'g', .15)]),
   F(2, 'ধরা যাক push(3) চলতে দেওয়া হলো: জায়গা নেই! Vec নতুন জায়গায় ৪ খোপের ব্লক নেয়, 1 আর 2 কপি করে, 3 বসায়...', [B('v', 20, 100, 170, 54, 'v', 'r', 'ptr · len 3 · cap 4'), B('h0', 300, 40, 60, 44, '1', 's'), B('h1', 362, 40, 60, 44, '2', 's'), B('n0', 300, 150, 60, 44, '1', 'y'), B('n1', 362, 150, 60, 44, '2', 'y'), B('n2', 424, 150, 60, 44, '3', 'y'), B('n3', 486, 150, 60, 44, '', 'm'), A('av', 190, 128, 300, 170, 'y'), B('f', 20, 190, 170, 44, 'first: &i32', 'g'), A('af', 190, 205, 330, 84, 'g', .15)]),
   F(3, '...তারপর পুরনো ব্লক ফেরত দেয় (free)। কিন্তু <b>first এখনো পুরনো ঠিকানায়</b> — মৃত মেমরি! C++-এ এটা বিখ্যাত "iterator invalidation" বাগ। রাস্ট তাই push-কেই আটকে দেয়: <code>E0502: cannot borrow `v` as mutable because it is also borrowed as immutable</code>।', [B('v', 20, 100, 170, 54, 'v', 'r', 'ptr · len 3 · cap 4'), B('h0', 300, 40, 60, 44, '?', 'x', '', .5), B('h1', 362, 40, 60, 44, '?', 'x', '', .5), B('n0', 300, 150, 60, 44, '1', 's'), B('n1', 362, 150, 60, 44, '2', 's'), B('n2', 424, 150, 60, 44, '3', 's'), B('n3', 486, 150, 60, 44, '', 'm'), A('av', 190, 128, 300, 170, 's'), B('f', 20, 190, 170, 44, 'first: &i32', 'x'), A('af', 190, 205, 330, 84, 'x', .15), T('e', 470, 70, 'dangling!', 'x', 18, 'middle')]),
   F(3, 'সমাধান: আগে first ব্যবহার শেষ করুন, তারপর push; অথবা রেফারেন্স না রেখে মানটা কপি করুন (<code>let first = v[0];</code> — i32 Copy)।', [B('v', 20, 100, 170, 54, 'v', 'g', 'ptr · len 3 · cap 4'), B('n0', 300, 150, 60, 44, '1', 's'), B('n1', 362, 150, 60, 44, '2', 's'), B('n2', 424, 150, 60, 44, '3', 's'), B('n3', 486, 150, 60, 44, '', 'm'), A('av', 190, 128, 300, 170, 's'), B('f', 20, 190, 170, 44, 'first = 1 (কপি)', 'g')])
  ]}},
  {table: [['কাজ', 'মেথড', 'খরচ'], ['শেষে যোগ / শেষ থেকে তোলা', '<code>push</code> / <code>pop</code>', 'খুব দ্রুত (গড়ে O(1))'], ['মাঝে ঢোকানো / সরানো', '<code>insert(i, x)</code> / <code>remove(i)</code>', 'ধীর (পরের সব সরাতে হয়, O(n))'], ['ক্রম না রেখে দ্রুত সরানো', '<code>swap_remove(i)</code>', 'দ্রুত (শেষেরটা এনে বসায়)'], ['নিরাপদে পড়া', '<code>get(i)</code> → Option', 'দ্রুত'], ['খোঁজা', '<code>contains</code>, <code>iter().position</code>', 'O(n); সাজানো থাকলে <code>binary_search</code> O(log n)'], ['সাজানো', '<code>sort</code>, <code>sort_unstable</code>, <code>sort_by_key</code>', 'O(n log n)'], ['ছাঁকা', '<code>retain(|x| ...)</code>, <code>dedup</code>', 'O(n)']]},
  {tip: 'কতগুলো উপাদান আসবে আগে থেকে জানলে <code>Vec::with_capacity(n)</code> দিয়ে শুরু করুন — বারবার বড় হওয়া আর কপির খরচ বাঁচে। দুটি Vec যোগ করতে <code>extend</code>, শুধু অংশ নিতে slice <code>&amp;v[a..b]</code>।'},
  {deep: '<p>Vec ভেতরে <code>RawVec</code> (ptr + capacity) আর len — Stack-এ মোট ২৪ বাইট। বৃদ্ধির নিয়ম: খালি থেকে প্রথম push-এ ছোট উপাদানের জন্য capacity ৪, তারপর প্রতিবার দ্বিগুণ — এতে n টি push-এ মোট কপি ২n-এর কম, তাই গড় খরচ O(1) (amortized)। Capacity নিজে থেকে কমে না; <code>shrink_to_fit</code> দিয়ে কমানো যায়।</p><p><code>v[i]</code> ইনডেক্সিং প্রতিবার সীমা যাচাই করে, কিন্তু iterator (<code>for x in &amp;v</code>) ব্যবহার করলে অপ্টিমাইজার সাধারণত যাচাই সরিয়ে দেয় আর SIMD ভেক্টরাইজেশনও করে। Zero-sized টাইপের Vec কখনো allocate করে না। স্ট্যাকে ছোট তালিকা রাখতে <code>smallvec</code>/<code>arrayvec</code> crate জনপ্রিয়।</p>'}
 ],
 prac: {q: '<p>একটি <code>Vec&lt;i32&gt;</code> নিয়ে এই কাজগুলো করুন: (১) সব ঋণাত্মক সংখ্যা সরান (<code>retain</code>), (২) বড় থেকে ছোট সাজান, (৩) ডুপ্লিকেট সরান, (৪) প্রথম ৩টি নিন, (৫) মোট আর গড় বের করুন।</p>', sol: 'vec_prac.rs'},
 quiz: [
  {q: 'v[10] সীমার বাইরে হলে?', o: ['None', 'panic', '0', 'কম্পাইল এরর'], a: 1, e: 'get(10) দিলে None।'},
  {q: 'len আর capacity-র পার্থক্য?', o: ['একই', 'len = এখন কতগুলো, capacity = নতুন মেমরি ছাড়া কতগুলো ধরবে', 'capacity সবসময় ছোট', 'len বাইটে'], a: 1, e: 'ল্যাবে দেখুন।'},
  {q: '&v[0] ধরে রেখে v.push() কেন নিষেধ?', o: ['স্টাইল', 'push-এ Vec সরে গেলে রেফারেন্স মৃত মেমরিতে পড়ত', 'push ধীর', 'নিষেধ নয়'], a: 1, e: 'iterator invalidation।'},
  {q: 'মাঝের উপাদান ক্রম না রেখে দ্রুত সরাতে?', o: ['remove', 'swap_remove', 'pop', 'clear'], a: 1, e: 'শেষের উপাদান এনে বসায়।'}
 ]
});

CH.push({
 id: 'strings', p: 4, t: 'String, &str আর UTF-8 (বাংলা সহ)', en: 'Strings & UTF-8', lv: 2, min: 25,
 kid: '<p>ইংরেজি অক্ষরগুলো ছোট খেলনার মতো — একেকটা একটা ছোট খোপে ধরে। কিন্তু বাংলা অক্ষর একটু বড় — একেকটার জন্য তিনটা খোপ লাগে! আর ইমোজি আরো বড়, চার খোপ। তাই রাস্ট বলে: "খোপ নম্বর দিয়ে অক্ষর বের করা যাবে না" — কারণ খোপ ১ হয়তো কোনো বাংলা অক্ষরের ঠিক মাঝখানে!</p>',
 goals: ['String তৈরি ও বদলানো: push, push_str, insert, +, format!', 'UTF-8: বাইট, char আর grapheme', 'কেন <code>s[0]</code> লেখা যায় না', 'চলা: chars, bytes, char_indices, split, lines', 'দরকারি মেথড: trim, replace, to_uppercase, contains, find, parse'],
 b: [
  {code: 'strings1.rs', t: 'String বানানো ও বদলানো'},
  {lab: 'utf8'},
  {h2: 'তিন স্তরের "অক্ষর"'},
  {table: [['স্তর', 'কীভাবে পাবেন', '"নমস্কার"-এ সংখ্যা'], ['বাইট (UTF-8)', '<code>s.len()</code>, <code>s.bytes()</code>', '২১'], ['char (ইউনিকোড scalar)', '<code>s.chars()</code>', '৭ (ন ম স ্ ক া র)'], ['grapheme (মানুষ যা দেখে)', '<code>unicode-segmentation</code> crate', '৪ (ন, ম, স্কা, র)']]},
  {p: 'বাংলায় যুক্তাক্ষর আর কার-চিহ্ন (া, ি, ্) আলাদা char, কিন্তু চোখে একটি অক্ষর মনে হয়। তাই "উল্টো করে লেখো" বা "প্রথম অক্ষর" জাতীয় কাজে <code>chars()</code> দিয়ে বাংলায় ভুল ফল আসতে পারে — সঠিক ফলের জন্য grapheme crate লাগে।'},
  {code: 'strings2.rs', t: 'বাংলা টেক্সট নিয়ে নিরাপদে কাজ'},
  {code: 'strings3.rs', t: 'মানুষ যেভাবে দেখে: grapheme (cargo add unicode-segmentation)'},
  {warn: '১. <code>s[0]</code> কম্পাইল হয় না: <code>the type `str` cannot be indexed by `{integer}`</code>।<br>২. <code>&amp;s[0..1]</code> বাংলায় panic করে: <code>byte index 1 is not a char boundary</code>। নিরাপদ: <code>s.get(0..3)</code> (Option) বা <code>s.chars().next()</code>।<br>৩. <code>s1 + &amp;s2</code>-এ s1 <b>move</b> হয়ে যায় (জায়গা পুনর্ব্যবহারের জন্য); একাধিক জোড়ায় <code>format!</code> পরিষ্কার ও নিরাপদ।'},
  {deep: '<p><code>String</code> ভেতরে আসলে <code>Vec&lt;u8&gt;</code>, সাথে নিশ্চয়তা যে বাইটগুলো সবসময় বৈধ UTF-8। তাই <code>String::from_utf8(bytes)</code> একটি Result দেয় (বৈধ না হলে Err), আর <code>from_utf8_lossy</code> ভুল বাইটকে <code>�</code> দিয়ে বদলায়। UTF-8-এ ASCII অক্ষর ১ বাইট (০xxxxxxx), বাংলা (U+0980–U+09FF) ৩ বাইট (1110xxxx 10xxxxxx 10xxxxxx), ইমোজি ৪ বাইট। এই নকশার কারণে যেকোনো বাইট দেখেই বোঝা যায় সেটা অক্ষরের শুরু কি না।</p><p>অন্য স্ট্রিং টাইপ: <code>OsString</code>/<code>OsStr</code> (অপারেটিং সিস্টেমের নাম, Windows-এ UTF-16), <code>PathBuf</code>/<code>Path</code> (ফাইল পথ), <code>CString</code>/<code>CStr</code> (C-এর শূন্য-শেষ স্ট্রিং, FFI-তে), আর <code>Cow&lt;str&gt;</code> (দরকার হলেই কেবল কপি — "clone on write")। বাংলা লেখা তুলনার আগে Unicode normalization (NFC) দরকার হতে পারে — একই দেখতে লেখা ভিন্ন বাইটে লেখা থাকতে পারে।</p>'}
 ],
 prac: {q: '<p>একটি ফাংশন লিখুন যা একটি বাক্যে কতগুলো শব্দ, কতগুলো char আর কত বাইট আছে বলে; আরেকটি যা প্রতিটি শব্দের প্রথম অক্ষর বড় হাতের করে (ইংরেজির জন্য: "hello rust world" → "Hello Rust World"); আর একটি যা একটি শব্দ palindrome কি না বলে (ইংরেজি)।</p>', sol: 'strings_prac.rs'},
 quiz: [
  {q: '"বাংলা".len() = ?', o: ['5', '15', '3', '10'], a: 1, e: '৫টি char × ৩ বাইট।'},
  {q: 'String-এ প্রথম char নিরাপদে পেতে?', o: ['s[0]', 's.chars().next()', '&s[0..1]', 's.first()'], a: 1, e: 'Option<char> দেয়।'},
  {q: 'let s3 = s1 + &s2; এর পর s1?', o: ['বৈধ', 'moved', 'খালি', 's2-এর সমান'], a: 1, e: '+ বাঁদিকের String-কে খেয়ে ফেলে।'},
  {q: '"  hi \\n".trim() = ?', o: ['"hi"', '"  hi"', '"hi \\n"', 'এরর'], a: 0, e: 'দুই পাশের ফাঁকা অংশ ছাঁটে।'}
 ]
});

CH.push({
 id: 'maps', p: 4, t: 'HashMap, HashSet আর অন্য কালেকশন', en: 'HashMap & collections', lv: 2, min: 25,
 kid: '<p>অভিধানে (ডিকশনারি) তুমি একটা শব্দ খোঁজো, পাশে তার অর্থ। শব্দ হলো <b>key</b> (চাবি), অর্থ হলো <b>value</b> (মান)। <b>HashMap</b> হলো একটা জাদুর অভিধান: লাখ লাখ শব্দ থাকলেও চোখের পলকে খুঁজে দেয়, কারণ প্রতিটা চাবি দেখে সে আগেই হিসাব করে রাখে কোন তাকে রাখবে।</p>',
 goals: ['HashMap: insert, get, entry, remove, ঘোরা', 'hashing আসলে কীভাবে কাজ করে (অ্যানিমেশন)', 'মালিকানা: map-এ ঢোকালে key/value move হয়', 'HashSet, BTreeMap, BTreeSet, VecDeque, BinaryHeap — কখন কোনটা'],
 b: [
  {scene: {t: 'HashMap ভেতরে: hash করে তাকে রাখা', w: 600, h: 260, frames: [
   F(-1, 'HashMap-এর ভেতরে কয়েকটা তাক (bucket) আছে। প্রতিটা key-কে একটা hash ফাংশনে দিয়ে একটা সংখ্যা বানানো হয়, আর সেই সংখ্যা ঠিক করে কোন তাকে যাবে।', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, '', 'm', 'তাক ' + i)).concat([B('hf', 180, 110, 130, 50, 'hash()', 'y')])),
   F(-1, '<code>insert("mango", 50)</code>: "mango"-এর hash থেকে এল তাক ৩। জোড়াটা সেখানে বসল।', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, i === 3 ? 'mango → 50' : '', i === 3 ? 'g' : 'm', 'তাক ' + i)).concat([B('k', 20, 110, 120, 50, '"mango"', 's'), A('a1', 140, 135, 180, 135, 's'), B('hf', 180, 110, 130, 50, 'hash() = 3', 'y'), A('a2', 310, 135, 380, 148, 'g')])),
   F(-1, '<code>insert("berry", 30)</code> → তাক ১। <code>insert("banana", 20)</code> → তাক ৫।', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, i === 3 ? 'mango → 50' : i === 1 ? 'berry → 30' : i === 5 ? 'banana → 20' : '', i === 3 || i === 1 || i === 5 ? 'g' : 'm', 'তাক ' + i)).concat([B('hf', 180, 110, 130, 50, 'hash()', 'y')])),
   F(-1, '<code>get("mango")</code>: আবার hash করো → ৩ → সরাসরি তাক ৩-এ গিয়ে পেয়ে গেলাম 50। পুরো তালিকা ঘুরতে হয়নি — তাই লাখ উপাদানেও প্রায় একই সময় লাগে (গড়ে O(1))।', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, i === 3 ? 'mango → 50' : i === 1 ? 'berry → 30' : i === 5 ? 'banana → 20' : '', i === 3 ? 'r' : i === 1 || i === 5 ? 's' : 'm', 'তাক ' + i)).concat([B('k', 20, 110, 120, 50, '"আম"?', 's'), A('a1', 140, 135, 180, 135, 's'), B('hf', 180, 110, 130, 50, 'hash() = 3', 'y'), A('a2', 310, 135, 380, 148, 'r'), T('o', 100, 220, 'Some(&50)', 'g', 18, 'middle')])),
   F(-1, 'দুটো key একই তাকে পড়লে (collision) তাকের ভেতরে পাশাপাশি রাখা হয় আর তুলনা করে খোঁজা হয়। তাক বেশি ভরে গেলে HashMap বড় হয়ে সব নতুন করে সাজায় — Vec-এর মতোই।', [0, 1, 2, 3, 4, 5].map(i => B('b' + i, 380, 14 + i * 40, 200, 34, i === 3 ? 'mango, lychee' : i === 1 ? 'berry → 30' : i === 5 ? 'banana → 20' : '', i === 3 ? 'y' : i === 1 || i === 5 ? 's' : 'm', 'তাক ' + i)).concat([B('k', 20, 110, 120, 50, '"lychee"', 's'), A('a1', 140, 135, 180, 135, 's'), B('hf', 180, 110, 130, 50, 'hash() = 3', 'y'), A('a2', 310, 135, 380, 148, 'y')]))
  ]}},
  {code: 'maps1.rs', t: 'HashMap-এর পুরো ব্যবহার'},
  {tip: '<code>entry</code> API মনে রাখুন — "না থাকলে বসাও, তারপর তার রেফারেন্স দাও" এক লাইনে: <code>*counts.entry(word).or_insert(0) += 1;</code>। শব্দ গোনা, গ্রুপ করা, ক্যাশ — সবখানে কাজে লাগে।', tt: 'সবচেয়ে কাজের প্যাটার্ন'},
  {h2: 'কোন কালেকশন কখন'},
  {table: [['কালেকশন', 'কী', 'কখন ব্যবহার'], ['<code>Vec&lt;T&gt;</code>', 'ক্রমানুসারী তালিকা', 'প্রায় সবসময় প্রথম পছন্দ'], ['<code>VecDeque&lt;T&gt;</code>', 'দুই প্রান্তে দ্রুত যোগ/তোলা', 'কিউ (লাইন), BFS'], ['<code>HashMap&lt;K,V&gt;</code>', 'key → value, ক্রমহীন', 'দ্রুত খোঁজা, গণনা, ক্যাশ'], ['<code>BTreeMap&lt;K,V&gt;</code>', 'key → value, key অনুযায়ী সাজানো', 'সাজানো ক্রমে ঘোরা, রেঞ্জ খোঁজা'], ['<code>HashSet&lt;T&gt;</code>', 'অনন্য মানের সেট', 'ডুপ্লিকেট সরানো, "আছে কি?"'], ['<code>BTreeSet&lt;T&gt;</code>', 'সাজানো অনন্য সেট', 'সাজানো অনন্য তালিকা'], ['<code>BinaryHeap&lt;T&gt;</code>', 'সবসময় সবচেয়ে বড়টা ওপরে', 'অগ্রাধিকার কিউ, top-k']]},
  {code: 'maps2.rs', t: 'HashSet, BTreeMap, VecDeque, BinaryHeap'},
  {warn: '১. HashMap-এর ঘোরার ক্রম এলোমেলো, আর প্রতিবার চালালে বদলায় — ক্রম লাগলে BTreeMap বা Vec-এ নিয়ে sort।<br>২. <code>map.insert(key, value)</code>-এ String key/value move হয়ে যায় — পরে ব্যবহার করতে চাইলে clone বা রেফারেন্স।<br>৩. <code>map["key"]</code> key না থাকলে panic করে; <code>map.get("key")</code> নিরাপদ।'},
  {deep: '<p>রাস্টের HashMap Google-এর <b>SwissTable</b> অ্যালগরিদমে (hashbrown crate) তৈরি — SIMD দিয়ে একসাথে ১৬টি স্লট যাচাই করে। ডিফল্ট hasher <b>SipHash-1-3</b>, যা HashDoS আক্রমণ (ইচ্ছাকৃতভাবে একই তাকে লাখ key পাঠিয়ে সার্ভার ধীর করা) থেকে রক্ষা করে, প্রতিটি HashMap এলোমেলো seed নিয়ে। নিরাপত্তার দরকার না থাকলে (যেমন কম্পাইলার, গেম) <code>FxHashMap</code> বা <code>ahash</code> অনেক দ্রুত।</p><p>key হতে হলে টাইপকে <code>Eq + Hash</code> impl করতে হয় (f64 পারে না, কারণ NaN)। একটা জরুরি চুক্তি: <code>a == b</code> হলে <code>hash(a) == hash(b)</code> হতেই হবে। BTreeMap একটি B-tree (প্রতি নোডে ১১টি পর্যন্ত key) — ক্যাশ-বান্ধব, আর <code>range(a..b)</code> দিয়ে রেঞ্জ খোঁজা যায়।</p>'}
 ],
 prac: {q: '<p>একটি অনুচ্ছেদের প্রতিটি শব্দ কতবার এসেছে গুনুন (<code>HashMap&lt;&amp;str, usize&gt;</code>), তারপর সবচেয়ে বেশি আসা ৩টি শব্দ ক্রমানুসারে দেখান। এরপর একই কাজ BTreeMap দিয়ে করে দেখুন ক্রমে কী পার্থক্য।</p>', hint: 'HashMap থেকে <code>Vec&lt;(&amp;str, usize)&gt;</code> বানিয়ে <code>sort_by(|a, b| b.1.cmp(&amp;a.1))</code>।', sol: 'maps_prac.rs'},
 quiz: [
  {q: 'HashMap-এ খোঁজা গড়ে কত দ্রুত?', o: ['O(n)', 'O(1)', 'O(n²)', 'O(log n)'], a: 1, e: 'hash দিয়ে সরাসরি তাকে।'},
  {q: 'key অনুযায়ী সাজানো ক্রমে ঘুরতে?', o: ['HashMap', 'BTreeMap', 'HashSet', 'VecDeque'], a: 1, e: 'B-tree সাজানো রাখে।'},
  {q: 'map.get(&k) কী ফেরত দেয়?', o: ['V', 'Option<&V>', 'Result', 'bool'], a: 1, e: 'না থাকলে None।'},
  {q: 'ডুপ্লিকেট সরাতে কোনটি স্বাভাবিক?', o: ['HashSet', 'BinaryHeap', 'VecDeque', 'String'], a: 0, e: 'সেটে প্রতিটি মান একবার।'}
 ]
});

CH.push({
 id: 'errors', p: 4, t: 'এরর হ্যান্ডলিং: panic, Result আর ?', en: 'Error handling', lv: 2, min: 35,
 kid: '<p>রান্না করতে গিয়ে দেখলে লবণ শেষ। তুমি কী করবে? দুটো উপায়: (১) সব ফেলে চিৎকার করে পালিয়ে যাওয়া — এটা <b>panic</b>। (২) মাকে গিয়ে বলা "লবণ নেই, কী করব?" — মা ঠিক করবেন দোকানে যাবেন নাকি অন্য কিছু রাঁধবেন। এটা <b>Result</b>: সমস্যাটা জানিয়ে দেওয়া, যাতে যে জানে সে সিদ্ধান্ত নেয়। রাস্ট দ্বিতীয় পথ পছন্দ করে!</p>',
 goals: ['panic! কখন, আর কখন নয়', 'Result&lt;T, E&gt;: Ok আর Err', '? অপারেটর: এরর ওপরে পাঠানো (অ্যানিমেশন)', 'নিজের এরর টাইপ: enum + Display + Error + From', 'Box&lt;dyn Error&gt;, main থেকে Result, anyhow/thiserror'],
 b: [
  {h2: 'দুই রকম এরর'},
  {cmp: [['উদ্ধারযোগ্য: Result', 'ফাইল নেই, নেটওয়ার্ক বন্ধ, ভুল ইনপুট — এগুলো স্বাভাবিক ঘটনা। ফাংশন <code>Result&lt;T, E&gt;</code> ফেরত দেয়, কলার ঠিক করে কী করবে।'], ['অনুদ্ধারযোগ্য: panic!', 'প্রোগ্রামারের বাগ — যা কখনো হওয়ারই কথা না (সীমার বাইরে ইনডেক্স, অসম্ভব অবস্থা)। প্রোগ্রাম থামে, স্ট্যাক গুটিয়ে (unwind) মেমরি পরিষ্কার করে।']]},
  {code: 'option_result_def.txt', t: 'স্ট্যান্ডার্ড লাইব্রেরিতে Result', norun: true},
  {code: 'errors1.rs', t: 'Result-এর সাথে কাজ'},
  {h2: '? অপারেটর: এরর ওপরে পাঠাও'},
  {scene: {t: '? কীভাবে এরর এক ফাংশন থেকে আরেকটায় পৌঁছায়', w: 600, h: 260, code: `fn read_num(path: &str) -> Result<i32, AppError> {
    let text = fs::read_to_string(path)?;
    let n = text.trim().parse::<i32>()?;
    Ok(n * 2)
}
fn main() {
    match read_num("num.txt") {
        Ok(n) => println!("{}", n),
        Err(e) => println!("problem: {}", e),
    }
}`, frames: [
   F(6, 'main ডাকল read_num। স্ট্যাকে দুটি ফ্রেম।', [B('m', 20, 190, 260, 50, 'main', 'm'), B('r', 20, 120, 260, 50, 'read_num("num.txt")', 's')]),
   F(1, '<b>ঘটনা ক:</b> ফাইল আছে, ভেতরে "21"। <code>read_to_string</code> দিল <code>Ok("21\\n")</code>। <b>?</b> Ok দেখে ভেতরের মানটা বের করে text-এ রাখল, কোড চলতে থাকল।', [B('m', 20, 190, 260, 50, 'main', 'm'), B('r', 20, 120, 260, 50, 'read_num', 's'), B('ok', 330, 120, 250, 50, 'Ok("21\\n") → text', 'g')]),
   F(3, 'parse দিল <code>Ok(21)</code> → n = 21 → <code>Ok(42)</code> ফেরত। main-এর match Ok শাখা ধরল: প্রিন্ট <b>42</b>।', [B('m', 20, 190, 260, 50, 'main', 'g'), A('up', 150, 170, 150, 190, 'g'), B('ok', 330, 120, 250, 50, 'Ok(42)', 'g'), T('o', 455, 230, 'আউটপুট: 42', 'g', 16, 'middle')]),
   F(1, '<b>ঘটনা খ:</b> ফাইলই নেই! <code>read_to_string</code> দিল <code>Err(NotFound)</code>। <b>?</b> Err দেখে <b>সাথে সাথে</b> read_num থেকে বেরিয়ে যায় — পরের লাইনগুলো আর চলেই না।', [B('m', 20, 190, 260, 50, 'main', 'm'), B('r', 20, 120, 260, 50, 'read_num', 'x'), B('er', 330, 120, 250, 50, 'Err(NotFound)', 'x')]),
   F(0, '? শুধু ফেরতই দেয় না — <code>From</code> trait দিয়ে io::Error-কে আমাদের ফাংশনের এরর টাইপ (AppError)-এ রূপান্তরও করে। এরর ওপরে উঠল main-এ।', [B('m', 20, 190, 260, 50, 'main', 'y'), A('up', 150, 120, 150, 190, 'x'), B('er', 330, 190, 250, 50, 'Err(AppError::Io)', 'x')]),
   F(8, 'main-এর match Err শাখা ধরল আর সুন্দর মেসেজ দেখাল। প্রোগ্রাম ক্র্যাশ করেনি, কোনো try/catch লাগেনি — আর টাইপ দেখেই বোঝা যায় কোন ফাংশন ব্যর্থ হতে পারে।', [B('m', 20, 190, 260, 50, 'main: Err শাখা', 'g'), T('o', 430, 160, 'সমস্যা: ফাইল পড়া যায়নি', 'g', 16, 'middle')])
  ]}},
  {code: 'errors2.rs', t: 'নিজের এরর টাইপ + From + ?'},
  {p: 'ছোট প্রোগ্রাম আর প্রোটোটাইপে প্রতিটি এরর টাইপ বানানো ঝামেলা — তখন <code>Box&lt;dyn std::error::Error&gt;</code> ব্যবহার করুন: "যেকোনো এরর"। আর main নিজেও Result ফেরত দিতে পারে, তাহলে main-এও ? চলে।'},
  {code: 'errors3.rs', t: 'Box<dyn Error> আর main থেকে Result'},
  {table: [['পরিস্থিতি', 'যা ব্যবহার করবেন'], ['শিখছেন, প্রোটোটাইপ, টেস্ট', '<code>unwrap()</code> / <code>expect("why it failed")</code>'], ['অ্যাপ্লিকেশন, CLI, সার্ভার', '<code>anyhow::Result&lt;T&gt;</code> + <code>.context("...")</code>'], ['লাইব্রেরি (অন্যরা ব্যবহার করবে)', 'নিজের enum এরর, <code>thiserror</code> দিয়ে'], ['সত্যিকারের অসম্ভব অবস্থা / বাগ', '<code>panic!</code>, <code>unreachable!</code>, <code>assert!</code>']]},
  {warn: '১. <code>?</code> শুধু সেই ফাংশনে চলে যার রিটার্ন টাইপ <code>Result</code> বা <code>Option</code>। main-এ লিখলে এরর: <code>the `?` operator can only be used in a function that returns `Result` or `Option`</code> — সমাধান main-কে <code>-&gt; Result&lt;(), Box&lt;dyn Error&gt;&gt;</code> করা।<br>২. লাইব্রেরি কোডে <code>unwrap()</code>/<code>panic!</code> দিয়ে ব্যবহারকারীর প্রোগ্রাম ক্র্যাশ করাবেন না।<br>৩. <code>Err(e) =&gt; {}</code> লিখে এরর চুপচাপ গিলে ফেলবেন না — অন্তত লগ করুন।'},
  {deep: '<p><code>expr?</code> প্রায় এটির সমান: <code>match expr { Ok(v) =&gt; v, Err(e) =&gt; return Err(From::from(e)) }</code> — আসলে <code>Try</code> trait-এর মাধ্যমে, যা Option-এর জন্যও কাজ করে। Result <code>#[must_use]</code> চিহ্নিত — ফল ব্যবহার না করলে কম্পাইলার সতর্ক করে।</p><p>panic দুইভাবে হতে পারে: <b>unwind</b> (ডিফল্ট — স্ট্যাক গুটিয়ে প্রতিটি মানের drop চালায়; <code>std::panic::catch_unwind</code> দিয়ে থ্রেডের সীমানায় ধরা যায়) আর <b>abort</b> (<code>panic = "abort"</code> Cargo.toml-এ — সাথে সাথে বন্ধ, বাইনারি ছোট)। একটি থ্রেডের panic অন্য থ্রেডকে থামায় না; <code>join()</code> একটি Err দেয়। <code>RUST_BACKTRACE=1</code> দিলে panic-এর পূর্ণ কল-চেইন দেখায়। Error trait-এর <code>source()</code> মেথড দিয়ে এররের "কারণের শৃঙ্খল" (error chain) তৈরি হয় — anyhow এটা সুন্দর করে দেখায়।</p>'}
 ],
 prac: {q: '<p>একটি <code>fn parse_config(text: &amp;str) -&gt; Result&lt;(String, u16), ConfigError&gt;</code> লিখুন, যেখানে ইনপুট দেখতে <code>"host=localhost;port=8080"</code>। ConfigError একটি enum: MissingHost, MissingPort, BadPort(String)। Display impl করুন, আর main-এ সঠিক, port ছাড়া আর ভুল port — তিন রকম ইনপুট পরীক্ষা করুন।</p>', hint: '<code>text.split(\';\')</code>, প্রতিটির ওপর <code>split_once(\'=\')</code>; port parse করতে <code>.parse::&lt;u16&gt;().map_err(|_| ConfigError::BadPort(v.to_string()))?</code>।', sol: 'errors_prac.rs'},
 quiz: [
  {q: 'ফাইল না পাওয়ার মতো স্বাভাবিক ব্যর্থতায়?', o: ['panic!', 'Result', 'unwrap', 'exit'], a: 1, e: 'কলার সিদ্ধান্ত নিক।'},
  {q: '? Err পেলে কী করে?', o: ['panic', 'From দিয়ে রূপান্তর করে সাথে সাথে Err ফেরত', 'উপেক্ষা', 'আবার চেষ্টা'], a: 1, e: 'early return।'},
  {q: 'লাইব্রেরির নিজের এরর টাইপ বানাতে জনপ্রিয় crate?', o: ['anyhow', 'thiserror', 'serde', 'tokio'], a: 1, e: 'অ্যাপে anyhow।'},
  {q: 'main-এ ? ব্যবহার করতে?', o: ['অসম্ভব', 'main -> Result<(), Box<dyn Error>>', 'unsafe', '#[main]'], a: 1, e: 'main-ও Result দিতে পারে।'},
  {q: 'RUST_BACKTRACE=1 কী করে?', o: ['এরর লুকায়', 'panic-এর কল-চেইন দেখায়', 'গতি বাড়ায়', 'কিছু না'], a: 1, e: 'ডিবাগে কাজে লাগে।'}
 ]
});

CH.push({
 id: 'modules', p: 4, t: 'মডিউল, crate, package ও workspace', en: 'Modules & crates', lv: 2, min: 25,
 kid: '<p>বড় একটা স্কুলে সব ছাত্র এক ঘরে বসে না — আলাদা শ্রেণি, আলাদা সেকশন। প্রতিটা ঘরের নিজের জিনিস নিজের কাছে (প্রাইভেট), আর কিছু জিনিস সবার জন্য খোলা (পাবলিক), যেমন লাইব্রেরি। রাস্টের <b>module</b> হলো এই ঘরগুলো — বড় প্রোগ্রামকে সুন্দর করে ভাগ করে রাখে।</p>',
 goals: ['package → crate → module → item শ্রেণিবিন্যাস', '<code>mod</code>, <code>pub</code>, <code>use</code>, পথ (<code>crate::</code>, <code>super::</code>, <code>self::</code>)', 'মডিউল আলাদা ফাইলে রাখা', 'visibility: pub, pub(crate), struct ফিল্ড', 'lib + bin একসাথে, workspace'],
 b: [
  {h2: 'চার স্তর'},
  {table: [['স্তর', 'কী', 'উদাহরণ'], ['Package', 'একটি <code>Cargo.toml</code> সহ প্রজেক্ট', '<code>shop/</code>'], ['Crate', 'কম্পাইলের একক — একটি বাইনারি বা লাইব্রেরি', '<code>src/main.rs</code> (bin), <code>src/lib.rs</code> (lib)'], ['Module', 'crate-এর ভেতরে নামের ঘর', '<code>mod cart;</code>, <code>mod payment { … }</code>'], ['Item', 'ফাংশন, struct, enum, trait, const…', '<code>pub fn total()</code>']]},
  {code: 'modules1.rs', t: 'এক ফাইলে মডিউল, pub আর use'},
  {h2: 'মডিউল আলাদা ফাইলে'},
  {term: 'shop/\n├── Cargo.toml\n└── src/\n    ├── main.rs          // mod cart; mod payment;  ← ঘোষণা\n    ├── cart.rs          // cart মডিউলের ভেতর\n    └── payment/\n        ├── mod.rs       // অথবা src/payment.rs — payment মডিউল\n        └── card.rs      // payment-এর ভেতরে: pub mod card;'},
  {p: '<code>main.rs</code>-এ <code>mod cart;</code> লিখলে কম্পাইলার <code>src/cart.rs</code> খোঁজে। নেস্টেড মডিউলের জন্য দুটি সমান রীতি: <code>src/payment/mod.rs</code> (পুরনো), অথবা <code>src/payment.rs</code> + <code>src/payment/card.rs</code> (নতুন, এখন বেশি প্রচলিত)। ফাইল বানালেই হয় না — অবশ্যই <code>mod</code> দিয়ে ঘোষণা করতে হয়।'},
  {h2: 'Visibility'},
  {table: [['লেখা', 'কে দেখতে পায়'], ['(কিছু না)', 'শুধু একই মডিউল আর তার ভেতরের (child) মডিউল'], ['<code>pub</code>', 'সবাই (যদি পথের প্রতিটি ধাপও pub হয়)'], ['<code>pub(crate)</code>', 'এই crate-এর ভেতরে সবাই, বাইরের কেউ না'], ['<code>pub(super)</code>', 'শুধু প্যারেন্ট মডিউল'], ['struct-এ <code>pub</code>', 'টাইপটা দেখা যায়, কিন্তু প্রতিটি ফিল্ড আলাদা করে pub করতে হয়'], ['enum-এ <code>pub</code>', 'সব ভ্যারিয়েন্ট আপনা থেকেই pub']]},
  {tip: 'লাইব্রেরি + বাইনারি একসাথে রাখা সেরা অভ্যাস: আসল লজিক <code>src/lib.rs</code>-এ (টেস্ট করা সহজ), আর <code>src/main.rs</code> শুধু পাতলা মোড়ক যা <code>use my_crate::…;</code> দিয়ে লাইব্রেরি ডাকে। বড় প্রজেক্টে একাধিক crate একটি <b>workspace</b>-এ: মূল Cargo.toml-এ <code>[workspace] members = ["core", "cli", "server"]</code>।', tt: 'প্রজেক্ট সাজানোর রীতি'},
  {deep: '<p>রাস্টের প্রাইভেসি "মডিউল-ভিত্তিক", টাইপ-ভিত্তিক নয়: একই মডিউলে থাকা যেকোনো কোড struct-এর প্রাইভেট ফিল্ড দেখতে পারে, আর child মডিউল প্যারেন্টের সব প্রাইভেট জিনিস দেখতে পারে (টেস্ট মডিউল এভাবেই প্রাইভেট ফাংশন টেস্ট করে)। <code>pub use</code> দিয়ে re-export করা যায় — ভেতরের গঠন লুকিয়ে সুন্দর পাবলিক API (<code>pub use self::payment::card::Card;</code>)। প্রতিটি crate-এর শুরুতে স্বয়ংক্রিয়ভাবে <b>prelude</b> আমদানি হয় (<code>Vec</code>, <code>String</code>, <code>Option</code>, <code>Some</code>, <code>Box</code>, <code>Clone</code> ইত্যাদি) — তাই এগুলো use লাগে না।</p><p>প্রতিটি crate আলাদাভাবে কম্পাইল হয় (incremental, parallel)। তাই বড় প্রজেক্টকে কয়েকটি crate-এ ভাগ করলে কম্পাইল দ্রুত হয়। crate-এর ভেতরে কম্পাইলার আবার "codegen unit"-এ ভাগ করে সমান্তরালে কাজ করে।</p>'}
 ],
 prac: {q: '<p>একটি <code>library</code> মডিউল বানান যার ভেতরে <code>books</code> (pub struct Book, একটি প্রাইভেট ফিল্ড) আর <code>members</code> সাব-মডিউল। <code>pub use</code> দিয়ে Book-কে সরাসরি <code>library::Book</code> নামে পাওয়া যায় এমন করুন, আর <code>pub(crate) fn</code> দিয়ে একটি সহায়ক ফাংশন রাখুন।</p>', sol: 'modules_prac.rs'},
 quiz: [
  {q: 'রাস্টে ডিফল্ট visibility?', o: ['public', 'private', 'crate', 'protected'], a: 1, e: 'যা দরকার শুধু তা pub।'},
  {q: 'src/cart.rs ফাইল কাজে লাগাতে main.rs-এ?', o: ['import cart;', 'mod cart;', 'use cart;', 'কিছু না'], a: 1, e: 'mod দিয়ে ঘোষণা।'},
  {q: 'pub(crate) মানে?', o: ['সবার জন্য', 'এই crate-এর ভেতরে সবার জন্য', 'শুধু প্যারেন্ট', 'কারো না'], a: 1, e: 'বাইরের crate দেখবে না।'},
  {q: 'super:: কোথা থেকে পথ শুরু করে?', o: ['crate রুট', 'প্যারেন্ট মডিউল', 'এই মডিউল', 'std'], a: 1, e: 'একধাপ ওপরে।'}
 ]
});

CH.push({
 id: 'testing', p: 4, t: 'টেস্টিং ও ডকুমেন্টেশন', en: 'Testing & docs', lv: 2, min: 25,
 kid: '<p>পরীক্ষার আগে তুমি নিজেকে প্রশ্ন করো আর উত্তর মিলিয়ে দেখো — ভুল থাকলে তখনই ধরা পড়ে। প্রোগ্রামাররাও তাদের কোডকে "পরীক্ষা" দেয়: ছোট ছোট প্রোগ্রাম লেখে যা দেখে "যোগ ফাংশন কি ২ + ৩ = ৫ দিচ্ছে?" এটাই <b>টেস্ট</b>। একবার লিখলে প্রতিবার কোড বদলানোর পর এক কমান্ডে সব যাচাই!</p>',
 goals: ['<code>#[test]</code>, <code>assert!</code>, <code>assert_eq!</code>, <code>assert_ne!</code>', '<code>#[should_panic]</code>, Result-ফেরত টেস্ট, <code>#[ignore]</code>', 'ইউনিট টেস্ট, ইন্টিগ্রেশন টেস্ট (<code>tests/</code>), ডক-টেস্ট', 'cargo test-এর দরকারি ফ্ল্যাগ', 'ডক কমেন্ট আর cargo doc'],
 b: [
  {code: 'testing1.rs', t: 'src/lib.rs — কোড আর তার টেস্ট পাশাপাশি'},
  {p: 'নিচে এই ফাইলের <b>আসল</b> <code>cargo test</code> আউটপুট (উপরের কোডব্লকের নিচে)। প্রতিটি <code>#[test]</code> ফাংশন একটি আলাদা টেস্ট; panic না হলে পাস।'},
  {table: [['কমান্ড', 'কাজ'], ['<code>cargo test</code>', 'সব: ইউনিট, ইন্টিগ্রেশন, ডক-টেস্ট'], ['<code>cargo test area</code>', 'নামে "area" আছে এমন টেস্ট'], ['<code>cargo test -- --nocapture</code>', 'টেস্টের println! দেখাও'], ['<code>cargo test -- --ignored</code>', 'শুধু #[ignore] দেওয়া (ধীর) টেস্টগুলো'], ['<code>cargo test --test api</code>', 'শুধু tests/api.rs'], ['<code>cargo test --doc</code>', 'শুধু ডক-টেস্ট']]},
  {h2: 'তিন রকম টেস্ট'},
  {cmp: [['ইউনিট টেস্ট', 'কোডের ফাইলেই, <code>#[cfg(test)] mod tests</code>-এর ভেতরে। প্রাইভেট ফাংশনও টেস্ট করা যায়।'], ['ইন্টিগ্রেশন টেস্ট', '<code>tests/</code> ফোল্ডারে আলাদা ফাইল — বাইরের ব্যবহারকারীর মতো শুধু pub API দিয়ে লাইব্রেরি ব্যবহার করে।']]},
  {term: '# tests/integration.rs\nuse my_crate::{add, Rectangle};\n\n#[test]\nfn full_flow() {\n    let r = Rectangle::new(2, 3);\n    assert_eq!(add(r.area() as i32, 1), 7);\n}'},
  {p: '<b>ডক-টেস্ট:</b> <code>///</code> কমেন্টের ভেতরের <code>```</code> কোড ব্লক <code>cargo test</code> নিজেই চালায়। ফলে ডকুমেন্টেশনের উদাহরণ কখনো পুরনো বা ভুল হয়ে যায় না — ভুল হলে টেস্ট ফেল করে!'},
  {tip: 'ভালো টেস্টের নিয়ম: একটি টেস্ট একটি জিনিস যাচাই করে; নাম পড়েই বোঝা যায় কী যাচাই হচ্ছে (<code>withdraw_more_than_balance_fails</code>); সীমার কেস (০, খালি, সর্বোচ্চ, ঋণাত্মক) অবশ্যই। বাগ পেলে আগে সেটা ধরা একটা টেস্ট লিখুন, তারপর ঠিক করুন — বাগ আর কখনো ফিরবে না।', tt: 'ভালো টেস্ট লেখা'},
  {deep: '<p><code>cargo test</code> প্রতিটি টেস্টকে আলাদা থ্রেডে সমান্তরালে চালায় — তাই টেস্টগুলো একে অপরের ওপর নির্ভর করা (একই ফাইল লেখা, গ্লোবাল অবস্থা) উচিত নয়; দরকার হলে <code>-- --test-threads=1</code>। টেস্ট বাইনারি আসলে <code>rustc --test</code> দিয়ে বানানো একটি আলাদা প্রোগ্রাম যার main হলো টেস্ট-রানার।</p><p>উন্নত টেস্টিং: <b>proptest</b>/<b>quickcheck</b> (property-based — হাজার এলোমেলো ইনপুটে নিয়ম যাচাই), <b>insta</b> (snapshot), <b>cargo-nextest</b> (দ্রুত রানার), <b>cargo-fuzz</b> (fuzzing — এলোমেলো বাইট দিয়ে ক্র্যাশ খোঁজা), <b>Miri</b> (<code>cargo +nightly miri test</code> — unsafe কোডে undefined behavior ধরে), আর <code>cargo llvm-cov</code> (কোড কভারেজ)। বেঞ্চমার্কের জন্য <b>criterion</b> (অংশ ৮)।</p>'}
 ],
 prac: {q: '<p>আগের অধ্যায়ের <code>BankAccount</code>-এর জন্য টেস্ট লিখুন: জমা দিলে ব্যালান্স বাড়ে, বেশি তুললে false আসে আর ব্যালান্স বদলায় না, শূন্য জমা কিছু বদলায় না। একটি ডক-টেস্টসহ ডক কমেন্টও লিখুন।</p>', sol: 'testing_prac.rs'},
 quiz: [
  {q: '#[cfg(test)] মডিউল কখন কম্পাইল হয়?', o: ['সবসময়', 'শুধু cargo test-এ', 'release-এ', 'কখনো না'], a: 1, e: 'প্রোডাকশন বাইনারিতে যায় না।'},
  {q: 'ইন্টিগ্রেশন টেস্ট কোথায় থাকে?', o: ['src/', 'tests/', 'target/', 'docs/'], a: 1, e: 'শুধু pub API ব্যবহার করে।'},
  {q: 'ডক কমেন্টের কোড উদাহরণ?', o: ['শুধু লেখা', 'cargo test চালিয়ে যাচাই করে', 'কম্পাইল হয় না', 'শুধু HTML'], a: 1, e: 'ডক-টেস্ট।'},
  {q: 'panic হওয়াটাই প্রত্যাশিত হলে?', o: ['#[ignore]', '#[should_panic]', '#[panic]', 'assert!'], a: 1, e: 'expected = "..." দিয়ে মেসেজও মেলানো যায়।'}
 ]
});

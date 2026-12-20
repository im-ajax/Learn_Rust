/* Part 8: উন্নত রাস্ট */
CH.push({
 id: 'advtraits', p: 8, t: 'উন্নত Trait', en: 'Advanced traits', lv: 3, min: 30,
 kid: '<p>একই নামের দুই ছাত্র — দুজনেই "রাহুল"! ডাকলে দুজনেই ফিরে তাকায়। তখন বলতে হয় "<b>৭ম শ্রেণির</b> রাহুল"। রাস্টেও দুটি trait-এর একই নামের মেথড থাকলে পুরো ঠিকানা দিয়ে ডাকতে হয়। এই অধ্যায়ে এমন সব কৌশল যা বড় লাইব্রেরি লেখকরা প্রতিদিন ব্যবহার করেন।</p>',
 goals: ['Associated type বনাম জেনেরিক প্যারামিটার', 'Default type parameter আর অপারেটর (Add&lt;Rhs=Self&gt;)', 'Fully qualified syntax: <code>&lt;T as Trait&gt;::f()</code>', 'Supertrait', 'Newtype প্যাটার্ন (orphan rule পার হওয়া, টাইপ-নিরাপত্তা)', 'Extension trait, sealed trait, marker trait'],
 b: [
  {code: 'advtraits1.rs', t: 'associated type, default type param, একই নামের মেথড'},
  {code: 'advtraits2.rs', t: 'newtype, extension trait, sealed trait, generic associated const'},
  {table: [['কৌশল', 'সমস্যা', 'সমাধান'], ['Associated type', 'Iterator-এর Item প্রতিবার লিখতে হবে?', '<code>type Item;</code> — প্রতি impl-এ একবার'], ['Default type param', 'Add প্রায় সবসময় Self + Self', '<code>trait Add&lt;Rhs = Self&gt;</code>'], ['Fully qualified', 'একাধিক trait-এ একই মেথড/ফাংশন', '<code>&lt;Dog as Animal&gt;::name()</code>'], ['Newtype', 'বাইরের টাইপে বাইরের trait; বা ভুল একক মেশানো', '<code>struct Meters(f64);</code>'], ['Extension trait', 'std-এর টাইপে নতুন মেথড', 'নিজের trait + <code>impl … for str</code>'], ['Sealed trait', 'বাইরের কেউ যেন impl করতে না পারে', 'প্রাইভেট মডিউলের supertrait']]},
  {deep: '<p>Newtype শূন্য খরচের (<code>#[repr(transparent)]</code> দিলে লেআউটও নিশ্চিত একই)। বিখ্যাত উদাহরণ: NASA-র Mars Climate Orbiter হারিয়েছিল পাউন্ড-সেকেন্ড আর নিউটন-সেকেন্ড মিশে যাওয়ায় — <code>struct Newtons(f64)</code> আর <code>struct PoundForce(f64)</code> আলাদা টাইপ হলে কম্পাইলারই সেটা ধরত।</p><p><b>Marker trait</b>: মেথডহীন trait যা শুধু একটা বৈশিষ্ট্য ঘোষণা করে — <code>Copy</code>, <code>Send</code>, <code>Sync</code>, <code>Sized</code>, <code>Unpin</code>। <b>GAT</b> (generic associated types, 1.65+): <code>type Item&lt;\'a&gt; where Self: \'a;</code> — "lending iterator"-এর মতো নকশা সম্ভব করে। <b>Trait upcasting</b> (1.86+): <code>&amp;dyn Sub</code> থেকে <code>&amp;dyn Super</code>-এ সরাসরি রূপান্তর।</p>'}
 ],
 prac: {q: '<p>(১) <code>struct Kilometers(f64)</code> আর <code>struct Miles(f64)</code> newtype বানান, দুটোর মধ্যে <code>From</code> রূপান্তর, আর শুধু একই টাইপের মধ্যে <code>Add</code>। (২) <code>&amp;str</code>-এ একটি extension trait <code>Vowels</code> লিখুন যার <code>count_vowels()</code> ইংরেজি স্বরবর্ণ গোনে।</p>', sol: 'advtraits_prac.rs'},
 quiz: [
  {q: 'Dog-এর নিজের name() আর Animal::name() দুটোই আছে, trait-এরটা ডাকতে?', o: ['Dog::name()', '<Dog as Animal>::name()', 'Animal.name()', 'super::name()'], a: 1, e: 'fully qualified syntax।'},
  {q: 'Newtype-এর রানটাইম খরচ?', o: ['একটি পয়েন্টার', 'শূন্য', 'heap বরাদ্দ', 'vtable'], a: 1, e: 'কম্পাইল টাইমে মুছে যায়।'},
  {q: 'trait Add<Rhs = Self> — Rhs = Self কী?', o: ['বাধ্যতামূলক', 'ডিফল্ট টাইপ প্যারামিটার', 'lifetime', 'const'], a: 1, e: 'না দিলে Self।'}
 ]
});

CH.push({
 id: 'advtypes', p: 8, t: 'উন্নত টাইপ ও const', en: 'Advanced types, const', lv: 3, min: 25,
 kid: '<p>কিছু ফাংশন কখনো ফিরে আসে না — যেমন "চিরকাল ঘুরতে থাকো" বা "প্রোগ্রাম বন্ধ করো"। রাস্টে এদের ফেরত টাইপের একটা মজার নাম আছে: <code>!</code>, মানে "কখনো না"। আর কিছু হিসাব এতই নিশ্চিত যে প্রোগ্রাম চালানোর আগেই — কম্পাইলের সময় — করে ফেলা যায়: <code>const fn</code>!</p>',
 goals: ['type alias', 'Never type <code>!</code>', 'DST: <code>str</code>, <code>[T]</code>, <code>dyn Trait</code> আর <code>?Sized</code>', 'const, static, const fn, const block', 'Function pointer বনাম closure', 'Typestate প্যাটার্ন'],
 b: [
  {code: 'advtypes1.rs', t: 'alias, !, ?Sized, const fn'},
  {code: 'advtypes2.rs', t: 'Typestate: ভুল অবস্থায় মেথড ডাকা কম্পাইলই হয় না'},
  {cmp: [['<code>const</code>', 'কম্পাইল টাইমের মান; যেখানে ব্যবহার হয় সেখানে বসিয়ে (inline) দেওয়া হয়, নির্দিষ্ট ঠিকানা নেই। <code>const MAX: u32 = 100;</code>'], ['<code>static</code>', 'প্রোগ্রামে একটাই কপি, নির্দিষ্ট ঠিকানা, পুরো সময় বাঁচে। <code>static mut</code> পড়া/লেখা unsafe (আর ২০২৪ এডিশনে এর রেফারেন্স নেওয়া এরর) — বদলে Atomic, Mutex বা OnceLock।']]},
  {deep: '<p><b>DST</b> (dynamically sized type): <code>str</code>, <code>[T]</code>, <code>dyn Trait</code> — আকার কম্পাইল টাইমে অজানা, তাই সবসময় কোনো পয়েন্টারের পেছনে থাকে (<code>&amp;str</code>, <code>Box&lt;[T]&gt;</code>), আর পয়েন্টারটি "fat" (বাড়তি দৈর্ঘ্য বা vtable)। জেনেরিক প্যারামিটারে নীরবে <code>T: Sized</code> bound থাকে; <code>T: ?Sized</code> লিখে সেটা তুলে নিলে <code>&amp;T</code> দিয়ে str/slice-ও নেওয়া যায়।</p><p><code>!</code> যেকোনো টাইপে রূপান্তর হয় (coerce) — তাই <code>let x: u32 = match o { Some(v) =&gt; v, None =&gt; panic!() };</code> কাজ করে; <code>continue</code>, <code>break</code>, <code>return</code>, <code>loop {}</code>, <code>std::process::exit</code> সবার টাইপ <code>!</code>। const fn-এ এখন লুপ, if, match, এমনকি সীমিত heap-মুক্ত কাজও করা যায়; <code>const { … }</code> ব্লক (1.79+) কম্পাইল টাইমে assert চালাতে পারে।</p>'}
 ],
 prac: {q: '<p>Typestate দিয়ে একটি ট্র্যাফিক লাইট বানান: <code>Light&lt;Red&gt;</code>, <code>Light&lt;Green&gt;</code>, <code>Light&lt;Yellow&gt;</code>। শুধু বৈধ পরিবর্তন (লাল→সবুজ→হলুদ→লাল) মেথড হিসেবে থাকবে। আর একটি <code>const fn</code> দিয়ে কম্পাইল টাইমে প্রথম ১০টি ত্রিভুজ সংখ্যার অ্যারে বানান।</p>', sol: 'advtypes_prac.rs'},
 quiz: [
  {q: 'fn f() -> ! মানে?', o: ['কিছু ফেরত দেয় না (())', 'কখনো ফেরত আসে না', 'বুলিয়ান not', 'এরর'], a: 1, e: 'never type।'},
  {q: 'const আর static-এর পার্থক্য?', o: ['নেই', 'const inline হয়, static-এর এক ঠিকানা', 'static দ্রুত', 'const বদলানো যায়'], a: 1, e: ''},
  {q: 'fn f<T: ?Sized>(x: &T) কী নিতে পারে?', o: ['শুধু Sized টাইপ', 'str, [T], dyn Trait-ও', 'শুধু Box', 'কিছুই না'], a: 1, e: 'Sized bound তুলে নেওয়া।'},
  {q: 'Typestate-এর সুবিধা?', o: ['দ্রুত', 'ভুল অবস্থার কল কম্পাইল টাইমে ধরা', 'কম কোড', 'heap কম'], a: 1, e: 'টাইপেই অবস্থা।'}
 ]
});

CH.push({
 id: 'macros', p: 8, t: 'ম্যাক্রো: কোড যে কোড লেখে', en: 'Macros', lv: 3, min: 35,
 kid: '<p>স্কুলের রাবার স্ট্যাম্প ভাবো: "উপস্থিত ✓" — একবার চাপ দিলেই পুরো লেখাটা কাগজে চলে আসে, হাতে লিখতে হয় না। ম্যাক্রো হলো কোডের স্ট্যাম্প: তুমি <code>vec![1, 2, 3]</code> লেখো, আর কম্পাইলার সেটাকে কয়েক লাইনের আসল কোডে "ছাপিয়ে" দেয়। তুমি নিজের স্ট্যাম্পও বানাতে পারো!</p>',
 goals: ['ফাংশন আর ম্যাক্রোর পার্থক্য (কেন <code>!</code>)', 'macro_rules!: প্যাটার্ন, fragment specifier', 'Repetition: <code>$( … ),*</code> (অ্যানিমেশন)', 'Hygiene, recursion, export', 'Procedural macro: derive, attribute, function-like', 'cargo expand দিয়ে দেখা'],
 b: [
  {p: 'ফাংশনকে নির্দিষ্ট সংখ্যক প্যারামিটার নিতে হয়, আর টাইপ নির্দিষ্ট। <code>println!</code> যেকোনো সংখ্যক যেকোনো টাইপ নেয়, আর ফরম্যাট স্ট্রিং কম্পাইল টাইমে যাচাই করে — এটা ফাংশন দিয়ে সম্ভব নয়। ম্যাক্রো কোড চলার আগে, <b>কম্পাইলের শুরুতে</b> নতুন কোডে বদলে যায় (expansion)।'},
  {scene: {t: 'my_vec![1, 2, 3] কীভাবে expand হয়', w: 600, h: 260, code: `macro_rules! my_vec {
    ( $( $x:expr ),* ) => {{
        let mut v = Vec::new();
        $( v.push($x); )*
        v
    }};
}`, frames: [
   F(-1, 'আপনি লিখলেন <code>my_vec![1, 2, 3]</code>। কম্পাইলার ম্যাক্রোর নিয়মের সাথে টোকেনগুলো মেলায়।', [B('in', 40, 30, 520, 50, 'my_vec![ 1 , 2 , 3 ]', 'y', 'ইনপুট টোকেন')]),
   F(1, 'প্যাটার্ন <code>$( $x:expr ),*</code> মানে: "কমা দিয়ে আলাদা শূন্য বা বেশি <b>expr</b> — প্রতিটির নাম $x"। মিলল: $x = 1, 2, 3।', [B('in', 40, 30, 520, 50, 'my_vec![ 1 , 2 , 3 ]', 'y'), B('x1', 110, 120, 90, 44, '$x = 1', 'g'), B('x2', 255, 120, 90, 44, '$x = 2', 'g'), B('x3', 400, 120, 90, 44, '$x = 3', 'g'), A('a1', 175, 80, 155, 120, 'g'), A('a2', 300, 80, 300, 120, 'g'), A('a3', 425, 80, 445, 120, 'g')]),
   F(3, 'ডান পাশে <code>$( v.push($x); )*</code> — প্রতিটি $x-এর জন্য লাইনটি একবার করে <b>পুনরাবৃত্তি</b> হয়।', [B('x1', 30, 40, 90, 40, '1', 'g'), B('x2', 30, 100, 90, 40, '2', 'g'), B('x3', 30, 160, 90, 40, '3', 'g'), A('a1', 120, 60, 260, 60, 'g'), A('a2', 120, 120, 260, 120, 'g'), A('a3', 120, 180, 260, 180, 'g'), B('l1', 260, 40, 300, 40, 'v.push(1);', 's'), B('l2', 260, 100, 300, 40, 'v.push(2);', 's'), B('l3', 260, 160, 300, 40, 'v.push(3);', 's')]),
   F(-1, 'চূড়ান্ত কোড, যা আসলে কম্পাইল হয়। রানটাইমে ম্যাক্রোর কোনো অস্তিত্বই নেই! (দেখতে চাইলে: <code>cargo install cargo-expand</code> তারপর <code>cargo expand</code>)', [B('out', 100, 20, 400, 210, '', 'g', 'expand-এর পরে'), T('o1', 130, 70, '{', 'i', 15), T('o2', 150, 100, 'let mut v = Vec::new();', 'i', 15), T('o3', 150, 130, 'v.push(1); v.push(2); v.push(3);', 'i', 15), T('o4', 150, 160, 'v', 'i', 15), T('o5', 130, 190, '}', 'i', 15)])
  ]}},
  {code: 'macros1.rs', t: 'macro_rules!: অনেক রকম উদাহরণ'},
  {table: [['Fragment', 'মেলে', 'উদাহরণ'], ['<code>expr</code>', 'যেকোনো রাশি', '<code>1 + 2</code>, <code>f(x)</code>'], ['<code>ident</code>', 'নাম', '<code>foo</code>, <code>MyStruct</code>'], ['<code>ty</code>', 'টাইপ', '<code>Vec&lt;i32&gt;</code>'], ['<code>pat</code>', 'প্যাটার্ন', '<code>Some(x)</code>'], ['<code>stmt</code>, <code>block</code>', 'statement, <code>{ … }</code>', ''], ['<code>literal</code>', 'আক্ষরিক মান', '<code>"hi"</code>, <code>42</code>'], ['<code>tt</code>', 'যেকোনো একটি token tree', 'সবচেয়ে নমনীয়'], ['<code>path</code>, <code>vis</code>, <code>lifetime</code>, <code>meta</code>, <code>item</code>', '', '']]},
  {p: 'Repetition: <code>*</code> = শূন্য বা বেশি, <code>+</code> = এক বা বেশি, <code>?</code> = শূন্য বা এক। বিভাজক (<code>,</code> <code>;</code>) repetition-এর ঠিক আগে বসে: <code>$( … ),*</code>।'},
  {h2: 'Procedural macro'},
  {p: 'আরো শক্তিশালী ম্যাক্রো আসলে রাস্ট ফাংশন যা কম্পাইলের সময় চলে: টোকেন নেয় (<code>TokenStream</code>), টোকেন ফেরত দেয়। তিন ধরনের: <b>derive</b> (<code>#[derive(Serialize)]</code>), <b>attribute</b> (<code>#[tokio::main]</code>, <code>#[test]</code>-এর মতো), <b>function-like</b> (<code>sqlx::query!(…)</code>)। এদের আলাদা crate-এ লিখতে হয় (<code>proc-macro = true</code>), সাধারণত <code>syn</code> (পার্সার) আর <code>quote</code> (কোড বানানো) দিয়ে।'},
  {code: 'proc_macro_example.txt', t: 'একটি derive ম্যাক্রোর কাঠামো (আলাদা crate-এ)', norun: true},
  {warn: '১. ম্যাক্রো ঘোষণার <b>পরে</b> ব্যবহার করতে হয় (ফাইলে ক্রম গুরুত্বপূর্ণ), অন্য মডিউল থেকে চাইলে <code>#[macro_export]</code> বা <code>pub(crate) use my_macro;</code>।<br>২. ম্যাক্রোর এরর মেসেজ কঠিন হতে পারে। যেখানে ফাংশন বা জেনেরিক দিয়ে কাজ হয়, সেখানে ম্যাক্রো নয়।<br>৩. <code>$x</code> দুবার ব্যবহার করলে expression দুবার চলে (<code>max!(a(), b())</code>-এ a() দুবার!) — একবার <code>let</code>-এ বেঁধে নিন।'},
  {deep: '<p><b>Hygiene</b>: macro_rules-এর ভেতরে বানানো ভ্যারিয়েবল বাইরের একই নামের ভ্যারিয়েবলের সাথে ধাক্কা খায় না — প্রতিটি ম্যাক্রো expansion নিজের "syntax context" পায়। তবে আইটেম (fn, struct) hygienic নয়। <code>$crate</code> সবসময় ম্যাক্রোর নিজের crate নির্দেশ করে — export করা ম্যাক্রোতে পথ লিখতে অপরিহার্য।</p><p>ম্যাক্রো রিকার্সিভ হতে পারে (ডিফল্ট সীমা ১২৮, <code>#![recursion_limit]</code>)। উন্নত কৌশল: "TT muncher" (টোকেন একটা একটা করে খাওয়া), "internal rules" (<code>(@inner …)</code>), "push-down accumulation"। <i>The Little Book of Rust Macros</i> এই বিষয়ের ক্লাসিক গাইড। ২০২৪ থেকে <code>expr</code> fragment <code>const {}</code> আর <code>_</code>-ও মেলায়; পুরনো আচরণ <code>expr_2021</code>।</p>'}
 ],
 prac: {q: '<p>তিনটি ম্যাক্রো লিখুন: (১) <code>hashmap!{"ক" =&gt; 1, "খ" =&gt; 2}</code> একটি HashMap বানায় (শেষে ঐচ্ছিক কমা সহ); (২) <code>max!(a, b, c, …)</code> যেকোনো সংখ্যক মানের সর্বোচ্চ (রিকার্সিভ); (৩) <code>newtype!(Meters, f64)</code> একটি newtype struct আর তার Display বানায়।</p>', sol: 'macros_prac.rs'},
 quiz: [
  {q: 'ম্যাক্রো কখন expand হয়?', o: ['রানটাইমে', 'কম্পাইলের সময়', 'লিংক করার সময়', 'প্রথম ডাকায়'], a: 1, e: 'রানটাইমে অস্তিত্ব নেই।'},
  {q: '$( $x:expr ),* মানে?', o: ['ঠিক একটি expr', 'কমা দিয়ে আলাদা শূন্য বা বেশি expr', 'একটি টাইপ', 'ব্লক'], a: 1, e: '* = শূন্য বা বেশি।'},
  {q: '#[derive(Debug)] কোন ধরনের ম্যাক্রো?', o: ['macro_rules', 'procedural derive', 'attribute', 'const fn'], a: 1, e: ''},
  {q: 'Hygiene মানে?', o: ['পরিষ্কার কোড', 'ম্যাক্রোর ভেতরের ভ্যারিয়েবল বাইরেরটার সাথে মেশে না', 'দ্রুত', 'ডকুমেন্টেশন'], a: 1, e: ''}
 ]
});

CH.push({
 id: 'unsafe', p: 8, t: 'Unsafe Rust ও FFI', en: 'Unsafe & FFI', lv: 3, min: 35,
 kid: '<p>চিড়িয়াখানায় বাঘের খাঁচার একটা দরজায় লেখা "শুধু প্রশিক্ষিত রক্ষক"। সাধারণ দর্শক ঢুকতে পারে না — এটাই নিরাপত্তা। কিন্তু বাঘকে খাওয়াতে তো কাউকে ঢুকতেই হবে! <code>unsafe</code> হলো সেই দরজা: ভেতরে গেলে কম্পাইলার আর পাহারা দেয় না, দায়িত্ব পুরোটা তোমার। রক্ষকরা সাবধানে ঢোকে, কাজ সারে, আর দরজা বন্ধ করে বাইরে একটা নিরাপদ জানালা রাখে।</p>',
 goals: ['unsafe কী করে আর কী করে না', '৫টি "সুপারপাওয়ার"', 'Raw pointer *const T / *mut T', 'নিরাপদ abstraction: split_at_mut নিজে লেখা', 'FFI: C ফাংশন ডাকা, extern "C"', 'static mut, union, unsafe trait', 'Miri দিয়ে UB খোঁজা'],
 b: [
  {p: '<code>unsafe</code> borrow checker বন্ধ করে না! এটা শুধু পাঁচটি বাড়তি কাজের অনুমতি দেয়, যেগুলোর নিরাপত্তা কম্পাইলার প্রমাণ করতে পারে না:'},
  {ol: ['raw pointer dereference করা', 'unsafe ফাংশন বা মেথড ডাকা (FFI সহ)', '<code>static mut</code> পড়া বা লেখা', 'unsafe trait impl করা (যেমন <code>Send</code>, <code>Sync</code>)', '<code>union</code>-এর ফিল্ড পড়া']},
  {code: 'unsafe1.rs', t: 'raw pointer, unsafe fn, নিরাপদ wrapper'},
  {scene: {t: 'split_at_mut: কেন unsafe লাগে, আর কেন এটা আসলে নিরাপদ', w: 600, h: 230, frames: [
   F(-1, 'একটি slice-কে দুটি <code>&amp;mut</code> অংশে ভাগ করতে চাই: [0..mid] আর [mid..]। দুটো অংশ কখনো একে অপরকে ছোঁয় না।', [B('s', 40, 40, 520, 50, '1   2   3 | 4   5   6', 'y', 'slice (len 6, mid 3)')]),
   F(-1, 'নিরাপদ রাস্টে <code>(&amp;mut s[..mid], &amp;mut s[mid..])</code> লিখলে এরর: "একই সাথে দুটি mutable borrow"। borrow checker পুরো slice-কে একটা জিনিস হিসেবে দেখে — অংশ দুটো আলাদা কি না বুঝতে পারে না।', [B('s', 40, 40, 520, 50, '1   2   3 | 4   5   6', 'r', '&mut s দুবার? ✗')]),
   F(-1, 'unsafe-এ: raw pointer আর দৈর্ঘ্য নিয়ে <code>from_raw_parts_mut</code> দিয়ে দুটি slice বানাই। <b>আমরা</b> নিশ্চিত করি যে mid ≤ len (assert দিয়ে) — তাই অংশ দুটো আলাদা আর বৈধ।', [B('a', 40, 40, 255, 50, '1   2   3', 'g', 'প্রথম &mut'), B('b', 305, 40, 255, 50, '4   5   6', 's', 'দ্বিতীয় &mut'), T('n', 300, 140, 'assert!(mid <= len) → নিরাপত্তার শর্ত পূরণ', 'y', 14, 'middle')]),
   F(-1, 'বাইরে থেকে ফাংশনটা সম্পূর্ণ নিরাপদ — যেকোনো ইনপুটে UB অসম্ভব। এটাই রাস্টের দর্শন: ছোট্ট unsafe কেন্দ্র, তার চারপাশে নিরাপদ API। Vec, String, Mutex — সবই এভাবে বানানো।', [B('w', 100, 30, 400, 150, '', 'g', 'pub fn split_at_mut (নিরাপদ)'), B('u', 180, 80, 240, 60, 'unsafe { … }', 'r', 'ছোট্ট, যাচাই করা')])
  ]}},
  {code: 'unsafe2.rs', t: 'FFI: C লাইব্রেরি (libc) থেকে ফাংশন, আর C-র জন্য রাস্ট ফাংশন'},
  {warn: '<b>Undefined Behavior (UB)</b> কম্পাইলারকে যা খুশি করার অনুমতি দেয় — প্রোগ্রাম "ঠিকঠাক চলছে" মনে হলেও পরের ভার্সনে ভেঙে যেতে পারে। unsafe-এ সাধারণ UB: null/dangling pointer dereference, একসাথে দুটি <code>&amp;mut</code> বা <code>&amp;mut</code> + <code>&amp;</code> একই জায়গায়, অবৈধ মান (bool-এ 3, অবৈধ char), unaligned পড়া, অসংজ্ঞায়িত মেমরি পড়া, data race। প্রতিটি <code>unsafe</code> ব্লকের উপরে <code>// SAFETY:</code> মন্তব্যে কেন এটা নিরাপদ তা লেখার অভ্যাস করুন (Clippy এটা চাইতে পারে)।'},
  {deep: '<p><b>Miri</b> হলো রাস্টের MIR interpreter যা UB ধরতে পারে: <code>rustup +nightly component add miri</code>, তারপর <code>cargo +nightly miri test</code>। stacked/tree borrows মডেল দিয়ে aliasing নিয়ম ভাঙা ধরে। প্রতিটি unsafe কোডের লাইব্রেরি Miri-তে টেস্ট করা উচিত।</p><p>২০২৪ এডিশনে পরিবর্তন: <code>extern "C" { }</code> ব্লক এখন <code>unsafe extern "C" { }</code> লিখতে হয় (ভেতরে আলাদা করে <code>safe fn</code> চিহ্ন দেওয়া যায়); <code>unsafe fn</code>-এর ভেতরেও unsafe কাজের জন্য আলাদা <code>unsafe {}</code> ব্লক লাগে (lint); <code>#[no_mangle]</code> আর <code>#[export_name]</code> এখন <code>#[unsafe(no_mangle)]</code>; আর <code>static mut</code>-এর রেফারেন্স নেওয়া hard error (<code>&amp;raw const</code>/<code>&amp;raw mut</code> দিয়ে raw pointer নেওয়া যায়)। C থেকে বাইন্ডিং বানাতে <code>bindgen</code>, C/C++-এর জন্য রাস্ট হেডার বানাতে <code>cbindgen</code>, C++-এর সাথে নিরাপদ সেতু <code>cxx</code>। আরো গভীরে: <i>The Rustonomicon</i>।</p>'}
 ],
 prac: {q: '<p>একটি <code>fn swap_halves(v: &amp;mut [i32])</code> লিখুন যা <code>split_at_mut</code> ব্যবহার করে দুই অর্ধেক অদলবদল করে (দৈর্ঘ্য জোড় ধরে নিন) — নিরাপদ কোডেই! তারপর নিজের <code>unsafe fn my_split_at_mut</code> ব্যবহার করে একই কাজ করুন, আর <code>// SAFETY:</code> মন্তব্য লিখুন।</p>', sol: 'unsafe_prac.rs'},
 quiz: [
  {q: 'unsafe কি borrow checker বন্ধ করে?', o: ['হ্যাঁ', 'না, শুধু ৫টি বাড়তি কাজের অনুমতি দেয়'], a: 1, e: 'সাধারণ রেফারেন্সে নিয়ম চলতেই থাকে।'},
  {q: 'raw pointer বানানো কি unsafe?', o: ['হ্যাঁ', 'না, শুধু dereference করা unsafe'], a: 1, e: 'বানানো নিরাপদ।'},
  {q: 'C ফাংশন ডাকতে কী লাগে?', o: ['use c;', 'extern "C" ব্লক + unsafe কল', 'macro', 'Box'], a: 1, e: 'FFI।'},
  {q: 'UB খুঁজতে কোন টুল?', o: ['rustfmt', 'Miri', 'cargo doc', 'clippy fix'], a: 1, e: ''}
 ]
});

CH.push({
 id: 'perf', p: 8, t: 'পারফরম্যান্স ও টুলিং', en: 'Performance & tooling', lv: 3, min: 30,
 kid: '<p>দৌড় প্রতিযোগিতার আগে কোচ স্টপওয়াচ দিয়ে মাপেন কোথায় সময় নষ্ট হচ্ছে — শুরুতে, বাঁকে, না শেষে। অনুমান করে প্র্যাকটিস করলে ভুল জায়গায় খাটুনি যায়। প্রোগ্রামের বেলাতেও প্রথম নিয়ম: <b>আগে মাপো, তারপর দ্রুত করো।</b></p>',
 goals: ['debug বনাম release', 'Cargo profile (opt-level, lto, codegen-units, panic)', 'বেঞ্চমার্ক: criterion, std::hint::black_box', 'Profiling: flamegraph, perf', 'সাধারণ দ্রুততার কৌশল (allocation, clone, iterator)', 'Clippy, rustfmt, cargo doc, cargo-audit, MSRV'],
 b: [
  {code: 'perf1.rs', t: 'একই কাজ, চার রকম কোড — release-এ মাপা'},
  {code: 'cargo_profile.txt', t: 'Cargo.toml: profile সেটিংস', norun: true},
  {table: [['কৌশল', 'কেন দ্রুত'], ['<code>Vec::with_capacity(n)</code>', 'বারবার reallocation হয় না'], ['<code>&amp;str</code>/<code>&amp;[T]</code> প্যারামিটার', 'অপ্রয়োজনীয় clone/বরাদ্দ নেই'], ['iterator চেইন', 'bounds check বাদ, auto-vectorize'], ['<code>String</code> বারবার বানানোর বদলে বাফার পুনর্ব্যবহার (<code>clear()</code>)', 'allocation কমে'], ['ছোট লুপে <code>HashMap</code>-এর বদলে Vec/অ্যারে', 'cache-friendly'], ['<code>BufReader</code>/<code>BufWriter</code>', 'syscall কম; println! লুপে খুব ধীর (প্রতিবার stdout lock)'], ['দ্রুত hasher (<code>rustc-hash</code>, <code>ahash</code>)', 'ডিফল্ট SipHash নিরাপদ কিন্তু ধীর'], ['<code>rayon</code>', 'সব কোর ব্যবহার']]},
  {code: 'tools_cmds.txt', t: 'রোজকার টুল', norun: true},
  {warn: '১. <code>cargo run</code> (debug) দিয়ে গতি মাপা অর্থহীন — debug ১০–১০০ গুণ ধীর হতে পারে। সবসময় <code>--release</code>।<br>২. বেঞ্চমার্কে ফল ব্যবহার না করলে optimizer পুরো হিসাবটাই মুছে দিতে পারে ("০ ns!")। <code>std::hint::black_box</code> দিয়ে আটকান।<br>৩. অকালে অপ্টিমাইজেশন নয়: পরিষ্কার কোড আগে, মাপার পরে শুধু গরম জায়গা (hot path)।'},
  {deep: '<p><b>Profile সেটিংস:</b> <code>opt-level</code> (0–3, "s"/"z" আকার কমাতে), <code>lto = "fat"</code> (পুরো প্রোগ্রাম জুড়ে inline — ধীর কম্পাইল, দ্রুত বাইনারি), <code>codegen-units = 1</code> (বেশি অপ্টিমাইজেশন), <code>panic = "abort"</code> (unwinding কোড বাদ, ছোট বাইনারি), <code>strip = true</code>। নিজের মেশিনের CPU-র জন্য: <code>RUSTFLAGS="-C target-cpu=native"</code>। PGO (profile-guided optimization) আর BOLT আরো ১০–২০% দিতে পারে।</p><p><b>Profiling:</b> <code>cargo install flamegraph</code> → <code>cargo flamegraph</code> একটা SVG দেয় যেখানে চওড়া বাক্স = বেশি সময়। Linux-এ <code>perf</code>, macOS-এ Instruments, ক্রস-প্ল্যাটফর্ম <code>samply</code>। allocation খুঁজতে <code>dhat</code>। কম্পাইল টাইম দ্রুত করতে: <code>cargo build --timings</code>, mold/lld linker, <code>cargo check</code> বারবার। Assembly দেখতে: <code>cargo asm</code> বা godbolt.org।</p>'}
 ],
 prac: {q: '<p><code>perf1.rs</code>-এর মতো করে দুটি word-count ফাংশন লিখুন: (ক) প্রতিটি শব্দ <code>to_string()</code> করে <code>HashMap&lt;String, usize&gt;</code>-এ, (খ) <code>HashMap&lt;&amp;str, usize&gt;</code>-এ কপি ছাড়া। বড় টেক্সটে (একই বাক্য ১ লাখ বার) <code>Instant</code> দিয়ে মাপুন আর ফল একই কি না যাচাই করুন।</p>', sol: 'perf_prac.rs'},
 quiz: [
  {q: 'গতি মাপতে কোন বিল্ড?', o: ['debug', 'release'], a: 1, e: 'debug অপ্টিমাইজ করে না।'},
  {q: 'black_box কেন?', o: ['এনক্রিপশন', 'optimizer যেন হিসাব মুছে না দেয়', 'ডিবাগ', 'থ্রেড'], a: 1, e: ''},
  {q: 'lto = true কী করে?', o: ['লগিং', 'crate পেরিয়ে অপ্টিমাইজেশন', 'টেস্ট', 'নিরাপত্তা'], a: 1, e: 'link-time optimization।'},
  {q: 'কোথায় সময় যাচ্ছে দেখতে?', o: ['flamegraph/profiler', 'rustfmt', 'cargo doc', 'অনুমান'], a: 0, e: 'আগে মাপো।'}
 ]
});

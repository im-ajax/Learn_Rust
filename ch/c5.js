/* Part 5: অ্যাবস্ট্রাকশন */
CH.push({
 id: 'generics', p: 5, t: 'Generics: এক কোড, অনেক টাইপ', en: 'Generics', lv: 2, min: 25,
 kid: '<p>একটা কুকি কাটার (ছাঁচ) দিয়ে তুমি চকলেটের কুকি, ভ্যানিলার কুকি, এমনকি মাটির খেলনাও বানাতে পারো — ছাঁচ একটাই, উপাদান আলাদা। <b>Generic</b> হলো কোডের ছাঁচ: একবার "সবচেয়ে বড়টা খোঁজো" লিখলে সেটা সংখ্যা, দশমিক, অক্ষর — সবকিছুর জন্য কাজ করে।</p>',
 goals: ['জেনেরিক ফাংশন, struct, enum, impl', 'Trait bound: <code>T: PartialOrd</code>', 'Monomorphization: কম্পাইলার কী করে (অ্যানিমেশন)', 'নির্দিষ্ট টাইপের জন্য আলাদা impl', 'const generics'],
 b: [
  {p: 'জেনেরিক ছাড়া "সবচেয়ে বড় খোঁজা" লিখতে হতো <code>largest_i32</code>, <code>largest_f64</code>, <code>largest_char</code> — একই কোড তিনবার। <code>&lt;T&gt;</code> হলো একটি "টাইপের জায়গা-রাখা নাম": যে টাইপ দিয়ে ডাকবেন, T সেটাই হয়ে যাবে।'},
  {code: 'generics1.rs', t: 'জেনেরিক ফাংশন, struct, enum'},
  {p: 'কিন্তু <code>fn largest&lt;T&gt;</code> লিখে ভেতরে <code>&gt;</code> ব্যবহার করলে কম্পাইলার আপত্তি করবে: সব টাইপ তো তুলনা করা যায় না! তাই বলে দিতে হয় "T এমন হতে হবে যাকে তুলনা করা যায়": <code>T: PartialOrd</code>। একে বলে <b>trait bound</b> — পরের অধ্যায়ের বিষয়।'},
  {scene: {t: 'Monomorphization: কম্পাইলার আসলে কী বানায়', w: 600, h: 250, frames: [
   F(-1, 'আপনি লিখলেন একটিমাত্র জেনেরিক ফাংশন <code>largest&lt;T&gt;</code>।', [B('g', 180, 20, 240, 56, 'largest<T>', 'y', 'আপনার কোড')]),
   F(-1, 'main-এ ডাকা হলো তিনভাবে: <code>largest(&amp;[1, 5, 3])</code>, <code>largest(&amp;[1.5, 0.2])</code>, <code>largest(&amp;[\'ক\', \'খ\'])</code>। কম্পাইলার দেখে কোন কোন টাইপ আসলে ব্যবহার হয়েছে।', [B('g', 180, 20, 240, 56, 'largest<T>', 'y', 'আপনার কোড'), T('u1', 70, 120, 'i32 দিয়ে', 's', 14, 'middle'), T('u2', 300, 120, 'f64 দিয়ে', 's', 14, 'middle'), T('u3', 530, 120, 'char দিয়ে', 's', 14, 'middle')]),
   F(-1, 'কম্পাইলার প্রতিটি টাইপের জন্য <b>আলাদা কপি</b> বানায় — যেন আপনি হাতে তিনটা ফাংশন লিখেছেন। একে বলে monomorphization। রানটাইমে "T কী?" প্রশ্নই নেই, তাই কোনো খরচ নেই।', [B('g', 180, 20, 240, 56, 'largest<T>', 'm', 'আপনার কোড', .5), A('a1', 260, 76, 80, 160, 's'), A('a2', 300, 76, 300, 160, 's'), A('a3', 340, 76, 520, 160, 's'), B('c1', 10, 160, 170, 56, 'largest_i32', 'g', 'বাইনারিতে'), B('c2', 215, 160, 170, 56, 'largest_f64', 'g', 'বাইনারিতে'), B('c3', 420, 160, 170, 56, 'largest_char', 'g', 'বাইনারিতে')]),
   F(-1, 'বিনিময়ে: বাইনারি একটু বড় হয় আর কম্পাইলে একটু বেশি সময় লাগে। যে টাইপ দিয়ে কখনো ডাকা হয়নি (যেমন u8), তার জন্য কোনো কপি তৈরিই হয় না। এটাই রাস্টের "zero-cost abstraction"।', [B('c1', 10, 160, 170, 56, 'largest_i32', 'g'), B('c2', 215, 160, 170, 56, 'largest_f64', 'g'), B('c3', 420, 160, 170, 56, 'largest_char', 'g'), T('z', 300, 80, 'রানটাইম খরচ: শূন্য ✓', 'g', 20, 'middle')])
  ]}},
  {code: 'generics2.rs', t: 'impl-এ জেনেরিক, নির্দিষ্ট টাইপের impl, const generics'},
  {warn: '<code>fn largest&lt;T&gt;(list: &amp;[T]) -&gt; T</code> লিখে <code>list[0]</code> ফেরত দিলে এরর: <code>cannot move out of type `[T]`, a non-copy slice</code> — T হয়তো String, যা slice থেকে বের করে নেওয়া যায় না। সমাধান: রেফারেন্স ফেরত দিন (<code>-&gt; &amp;T</code>), অথবা <code>T: Copy</code>/<code>T: Clone</code> bound দিন।'},
  {deep: '<p>Monomorphization-এর বিপরীত পদ্ধতি হলো <b>dynamic dispatch</b> (<code>dyn Trait</code>, পরের অধ্যায়): একটাই কপি, রানটাইমে vtable দিয়ে সঠিক ফাংশন খোঁজে। জেনেরিক বেশি ব্যবহারে বাইনারি ফুলে যায় ("code bloat") — বড় জেনেরিক ফাংশনের ভেতরের অ-জেনেরিক অংশকে আলাদা ফাংশনে সরিয়ে এটা কমানো যায় (স্ট্যান্ডার্ড লাইব্রেরি এটাই করে)।</p><p><b>Const generics</b> দিয়ে মানও প্যারামিটার হতে পারে: <code>struct Matrix&lt;const R: usize, const C: usize&gt;</code> — ভুল মাপের ম্যাট্রিক্স গুণ কম্পাইলই হবে না। জেনেরিকের ডিফল্ট টাইপও দেওয়া যায়: <code>struct Wrapper&lt;T = i32&gt;</code>। <code>PhantomData&lt;T&gt;</code> দিয়ে এমন টাইপ প্যারামিটার রাখা যায় যা আসলে কোনো ফিল্ডে নেই — টাইপ-স্তরের তথ্য (একক, অবস্থা) বহনে কাজে লাগে।</p>'}
 ],
 prac: {q: '<p>একটি জেনেরিক <code>struct Stack&lt;T&gt;</code> বানান (ভেতরে <code>Vec&lt;T&gt;</code>), যার method: <code>new</code>, <code>push</code>, <code>pop -&gt; Option&lt;T&gt;</code>, <code>peek -&gt; Option&lt;&amp;T&gt;</code>, <code>len</code>, <code>is_empty</code>। i32 আর String দুই টাইপ দিয়ে ব্যবহার করুন।</p>', sol: 'generics_prac.rs'},
 quiz: [
  {q: 'Monomorphization মানে?', o: ['রানটাইমে টাইপ খোঁজা', 'প্রতিটি ব্যবহৃত টাইপের জন্য আলাদা কোড', 'জেনেরিক বাদ দেওয়া', 'একটাই কোড'], a: 1, e: 'তাই খরচ শূন্য।'},
  {q: 'জেনেরিক ফাংশনে > ব্যবহার করতে?', o: ['T: Clone', 'T: PartialOrd', 'T: Debug', 'কিছু না'], a: 1, e: 'তুলনার trait।'},
  {q: 'impl Point<f64> { … } মানে?', o: ['সব Point-এর জন্য', 'শুধু f64 Point-এর জন্য method', 'এরর', 'f64-কে Point বানায়'], a: 1, e: 'নির্দিষ্ট টাইপের impl।'},
  {q: 'const generics-এর উদাহরণ?', o: ['fn f<T>()', 'struct A<const N: usize>', 'const X: i32', 'static Y'], a: 1, e: 'মান যখন প্যারামিটার।'}
 ]
});

CH.push({
 id: 'traits', p: 5, t: 'Trait: আচরণের চুক্তি', en: 'Traits', lv: 2, min: 35,
 kid: '<p>স্কুলে "দৌড় প্রতিযোগিতায়" নাম দিতে একটাই শর্ত: তোমাকে <b>দৌড়াতে পারতে হবে</b>। তুমি মানুষ, কুকুর, না রোবট — তাতে কিছু আসে যায় না! <b>Trait</b> হলো এমন একটা শর্ত বা চুক্তি: "যে-ই এই কাজগুলো পারে, সে-ই আসতে পারবে।" Trait বলে <b>কী</b> করতে হবে, আর প্রত্যেকে নিজের মতো করে <b>কীভাবে</b> করবে তা ঠিক করে।</p>',
 goals: ['trait সংজ্ঞা ও impl', 'default method', 'trait bound: impl Trait, &lt;T: Trait&gt;, where', 'trait object: <code>dyn Trait</code>, static বনাম dynamic dispatch (অ্যানিমেশন)', 'supertrait, associated type, blanket impl, orphan rule'],
 b: [
  {code: 'traits1.rs', t: 'trait, impl, default method, bound'},
  {h2: 'Trait bound লেখার তিনটি রূপ'},
  {table: [['রূপ', 'লেখা', 'কখন'], ['impl Trait', '<code>fn notify(x: &amp;impl Summary)</code>', 'সহজ, ছোট ক্ষেত্রে'], ['জেনেরিক', '<code>fn notify&lt;T: Summary&gt;(x: &amp;T)</code>', 'একই T একাধিক জায়গায় দরকার হলে'], ['where', '<code>fn f&lt;T, U&gt;(t: T, u: U) where T: Display + Clone, U: Debug</code>', 'অনেক bound হলে পড়তে সহজ']]},
  {h2: 'Static বনাম Dynamic dispatch'},
  {scene: {t: 'impl Trait বনাম dyn Trait: কোন মেথড চলবে কে ঠিক করে?', w: 600, h: 260, frames: [
   F(-1, '<b>Static dispatch</b> (<code>impl Trait</code> / <code>&lt;T: Trait&gt;</code>): কম্পাইলার জানে আসল টাইপ কী, তাই সরাসরি সেই টাইপের ফাংশন ডাকার কোড বানায় (জেনেরিকের মতো আলাদা কপি)। সবচেয়ে দ্রুত, inline-ও হতে পারে।', [B('c', 20, 40, 230, 50, 'notify(&article)', 's'), A('a', 250, 65, 340, 65, 'g'), B('f', 340, 40, 240, 50, 'Article::summarize', 'g', 'সরাসরি কল')]),
   F(-1, 'কিন্তু একটি Vec-এ Article আর Tweet <b>একসাথে</b> রাখতে চাইলে? Vec-এর সব উপাদান একই টাইপের হতে হয়। সমাধান: <code>Vec&lt;Box&lt;dyn Summary&gt;&gt;</code> — "Summary পারে এমন যেকোনো কিছু"।', [B('v', 20, 30, 560, 50, 'Vec<Box<dyn Summary>>', 'y'), B('i1', 40, 110, 160, 46, 'Article', 's'), B('i2', 220, 110, 160, 46, 'Tweet', 'r'), B('i3', 400, 110, 160, 46, 'Article', 's')]),
   F(-1, 'প্রতিটি <code>Box&lt;dyn Summary&gt;</code> আসলে একটি <b>fat pointer</b>: ডেটার ঠিকানা + একটি <b>vtable</b>-এর ঠিকানা। vtable হলো ওই টাইপের মেথডগুলোর ঠিকানার তালিকা।', [B('p', 20, 60, 220, 70, 'data ptr | vtable ptr', 'y', 'Box<dyn Summary> (১৬ বাইট)'), A('a1', 90, 130, 90, 190, 's'), B('d', 20, 190, 160, 50, 'Tweet ডেটা', 'r'), A('a2', 200, 95, 330, 95, 'y'), B('vt', 330, 40, 250, 130, '', 'y', 'Tweet-এর vtable'), T('m1', 345, 95, 'summarize → Tweet::summarize', 'i', 13), T('m2', 345, 125, 'title → Tweet::title', 'i', 13), T('m3', 345, 155, 'drop, size, align', 'm', 13)]),
   F(-1, '<code>item.summarize()</code> ডাকলে রানটাইমে: vtable খোলো → summarize-এর ঠিকানা নাও → সেখানে লাফ দাও। একটা বাড়তি ধাপ (inline হয় না), কিন্তু নমনীয়তা অনেক — প্লাগইন, GUI উইজেট, মিশ্র তালিকায় দারুণ।', [B('p', 20, 60, 220, 70, 'data ptr | vtable ptr', 'y', 'Box<dyn Summary>'), A('a2', 200, 95, 330, 95, 'y'), B('vt', 330, 40, 250, 130, '', 'y', 'Tweet-এর vtable'), T('m1', 345, 95, 'summarize → Tweet::summarize', 'g', 13), T('m2', 345, 125, 'title → Tweet::title', 'i', 13), A('a3', 455, 170, 455, 205, 'g'), B('run', 340, 205, 230, 44, 'Tweet::summarize চলছে', 'g')])
  ]}},
  {code: 'traits2.rs', t: 'dyn Trait, supertrait, associated type, blanket impl'},
  {warn: '১. trait-এর মেথড ব্যবহারে trait স্কোপে থাকতে হবে: অন্য মডিউলের trait হলে <code>use crate::Summary;</code> — নইলে <code>no method named `summarize` found</code> (সাথে help: trait is implemented but not in scope)।<br>২. <b>Orphan rule:</b> trait বা টাইপ — অন্তত একটি আপনার নিজের crate-এর হতে হবে। <code>impl Display for Vec&lt;i32&gt;</code> নিষেধ (দুটোই std-র); সমাধান newtype: <code>struct MyList(Vec&lt;i32&gt;)</code>।<br>৩. সব trait <code>dyn</code> হতে পারে না ("dyn compatible" হতে হবে): জেনেরিক মেথড বা <code>Self</code> ফেরত দেওয়া মেথড থাকলে পারে না।'},
  {deep: '<p><b>Associated type</b> (<code>type Item;</code>) বনাম জেনেরিক trait (<code>trait From&lt;T&gt;</code>): associated type-এ প্রতিটি টাইপের জন্য একটাই impl সম্ভব (একটি Iterator-এর একটাই Item টাইপ); জেনেরিক trait একাধিক impl দেয় (<code>From&lt;i32&gt;</code>, <code>From&lt;String&gt;</code> দুটোই)।</p><p><b>Blanket impl</b>: <code>impl&lt;T: Display&gt; ToString for T</code> — std এভাবেই Display থাকা সব টাইপকে বিনা খরচে <code>.to_string()</code> দেয়। <b>Coherence</b> (orphan rule সহ) নিশ্চিত করে যে একটি টাইপ-trait জোড়ার কখনো দুটি বিরোধী impl থাকবে না, এমনকি অনেক crate মিলিয়েও। <code>impl Trait</code> রিটার্ন পজিশনে (<code>fn make() -&gt; impl Iterator&lt;Item = u32&gt;</code>) টাইপ লুকায় কিন্তু static dispatch রাখে — closure আর iterator ফেরত দিতে অপরিহার্য। ২০২৪ থেকে trait-এর ভেতরে <code>async fn</code> আর <code>-&gt; impl Trait</code>-ও লেখা যায়।</p>'}
 ],
 prac: {q: '<p>একটি <code>trait Animal { fn name(&amp;self) -&gt; String; fn sound(&amp;self) -&gt; String; fn speak(&amp;self) -&gt; String { … ডিফল্ট … } }</code> বানান। Dog, Cat, Cow-এ impl করুন। (১) <code>Vec&lt;Box&lt;dyn Animal&gt;&gt;</code> বানিয়ে সবাইকে কথা বলান, (২) একটি জেনেরিক <code>fn loudest&lt;A: Animal&gt;(a: &amp;A)</code> লিখুন।</p>', sol: 'traits_prac.rs'},
 quiz: [
  {q: 'Trait অন্য ভাষার কোন ধারণার কাছাকাছি?', o: ['Class', 'Interface', 'Variable', 'Module'], a: 1, e: 'আচরণের চুক্তি।'},
  {q: 'মিশ্র টাইপ একটি Vec-এ রাখতে?', o: ['Vec<impl Trait>', 'Vec<Box<dyn Trait>>', 'Vec<T>', 'অসম্ভব'], a: 1, e: 'trait object।'},
  {q: 'Box<dyn Trait>-এ কী থাকে?', o: ['শুধু ডেটার ঠিকানা', 'ডেটার ঠিকানা + vtable-এর ঠিকানা', 'পুরো ডেটা', 'টাইপের নাম'], a: 1, e: 'fat pointer।'},
  {q: 'impl Display for Vec<i32> কেন নিষেধ?', o: ['Vec-এ Display আছে', 'orphan rule — দুটোই অন্যের', 'Display নেই', 'নিষেধ নয়'], a: 1, e: 'newtype দিয়ে সমাধান।'},
  {q: 'static dispatch-এর সুবিধা?', o: ['নমনীয়', 'দ্রুত, inline হতে পারে', 'বাইনারি ছোট', 'রানটাইমে টাইপ বদলায়'], a: 1, e: 'কম্পাইল টাইমে ঠিক হয়।'}
 ]
});

CH.push({
 id: 'stdtraits', p: 5, t: 'দরকারি std trait: Debug থেকে Drop', en: 'Common std traits', lv: 2, min: 30,
 kid: '<p>একজন খেলোয়াড়ের অনেক "ব্যাজ" থাকতে পারে: সাঁতারের ব্যাজ, দৌড়ের ব্যাজ, দাবার ব্যাজ। রাস্টের টাইপগুলোরও ব্যাজ আছে: "আমি প্রিন্ট হতে পারি" (<code>Debug</code>), "আমার কপি বানানো যায়" (<code>Clone</code>), "আমাকে তুলনা করা যায়" (<code>PartialEq</code>)। কিছু ব্যাজ এক লাইনে পাওয়া যায় — <code>#[derive(...)]</code>!</p>',
 goals: ['derive করা যায় এমন trait: Debug, Clone, Copy, PartialEq, Eq, Hash, PartialOrd, Ord, Default', 'Display হাতে impl করা', 'From / Into / TryFrom', 'অপারেটর ওভারলোডিং: Add, Mul, Neg, Index', 'Drop: পরিষ্কারের কোড', 'AsRef, Deref, Iterator, FromStr এক নজরে'],
 b: [
  {table: [['Trait', 'কী দেয়', 'derive?', 'শর্ত/মন্তব্য'], ['<code>Debug</code>', '<code>{:?}</code> প্রিন্ট', 'হ্যাঁ', 'প্রায় সব টাইপে রাখুন'], ['<code>Display</code>', '<code>{}</code> প্রিন্ট, <code>.to_string()</code>', 'না', 'মানুষের জন্য রূপ, হাতে লিখতে হয়'], ['<code>Clone</code>', '<code>.clone()</code>', 'হ্যাঁ', 'সব ফিল্ড Clone হলে'], ['<code>Copy</code>', 'নিজে থেকে কপি', 'হ্যাঁ', 'Clone-ও লাগে; Heap ডেটা থাকলে নয়'], ['<code>PartialEq</code> / <code>Eq</code>', '<code>==</code>, <code>!=</code>', 'হ্যাঁ', 'Eq মানে প্রতিটি মান নিজের সমান (f64-এ নয়)'], ['<code>PartialOrd</code> / <code>Ord</code>', '<code>&lt; &gt;</code>, sort', 'হ্যাঁ', 'ফিল্ডের ক্রমে তুলনা'], ['<code>Hash</code>', 'HashMap-এর key', 'হ্যাঁ', 'Eq-এর সাথে মিল রাখতে হবে'], ['<code>Default</code>', '<code>T::default()</code>', 'হ্যাঁ', '<code>..Default::default()</code> দিয়ে বাকি ফিল্ড'], ['<code>From</code> / <code>Into</code>', 'রূপান্তর', 'না', 'From লিখলে Into ফ্রি; ? এটাই ব্যবহার করে'], ['<code>Drop</code>', 'স্কোপ শেষে কোড চালানো', 'না', 'ফাইল বন্ধ, লক ছাড়া ইত্যাদি']]},
  {code: 'stdtraits1.rs', t: 'derive, Display, Default, Ord দিয়ে sort'},
  {code: 'stdtraits2.rs', t: 'From/Into, অপারেটর ওভারলোডিং, Drop'},
  {tip: 'নিজের প্রতিটি পাবলিক টাইপে অন্তত <code>#[derive(Debug, Clone, PartialEq)]</code> রাখার অভ্যাস করুন — ডিবাগ, টেস্ট (<code>assert_eq!</code>-এর জন্য PartialEq + Debug লাগে) সব সহজ হয়। বাইরের ব্যবহারকারীরা আপনার টাইপে এই trait-গুলো নিজে যোগ করতে পারবে না (orphan rule)।', tt: 'সেরা অভ্যাস'},
  {deep: '<p>derive আসলে একটি procedural macro যা impl কোড লিখে দেয় (অংশ ৮)। <code>#[derive(PartialOrd)]</code> ফিল্ডগুলো লেখার ক্রমে lexicographic তুলনা করে, enum-এ ভ্যারিয়েন্টের ক্রমে — তাই ফিল্ডের ক্রম আচরণ বদলায়! কাস্টম ক্রম চাইলে <code>Ord</code> হাতে impl করুন বা <code>sort_by_key</code> ব্যবহার করুন।</p><p><code>Drop</code> ক্রম: ভ্যারিয়েবল ঘোষণার উল্টো ক্রমে, struct-এর ফিল্ড ঘোষণার ক্রমে। <code>Drop::drop</code> সরাসরি ডাকা যায় না — আগে ফেলতে <code>std::mem::drop(x)</code>। এই "স্কোপ শেষে নিশ্চিত পরিষ্কার" প্যাটার্নকে বলে <b>RAII</b> — <code>MutexGuard</code>, <code>File</code>, <code>JoinHandle</code> সবাই এভাবে কাজ করে। আর <code>Deref</code> দিয়ে "স্মার্ট পয়েন্টার" বানানো যায় (অংশ ৬) — কিন্তু সাধারণ টাইপে উত্তরাধিকার নকল করতে Deref ব্যবহার একটি anti-pattern।</p>'}
 ],
 prac: {q: '<p>একটি <code>struct Money { taka: i64, paisa: i64 }</code> বানান: Display ("১২.৫০ টাকা" আকারে, যেমন <code>12.50 টাকা</code>), Add (পয়সা ১০০ পার হলে টাকায় যোগ), PartialEq/PartialOrd derive, আর <code>From&lt;f64&gt;</code>। তিনটি Money যোগ করে সবচেয়ে বড়টা বের করুন।</p>', sol: 'stdtraits_prac.rs'},
 quiz: [
  {q: 'Copy derive করতে আর কী লাগে?', o: ['Debug', 'Clone', 'Display', 'Default'], a: 1, e: 'Copy: Clone একটি supertrait।'},
  {q: 'From<A> for B impl করলে বিনা খরচে কী পান?', o: ['Into<B> for A', 'Display', 'Clone', 'কিছু না'], a: 0, e: 'blanket impl।'},
  {q: 'নিজের টাইপে + অপারেটর চাইলে?', o: ['impl Plus', 'impl std::ops::Add', 'macro', 'অসম্ভব'], a: 1, e: 'অপারেটর = trait।'},
  {q: 'f64 কেন Eq নয়?', o: ['ধীর', 'NaN নিজের সমান নয়', 'বড়', 'Eq আছে'], a: 1, e: 'Eq-এর শর্ত ভাঙে।'},
  {q: 'Drop কখন চলে?', o: ['নিজে ডাকলে', 'মান স্কোপ থেকে বের হলে স্বয়ংক্রিয়', 'কখনো না', 'GC চালালে'], a: 1, e: 'RAII।'}
 ]
});

CH.push({
 id: 'lifetimes2', p: 5, t: 'লাইফটাইম: গভীরে', en: 'Lifetimes in depth', lv: 3, min: 30,
 kid: '<p>মনে আছে, ধার নেওয়া বই মালিক থাকা পর্যন্তই পড়া যায়? এবার জটিল ব্যাপার: তুমি একটা নোটবুকে লিখে রাখলে "লাল বইয়ের ৫ পৃষ্ঠা দেখো"। তাহলে নোটবুকটাও ততক্ষণই কাজের, যতক্ষণ লাল বইটা আছে! রাস্টের struct যখন অন্য কিছুর রেফারেন্স রাখে, তখন এই নিয়মটাই <code>\'a</code> দিয়ে লেখা হয়।</p>',
 goals: ['তিনটি elision নিয়ম পুরোপুরি', 'struct, impl আর method-এ lifetime', 'একাধিক lifetime প্যারামিটার কখন লাগে', '<code>\'static</code> রেফারেন্স বনাম <code>T: \'static</code> bound', 'Lifetime bound <code>T: \'a</code>, আর HRTB এক নজরে'],
 b: [
  {h2: 'Elision-এর তিন নিয়ম (কম্পাইলার এভাবেই ভাবে)'},
  {ol: ['প্রতিটি রেফারেন্স প্যারামিটার আলাদা lifetime পায়: <code>fn f(x: &amp;str, y: &amp;str)</code> → <code>fn f&lt;\'a, \'b&gt;(x: &amp;\'a str, y: &amp;\'b str)</code>।', 'ঠিক একটি ইনপুট lifetime থাকলে সব আউটপুট সেটাই পায়।', 'মেথডে <code>&amp;self</code>/<code>&amp;mut self</code> থাকলে সব আউটপুট self-এর lifetime পায়।']},
  {p: 'তিন নিয়ম প্রয়োগের পরেও কোনো আউটপুট রেফারেন্সের lifetime অজানা থাকলে কম্পাইলার এরর দেয় (<code>E0106: missing lifetime specifier</code>) আর আপনাকে লিখতে বলে।'},
  {code: 'life2.rs', t: 'একাধিক lifetime, struct-এ রেফারেন্স, parser উদাহরণ'},
  {h2: "দুই রকম 'static — সবচেয়ে বড় বিভ্রান্তি"},
  {cmp: [["<code>&'static T</code> (রেফারেন্স)", 'রেফারেন্সটি পুরো প্রোগ্রাম চলাকালীন বৈধ — যেমন স্ট্রিং লিটারেল, <code>static</code> ভ্যারিয়েবল, বা <code>Box::leak</code> করা মেমরি।'], ["<code>T: 'static</code> (bound)", 'টাইপ T-এর ভেতরে কোনো অস্থায়ী (non-static) রেফারেন্স <b>নেই</b>। <code>String</code>, <code>i32</code>, <code>Vec&lt;u8&gt;</code> সবাই <code>\'static</code>! মানে "এটা চাইলে চিরকাল রাখা যায়", "চিরকাল থাকবে" নয়। <code>thread::spawn</code> এটাই চায়।']]},
  {code: 'life3.rs', t: "'static bound আর thread::spawn"},
  {warn: '১. struct-এ রেফারেন্স রাখা শুরুতে কঠিন লাগলে মালিকানাসহ টাইপ (<code>String</code>, <code>Vec</code>) রাখুন — বেশিরভাগ সময় এটাই সঠিক নকশা। রেফারেন্স রাখা struct ভালো "ক্ষণস্থায়ী view" (parser, iterator) হিসেবে।<br>২. self-referential struct (একটা ফিল্ড আরেকটা ফিল্ডকে রেফার করে) সাধারণ রাস্টে লেখা যায় না — ইনডেক্স রাখুন, অথবা <code>Pin</code>/বিশেষ crate (অংশ ৮)।'},
  {deep: '<p><b>Subtyping ও variance:</b> লম্বা lifetime ছোটটার subtype — <code>&amp;\'static str</code> যেখানে <code>&amp;\'a str</code> চাওয়া হয়েছে সেখানে চলে। <code>&amp;\'a T</code> \'a-তে covariant, কিন্তু <code>&amp;\'a mut T</code> T-তে invariant — নইলে <code>&amp;mut &amp;\'static str</code>-এ ক্ষণস্থায়ী রেফারেন্স ঢুকিয়ে dangling বানানো যেত। <code>Cell&lt;T&gt;</code> আর <code>fn(T)</code>-এর variance-ও বিশেষ।</p><p><b>Lifetime bound:</b> <code>struct Wrapper&lt;\'a, T: \'a&gt;(&amp;\'a T);</code> মানে "T-এর ভেতরের সব রেফারেন্স অন্তত \'a পর্যন্ত বাঁচে" (এখন বেশিরভাগ ক্ষেত্রে কম্পাইলার অনুমান করে)। <b>HRTB</b> (higher-ranked trait bound): <code>where F: for&lt;\'a&gt; Fn(&amp;\'a str) -&gt; &amp;\'a str</code> — "যেকোনো lifetime-এর জন্য কাজ করে এমন closure"; সাধারণত <code>Fn(&amp;str) -&gt; &amp;str</code> লিখলে কম্পাইলার নিজেই এটা বানায়। নাম না দিতে চাইলে <code>\'_</code> (anonymous lifetime) — যেমন <code>impl fmt::Display for Excerpt&lt;\'_&gt;</code>।</p>'}
 ],
 prac: {q: '<p>একটি <code>struct Tokenizer&lt;\'a&gt; { input: &amp;\'a str, pos: usize }</code> বানান, যার method <code>next_word(&amp;mut self) -&gt; Option&lt;&amp;\'a str&gt;</code> স্পেস দিয়ে ভাগ করা পরের শব্দটি ফেরত দেয় (কপি ছাড়া, ইনপুটের slice)। খেয়াল করুন: ফেরতের lifetime <code>\'a</code>, self-এর নয় — কেন?</p>', hint: 'ফেরত slice ইনপুট থেকে আসে, Tokenizer থেকে নয়। তাই Tokenizer মুছে গেলেও শব্দগুলো বৈধ থাকে।', sol: 'life2_prac.rs'},
 quiz: [
  {q: 'fn f(&self, x: &str) -> &str — আউটপুটের lifetime?', o: ["x-এর", "self-এর (নিয়ম ৩)", "'static", 'এরর'], a: 1, e: 'self থাকলে self-এর।'},
  {q: "String কি T: 'static মেনে চলে?", o: ['না', "হ্যাঁ, ভেতরে কোনো অস্থায়ী রেফারেন্স নেই", 'শুধু লিটারেল', 'শুধু Box-এ'], a: 1, e: "'static bound ≠ চিরস্থায়ী।"},
  {q: 'thread::spawn-এর closure কেন \'static চায়?', o: ['গতি', 'থ্রেড কতক্ষণ চলবে অজানা, তাই ধার করা ডেটা মরে যেতে পারত', 'স্টাইল', 'চায় না'], a: 1, e: 'move দিয়ে মালিকানা পাঠান।'},
  {q: "'_ কী?", o: ['ভুল', 'নামহীন (anonymous) lifetime', "'static", 'জেনেরিক টাইপ'], a: 1, e: 'কম্পাইলারকে অনুমান করতে দেয়।'}
 ]
});

CH.push({
 id: 'closures', p: 5, t: 'Closure: পরিবেশ মনে রাখা ফাংশন', en: 'Closures', lv: 2, min: 30,
 kid: '<p>ধরো তুমি একটা চিরকুট লিখে বন্ধুকে দিলে: "আমার ব্যাগে যে আপেলটা আছে, ওটা দিয়ে জুস বানিও।" চিরকুটটা শুধু নির্দেশ না — এটা <b>তোমার ব্যাগের আপেলের</b> কথা মনে রেখেছে! <b>Closure</b> হলো এমন একটা ছোট্ট ফাংশন যা যেখানে লেখা হয়েছে সেখানকার জিনিস (ভ্যারিয়েবল) মনে রাখে।</p>',
 goals: ['closure সিনট্যাক্স <code>|x| x + 1</code>', 'তিনভাবে capture: ধার, mut ধার, মালিকানা', 'Fn, FnMut, FnOnce — কোনটা কখন (অ্যানিমেশন)', '<code>move</code> closure', 'closure প্যারামিটার হিসেবে নেওয়া ও ফেরত দেওয়া'],
 b: [
  {code: 'closures1.rs', t: 'সিনট্যাক্স আর capture'},
  {scene: {t: 'closure আসলে একটা লুকানো struct', w: 600, h: 250, code: `let name = String::from("রিয়া");
let mut count = 0;
let greet = || println!("হাই {}", name);
let mut inc = || count += 1;
let take = move || drop(name);`, frames: [
   F([0, 1], 'দুটি ভ্যারিয়েবল: name (String) আর count (i32)।', [B('n', 20, 40, 180, 50, 'name', 'r', 'String'), B('c', 20, 150, 180, 50, 'count = 0', 'r', 'i32')]),
   F(2, '<code>greet</code> শুধু name <b>পড়ে</b>। কম্পাইলার একটা লুকানো struct বানায় যার ভেতরে <code>&amp;name</code> — একটি সাধারণ ধার। এই closure যতবার খুশি ডাকা যায় → trait <b>Fn</b>।', [B('n', 20, 40, 180, 50, 'name', 'r', 'String'), B('c', 20, 150, 180, 50, 'count = 0', 'r', 'i32'), B('g', 330, 30, 250, 70, 'greet { &name }', 'g', 'Fn — শুধু পড়ে'), A('a1', 330, 65, 200, 65, 'g')]),
   F(3, '<code>inc</code> count <b>বদলায়</b>, তাই ভেতরে <code>&amp;mut count</code>। যতবার খুশি ডাকা যায়, কিন্তু closure-টাকেই <code>mut</code> হতে হয়, আর এটা বেঁচে থাকতে count অন্য কেউ ছুঁতে পারবে না → <b>FnMut</b>।', [B('n', 20, 40, 180, 50, 'name', 'r', 'String'), B('c', 20, 150, 180, 50, 'count = 0', 'r', 'i32'), B('g', 330, 30, 250, 70, 'greet { &name }', 'g', 'Fn — শুধু পড়ে'), A('a1', 330, 65, 200, 65, 'g'), B('i', 330, 140, 250, 70, 'inc { &mut count }', 'y', 'FnMut — বদলায়'), A('a2', 330, 175, 200, 175, 'y')]),
   F(4, '<code>move</code> লিখলে closure ধার না নিয়ে <b>মালিকানা</b> নিয়ে নেয় — name এখন closure-এর ভেতরে। আর এই closure name-কে <code>drop</code> করে খরচ করে ফেলে, তাই মাত্র <b>একবার</b> ডাকা যায় → <b>FnOnce</b>।', [B('n', 20, 40, 180, 50, 'name (moved)', 'm', '', .4), B('c', 20, 150, 180, 50, 'count = 0', 'r', 'i32'), B('t', 330, 30, 250, 70, 'take { name }', 'x', 'FnOnce — একবারই'), B('i', 330, 140, 250, 70, 'inc { &mut count }', 'y', 'FnMut — বদলায়'), A('a2', 330, 175, 200, 175, 'y')]),
   F(-1, 'মনে রাখুন ধাপগুলো: <b>Fn ⊂ FnMut ⊂ FnOnce</b>। যে ফাংশন FnOnce চায় সে যেকোনো closure নেয়; যে Fn চায় সে শুধু "শুধু-পড়া" closure নেয়। প্যারামিটারে সবচেয়ে ঢিলেঢালা যেটা চলে সেটাই চান।', [B('o', 40, 40, 520, 190, '', 'x', 'FnOnce — একবার ডাকা যায়', .9), B('m', 80, 80, 440, 130, '', 'y', 'FnMut — বারবার, বদলাতে পারে', .9), B('f', 130, 120, 340, 70, 'Fn — বারবার, শুধু পড়ে', 'g')])
  ]}},
  {code: 'closures2.rs', t: 'closure নেওয়া, ফেরত দেওয়া, struct-এ রাখা'},
  {table: [['লিখবেন', 'মানে', 'কখন'], ['<code>F: Fn(i32) -&gt; i32</code>', 'বারবার ডাকব, closure কিছু বদলাবে না', 'কলব্যাক, ফিল্টার, ম্যাপ'], ['<code>F: FnMut(i32)</code>', 'বারবার ডাকব, closure ভেতরে অবস্থা বদলাতে পারে', 'for_each, কাউন্টার'], ['<code>F: FnOnce() -&gt; T</code>', 'একবারই ডাকব', 'thread::spawn, unwrap_or_else'], ['<code>-&gt; impl Fn(i32) -&gt; i32</code>', 'একটি নির্দিষ্ট closure ফেরত', 'ফ্যাক্টরি ফাংশন'], ['<code>Box&lt;dyn Fn(i32) -&gt; i32&gt;</code>', 'ভিন্ন ভিন্ন closure একই তালিকায়', 'কমান্ড টেবিল, ইভেন্ট হ্যান্ডলার']]},
  {warn: 'closure থেকে closure ফেরত দিতে প্রায় সবসময় <code>move</code> লাগে: <code>fn adder(n: i32) -&gt; impl Fn(i32) -&gt; i32 { move |x| x + n }</code>। move ছাড়া closure n-কে ধার নেবে, কিন্তু ফাংশন শেষ হলেই n মরে যাবে — এরর: <code>closure may outlive the current function, but it borrows `n`</code>।'},
  {deep: '<p>প্রতিটি closure-এর নিজস্ব অনন্য, নামহীন টাইপ — তাই দুটি দেখতে একই closure-ও ভিন্ন টাইপ, আর এদের Vec-এ রাখতে <code>Box&lt;dyn Fn&gt;</code> লাগে। কিছু capture না করা closure সাধারণ ফাংশন পয়েন্টার <code>fn(i32) -&gt; i32</code>-এ রূপান্তর হয়।</p><p>২০২১ এডিশন থেকে closure পুরো ভ্যারিয়েবল নয়, শুধু ব্যবহৃত <b>ফিল্ড</b> capture করে (disjoint capture) — <code>|| println!("{}", user.name)</code> শুধু <code>&amp;user.name</code> ধার নেয়, তাই একই সময়ে <code>user.age</code> বদলানো যায়। closure-এর আকার = capture করা জিনিসের মোট আকার; capture না থাকলে শূন্য বাইট। জেনেরিক প্যারামিটারে নেওয়া closure monomorphize হয় আর প্রায় সবসময় inline হয় — তাই iterator চেইনে closure হাতে লেখা লুপের মতোই দ্রুত।</p>'}
 ],
 prac: {q: '<p>(১) <code>fn make_counter() -&gt; impl FnMut() -&gt; u32</code> লিখুন যা প্রতিবার ডাকলে ১, ২, ৩… দেয়। (২) <code>fn apply_n&lt;F: Fn(i32) -&gt; i32&gt;(f: F, n: usize, x: i32) -&gt; i32</code> যা f-কে n বার প্রয়োগ করে। (৩) একটি <code>Vec&lt;(&amp;str, Box&lt;dyn Fn(f64, f64) -&gt; f64&gt;)&gt;</code> দিয়ে ক্যালকুলেটরের অপারেশন টেবিল বানান।</p>', sol: 'closures_prac.rs'},
 quiz: [
  {q: 'শুধু পড়া closure কোন trait পায়?', o: ['Fn', 'FnMut', 'FnOnce', 'Copy'], a: 0, e: '&T দিয়ে capture।'},
  {q: 'move কী করে?', o: ['closure দ্রুত করে', 'capture করা জিনিসের মালিকানা নেয়', 'কপি বানায়', 'কিছু না'], a: 1, e: 'থ্রেড ও ফেরত দেওয়ায় দরকার।'},
  {q: 'FnOnce চাওয়া জায়গায় Fn closure দেওয়া যায়?', o: ['হ্যাঁ', 'না'], a: 0, e: 'Fn ⊂ FnMut ⊂ FnOnce।'},
  {q: 'ভিন্ন closure একটি Vec-এ রাখতে?', o: ['Vec<impl Fn()>', 'Vec<Box<dyn Fn()>>', 'Vec<fn>', 'অসম্ভব'], a: 1, e: 'প্রতিটির টাইপ আলাদা।'}
 ]
});

CH.push({
 id: 'iterators', p: 5, t: 'Iterator: রাস্টের সুপারপাওয়ার', en: 'Iterators', lv: 2, min: 35,
 kid: '<p>একটা কারখানার কনভেয়ার বেল্ট ভাবো: এক মাথায় আম ঢোকে, মাঝে একজন পচা আম ফেলে দেয় (<b>filter</b>), আরেকজন আম কেটে টুকরো করে (<b>map</b>), শেষে একজন বাক্সে ভরে (<b>collect</b>)। মজার ব্যাপার: যতক্ষণ না বাক্সে ভরার লোকটা এসে "আম দাও" বলে, বেল্ট নড়েই না! রাস্টের <b>iterator</b> ঠিক এমন অলস (lazy) কনভেয়ার বেল্ট।</p>',
 goals: ['Iterator trait আর <code>next()</code>', 'iter / iter_mut / into_iter', 'Adapter (map, filter, enumerate, zip, take, skip, chain, flat_map, rev…)', 'Consumer (collect, sum, count, fold, find, any, all, min/max…)', 'Lazy: কেন consumer ছাড়া কিছু হয় না (ল্যাব)', 'নিজের iterator বানানো, পারফরম্যান্স'],
 b: [
  {lab: 'iter'},
  {h2: 'Iterator trait: একটাই মেথড'},
  {code: 'iter_def.txt', t: 'স্ট্যান্ডার্ড লাইব্রেরিতে (সরলীকৃত)', norun: true},
  {p: 'শুধু <code>next()</code> লিখলেই map, filter, sum, collect সহ ৭০টিরও বেশি মেথড বিনা খরচে পাওয়া যায় — সবগুলোর default implementation আছে।'},
  {table: [['শুরু', 'দেয়', 'মূল কালেকশনের কী হয়'], ['<code>v.iter()</code>', '<code>&amp;T</code>', 'ধার — পরে ব্যবহারযোগ্য'], ['<code>v.iter_mut()</code>', '<code>&amp;mut T</code>', 'mut ধার — বদলানো যায়'], ['<code>v.into_iter()</code> / <code>for x in v</code>', '<code>T</code>', 'খেয়ে ফেলে (move)']]},
  {code: 'iters1.rs', t: 'Adapter আর Consumer: সবচেয়ে দরকারিগুলো'},
  {h2: 'নিজের Iterator'},
  {code: 'iters2.rs', t: 'Fibonacci iterator আর একটি countdown'},
  {table: [['Adapter (অলস, নতুন iterator দেয়)', 'Consumer (চালায়, ফল দেয়)'], ['<code>map</code>, <code>filter</code>, <code>filter_map</code>, <code>flat_map</code>, <code>flatten</code>', '<code>collect</code>, <code>sum</code>, <code>product</code>, <code>count</code>'], ['<code>enumerate</code>, <code>zip</code>, <code>chain</code>, <code>rev</code>', '<code>fold</code>, <code>reduce</code>, <code>for_each</code>'], ['<code>take</code>, <code>skip</code>, <code>take_while</code>, <code>skip_while</code>, <code>step_by</code>', '<code>find</code>, <code>position</code>, <code>any</code>, <code>all</code>'], ['<code>peekable</code>, <code>windows</code>*, <code>chunks</code>*, <code>cloned</code>, <code>copied</code>', '<code>min</code>, <code>max</code>, <code>min_by_key</code>, <code>last</code>, <code>nth</code>, <code>partition</code>']]},
  {p: '* <code>windows</code>/<code>chunks</code> slice-এর মেথড।'},
  {warn: '১. <code>v.iter().map(|x| x * 2);</code> একা কিছুই করে না — কম্পাইলার সতর্ক করে: <code>iterators are lazy and do nothing unless consumed</code>।<br>২. <code>collect()</code>-কে টাইপ বলে দিতে হয়: <code>let v: Vec&lt;_&gt; = …collect();</code> অথবা turbofish <code>.collect::&lt;Vec&lt;_&gt;&gt;()</code>। একই collect দিয়ে String, HashMap, HashSet, এমনকি <code>Result&lt;Vec&lt;_&gt;, E&gt;</code>-ও বানানো যায়।<br>৩. <code>iter()</code>-এর closure-এ <code>&amp;x</code> আসে, <code>filter</code>-এ <code>&amp;&amp;x</code> — তাই প্যাটার্ন <code>|&amp;&amp;x|</code> বা <code>.copied()</code> আগে দিন।'},
  {deep: '<p>Iterator চেইন <b>zero-cost</b>: কম্পাইলার পুরো চেইনকে একটি লুপে মিশিয়ে (fusion) দেয়, closure inline করে, প্রায়ই SIMD-ও ব্যবহার করে। রাস্ট বইয়ের একটি বেঞ্চমার্কে iterator সংস্করণ হাতে লেখা লুপের চেয়েও সামান্য দ্রুত ছিল। কারণ: সীমা-যাচাই (bounds check) ছাড়া, আর <code>size_hint</code> দিয়ে <code>collect</code> আগে থেকেই সঠিক capacity নেয়।</p><p><code>collect::&lt;Result&lt;Vec&lt;i32&gt;, _&gt;&gt;()</code> প্রথম Err পেলেই থেমে Err দেয় — অনেক ইনপুট parse করার সুন্দর উপায়। <code>DoubleEndedIterator</code> (<code>rev</code> সম্ভব), <code>ExactSizeIterator</code> (<code>len</code> জানা), <code>FusedIterator</code> হলো উন্নত trait। সমান্তরাল চালাতে <b>rayon</b>: <code>.iter()</code>-এর জায়গায় <code>.par_iter()</code> লিখলেই সব CPU কোর ব্যবহার হয় (অংশ ৯)।</p>'}
 ],
 prac: {q: '<p>একটি <code>Vec&lt;(&amp;str, u32)&gt;</code> ছাত্রদের নাম আর নম্বর নিয়ে, শুধু iterator দিয়ে (কোনো for লুপ নয়): (১) পাসকারীদের (≥৪০) নাম, (২) গড় নম্বর, (৩) সর্বোচ্চ নম্বরধারী, (৪) নাম অনুযায়ী সাজানো তালিকা, (৫) "পাস" আর "ফেল" দুই ভাগে ভাগ (<code>partition</code>)। শেষে <code>struct Countdown(u32)</code>-এর জন্য Iterator impl করুন।</p>', sol: 'iters_prac.rs'},
 quiz: [
  {q: 'Iterator trait impl করতে কোন মেথড লিখতে হয়?', o: ['map', 'next', 'iter', 'collect'], a: 1, e: 'বাকিগুলো ফ্রি।'},
  {q: 'v.iter().map(|x| x + 1); — কী হয়?', o: ['সব বাড়ে', 'কিছুই না (lazy)', 'এরর', 'panic'], a: 1, e: 'consumer লাগবে।'},
  {q: 'for x in v (v: Vec) — v-এর কী হয়?', o: ['ধার', 'move (খেয়ে ফেলে)', 'কপি', 'কিছু না'], a: 1, e: 'into_iter।'},
  {q: 'প্রথম মিল খুঁজতে?', o: ['filter', 'find', 'map', 'all'], a: 1, e: 'Option দেয়।'},
  {q: 'iterator চেইন কি লুপের চেয়ে ধীর?', o: ['হ্যাঁ, অনেক', 'না, সাধারণত সমান বা দ্রুত', 'শুধু release-এ ধীর', 'সবসময় ২ গুণ ধীর'], a: 1, e: 'zero-cost abstraction।'}
 ]
});

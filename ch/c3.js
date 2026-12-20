/* Part 3: নিজের টাইপ */
CH.push({
 id: 'structs', p: 3, t: 'Struct: নিজের ডেটা টাইপ', en: 'Structs', lv: 1, min: 22,
 kid: '<p>স্কুলের আইডি কার্ডের কথা ভাবো। একটা কার্ডে থাকে নাম, রোল নম্বর, শ্রেণি আর রক্তের গ্রুপ — সব একজনের তথ্য, একসাথে। <b>Struct</b> হলো এমন একটা কার্ডের নকশা (ছাঁচ)। ছাঁচ একবার বানালে যত খুশি ছাত্রের কার্ড বানানো যায় — প্রত্যেকটায় আলাদা তথ্য, কিন্তু একই ঘর।</p>',
 goals: ['struct সংজ্ঞা ও ইনস্ট্যান্স তৈরি', 'ফিল্ড পড়া ও বদলানো', 'Field init shorthand আর struct update syntax <code>..</code>', 'Tuple struct, unit struct, newtype', '<code>#[derive(Debug)]</code> দিয়ে প্রিন্ট'],
 b: [
  {h2: 'নকশা বানানো আর ব্যবহার'},
  {code: 'structs1.rs', t: 'struct-এর পুরো পরিচয়'},
  {scene: {t: 'struct মেমরিতে আর ..update syntax-এর গোপন Move', w: 600, h: 260, code: `let u1 = User {
    name: String::from("রিয়া"),
    age: 12,
    active: true,
};
let u2 = User { age: 13, ..u1 };
println!("{}", u1.age);   // চলে
// println!("{}", u1.name); // এরর!`, frames: [
   F([0, 1, 2, 3, 4], '<b>u1</b> — একটি User। তিনটি ফিল্ড একসাথে Stack-এ পাশাপাশি; name-এর আসল অক্ষর Heap-এ।', [B('u1', 20, 30, 250, 170, '', 'r', 'u1: User', .9), B('n1', 34, 58, 222, 40, 'name → Heap', 'r'), B('a1', 34, 104, 222, 40, 'age = 12', 'r'), B('c1', 34, 150, 222, 40, 'active = true', 'r'), B('h', 400, 58, 180, 40, 'রিয়া', 's'), A('ah', 256, 78, 400, 78, 's')]),
   F(5, '<code>User { age: 13, ..u1 }</code> — "age নতুন, বাকিগুলো u1 থেকে নাও"। age আর active (Copy) কপি হলো, কিন্তু name (String) <b>Move</b> হলো u2-তে!', [B('u1', 20, 30, 250, 170, '', 'r', 'u1: User', .9), B('n1', 34, 58, 222, 40, 'name (moved)', 'm', '', .4), B('a1', 34, 104, 222, 40, 'age = 12', 'r'), B('c1', 34, 150, 222, 40, 'active = true', 'r'), B('u2', 300, 110, 270, 140, '', 'g', 'u2: User', .9), B('n2', 312, 136, 246, 32, 'name → Heap', 'g'), B('a2', 312, 172, 120, 32, 'age=13', 'g'), B('c2', 438, 172, 120, 32, 'active', 'g'), B('h', 400, 58, 180, 40, 'রিয়া', 's'), A('ah2', 435, 136, 470, 98, 'g')]),
   F(6, '<code>u1.age</code> পড়া যায় — age কপি হয়েছিল, u1-এর কাছেই আছে।', [B('u1', 20, 30, 250, 170, '', 'r', 'u1: User', .9), B('n1', 34, 58, 222, 40, 'name (moved)', 'm', '', .4), B('a1', 34, 104, 222, 40, 'age = 12', 'g'), B('c1', 34, 150, 222, 40, 'active = true', 'r'), B('u2', 300, 110, 270, 140, '', 'g', 'u2: User', .9), B('n2', 312, 136, 246, 32, 'name → Heap', 'g'), B('a2', 312, 172, 120, 32, 'age=13', 'g'), B('c2', 438, 172, 120, 32, 'active', 'g'), B('h', 400, 58, 180, 40, 'রিয়া', 's'), A('ah2', 435, 136, 470, 98, 'g'), T('o', 140, 240, 'আউটপুট: 12', 'g', 16, 'middle')]),
   F(7, 'কিন্তু <code>u1.name</code> আর নেই — এটাকে বলে <b>partial move</b>। u1-এর বাকি ফিল্ড ব্যবহার করা যায়, শুধু name নয়, আর পুরো u1-কেও আর ব্যবহার করা যায় না। পুরো u1 রাখতে চাইলে: <code>name: u1.name.clone()</code>।', [B('u1', 20, 30, 250, 170, '', 'm', 'u1: User', .9), B('n1', 34, 58, 222, 40, 'name (moved)', 'x', '', .9), B('a1', 34, 104, 222, 40, 'age = 12', 'r'), B('c1', 34, 150, 222, 40, 'active = true', 'r'), B('u2', 300, 110, 270, 140, '', 'g', 'u2: User', .9), B('n2', 312, 136, 246, 32, 'name → Heap', 'g'), B('a2', 312, 172, 120, 32, 'age=13', 'g'), B('c2', 438, 172, 120, 32, 'active', 'g'), B('h', 400, 58, 180, 40, 'রিয়া', 's'), A('ah2', 435, 136, 470, 98, 'g'), T('o', 140, 240, 'E0382: borrow of moved value', 'x', 14, 'middle')])
  ]}},
  {h2: 'struct-এর আরো তিন রূপ'},
  {code: 'structs2.rs', t: 'Tuple struct, Unit struct, Newtype'},
  {tip: '<b>Newtype pattern</b>: <code>struct Meters(f64);</code> আর <code>struct Feet(f64);</code> — দুটোই ভেতরে f64, কিন্তু আলাদা টাইপ। ভুল করে মিটারের জায়গায় ফুট পাঠালে কম্পাইলই হবে না। NASA-র একটি মঙ্গলগ্রহ অভিযান (Mars Climate Orbiter, ১৯৯৯) এককের এমন ভুলেই হারিয়ে গিয়েছিল!', tt: 'ছোট কৌশল, বড় নিরাপত্তা'},
  {warn: '১. struct-এর একটা ফিল্ড বদলাতে পুরো ইনস্ট্যান্সটাই <code>mut</code> হতে হয় — শুধু একটি ফিল্ড mut করা যায় না।<br>২. <code>#[derive(Debug)]</code> ছাড়া <code>{:?}</code>-এ এরর: <code>`User` doesn\'t implement `Debug`</code>।<br>৩. struct-এ রেফারেন্স (<code>&amp;str</code>) রাখতে lifetime লাগে; শুরুতে মালিকানাসহ <code>String</code> রাখাই সহজ।'},
  {deep: '<p>রাস্ট struct-এর ফিল্ড মেমরিতে <b>নিজের ইচ্ছামতো সাজাতে পারে</b> (padding কমাতে বড় ফিল্ড আগে)। C-এর সাথে মেলাতে (FFI) <code>#[repr(C)]</code> দিলে লেখার ক্রম বজায় থাকে। <code>std::mem::size_of::&lt;User&gt;()</code> দিয়ে আকার দেখা যায় — অংশ ৬-এ মেমরি লেআউট অধ্যায়ে বিস্তারিত।</p><p>Unit struct (<code>struct Marker;</code>) আকারে শূন্য বাইট (ZST) — কোনো মেমরি নেয় না, কিন্তু টাইপ-লেভেলে তথ্য বহন করে (trait impl করার জন্য, typestate প্যাটার্নে)। <code>Vec&lt;()&gt;</code>-এ লাখ উপাদান রাখলেও কোনো Heap মেমরি লাগে না!</p>'}
 ],
 prac: {q: '<p>একটি <code>struct Book { title: String, author: String, pages: u32, available: bool }</code> বানান। তিনটি বই তৈরি করুন, একটি বইয়ের <code>available</code> false করুন, আর update syntax দিয়ে একই লেখকের আরেকটি বই বানান। সব <code>{:#?}</code> দিয়ে প্রিন্ট করুন।</p>', sol: 'structs_prac.rs'},
 quiz: [
  {q: 'struct-এর একটি ফিল্ড বদলাতে কী লাগে?', o: ['ফিল্ডটি mut', 'পুরো ভ্যারিয়েবল mut', 'pub', 'clone'], a: 1, e: 'mutability পুরো ইনস্ট্যান্সের।'},
  {q: 'User { name, age } — এটা কী?', o: ['এরর', 'field init shorthand', 'tuple', 'macro'], a: 1, e: 'ভ্যারিয়েবলের নাম ফিল্ডের সমান হলে।'},
  {q: '..u1 দিয়ে String ফিল্ড নিলে u1-এর কী হয়?', o: ['কিছু না', 'সেই ফিল্ড moved (partial move)', 'পুরো কপি', 'u1 মুছে যায়'], a: 1, e: 'String Copy নয়।'},
  {q: 'struct Point(i32, i32); — এটা কী?', o: ['tuple struct', 'unit struct', 'enum', 'এরর'], a: 0, e: 'নামহীন ফিল্ড, .0 .1 দিয়ে।'}
 ]
});

CH.push({
 id: 'methods', p: 3, t: 'Method আর impl ব্লক', en: 'Methods', lv: 1, min: 20,
 kid: '<p>একটা রোবট খেলনার কথা ভাবো। রোবটের <b>তথ্য</b> আছে (রং, ব্যাটারি কত), আবার সে কিছু <b>কাজও</b> করতে পারে (হাঁটা, কথা বলা)। struct হলো তথ্য, আর <code>impl</code> ব্লকে লেখা <b>method</b> হলো সেই কাজগুলো। <code>robot.walk()</code> মানে "রোবট, হাঁটো!"</p>',
 goals: ['<code>impl</code> ব্লকে method লেখা', '<code>&amp;self</code>, <code>&amp;mut self</code>, <code>self</code> — তিন রকম self', 'Associated function আর <code>new()</code> কনস্ট্রাক্টর', 'method কল আসলে কী (অ্যানিমেশন)'],
 b: [
  {code: 'methods1.rs', t: 'Rectangle-এর সব রকম method'},
  {scene: {t: 'rect.area() আসলে Rectangle::area(&rect)', w: 600, h: 220, code: `let mut rect = Rectangle::new(3, 4);
let a = rect.area();
rect.scale(2);
let t = rect.into_tuple();`, frames: [
   F(0, '<code>Rectangle::new(3, 4)</code> — associated function (self নেই), টাইপের নাম দিয়ে <code>::</code> দিয়ে ডাকা। নতুন Rectangle ফেরত দেয়।', [B('r', 30, 70, 200, 70, '3 × 4', 'r', 'rect')]),
   F(1, '<code>rect.area()</code> — কম্পাইলার এটাকে বানায় <code>Rectangle::area(&amp;rect)</code>। area-র <code>&amp;self</code> একটি পড়ার রেফারেন্স — rect অক্ষত থাকে।', [B('r', 30, 70, 200, 70, '3 × 4', 'r', 'rect'), B('f', 340, 60, 220, 50, 'area(&self)', 'g', 'শুধু পড়ে'), A('a', 340, 95, 230, 105, 'g'), T('o', 450, 150, '→ 12', 'g', 18, 'middle')]),
   F(2, '<code>rect.scale(2)</code> = <code>Rectangle::scale(&amp;mut rect, 2)</code>। <code>&amp;mut self</code> দিয়ে নিজের ফিল্ড বদলায়। (এই কারণেই rect-কে <code>let mut</code> করতে হয়েছে।)', [B('r', 30, 70, 200, 70, '6 × 8', 'y', 'rect (বদলেছে)'), B('f', 340, 60, 220, 50, 'scale(&mut self)', 'y', 'পড়ে + বদলায়'), A('a', 340, 95, 230, 105, 'y')]),
   F(3, '<code>rect.into_tuple()</code> — এর প্যারামিটার <code>self</code> (রেফারেন্স ছাড়া) — মানে মালিকানা নিয়ে নেয়! কল শেষে rect আর ব্যবহার করা যায় না। <code>into_</code> দিয়ে শুরু নামের method সাধারণত এমনই।', [B('r', 30, 70, 200, 70, 'moved', 'm', 'rect', .4), B('f', 340, 60, 220, 50, 'into_tuple(self)', 'x', 'মালিকানা নেয়'), A('a', 230, 105, 340, 95, 'x'), T('o', 450, 150, 't = (6, 8)', 'g', 18, 'middle')])
  ]}},
  {table: [['প্রথম প্যারামিটার', 'আসলে', 'মানে', 'কল করার পর'], ['<code>&amp;self</code>', '<code>self: &amp;Self</code>', 'শুধু পড়ব', 'অবজেক্ট আগের মতোই'], ['<code>&amp;mut self</code>', '<code>self: &amp;mut Self</code>', 'নিজেকে বদলাব', 'বদলে গেছে'], ['<code>self</code>', '<code>self: Self</code>', 'নিজেকে খেয়ে ফেলব / রূপান্তর', 'আর ব্যবহারযোগ্য নয়'], ['কিছু না', '—', 'associated function', '<code>Type::func()</code> দিয়ে ডাকা']]},
  {tip: 'নামকরণের প্রচলিত নিয়ম: নতুন বানাতে <code>new</code>, রূপান্তর করে খেয়ে ফেলতে <code>into_*</code>, ধার নিয়ে রূপান্তর <code>as_*</code>, ব্যয়বহুল কপি <code>to_*</code>, bool ফেরত দিলে <code>is_*</code>/<code>has_*</code>। getter-এর নাম সাধারণত ফিল্ডের নামেই (<code>fn width(&amp;self)</code>, <code>get_width</code> নয়)।', tt: 'নামের রীতি'},
  {deep: '<p>Method কলে রাস্ট স্বয়ংক্রিয়ভাবে <code>&amp;</code>, <code>&amp;mut</code> বা <code>*</code> যোগ করে (auto-ref/auto-deref) — তাই <code>rect.area()</code>, <code>(&amp;rect).area()</code>, <code>(&amp;&amp;rect).area()</code> সব একই। একই টাইপের জন্য একাধিক <code>impl</code> ব্লক লেখা যায় (trait impl-এ সাধারণ)। <code>Self</code> হলো impl-এর টাইপের ডাকনাম। <code>self</code>-এর আরো রূপ আছে: <code>self: Box&lt;Self&gt;</code>, <code>self: Rc&lt;Self&gt;</code>, <code>self: Pin&lt;&amp;mut Self&gt;</code> (async-এ)।</p>'}
 ],
 prac: {q: '<p>একটি <code>struct BankAccount { owner: String, balance: u64 }</code> বানান, যার method: <code>new(owner)</code>, <code>deposit(&amp;mut self, amount)</code>, <code>withdraw(&amp;mut self, amount) -&gt; bool</code> (যথেষ্ট টাকা না থাকলে false), <code>balance(&amp;self) -&gt; u64</code>, আর <code>close(self) -&gt; u64</code> (অ্যাকাউন্ট বন্ধ করে বাকি টাকা ফেরত)।</p>', sol: 'methods_prac.rs'},
 quiz: [
  {q: 'rect.area() কে কম্পাইলার কী বানায়?', o: ['area(rect)', 'Rectangle::area(&rect)', 'rect::area()', 'area::rect()'], a: 1, e: 'auto-ref।'},
  {q: 'Rectangle::new(3, 4) কী ধরনের?', o: ['method', 'associated function', 'macro', 'trait'], a: 1, e: 'self নেই।'},
  {q: 'fn consume(self) কল করার পর?', o: ['অবজেক্ট আগের মতো', 'অবজেক্ট moved', 'অবজেক্ট mut হয়', 'কপি হয়'], a: 1, e: 'মালিকানা নেয়।'},
  {q: 'Self মানে কী?', o: ['self-এর টাইপ — যে টাইপের impl', 'মূল struct-এর প্রথম ফিল্ড', 'একটি trait', 'main'], a: 0, e: 'impl-এর টাইপের ডাকনাম।'}
 ]
});

CH.push({
 id: 'enums', p: 3, t: 'Enum আর Option: সম্ভাবনার তালিকা', en: 'Enums & Option', lv: 1, min: 25,
 kid: '<p>ট্রাফিক লাইট সবসময় ঠিক তিনটির একটি: <b>লাল, হলুদ, বা সবুজ</b> — একসাথে দুটো নয়, আর চতুর্থ কোনো রং নয়। এমন "এগুলোর যেকোনো একটি" জিনিসের জন্য রাস্টে আছে <b>enum</b>।</p><p>আর একটা মজার বাক্স আছে: <b>Option</b>। এটা একটা উপহারের বাক্সের মতো — খুললে হয় ভেতরে কিছু আছে (<code>Some(উপহার)</code>), নয়তো খালি (<code>None</code>)। রাস্ট তোমাকে বাক্স না খুলে উপহার ব্যবহার করতে দেয় না — তাই "খালি বাক্সে হাত দিয়ে ব্যথা পাওয়া" (null বাগ) অসম্ভব!</p>',
 goals: ['enum সংজ্ঞা আর ভ্যারিয়েন্ট', 'ভ্যারিয়েন্টের ভেতরে ডেটা রাখা', 'enum-এর method', '<code>Option&lt;T&gt;</code>: null ছাড়া নিরাপদ জীবন', 'Option-এর দরকারি method'],
 b: [
  {h2: 'enum: এগুলোর যেকোনো একটি'},
  {code: 'enums1.rs', t: 'সাধারণ enum থেকে ডেটাসহ enum'},
  {p: 'struct বলে "<b>এগুলোর সবগুলো একসাথে</b>" (নাম <b>এবং</b> বয়স <b>এবং</b> ঠিকানা), enum বলে "<b>এগুলোর যেকোনো একটি</b>" (Circle <b>অথবা</b> Rectangle <b>অথবা</b> Triangle)। রাস্টের enum-এর বিশেষ ক্ষমতা: প্রতিটি ভ্যারিয়েন্ট আলাদা আলাদা ডেটা বহন করতে পারে — অন্য ভাষার enum শুধু নামের তালিকা।'},
  {h2: 'Option: null-এর নিরাপদ বিকল্প'},
  {p: 'Tony Hoare, যিনি ১৯৬৫ সালে null পয়েন্টার আবিষ্কার করেছিলেন, পরে একে বলেছেন তাঁর "বিলিয়ন ডলারের ভুল" — কারণ null চেক করতে ভুলে গেলেই ক্র্যাশ। রাস্টে null নেই। তার বদলে স্ট্যান্ডার্ড লাইব্রেরির একটি সাধারণ enum:'},
  {code: 'option_def.txt', t: 'স্ট্যান্ডার্ড লাইব্রেরিতে Option-এর সংজ্ঞা (এটুকুই!)', norun: true},
  {scene: {t: 'উপহারের বাক্স: Option<i32> খোলা', w: 600, h: 230, code: `let a: Option<i32> = Some(5);
let b: Option<i32> = None;
// let x = a + 1;  // এরর! বাক্স না খুলে ব্যবহার নয়
let x = a.unwrap_or(0) + 1;
let y = b.unwrap_or(0) + 1;`, frames: [
   F(0, '<b>a = Some(5)</b> — বাক্সের ভেতরে একটা 5 আছে।', [B('a', 40, 60, 200, 90, 'Some', 'g', 'a: Option<i32>'), B('a5', 110, 105, 60, 36, '5', 'g')]),
   F(1, '<b>b = None</b> — বাক্স খালি। কিন্তু টাইপ একই: <code>Option&lt;i32&gt;</code>। টাইপ দেখেই সবাই জানে "এখানে মান না-ও থাকতে পারে"।', [B('a', 40, 60, 200, 90, 'Some', 'g', 'a: Option<i32>'), B('a5', 110, 105, 60, 36, '5', 'g'), B('b', 340, 60, 200, 90, 'None', 'm', 'b: Option<i32>')]),
   F(2, '<code>a + 1</code> লেখা যায় না: <code>cannot add `{integer}` to `Option&lt;i32&gt;`</code>। বাক্স আর ভেতরের জিনিস আলাদা টাইপ। এটাই রাস্টের নিরাপত্তা — না খুলে ব্যবহার অসম্ভব।', [B('a', 40, 60, 200, 90, 'Some', 'x', 'a: Option<i32>'), B('a5', 110, 105, 60, 36, '5', 'x'), B('b', 340, 60, 200, 90, 'None', 'm', 'b: Option<i32>'), T('e', 300, 200, 'Option<i32> + 1 = কম্পাইল এরর', 'x', 16, 'middle')]),
   F(3, '<code>a.unwrap_or(0)</code> — "খোলো; কিছু থাকলে সেটা দাও, খালি হলে 0 দাও"। a-তে 5 আছে → 5 + 1 = <b>6</b>।', [B('a', 40, 60, 200, 90, 'Some', 'g', 'a: Option<i32>'), B('a5', 110, 105, 60, 36, '5', 'g'), A('ao', 240, 120, 300, 180, 'g'), B('x', 290, 165, 120, 44, 'x = 6', 'g'), B('b', 420, 30, 160, 70, 'None', 'm', 'b')]),
   F(4, 'b খালি, তাই unwrap_or দিল 0 → 0 + 1 = <b>1</b>। কোনো ক্র্যাশ নেই, কোনো চমক নেই — খালি হলে কী হবে সেটা আমরাই ঠিক করেছি।', [B('a', 40, 30, 160, 70, 'Some(5)', 'm', 'a'), B('b', 340, 60, 200, 90, 'None', 'm', 'b: Option<i32>'), A('bo', 440, 150, 440, 180, 'g'), B('y', 380, 175, 120, 44, 'y = 1', 'g'), B('x', 60, 175, 120, 44, 'x = 6', 'g')])
  ]}},
  {code: 'enums2.rs', t: 'Option ব্যবহারের নানা কৌশল'},
  {table: [['Method', 'Some(v) হলে', 'None হলে'], ['<code>unwrap()</code>', 'v', 'panic! (প্রোডাকশনে এড়িয়ে চলুন)'], ['<code>expect("msg")</code>', 'v', 'msg দিয়ে panic'], ['<code>unwrap_or(d)</code>', 'v', 'd'], ['<code>unwrap_or_default()</code>', 'v', 'টাইপের ডিফল্ট (0, "", false)'], ['<code>map(|v| ...)</code>', 'Some(নতুন মান)', 'None'], ['<code>and_then(|v| ...)</code>', 'ক্লোজার যা ফেরত দেয় (Option)', 'None'], ['<code>is_some()</code> / <code>is_none()</code>', 'true / false', 'false / true'], ['<code>ok_or(err)</code>', 'Ok(v)', 'Err(err)'], ['<code>?</code> (Option ফেরত দেওয়া ফাংশনে)', 'v', 'সাথে সাথে None ফেরত']]},
  {warn: '<code>.unwrap()</code> শিখতে আর দ্রুত পরীক্ষা করতে ঠিক আছে, কিন্তু আসল প্রোগ্রামে None এলে পুরো প্রোগ্রাম panic করে। প্রায় সবসময় <code>match</code>, <code>if let</code>, <code>unwrap_or</code> বা <code>?</code> ভালো।'},
  {deep: '<p>enum মেমরিতে থাকে একটি <b>tag</b> (কোন ভ্যারিয়েন্ট — discriminant) আর সবচেয়ে বড় ভ্যারিয়েন্টের সমান জায়গা (tagged union)। কিন্তু <b>niche optimization</b> নামের কৌশলে অনেক সময় tag-এর জন্য বাড়তি জায়গাই লাগে না: <code>Option&lt;&amp;T&gt;</code>, <code>Option&lt;Box&lt;T&gt;&gt;</code>, <code>Option&lt;NonZeroU32&gt;</code> ভেতরের টাইপের সমান আকার — কারণ রেফারেন্স কখনো null হতে পারে না, তাই "null ঠিকানা" দিয়েই None বোঝানো যায়। ফলে Option-এর নিরাপত্তা বিনা খরচে! <code>size_of::&lt;Option&lt;&amp;u8&gt;&gt;() == 8</code>।</p><p>enum-এ ডেটাহীন ভ্যারিয়েন্টে নির্দিষ্ট সংখ্যা দেওয়া যায় (<code>enum Code { Ok = 200, NotFound = 404 }</code>) আর <code>as i32</code> দিয়ে পড়া যায়। <code>#[non_exhaustive]</code> লাইব্রেরিকে পরে নতুন ভ্যারিয়েন্ট যোগ করার স্বাধীনতা দেয়।</p>'}
 ],
 prac: {q: '<p>একটি <code>enum Shape { Circle(f64), Rectangle(f64, f64), Triangle { a: f64, b: f64, c: f64 } }</code> বানান, যার method <code>area(&amp;self) -&gt; f64</code> (ত্রিভুজে হেরনের সূত্র)। তারপর <code>fn find_shape(shapes: &amp;[Shape], min_area: f64) -&gt; Option&lt;&amp;Shape&gt;</code> লিখুন যা প্রথম এমন shape খোঁজে যার ক্ষেত্রফল min_area-এর বেশি।</p>', hint: 'হেরন: s = (a+b+c)/2, ক্ষেত্রফল = √(s(s−a)(s−b)(s−c))। খুঁজতে <code>shapes.iter().find(|s| s.area() &gt; min_area)</code>।', sol: 'enums_prac.rs'},
 quiz: [
  {q: 'enum আর struct-এর মূল পার্থক্য?', o: ['enum = যেকোনো একটি, struct = সবগুলো একসাথে', 'কোনো পার্থক্য নেই', 'enum দ্রুত', 'struct-এ method নেই'], a: 0, e: '"অথবা" বনাম "এবং"।'},
  {q: 'রাস্টে null-এর জায়গায়?', o: ['nil', 'Option<T>', '0', 'undefined'], a: 1, e: 'Some(T) / None।'},
  {q: 'None.unwrap_or(7) = ?', o: ['None', '7', 'panic', '0'], a: 1, e: 'খালি হলে ডিফল্ট।'},
  {q: 'Some(3).map(|x| x * 2) = ?', o: ['6', 'Some(6)', 'Some(3)', 'None'], a: 1, e: 'map বাক্সের ভেতরেই কাজ করে।'},
  {q: 'Option<&T>-এর আকার &T-এর সমান কেন?', o: ['কাকতালীয়', 'niche optimization: null ঠিকানা = None', 'কম্পাইলার বাগ', 'সমান নয়'], a: 1, e: 'রেফারেন্স কখনো null নয়।'}
 ]
});

CH.push({
 id: 'patterns', p: 3, t: 'প্যাটার্ন ম্যাচিং: match-এর সব জাদু', en: 'Pattern matching', lv: 2, min: 30,
 kid: '<p>ডাকঘরে চিঠি বাছাইয়ের একটা মেশিন আছে। প্রতিটা চিঠি মেশিনে ঢোকে, আর মেশিন খাম দেখে ঠিক করে কোন বাক্সে যাবে: ঢাকার চিঠি এক বাক্সে, চট্টগ্রামের আরেক বাক্সে, বিদেশের আরেকটায়। <code>match</code> হলো এই বাছাই মেশিন। আর এই মেশিনের নিয়ম: <b>কোনো চিঠি বাদ পড়তে পারবে না</b> — প্রতিটা সম্ভাব্য খামের জন্য একটা বাক্স থাকতেই হবে!</p>',
 goals: ['match-এর গঠন ও Exhaustiveness', 'লিটারেল, রেঞ্জ, <code>|</code>, <code>_</code>', 'Destructuring: struct, tuple, enum, nested, slice', 'Guard (<code>if</code>) আর binding (<code>@</code>)', '<code>if let</code>, <code>let else</code>, <code>while let</code>, <code>matches!</code>'],
 b: [
  {lab: 'match'},
  {h2: 'match: সব প্যাটার্নের রূপ'},
  {code: 'patterns1.rs', t: 'লিটারেল, রেঞ্জ, |, guard, @'},
  {p: 'match ওপর থেকে নিচে প্রতিটি arm চেষ্টা করে, <b>প্রথম</b> যেটা মেলে সেটাই চলে। আর match নিজেও একটা expression — সব arm একই টাইপের মান দিলে সরাসরি ভ্যারিয়েবলে বসানো যায়।'},
  {h2: 'Destructuring: ভেঙে ভেতরে ঢোকা'},
  {code: 'patterns2.rs', t: 'struct, tuple, nested enum, slice ভাঙা'},
  {h2: 'match-এর ছোট ভাইয়েরা'},
  {table: [['রূপ', 'কখন', 'উদাহরণ'], ['<code>if let</code>', 'শুধু একটি প্যাটার্নে আগ্রহ', '<code>if let Some(v) = map.get(k) { … }</code>'], ['<code>let … else</code>', 'না মিললে আগেই বেরিয়ে যেতে হবে', '<code>let Some(v) = x else { return; };</code>'], ['<code>while let</code>', 'যতক্ষণ মেলে ততক্ষণ লুপ', '<code>while let Some(top) = stack.pop() { … }</code>'], ['<code>matches!</code>', 'শুধু হ্যাঁ/না জানতে', '<code>matches!(c, \'a\'..=\'z\')</code>'], ['ফাংশন প্যারামিটারে', 'tuple/struct সরাসরি ভাঙতে', '<code>fn dist(&amp;(x, y): &amp;(f64, f64))</code>']]},
  {code: 'patterns3.rs', t: 'if let, let else, while let, matches!'},
  {warn: '১. arm-এর ক্রম গুরুত্বপূর্ণ: <code>_ =&gt;</code> বা সাধারণ প্যাটার্ন আগে রাখলে পরের নির্দিষ্টগুলো কখনো চলবে না (কম্পাইলার সতর্ক করে: <code>unreachable pattern</code>)।<br>২. সব জায়গায় <code>_ =&gt;</code> দিয়ে বাকিগুলো ধরলে exhaustiveness-এর সুবিধা হারাবেন: পরে enum-এ নতুন ভ্যারিয়েন্ট যোগ হলে কম্পাইলার আর মনে করিয়ে দেবে না।<br>৩. match-এ ভ্যারিয়েবলের নাম লিখলে সেটা তুলনা নয়, নতুন binding! <code>match x { y =&gt; … }</code> সবকিছু মেলায়। ধ্রুবকের সাথে তুলনা করতে <code>const</code> বা guard ব্যবহার করুন।'},
  {deep: '<p>প্যাটার্ন দুই রকম: <b>refutable</b> (মিলতেও পারে, না-ও পারে — <code>Some(x)</code>) আর <b>irrefutable</b> (সবসময় মেলে — <code>(a, b)</code>, <code>x</code>)। <code>let</code> আর ফাংশন প্যারামিটারে শুধু irrefutable চলে; <code>if let</code>/<code>let else</code>/<code>match</code>-এ refutable।</p><p>রেফারেন্সের ওপর match করলে রাস্টের "default binding modes" (match ergonomics) নিজে থেকে ভেতরের binding-কে রেফারেন্স বানায়: <code>match &amp;opt { Some(s) =&gt; … }</code>-এ s হয় <code>&amp;String</code>, move হয় না। পুরনো কোডে <code>ref</code>/<code>ref mut</code> কীওয়ার্ড দেখবেন — একই কাজ স্পষ্টভাবে। কম্পাইলার match-কে প্রায়ই jump table বা binary search-এ রূপান্তর করে, তাই অনেক arm থাকলেও দ্রুত।</p>'}
 ],
 prac: {q: '<p>একটি ছোট ক্যালকুলেটর: <code>enum Token { Num(f64), Op(char) }</code>। <code>fn apply(a: f64, op: char, b: f64) -&gt; Option&lt;f64&gt;</code> লিখুন (+ − × ÷, শূন্য দিয়ে ভাগে None, অজানা অপারেটরে None)। তারপর <code>[Num(8.0), Op(\'/\'), Num(2.0)]</code> এর মতো slice-কে slice pattern দিয়ে ভেঙে হিসাব করুন।</p>', hint: '<code>match tokens { [Token::Num(a), Token::Op(o), Token::Num(b)] =&gt; apply(*a, *o, *b), _ =&gt; None }</code>', sol: 'patterns_prac.rs'},
 quiz: [
  {q: 'match-এর একটি ভ্যারিয়েন্ট বাদ দিলে?', o: ['চুপচাপ চলবে', 'কম্পাইল এরর (non-exhaustive)', 'panic', 'সতর্কবার্তা'], a: 1, e: 'Exhaustive হতে হবে।'},
  {q: '1 | 2 => মানে?', o: ['1 অথবা 2', '1 এবং 2', 'বিট OR', '3'], a: 0, e: 'একাধিক প্যাটার্ন।'},
  {q: 'n @ 1..=9 => কী করে?', o: ['n-কে 1..9 করে', 'রেঞ্জ মিললে মানটা n নামে বাঁধে', 'এরর', 'n বাদ দেয়'], a: 1, e: '@ binding।'},
  {q: 'let Some(x) = opt else { return; }; — None হলে?', o: ['panic', 'else ব্লক চলে (এখানে return)', 'x = 0', 'কম্পাইল এরর'], a: 1, e: 'let-else।'},
  {q: 'match-এ _ => আগে রাখলে পরের arm?', o: ['চলবে', 'কখনো চলবে না (unreachable)', 'এরর', 'দুটোই চলবে'], a: 1, e: 'প্রথম মিলটাই চলে।'}
 ]
});

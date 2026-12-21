/* Part 9: বাস্তব প্রজেক্ট ও পরের ধাপ */
CH.push({
 id: 'project', p: 9, t: 'প্রজেক্ট: টুডু CLI অ্যাপ', en: 'Project: a todo CLI', lv: 2, min: 50,
 kid: '<p>এতদিন তুমি ইট, বালু, সিমেন্ট আলাদা আলাদা চিনেছ। এবার সব মিলিয়ে একটা ছোট্ট ঘর বানাবে! আমরা বানাব একটা কমান্ড-লাইন টুডু অ্যাপ: কাজ যোগ করা, তালিকা দেখা, শেষ চিহ্ন দেওয়া, মুছে ফেলা — আর সব কাজ একটা ফাইলে সংরক্ষিত থাকবে, পরের দিনও পাবে।</p>',
 goals: ['প্রজেক্টের কাঠামো: main.rs, lib.rs, মডিউল', 'clap দিয়ে কমান্ড-লাইন আর্গুমেন্ট', 'serde + serde_json দিয়ে ফাইলে সংরক্ষণ', 'নিজের এরর টাইপ (thiserror) আর anyhow', 'ব্যবসায়িক লজিকের টেস্ট', 'সব আগের অধ্যায় একসাথে: struct, enum, trait, Vec, iterator, Result, ?'],
 b: [
  {h2: 'ধাপ ১: প্রজেক্ট তৈরি'},
  {code: 'proj_setup.txt', t: 'টার্মিনালে', norun: true},
  {scene: {t: 'অ্যাপটা কীভাবে কাজ করে: একটি কমান্ডের যাত্রা', w: 600, h: 270, frames: [
   F(-1, 'ব্যবহারকারী লিখল: <code>todo add "learn Rust" --priority high</code>। প্রথমে <b>clap</b> এই লেখাকে একটি টাইপ-নিরাপদ enum-এ বদলায়: <code>Command::Add { text, priority: High }</code>। ভুল লিখলে সুন্দর হেল্প মেসেজ।', [B('in', 20, 30, 560, 44, 'todo add "learn Rust" --priority high', 'm', 'টার্মিনাল'), A('a1', 300, 74, 300, 110, 'y'), B('clap', 170, 110, 260, 50, 'clap::Parser', 'y', '→ Command::Add {…}')]),
   F(-1, '<b>Store</b> ফাইল (<code>todos.json</code>) পড়ে <b>serde_json</b> দিয়ে <code>Vec&lt;Task&gt;</code>-এ রূপান্তর করে। ফাইল না থাকলে খালি তালিকা।', [B('clap', 20, 30, 200, 50, 'Command::Add', 'y'), B('file', 380, 30, 200, 50, 'todos.json', 'm', 'ডিস্ক'), A('a2', 380, 55, 300, 140, 's'), B('st', 200, 140, 200, 56, 'Vec<Task>', 's', 'serde_json::from_str')]),
   F(-1, 'লজিক (<code>TodoList::add</code>) নতুন Task যোগ করে — নতুন id, অগ্রাধিকার, done = false। এই অংশ ফাইল বা টার্মিনাল কিছুই জানে না, তাই সহজে টেস্ট করা যায়।', [B('st', 200, 30, 200, 56, 'Vec<Task>', 's'), A('a3', 300, 86, 300, 130, 'g'), B('lg', 160, 130, 280, 56, 'TodoList::add()', 'g', 'বিশুদ্ধ লজিক — টেস্টযোগ্য')]),
   F(-1, 'আবার JSON-এ লিখে ফাইলে সংরক্ষণ, তারপর ব্যবহারকারীকে বার্তা। কোথাও ভুল হলে (ফাইল পড়া গেল না, JSON নষ্ট) <code>?</code> এরর উপরে পাঠায়, আর main সুন্দর বার্তা দেখায় — কখনো panic নয়।', [B('lg', 20, 30, 220, 56, 'TodoList', 'g'), A('a4', 240, 58, 380, 58, 's'), B('file', 380, 30, 200, 56, 'todos.json ✓', 's', 'serde_json::to_string_pretty'), B('out', 120, 150, 360, 50, '✓ যোগ হলো #3: রাস্ট শিখব', 'g', 'stdout')])
  ]}},
  {h2: 'ধাপ ২: পুরো কোড'},
  {p: 'বাস্তব প্রজেক্টে এগুলো আলাদা ফাইলে থাকে (<code>src/task.rs</code>, <code>src/store.rs</code>, <code>src/cli.rs</code>…)। এখানে পড়ার সুবিধার জন্য এক ফাইলে মডিউল হিসেবে রাখা হলো। <code>main</code>-এ আসল টার্মিনাল আর্গুমেন্টের বদলে কয়েকটি নমুনা কমান্ড পরপর চালানো হয়েছে, যাতে নিচে আসল আউটপুট দেখা যায়।'},
  {code: 'todo_app.rs', t: 'src/main.rs — টুডু অ্যাপ (clap, serde, thiserror, anyhow)'},
  {h2: 'ধাপ ৩: লজিকের টেস্ট'},
  {code: 'todo_tests.rs', t: 'TodoList-এর unit test'},
  {tip: 'এই নকশার মূল কৌশল: <b>I/O (ফাইল, টার্মিনাল) কিনারায়, লজিক মাঝখানে।</b> <code>TodoList</code> শুধু ডেটা নিয়ে কাজ করে, তাই টেস্ট করতে কোনো ফাইল লাগে না। বড় প্রজেক্টেও এই "functional core, imperative shell" নীতি কাজে দেয়।', tt: 'নকশার শিক্ষা'},
  {h2: 'নিজে বাড়ান'},
  {ul: ['<code>edit &lt;id&gt; &lt;text&gt;</code> কমান্ড যোগ করুন', 'তারিখ (due date) — <code>chrono</code> বা <code>jiff</code> crate দিয়ে', 'রঙিন আউটপুট — <code>owo-colors</code> crate', 'ফাইলের পথ <code>dirs</code> crate দিয়ে ব্যবহারকারীর হোম ফোল্ডারে', 'JSON-এর বদলে SQLite (<code>rusqlite</code>)', 'একটি TUI (টার্মিনাল UI) — <code>ratatui</code>']}
 ],
 prac: {q: '<p>অ্যাপে একটি <code>stats</code> কমান্ড যোগ করুন যা দেখাবে: মোট কাজ, শেষ হওয়া, বাকি, আর অগ্রাধিকার অনুযায়ী বাকি কাজের সংখ্যা। লজিকটা <code>TodoList::stats()</code> মেথডে লিখুন (একটি struct ফেরত দেবে) আর তার একটি টেস্ট লিখুন।</p>', hint: 'struct Stats { total: usize, done: usize, by_priority: [usize; 3] } — iterator-এর filter আর count দিয়েই হবে।', sol: 'todo_prac.rs'},
 quiz: [
  {q: 'Rust struct ↔ JSON রূপান্তরের crate?', o: ['clap', 'serde + serde_json', 'tokio', 'rand'], a: 1, e: '#[derive(Serialize, Deserialize)]।'},
  {q: 'লাইব্রেরি কোডের এরর টাইপ সাধারণত?', o: ['anyhow', 'thiserror দিয়ে নিজের enum', 'String', 'panic'], a: 1, e: 'অ্যাপের main-এ anyhow।'},
  {q: 'লজিক থেকে I/O আলাদা রাখার লাভ?', o: ['দ্রুত', 'ফাইল ছাড়াই টেস্ট করা যায়', 'ছোট বাইনারি', 'কোনো লাভ নেই'], a: 1, e: 'functional core।'}
 ]
});

CH.push({
 id: 'ecosystem', p: 9, t: 'ইকোসিস্টেম: জনপ্রিয় crate', en: 'The crate ecosystem', lv: 2, min: 35,
 kid: '<p>রান্নাঘরে সব মশলা নিজে বাটতে হয় না — দোকান থেকে তৈরি গুঁড়ো মশলা কেনা যায়। রাস্টের "মশলার দোকান" হলো <b>crates.io</b> — দেড় লাখেরও বেশি তৈরি লাইব্রেরি। কোনগুলো সবাই ব্যবহার করে, আর কীভাবে ভালো crate বাছাই করতে হয়, এই অধ্যায়ে।</p>',
 goals: ['কোন কাজে কোন crate (মানচিত্র)', 'serde: যেকোনো ফরম্যাটে রূপান্তর', 'anyhow বনাম thiserror', 'clap: CLI', 'rayon: এক লাইনে parallelism', 'ভালো crate বাছাইয়ের নিয়ম'],
 b: [
  {table: [['কাজ', 'crate', 'এক লাইনে'], ['সিরিয়ালাইজেশন', '<code>serde</code>, <code>serde_json</code>, <code>toml</code>, <code>bincode</code>', 'struct ↔ JSON/TOML/YAML/বাইনারি'], ['এরর', '<code>anyhow</code> (অ্যাপ), <code>thiserror</code> (লাইব্রেরি)', 'সহজ ও সুন্দর এরর'], ['CLI', '<code>clap</code>', 'derive দিয়ে আর্গুমেন্ট পার্স'], ['Async runtime', '<code>tokio</code>', 'নেটওয়ার্ক, টাইমার, task'], ['HTTP ক্লায়েন্ট', '<code>reqwest</code>', 'ওয়েব থেকে ডেটা আনা'], ['ওয়েব সার্ভার', '<code>axum</code>, <code>actix-web</code>', 'REST API'], ['ডেটাবেস', '<code>sqlx</code>, <code>diesel</code>, <code>rusqlite</code>', 'SQL, কম্পাইল-টাইম যাচাইসহ'], ['Parallelism', '<code>rayon</code>', '<code>par_iter()</code>'], ['লগিং/ট্রেসিং', '<code>tracing</code>, <code>log</code>', 'structured লগ'], ['তারিখ-সময়', '<code>chrono</code>, <code>jiff</code>, <code>time</code>', ''], ['Regex', '<code>regex</code>', 'দ্রুত, ReDoS-নিরাপদ'], ['র‍্যান্ডম', '<code>rand</code>', ''], ['বেঞ্চমার্ক', '<code>criterion</code>, <code>divan</code>', ''], ['টেস্টিং', '<code>proptest</code>, <code>insta</code>, <code>mockall</code>', 'property, snapshot, mock'], ['GUI', '<code>egui</code>, <code>iced</code>, <code>slint</code>, <code>tauri</code>', 'ডেস্কটপ অ্যাপ'], ['গেম', '<code>bevy</code>, <code>macroquad</code>', ''], ['WebAssembly', '<code>wasm-bindgen</code>, <code>leptos</code>, <code>yew</code>', 'ব্রাউজারে রাস্ট'], ['Embedded', '<code>embassy</code>, <code>embedded-hal</code>', 'মাইক্রোকন্ট্রোলার']]},
  {code: 'eco_serde.rs', t: 'serde: derive, rename, default, enum, nested'},
  {code: 'eco_errors.rs', t: 'thiserror (লাইব্রেরি) + anyhow (অ্যাপ) একসাথে'},
  {code: 'eco_rayon.rs', t: 'rayon: iter → par_iter'},
  {h2: 'ভালো crate চেনার উপায়'},
  {ol: ['<b>lib.rs</b> (লাইব্রেরির ক্যাটালগ) আর <b>blessed.rs</b> (বাছাই করা তালিকা) দেখুন।', 'crates.io-তে ডাউনলোড সংখ্যা, সর্বশেষ রিলিজ কবে, কতজন নির্ভর করে।', 'GitHub-এ issue-র উত্তর দেওয়া হয় কি না, CI সবুজ কি না।', 'docs.rs-এ ডকুমেন্টেশন ও উদাহরণ আছে কি না।', '<code>unsafe</code> কত, ডিপেন্ডেন্সি কত (<code>cargo tree</code>), লাইসেন্স (MIT/Apache-2.0 সাধারণ)।', '<code>cargo audit</code>/<code>cargo deny</code> দিয়ে নিরাপত্তা যাচাই।']},
  {deep: '<p><b>Feature flag:</b> crate-এর ঐচ্ছিক অংশ — <code>tokio = { version = "1", features = ["rt", "net"] }</code> শুধু দরকারি অংশ কম্পাইল করে। নিজের crate-এও <code>[features]</code> দিয়ে বানানো যায়; কোডে <code>#[cfg(feature = "json")]</code>। Feature সবসময় "যোগ" করে (additive) — একটি feature চালু করা যেন অন্য কিছু ভেঙে না দেয়।</p><p><b>SemVer:</b> <code>serde = "1.0.200"</code> আসলে <code>^1.0.200</code> — ১.x.y-এর যেকোনো নতুন ভার্সন চলবে, ২.০ নয়। <code>Cargo.lock</code> নির্দিষ্ট ভার্সন আটকে রাখে; অ্যাপে commit করুন। <b>Workspace</b>: একাধিক crate এক রিপোতে, একটি Cargo.lock আর একটি target ফোল্ডার শেয়ার করে — বড় প্রজেক্টের মানক কাঠামো।</p>'}
 ],
 prac: {q: '<p>একটি <code>config.json</code> পড়ার প্রোগ্রাম লিখুন: <code>{"name": "...", "port": 8080, "features": ["a","b"], "db": {"url": "...", "pool": 5}}</code>। serde দিয়ে nested struct-এ রূপান্তর করুন; <code>port</code> না থাকলে ডিফল্ট 3000; অজানা ফিল্ড থাকলে এরর (<code>deny_unknown_fields</code>); এরর হলে anyhow-এর <code>.context()</code> দিয়ে কোন ফাইল, কী সমস্যা তা দেখান।</p>', sol: 'eco_prac.rs'},
 quiz: [
  {q: 'লাইব্রেরির এরর টাইপ বানাতে?', o: ['anyhow', 'thiserror', 'clap', 'serde'], a: 1, e: 'ব্যবহারকারী match করতে পারে।'},
  {q: 'rayon-এ সমান্তরাল iterator?', o: ['.iter_par()', '.par_iter()', '.parallel()', '.threads()'], a: 1, e: ''},
  {q: 'serde = "1.0" কোন ভার্সন নিতে পারে?', o: ['শুধু 1.0.0', '১.x-এর যেকোনো (২ নয়)', 'যেকোনো', 'সর্বশেষ ২.x'], a: 1, e: 'caret requirement।'}
 ]
});

CH.push({
 id: 'web', p: 9, t: 'ছোট্ট ওয়েব API: axum', en: 'A web API with axum', lv: 3, min: 35,
 kid: '<p>একটা রেস্তোরাঁর কাউন্টার ভাবো: কেউ এসে বলে "আমাকে মেনু দাও" (GET), কেউ বলে "এই অর্ডারটা নাও" (POST)। কাউন্টারের লোক প্রতিটা অনুরোধ শুনে ঠিক জায়গায় পাঠায় আর উত্তর দেয়। ওয়েব সার্ভার ঠিক এই কাউন্টার — আর রাস্টে বানানো কাউন্টার একসাথে লাখো খদ্দের সামলাতে পারে!</p>',
 goals: ['HTTP-র মৌলিক ধারণা: method, path, status, JSON', 'axum: Router, handler, extractor', 'শেয়ার করা অবস্থা: State&lt;Arc&lt;Mutex&gt;&gt;', 'JSON ইনপুট/আউটপুট, এরর থেকে status code', 'সার্ভার না চালিয়েই handler টেস্ট'],
 b: [
  {scene: {t: 'একটি অনুরোধের পথ: POST /todos', w: 600, h: 260, frames: [
   F(-1, 'ব্রাউজার/ক্লায়েন্ট পাঠাল: <code>POST /todos</code>, বডিতে JSON <code>{"text": "buy milk"}</code>। tokio-র নেটওয়ার্ক স্তর সংযোগ গ্রহণ করে।', [B('c', 20, 100, 140, 56, 'ক্লায়েন্ট', 'm', 'curl/ব্রাউজার'), A('a', 160, 128, 260, 128, 'y'), B('t', 260, 100, 130, 56, 'tokio', 'y', 'TCP')]),
   F(-1, '<b>Router</b> method আর path মিলিয়ে দেখে: <code>.route("/todos", post(create))</code> → <code>create</code> handler।', [B('t', 20, 100, 130, 56, 'tokio', 'y'), A('a', 150, 128, 230, 128, 's'), B('r', 230, 60, 170, 140, '', 's', 'Router'), T('r1', 245, 110, 'GET  /todos → list', 'm', 13), T('r2', 245, 140, 'POST /todos → create', 'g', 13), T('r3', 245, 170, 'GET  /todos/:id → get', 'm', 13)]),
   F(-1, '<b>Extractor</b>গুলো handler-এর প্যারামিটার পূরণ করে: <code>State(db)</code> শেয়ার করা ডেটা দেয়, <code>Json(input)</code> বডি থেকে struct বানায়। JSON ভুল হলে handler চলেই না — axum নিজেই <code>422</code>/<code>400</code> ফেরত দেয়।', [B('r', 20, 100, 130, 56, 'Router', 's'), A('a', 150, 128, 230, 128, 'g'), B('h', 230, 70, 350, 120, '', 'g', 'async fn create('), T('h1', 250, 120, 'State(db): State<Db>,', 'i', 13), T('h2', 250, 150, 'Json(input): Json<NewTodo>', 'i', 13)]),
   F(-1, 'handler কাজ করে (Mutex লক করে নতুন Todo যোগ), আর ফেরত দেয় <code>(StatusCode::CREATED, Json(todo))</code> — axum এটাকে <code>201</code> আর JSON বডিতে রূপান্তর করে ক্লায়েন্টকে পাঠায়।', [B('h', 20, 90, 200, 70, 'create()', 'g', 'db.lock() → push'), A('a', 220, 125, 380, 125, 'g'), B('res', 380, 80, 200, 90, '201 Created', 'g', '{"id":3,"text":"দুধ কিনব"}')])
  ]}},
  {code: 'cargo_axum.txt', t: 'Cargo.toml', norun: true},
  {code: 'web_axum.rs', t: 'src/main.rs — একটি টুডু REST API (চালালে সার্ভার চলতে থাকে, তাই এখানে আউটপুট নেই)', norun: true},
  {code: 'web_test.rs', t: 'সার্ভার চালু না করেই handler টেস্ট (tower::ServiceExt::oneshot)'},
  {code: 'curl_cmds.txt', t: 'চালিয়ে দেখুন (আরেকটি টার্মিনালে)', norun: true},
  {deep: '<p>axum-এর প্রতিটি handler শুধু একটি async ফাংশন যার প্রতিটি প্যারামিটার <code>FromRequestParts</code>/<code>FromRequest</code> impl করে, আর ফেরত টাইপ <code>IntoResponse</code>। কোনো ম্যাজিক ম্যাক্রো নেই — সবই trait। মিডলওয়্যার আসে <b>tower</b> থেকে (<code>tower-http</code>: লগিং, CORS, compression, timeout)। বাস্তবে Mutex&lt;Vec&gt;-এর বদলে <code>sqlx::PgPool</code> State-এ রাখা হয়।</p><p>প্রোডাকশন চেকলিস্ট: <code>tracing</code> দিয়ে লগ, graceful shutdown (<code>with_graceful_shutdown</code>), কনফিগ environment থেকে, এরর টাইপ যা <code>IntoResponse</code> impl করে (নিচের কোডে <code>AppError</code>), ইনপুট যাচাই (<code>validator</code>), আর ডকার ইমেজে ছোট বাইনারি (<code>FROM scratch</code> বা distroless + musl টার্গেট)।</p>'}
 ],
 prac: {q: '<p>API-তে যোগ করুন: (১) <code>PATCH /todos/:id</code> — done টগল করে, না পেলে 404; (২) <code>DELETE /todos/:id</code> — 204 No Content; (৩) <code>GET /todos?done=true</code> — Query extractor দিয়ে ফিল্টার। প্রতিটির জন্য <code>oneshot</code> দিয়ে একটি টেস্ট লিখুন।</p>', hint: '<code>Path(id): Path&lt;u32&gt;</code>, <code>Query(q): Query&lt;Filter&gt;</code> যেখানে <code>#[derive(Deserialize)] struct Filter { done: Option&lt;bool&gt; }</code>।', sol: 'web_prac.txt'},
 quiz: [
  {q: 'axum-এ JSON বডি পড়ার extractor?', o: ['Body', 'Json<T>', 'Text', 'Form'], a: 1, e: 'T: Deserialize।'},
  {q: 'নতুন জিনিস তৈরি হলে কোন status?', o: ['200', '201', '404', '500'], a: 1, e: 'Created।'},
  {q: 'handler-এর মধ্যে শেয়ার করা ডেটা?', o: ['global static', 'State extractor', 'থ্রেড লোকাল', 'ফাইল'], a: 1, e: 'with_state দিয়ে।'}
 ]
});

CH.push({
 id: 'roadmap', p: 9, t: 'পরের পথ: চিটশিট, শব্দকোষ, রিসোর্স', en: 'Cheat sheet, glossary, roadmap', lv: 1, min: 20,
 kid: '<p>অভিনন্দন! তুমি রাস্টের পুরো মানচিত্র ঘুরে এসেছ। 🎉 এখন দরকার রোজ একটু একটু অনুশীলন — সাইকেল চালানোর মতো, একবার শিখলে আর ভোলা যায় না। এই পাতাটা তোমার পকেট-গাইড: যখনই কিছু ভুলে যাবে, এখানে ফিরে এসো।</p>',
 goals: ['এক পাতায় পুরো সিনট্যাক্স', 'কম্পাইলার এরর কোডের অর্থ', 'রাস্ট শব্দকোষ (বাংলায়)', 'এরপর কী শিখবেন: রোডম্যাপ', 'সেরা বিনামূল্যের রিসোর্স'],
 b: [
  {h2: 'চিটশিট'},
  {code: 'cheatsheet.rs', t: 'সিনট্যাক্স এক নজরে (কম্পাইল হয় এবং চলে!)'},
  {h2: 'সাধারণ কম্পাইলার এরর'},
  {table: [['কোড', 'বার্তা', 'মানে ও সমাধান'], ['E0382', 'borrow of moved value', 'মান move হয়ে গেছে। <code>&amp;</code> দিয়ে ধার দিন, বা <code>.clone()</code>'], ['E0499', 'cannot borrow as mutable more than once', 'একসাথে দুটি <code>&amp;mut</code>। একটার কাজ শেষ করে তারপর আরেকটা'], ['E0502', 'cannot borrow as mutable because it is also borrowed as immutable', 'পড়া চলাকালীন লেখা। ক্রম বদলান বা মান কপি করে নিন'], ['E0505', 'cannot move out because it is borrowed', 'ধার চলাকালীন move। ধার আগে শেষ করুন'], ['E0506', 'cannot assign because it is borrowed', 'ধার চলাকালীন বদলানো'], ['E0597', 'does not live long enough', 'রেফারেন্স মালিকের চেয়ে বেশি বাঁচছে। মালিককে বাইরের স্কোপে নিন'], ['E0106', 'missing lifetime specifier', 'ফেরত রেফারেন্স কোন ইনপুটের? <code>\'a</code> লিখুন বা মালিকানাসহ টাইপ ফেরত দিন'], ['E0308', 'mismatched types', 'টাইপ মেলেনি। <code>;</code> বেশি দিলেন? <code>as</code>/<code>into()</code> লাগবে?'], ['E0277', 'the trait bound … is not satisfied', 'টাইপটি দরকারি trait পারে না: derive/impl করুন বা bound যোগ করুন'], ['E0599', 'no method named … found', 'বানান? trait স্কোপে আনা (<code>use</code>) হয়েছে?'], ['E0425', 'cannot find value', 'নাম ভুল বা স্কোপের বাইরে'], ['E0433', 'failed to resolve', '<code>use</code> পথ ভুল বা crate যোগ হয়নি'], ['E0384', 'cannot assign twice to immutable variable', '<code>mut</code> দিন'], ['E0004', 'non-exhaustive patterns', 'match-এ সব অবস্থা ধরুন বা <code>_</code>'], ['E0373', 'closure may outlive the current function', '<code>move</code> দিন'], ['E0072', 'recursive type has infinite size', '<code>Box</code> দিন']]},
  {tip: 'যেকোনো এরর কোডের পূর্ণ ব্যাখ্যা: <code>rustc --explain E0382</code>। এররের নিচের <code>help:</code> লাইন প্রায়ই ঠিক সমাধানটাই বলে দেয় — পুরোটা পড়ুন!', tt: 'কম্পাইলার আপনার শিক্ষক'},
  {h2: 'শব্দকোষ'},
  {table: [['শব্দ', 'সহজ বাংলায়'], ['Ownership (মালিকানা)', 'প্রতিটি মানের একজন মালিক; মালিক স্কোপ ছাড়লে মান মুছে যায়'], ['Move', 'মালিকানা অন্য ভ্যারিয়েবলে চলে যাওয়া; আগেরটা আর ব্যবহারযোগ্য নয়'], ['Borrow (ধার)', 'মালিকানা না নিয়ে রেফারেন্স দিয়ে ব্যবহার: <code>&amp;</code> (পড়া) বা <code>&amp;mut</code> (লেখা)'], ['Lifetime', 'একটি রেফারেন্স কতক্ষণ বৈধ, তার কম্পাইলার-চিহ্ন'], ['Trait', 'আচরণের চুক্তি — "এই কাজগুলো পারতে হবে"'], ['Generic', 'যেকোনো টাইপের জন্য লেখা কোডের ছাঁচ'], ['Monomorphization', 'জেনেরিক কোড থেকে প্রতিটি টাইপের আলাদা কপি বানানো'], ['Crate', 'একটি কম্পাইল ইউনিট: লাইব্রেরি বা বাইনারি'], ['Module', 'crate-এর ভেতরে কোড সাজানোর ফোল্ডার'], ['Macro', 'কম্পাইলের সময় কোড লেখে এমন কোড'], ['Panic', 'অপুনরুদ্ধারযোগ্য ত্রুটিতে প্রোগ্রাম থামানো'], ['Smart pointer', 'পয়েন্টার + বাড়তি ক্ষমতা (Box, Rc, Arc)'], ['Interior mutability', '<code>&amp;</code> দিয়েও বদলানোর নিরাপদ উপায় (Cell, RefCell, Mutex)'], ['Zero-cost abstraction', 'উঁচু স্তরের সুবিধা, হাতে লেখা কোডের মতোই দ্রুত'], ['UB (Undefined Behavior)', 'অনির্ধারিত আচরণ — নিরাপদ রাস্টে অসম্ভব'], ['Future', 'ভবিষ্যতে মান দেবে এমন অলস হিসাব'], ['Send / Sync', 'থ্রেডে পাঠানো / শেয়ার করা নিরাপদ কি না']]},
  {h2: 'রোডম্যাপ: এরপর কী?'},
  {ol: ['<b>অনুশীলন (১–২ সপ্তাহ):</b> <b>Rustlings</b> (ছোট ছোট অনুশীলনী) আর <b>Exercism</b>-এর Rust ট্র্যাক।', '<b>বই পড়া:</b> <i>The Rust Programming Language</i> (অফিসিয়াল, বিনামূল্যে) পুরোটা; উদাহরণ দিয়ে শিখতে <i>Rust by Example</i>।', '<b>নিজের প্রজেক্ট:</b> CLI টুল (grep-এর ছোট সংস্করণ), তারপর একটা ওয়েব API, তারপর যা ভালো লাগে — গেম (bevy), WebAssembly, embedded।', '<b>গভীরে:</b> <i>Rust for Rustaceans</i> (Jon Gjengset), <i>Rust Atomics and Locks</i> (Mara Bos, অনলাইনে ফ্রি), <i>The Rustonomicon</i> (unsafe), <i>Asynchronous Programming in Rust</i>।', '<b>কমিউনিটি:</b> users.rust-lang.org ফোরাম, Rust Discord, This Week in Rust নিউজলেটার; ওপেন সোর্সে "good first issue" দিয়ে অবদান।']},
  {h2: 'বিনামূল্যের রিসোর্স'},
  {table: [['রিসোর্স', 'কী আছে'], ['doc.rust-lang.org/book', 'অফিসিয়াল বই (The Book)'], ['doc.rust-lang.org/rust-by-example', 'উদাহরণ দিয়ে শেখা'], ['github.com/rust-lang/rustlings', 'হাতে-কলমে অনুশীলনী'], ['exercism.org/tracks/rust', 'মেন্টরসহ অনুশীলন'], ['play.rust-lang.org', 'ব্রাউজারেই কোড চালানো'], ['doc.rust-lang.org/std', 'স্ট্যান্ডার্ড লাইব্রেরি ডকুমেন্টেশন'], ['docs.rs', 'সব crate-এর ডকুমেন্টেশন'], ['cheats.rs', 'বিশাল চিটশিট'], ['doc.rust-lang.org/nomicon', 'Rustonomicon: unsafe-এর গভীরে'], ['rust-lang.github.io/api-guidelines', 'ভালো API নকশার নিয়ম']]},
  {deep: '<p>রাস্ট প্রতি ৬ সপ্তাহে নতুন stable ভার্সন পায় (<code>rustup update</code>), আর প্রতি ৩ বছরে একটি <b>edition</b> (2015, 2018, 2021, 2024) — edition পুরনো কোড না ভেঙে ভাষায় পরিবর্তন আনার উপায়; ভিন্ন edition-এর crate একসাথে মিলে কাজ করে। <code>cargo fix --edition</code> স্বয়ংক্রিয়ভাবে মাইগ্রেট করে। এই টিউটোরিয়ালের সব কোড edition 2024-এ কম্পাইল ও চালিয়ে যাচাই করা।</p>'}
 ],
 quiz: [
  {q: 'এরর কোডের পূর্ণ ব্যাখ্যা দেখতে?', o: ['cargo help E0382', 'rustc --explain E0382', 'rustup doc', 'google'], a: 1, e: ''},
  {q: 'E0502 সাধারণত কী বোঝায়?', o: ['টাইপ ভুল', 'পড়া-ধার চলাকালীন লেখা-ধার', 'নাম পাওয়া যায়নি', 'lifetime নেই'], a: 1, e: ''},
  {q: 'সর্বশেষ রাস্ট edition?', o: ['2018', '2021', '2024', '2030'], a: 2, e: ''},
  {q: 'ব্রাউজারে কোড চালানোর জায়গা?', o: ['crates.io', 'play.rust-lang.org', 'docs.rs', 'cargo'], a: 1, e: ''}
 ]
});

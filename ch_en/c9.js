/* Part 9: Real projects and next steps */
CH.push({
 id: 'project', p: 9, t: 'Project: a todo CLI app', en: 'Project: a todo CLI', lv: 2, min: 50,
 kid: '<p>Until now you got to know bricks, sand and cement one by one. Now you will put them together and build a small house! We will build a command-line todo app: add tasks, list them, mark them done, delete them, and everything is saved in a file so it is still there tomorrow.</p>',
 goals: ['Project structure: main.rs, lib.rs, modules', 'Command-line arguments with clap', 'Saving to a file with serde + serde_json', 'Your own error type (thiserror) and anyhow', 'Testing the business logic', 'Every earlier chapter together: structs, enums, traits, Vec, iterators, Result, ?'],
 b: [
  {h2: 'Step 1: create the project'},
  {code: 'proj_setup.txt', t: 'In the terminal', norun: true},
  {scene: {t: 'How the app works: the journey of one command', w: 600, h: 270, frames: [
   F(-1, 'The user types: <code>todo add "learn Rust" --priority high</code>. First <b>clap</b> turns this text into a type-safe enum: <code>Command::Add { text, priority: High }</code>. A typo gets a nice help message.', [B('in', 20, 30, 560, 44, 'todo add "learn Rust" --priority high', 'm', 'terminal'), A('a1', 300, 74, 300, 110, 'y'), B('clap', 170, 110, 260, 50, 'clap::Parser', 'y', '→ Command::Add {…}')]),
   F(-1, 'The <b>Store</b> reads the file (<code>todos.json</code>) and turns it into a <code>Vec&lt;Task&gt;</code> with <b>serde_json</b>. If there is no file, it starts with an empty list.', [B('clap', 20, 30, 200, 50, 'Command::Add', 'y'), B('file', 380, 30, 200, 50, 'todos.json', 'm', 'disk'), A('a2', 380, 55, 300, 140, 's'), B('st', 200, 140, 200, 56, 'Vec<Task>', 's', 'serde_json::from_str')]),
   F(-1, 'The logic (<code>TodoList::add</code>) adds a new Task: a new id, the priority, done = false. This part knows nothing about files or the terminal, so it is easy to test.', [B('st', 200, 30, 200, 56, 'Vec<Task>', 's'), A('a3', 300, 86, 300, 130, 'g'), B('lg', 160, 130, 280, 56, 'TodoList::add()', 'g', 'pure logic: testable')]),
   F(-1, 'It is written back as JSON and saved to the file, then the user gets a message. If anything goes wrong (the file can\'t be read, the JSON is broken), <code>?</code> sends the error upwards and main shows a friendly message: never a panic.', [B('lg', 20, 30, 220, 56, 'TodoList', 'g'), A('a4', 240, 58, 380, 58, 's'), B('file', 380, 30, 200, 56, 'todos.json ✓', 's', 'serde_json::to_string_pretty'), B('out', 120, 150, 360, 50, '✓ added #3: learn Rust', 'g', 'stdout')])
  ]}},
  {h2: 'Step 2: the full code'},
  {p: 'In a real project these live in separate files (<code>src/task.rs</code>, <code>src/store.rs</code>, <code>src/cli.rs</code>…). Here they are kept as modules in one file to make reading easier. Instead of real terminal arguments, <code>main</code> runs a few sample commands one after another so you can see real output below.'},
  {code: 'todo_app.rs', t: 'src/main.rs: the todo app (clap, serde, thiserror, anyhow)'},
  {h2: 'Step 3: testing the logic'},
  {code: 'todo_tests.rs', t: 'Unit tests for TodoList'},
  {tip: 'The key trick of this design: <b>I/O (files, terminal) at the edges, logic in the middle.</b> <code>TodoList</code> only works with data, so testing it needs no files at all. This "functional core, imperative shell" principle works in big projects too.', tt: 'A design lesson'},
  {h2: 'Extend it yourself'},
  {ul: ['Add an <code>edit &lt;id&gt; &lt;text&gt;</code> command', 'Due dates, with the <code>chrono</code> or <code>jiff</code> crate', 'Coloured output, with the <code>owo-colors</code> crate', 'Put the file in the user\'s home folder with the <code>dirs</code> crate', 'SQLite instead of JSON (<code>rusqlite</code>)', 'A TUI (terminal UI) with <code>ratatui</code>']}
 ],
 prac: {q: '<p>Add a <code>stats</code> command to the app that shows: the total number of tasks, how many are done, how many are left, and the number of remaining tasks per priority. Write the logic in a <code>TodoList::stats()</code> method (returning a struct) and write a test for it.</p>', hint: 'struct Stats { total: usize, done: usize, by_priority: [usize; 3] }: iterator filter and count are enough.', sol: 'todo_prac.rs'},
 quiz: [
  {q: 'The crate for converting Rust structs ↔ JSON?', o: ['clap', 'serde + serde_json', 'tokio', 'rand'], a: 1, e: '#[derive(Serialize, Deserialize)].'},
  {q: 'The usual error type in library code?', o: ['anyhow', 'Your own enum with thiserror', 'String', 'panic'], a: 1, e: 'anyhow goes in the app\'s main.'},
  {q: 'The benefit of keeping I/O separate from the logic?', o: ['Speed', 'You can test it without files', 'A smaller binary', 'None'], a: 1, e: 'A functional core.'}
 ]
});

CH.push({
 id: 'ecosystem', p: 9, t: 'The ecosystem: popular crates', en: 'The crate ecosystem', lv: 2, min: 35,
 kid: '<p>In the kitchen you don\'t have to grind every spice yourself: you can buy ready-ground spices at the shop. Rust\'s "spice shop" is <b>crates.io</b>, with more than 150,000 ready-made libraries. This chapter covers the ones everyone uses, and how to pick a good crate.</p>',
 goals: ['Which crate for which job (a map)', 'serde: converting to any format', 'anyhow vs thiserror', 'clap: CLIs', 'rayon: parallelism in one line', 'Rules for choosing a good crate'],
 b: [
  {table: [['Job', 'Crate', 'In one line'], ['Serialization', '<code>serde</code>, <code>serde_json</code>, <code>toml</code>, <code>bincode</code>', 'struct ↔ JSON/TOML/YAML/binary'], ['Errors', '<code>anyhow</code> (apps), <code>thiserror</code> (libraries)', 'Easy, nice errors'], ['CLI', '<code>clap</code>', 'Parse arguments with derive'], ['Async runtime', '<code>tokio</code>', 'Networking, timers, tasks'], ['HTTP client', '<code>reqwest</code>', 'Fetching data from the web'], ['Web server', '<code>axum</code>, <code>actix-web</code>', 'REST APIs'], ['Databases', '<code>sqlx</code>, <code>diesel</code>, <code>rusqlite</code>', 'SQL, with compile-time checking'], ['Parallelism', '<code>rayon</code>', '<code>par_iter()</code>'], ['Logging/tracing', '<code>tracing</code>, <code>log</code>', 'Structured logs'], ['Dates and times', '<code>chrono</code>, <code>jiff</code>, <code>time</code>', ''], ['Regex', '<code>regex</code>', 'Fast and ReDoS-safe'], ['Random', '<code>rand</code>', ''], ['Benchmarks', '<code>criterion</code>, <code>divan</code>', ''], ['Testing', '<code>proptest</code>, <code>insta</code>, <code>mockall</code>', 'Property, snapshot, mock'], ['GUI', '<code>egui</code>, <code>iced</code>, <code>slint</code>, <code>tauri</code>', 'Desktop apps'], ['Games', '<code>bevy</code>, <code>macroquad</code>', ''], ['WebAssembly', '<code>wasm-bindgen</code>, <code>leptos</code>, <code>yew</code>', 'Rust in the browser'], ['Embedded', '<code>embassy</code>, <code>embedded-hal</code>', 'Microcontrollers']]},
  {code: 'eco_serde.rs', t: 'serde: derive, rename, default, enums, nesting'},
  {code: 'eco_errors.rs', t: 'thiserror (library) + anyhow (app) together'},
  {code: 'eco_rayon.rs', t: 'rayon: iter → par_iter'},
  {h2: 'How to recognize a good crate'},
  {ol: ['Look at <b>lib.rs</b> (a catalogue of libraries) and <b>blessed.rs</b> (a curated list).', 'On crates.io: the download count, when the last release was, how many crates depend on it.', 'On GitHub: are issues answered, is CI green?', 'On docs.rs: is there documentation with examples?', 'How much <code>unsafe</code>, how many dependencies (<code>cargo tree</code>), the licence (MIT/Apache-2.0 is common).', 'Check security with <code>cargo audit</code>/<code>cargo deny</code>.']},
  {deep: '<p><b>Feature flags:</b> optional parts of a crate. <code>tokio = { version = "1", features = ["rt", "net"] }</code> compiles only the parts you need. You can create them in your own crate with <code>[features]</code>, and use <code>#[cfg(feature = "json")]</code> in code. Features should always be additive: turning one on must never break anything else.</p><p><b>SemVer:</b> <code>serde = "1.0.200"</code> really means <code>^1.0.200</code>: any newer 1.x.y version is fine, but not 2.0. <code>Cargo.lock</code> pins exact versions; commit it for apps. <b>Workspaces</b>: several crates in one repo sharing one Cargo.lock and one target folder, the standard structure for big projects.</p>'}
 ],
 prac: {q: '<p>Write a program that reads a <code>config.json</code>: <code>{"name": "...", "port": 8080, "features": ["a","b"], "db": {"url": "...", "pool": 5}}</code>. Turn it into nested structs with serde; if <code>port</code> is missing, default to 3000; unknown fields are an error (<code>deny_unknown_fields</code>); on errors, use anyhow\'s <code>.context()</code> to show which file and what went wrong.</p>', sol: 'eco_prac.rs'},
 quiz: [
  {q: 'To create a library\'s error type?', o: ['anyhow', 'thiserror', 'clap', 'serde'], a: 1, e: 'Users can match on it.'},
  {q: 'rayon\'s parallel iterator?', o: ['.iter_par()', '.par_iter()', '.parallel()', '.threads()'], a: 1, e: 'Swap .iter() for .par_iter().'},
  {q: 'Which versions can serde = "1.0" pick?', o: ['Only 1.0.0', 'Any 1.x (not 2)', 'Any', 'The latest 2.x'], a: 1, e: 'A caret requirement.'}
 ]
});

CH.push({
 id: 'web', p: 9, t: 'A small web API with axum', en: 'A web API with axum', lv: 3, min: 35,
 kid: '<p>Think of a restaurant counter: someone comes and says "give me the menu" (GET), someone else says "take this order" (POST). The person at the counter listens to each request, sends it to the right place and gives an answer. A web server is exactly that counter, and a counter built in Rust can serve hundreds of thousands of customers at once!</p>',
 goals: ['HTTP basics: method, path, status, JSON', 'axum: Router, handlers, extractors', 'Shared state: State&lt;Arc&lt;Mutex&gt;&gt;', 'JSON input/output, status codes from errors', 'Testing handlers without running a server'],
 b: [
  {scene: {t: 'The path of a request: POST /todos', w: 600, h: 260, frames: [
   F(-1, 'A browser/client sends <code>POST /todos</code> with the JSON body <code>{"text": "buy milk"}</code>. Tokio\'s network layer accepts the connection.', [B('c', 20, 100, 140, 56, 'client', 'm', 'curl/browser'), A('a', 160, 128, 260, 128, 'y'), B('t', 260, 100, 130, 56, 'tokio', 'y', 'TCP')]),
   F(-1, 'The <b>Router</b> matches the method and path: <code>.route("/todos", post(create))</code> → the <code>create</code> handler.', [B('t', 20, 100, 130, 56, 'tokio', 'y'), A('a', 150, 128, 230, 128, 's'), B('r', 230, 60, 170, 140, '', 's', 'Router'), T('r1', 245, 110, 'GET  /todos → list', 'm', 13), T('r2', 245, 140, 'POST /todos → create', 'g', 13), T('r3', 245, 170, 'GET  /todos/:id → get', 'm', 13)]),
   F(-1, '<b>Extractors</b> fill in the handler\'s parameters: <code>State(db)</code> gives the shared data, <code>Json(input)</code> builds a struct from the body. If the JSON is wrong the handler never runs: axum returns <code>422</code>/<code>400</code> itself.', [B('r', 20, 100, 130, 56, 'Router', 's'), A('a', 150, 128, 230, 128, 'g'), B('h', 230, 70, 350, 120, '', 'g', 'async fn create('), T('h1', 250, 120, 'State(db): State<Db>,', 'i', 13), T('h2', 250, 150, 'Json(input): Json<NewTodo>', 'i', 13)]),
   F(-1, 'The handler does its work (locks the Mutex and adds a new Todo) and returns <code>(StatusCode::CREATED, Json(todo))</code>; axum turns that into a <code>201</code> with a JSON body and sends it to the client.', [B('h', 20, 90, 200, 70, 'create()', 'g', 'db.lock() → push'), A('a', 220, 125, 380, 125, 'g'), B('res', 380, 80, 200, 90, '201 Created', 'g', '{"id":3,"text":"buy milk"}')])
  ]}},
  {code: 'cargo_axum.txt', t: 'Cargo.toml', norun: true},
  {code: 'web_axum.rs', t: 'src/main.rs: a todo REST API (when run, the server keeps running, so there is no output here)', norun: true},
  {code: 'web_test.rs', t: 'Testing handlers without starting the server (tower::ServiceExt::oneshot)'},
  {code: 'curl_cmds.txt', t: 'Try it (in another terminal)', norun: true},
  {deep: '<p>Every axum handler is just an async function whose parameters implement <code>FromRequestParts</code>/<code>FromRequest</code> and whose return type implements <code>IntoResponse</code>. No magic macros: it is all traits. Middleware comes from <b>tower</b> (<code>tower-http</code>: logging, CORS, compression, timeouts). In practice you keep an <code>sqlx::PgPool</code> in the State instead of a Mutex&lt;Vec&gt;.</p><p>A production checklist: logging with <code>tracing</code>, graceful shutdown (<code>with_graceful_shutdown</code>), configuration from the environment, an error type that implements <code>IntoResponse</code> (<code>AppError</code> in the code below), input validation (<code>validator</code>), and a small binary in the Docker image (<code>FROM scratch</code> or distroless + a musl target).</p>'}
 ],
 prac: {q: '<p>Add to the API: (1) <code>PATCH /todos/:id</code>, which toggles done, 404 if not found; (2) <code>DELETE /todos/:id</code>, 204 No Content; (3) <code>GET /todos?done=true</code>, filtering with the Query extractor. Write a test for each with <code>oneshot</code>.</p>', hint: '<code>Path(id): Path&lt;u32&gt;</code>, <code>Query(q): Query&lt;Filter&gt;</code> where <code>#[derive(Deserialize)] struct Filter { done: Option&lt;bool&gt; }</code>.', sol: 'web_prac.txt'},
 quiz: [
  {q: 'The axum extractor for reading a JSON body?', o: ['Body', 'Json<T>', 'Text', 'Form'], a: 1, e: 'T: Deserialize.'},
  {q: 'Which status when something new is created?', o: ['200', '201', '404', '500'], a: 1, e: 'Created.'},
  {q: 'Shared data between handlers?', o: ['A global static', 'The State extractor', 'Thread locals', 'A file'], a: 1, e: 'With with_state.'}
 ]
});

CH.push({
 id: 'roadmap', p: 9, t: 'The road ahead: cheat sheet, glossary, resources', en: 'Cheat sheet, glossary, roadmap', lv: 1, min: 20,
 kid: '<p>Congratulations! You have travelled the whole map of Rust. 🎉 What you need now is a little practice every day: like riding a bike, once you have learned it you never forget. This page is your pocket guide: whenever you forget something, come back here.</p>',
 goals: ['The whole syntax on one page', 'What the compiler\'s error codes mean', 'A Rust glossary in plain words', 'What to learn next: a roadmap', 'The best free resources'],
 b: [
  {h2: 'Cheat sheet'},
  {code: 'cheatsheet.rs', t: 'The syntax at a glance (it compiles and runs!)'},
  {h2: 'Common compiler errors'},
  {table: [['Code', 'Message', 'Meaning and fix'], ['E0382', 'borrow of moved value', 'The value was moved. Lend it with <code>&amp;</code>, or <code>.clone()</code>'], ['E0499', 'cannot borrow as mutable more than once', 'Two <code>&amp;mut</code> at once. Finish with one before starting the other'], ['E0502', 'cannot borrow as mutable because it is also borrowed as immutable', 'Writing while reading. Change the order, or copy the value'], ['E0505', 'cannot move out because it is borrowed', 'A move during a borrow. End the borrow first'], ['E0506', 'cannot assign because it is borrowed', 'Changing it during a borrow'], ['E0597', 'does not live long enough', 'The reference outlives its owner. Move the owner to an outer scope'], ['E0106', 'missing lifetime specifier', 'Which input does the returned reference come from? Write <code>\'a</code> or return an owned type'], ['E0308', 'mismatched types', 'The types don\'t match. An extra <code>;</code>? Need <code>as</code>/<code>into()</code>?'], ['E0277', 'the trait bound … is not satisfied', 'The type can\'t do the required trait: derive/impl it or add a bound'], ['E0599', 'no method named … found', 'A typo? Is the trait in scope (<code>use</code>)?'], ['E0425', 'cannot find value', 'Wrong name, or out of scope'], ['E0433', 'failed to resolve', 'A wrong <code>use</code> path, or the crate wasn\'t added'], ['E0384', 'cannot assign twice to immutable variable', 'Add <code>mut</code>'], ['E0004', 'non-exhaustive patterns', 'Cover every case in the match, or use <code>_</code>'], ['E0373', 'closure may outlive the current function', 'Add <code>move</code>'], ['E0072', 'recursive type has infinite size', 'Add a <code>Box</code>']]},
  {tip: 'For the full explanation of any error code: <code>rustc --explain E0382</code>. The <code>help:</code> line under an error often tells you the exact fix: read the whole thing!', tt: 'The compiler is your teacher'},
  {h2: 'Glossary'},
  {table: [['Term', 'In plain words'], ['Ownership', 'Every value has one owner; when the owner leaves its scope, the value is freed'], ['Move', 'Ownership passes to another variable; the old one can no longer be used'], ['Borrow', 'Using something through a reference without taking ownership: <code>&amp;</code> (read) or <code>&amp;mut</code> (write)'], ['Lifetime', 'The compiler\'s mark for how long a reference is valid'], ['Trait', 'A contract for behaviour: "you must be able to do these things"'], ['Generic', 'A code mould written for any type'], ['Monomorphization', 'Making a separate copy of generic code for each type'], ['Crate', 'One unit of compilation: a library or a binary'], ['Module', 'A folder for organizing code inside a crate'], ['Macro', 'Code that writes code at compile time'], ['Panic', 'Stopping the program on an unrecoverable error'], ['Smart pointer', 'A pointer with extra powers (Box, Rc, Arc)'], ['Interior mutability', 'A safe way to change things even through <code>&amp;</code> (Cell, RefCell, Mutex)'], ['Zero-cost abstraction', 'High-level convenience that is as fast as hand-written code'], ['UB (Undefined Behavior)', 'Behaviour with no defined meaning: impossible in safe Rust'], ['Future', 'A lazy computation that will produce a value later'], ['Send / Sync', 'Whether something is safe to send to / share between threads']]},
  {h2: 'Roadmap: what next?'},
  {ol: ['<b>Practice (1–2 weeks):</b> <b>Rustlings</b> (small exercises) and the Rust track on <b>Exercism</b>.', '<b>Reading:</b> all of <i>The Rust Programming Language</i> (official, free); to learn from examples, <i>Rust by Example</i>.', '<b>Your own projects:</b> a CLI tool (a mini grep), then a web API, then whatever you enjoy: games (bevy), WebAssembly, embedded.', '<b>Going deeper:</b> <i>Rust for Rustaceans</i> (Jon Gjengset), <i>Rust Atomics and Locks</i> (Mara Bos, free online), <i>The Rustonomicon</i> (unsafe), <i>Asynchronous Programming in Rust</i>.', '<b>Community:</b> the users.rust-lang.org forum, the Rust Discord, the This Week in Rust newsletter; contribute to open source starting with "good first issue".']},
  {h2: 'Free resources'},
  {table: [['Resource', 'What it has'], ['doc.rust-lang.org/book', 'The official book (The Book)'], ['doc.rust-lang.org/rust-by-example', 'Learning by example'], ['github.com/rust-lang/rustlings', 'Hands-on exercises'], ['exercism.org/tracks/rust', 'Practice with mentors'], ['play.rust-lang.org', 'Run code in the browser'], ['doc.rust-lang.org/std', 'Standard library documentation'], ['docs.rs', 'Documentation for every crate'], ['cheats.rs', 'A huge cheat sheet'], ['doc.rust-lang.org/nomicon', 'The Rustonomicon: deep into unsafe'], ['rust-lang.github.io/api-guidelines', 'Rules for good API design']]},
  {deep: '<p>Rust gets a new stable version every 6 weeks (<code>rustup update</code>) and a new <b>edition</b> every 3 years (2015, 2018, 2021, 2024). Editions are how the language changes without breaking old code; crates of different editions work together. <code>cargo fix --edition</code> migrates automatically. All the code in this tutorial was compiled and run on edition 2024.</p>'}
 ],
 quiz: [
  {q: 'To see the full explanation of an error code?', o: ['cargo help E0382', 'rustc --explain E0382', 'rustup doc', 'google'], a: 1, e: 'rustc --explain prints the long explanation with examples.'},
  {q: 'What does E0502 usually mean?', o: ['A wrong type', 'A mutable borrow during a shared borrow', 'A name wasn\'t found', 'A missing lifetime'], a: 1, e: 'Writing while someone is reading.'},
  {q: 'The latest Rust edition?', o: ['2018', '2021', '2024', '2030'], a: 2, e: 'Edition 2024.'},
  {q: 'Where can you run code in the browser?', o: ['crates.io', 'play.rust-lang.org', 'docs.rs', 'cargo'], a: 1, e: 'Or the Playground on this site.'}
 ]
});

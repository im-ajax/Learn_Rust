/* Part 0: Before you start */
CH.push({
 id: 'intro', p: 0, t: 'What is Rust, and why learn it?', en: 'What is Rust', lv: 1, min: 12,
 kid: '<p>Imagine you are building a huge castle out of LEGO. Some of the blocks are so wobbly that if you put one in the wrong place, the whole castle falls down. The trouble is that you only find out much later, after the castle has already collapsed.</p><p>Rust is a magic LEGO set where <b>a block refuses to click into the wrong place</b>, and a friend (the compiler) tells you: "Not here, put it over there." So your castle is not only strong, it is also quick to build!</p>',
 goals: ['What a programming language and a compiler really are', 'Why Rust is fast and safe at the same time', 'Three ways to manage memory: C, Java/Python and Rust', 'Who uses Rust, and what you can build with it'],
 b: [
  {h2: 'Programs and compilers'},
  {p: 'A computer only understands 0s and 1s. People cannot write such long strings of 0s and 1s, so we write in a <b>programming language</b> (like Rust) that humans can read. A translator program then turns what we wrote into the computer\'s language. Rust\'s translator is called the <b>compiler</b> (<code>rustc</code>).'},
  {p: 'Rust\'s compiler does more than translate. Like a strict but kind teacher, it checks the whole program. If it finds a mistake, it refuses to build the program, and it explains what is wrong and how to fix it. The animation below shows how a Rust program is made.'},
  {scene: {t: 'From main.rs to a running program', w: 600, h: 230, frames: [
   F(-1, '<b>Step 1:</b> You write a text file called <code>main.rs</code>. It is only text: the computer cannot run it yet.', [B('src', 20, 80, 130, 70, 'main.rs', 's', 'your code')]),
   F(-1, '<b>Step 2:</b> The compiler (<code>rustc</code>) reads the code. First it checks the spelling and grammar (syntax), then whether the types match.', [B('src', 20, 80, 130, 70, 'main.rs', 's', 'your code'), A('a1', 150, 115, 230, 115, 's'), B('rc', 230, 70, 140, 90, 'rustc', 'r', 'compiler')]),
   F(-1, '<b>Step 3:</b> Next, Rust\'s special guard, the <b>borrow checker</b>, checks that memory is used safely. If it finds a mistake it stops here with an error, so the bug is caught before the program ever runs!', [B('src', 20, 80, 130, 70, 'main.rs', 's', 'your code'), A('a1', 150, 115, 230, 115, 's'), B('rc', 230, 70, 140, 90, 'rustc', 'r', 'compiler'), B('bc', 240, 175, 120, 40, 'Borrow Checker', 'y'), T('ok', 300, 30, 'types ✓  memory safety ✓', 'g', 15, 'middle')]),
   F(-1, '<b>Step 4:</b> If everything is fine, the compiler produces a <b>binary file</b> (<code>main.exe</code> on Windows): just 0s and 1s that the CPU understands directly. It does not need Rust installed and runs on any matching computer.', [B('src', 20, 80, 130, 70, 'main.rs', 's', 'your code'), A('a1', 150, 115, 230, 115, 's'), B('rc', 230, 70, 140, 90, 'rustc', 'r', 'compiler'), A('a2', 370, 115, 440, 115, 'g'), B('bin', 440, 80, 140, 70, '0101…', 'g', 'main.exe')]),
   F(-1, '<b>Step 5:</b> When you run the binary, the CPU follows the instructions directly. There is no translator in between, so Rust programs are as fast as C/C++. Languages like Python translate the code every time it runs (an interpreter), which is why they are slower.', [B('bin', 440, 80, 140, 70, '0101…', 'g', 'main.exe'), A('a3', 510, 150, 510, 185, 'g'), B('cpu', 440, 185, 140, 40, 'CPU running', 'r'), T('fast', 220, 120, 'Hello, world!', 'g', 22, 'middle')])
  ]}},
  {h2: 'The memory problem: a program\'s biggest enemy'},
  {p: 'While a program runs it keeps its data in <b>memory</b> (RAM). When it is done, it has to give that memory back, or memory slowly fills up (a memory leak). And if it uses memory again after giving it back, the program crashes or attackers get an opening. Microsoft and Google have both estimated that about 70% of the security bugs in their large software come from these memory mistakes.'},
  {table: [['Approach', 'Languages', 'How', 'Pros', 'Cons'],
   ['By hand', 'C, C++', 'The programmer writes <code>malloc</code>/<code>free</code>', 'Very fast', 'Forget and it leaks; free twice and it crashes; security risks'],
   ['Garbage collector', 'Java, Python, Go, C#', 'A separate program regularly hunts for unused memory and frees it', 'Safe, easy', 'Uses extra memory; the program pauses now and then'],
   ['Ownership', '<b>Rust</b>', 'The compiler works out in advance when each piece of memory must be freed', 'As fast as C, and safe', 'The rules take some time to learn at first']]},
  {tip: 'This "ownership" system is the most important chapter of the course (Part 2). Once it clicks, the rest of Rust feels much easier.', tt: 'Good to know up front'},
  {h2: 'Rust\'s four big strengths'},
  {cmp: [['1. Speed', 'No garbage collector, straight machine code. Used for speed-critical work such as game engines, browsers and databases.'], ['2. Memory safety', 'Null pointers, double frees, data races: the compiler stops these kinds of bugs.'], ['3. Fearless concurrency', 'Running many tasks at once (multi-threading) is safe, because unsafe sharing does not compile.'], ['4. Great tooling', '<code>cargo</code> alone creates projects, downloads libraries, runs tests and builds documentation. The error messages are very helpful too.']]},
  {h2: 'Who uses Rust?'},
  {ul: ['<b>The Linux kernel</b>: since 2022, a second language next to C for writing drivers.', '<b>Microsoft</b>: parts of Windows are being rewritten in Rust.', '<b>Android (Google)</b>: a large share of new system code is in Rust, and memory bugs have dropped noticeably as a result.', '<b>Cloudflare, Discord, Amazon (AWS), Dropbox, Mozilla</b>: in servers, networking and performance-critical systems.', 'For many years in a row, Rust has been the "most loved / most admired language" in the Stack Overflow developer survey.']},
  {p: 'With Rust you can build: command-line tools, web servers and APIs, programs that run in the browser (WebAssembly), games, embedded devices and microcontrollers, operating systems, blockchains and data processing.'},
  {deep: '<p>Rust\'s core philosophy is <b>"zero-cost abstractions"</b>: you pay nothing for features you don\'t use, and what you do use is no slower than hand-written optimized code. This is possible because the compiler uses the <b>LLVM</b> backend (the same one Clang/C++ uses), and almost all safety checks happen at compile time, not at run time.</p><p>Rust began in 2006 as Graydon Hoare\'s personal project and was later sponsored by Mozilla. Version 1.0 arrived in 2015. Today it is run by the independent <b>Rust Foundation</b>. A new stable version comes out every 6 weeks, and every few years there is an <b>edition</b> (2015, 2018, 2021, 2024). Old code keeps running on its old edition, so updates don\'t break your code.</p>'}
 ],
 quiz: [
  {q: 'What is Rust\'s compiler called?', o: ['cargo', 'rustc', 'rustup', 'gcc'], a: 1, e: '<code>rustc</code> is the compiler; cargo is the project manager and rustup is the installer.'},
  {q: 'How does Rust manage memory?', o: ['With a garbage collector', 'The programmer writes free()', 'With ownership rules, at compile time', 'It never frees memory'], a: 2, e: 'The compiler knows in advance when each piece of memory must be freed.'},
  {q: 'Why does a Rust program usually run faster than a Python one?', o: ['Rust compiles straight to machine code', 'Rust needs less code', 'Python has no variables', 'Rust only runs small programs'], a: 0, e: 'No translator or garbage collector is needed while it runs.'}
 ]
});

CH.push({
 id: 'install', p: 0, t: 'Installation: Windows, macOS, Linux', en: 'Installation', lv: 1, min: 20,
 kid: '<p>Before you paint a picture you need to buy paints and brushes, right? Before writing Rust programs you also need to put some "paints and brushes" on your computer. The good news: a helper called <b>rustup</b> sets up everything in one go: the compiler, cargo, the lot!</p>',
 goals: ['Install Rust with rustup on your operating system', 'Check that the install worked', 'Set up an editor with VS Code and rust-analyzer', 'Update, uninstall and fix common problems'],
 b: [
  {h2: 'What is rustup?'},
  {p: '<b>rustup</b> is Rust\'s official installer and version manager. It installs, all at once: <code>rustc</code> (the compiler), <code>cargo</code> (the project and package manager), <code>rustfmt</code> (code formatter), <code>clippy</code> (code reviewer) and offline documentation. Everything lives inside your user folder in <code>.cargo</code> and <code>.rustup</code>, so you don\'t need to be an administrator (except for the C++ tools).'},
  {tip: 'To run Rust right now without installing anything, open <a href="https://play.rust-lang.org">play.rust-lang.org</a> and write and run code in the browser. Even easier: write and run code directly in this site\'s <a href="#playground">Rust Playground</a>, and the "✎ Edit & run" button next to every code example lets you change and run that code in place.', tt: 'Start without installing'},
  {h2: 'Choose your computer'},
  {tabs: [
   ['Windows', [
    {p: 'On Windows, Rust needs Microsoft\'s C++ build tools (for a program called the linker, which joins the compiled pieces into an <code>.exe</code>). rustup offers to install them for you.'},
    {ol: ['Open <a href="https://rustup.rs">rustup.rs</a> in your browser and download <b>rustup-init.exe (64-bit)</b>.',
      'Run the file. A black window (a terminal) opens. If the C++ build tools are missing, it asks about them: press <b>1</b> ("Quick install via the Visual Studio Community installer"). The Visual Studio Installer opens; it selects the needed parts (MSVC and the Windows SDK) by itself, so just press Install. Several GB will download, which can take a while.',
      'Next, rustup asks how to install: press <b>1</b> (Proceed with standard installation) and Enter.',
      'When you see "Rust is installed now. Great!", close the window.',
      'Open a <b>new</b> PowerShell or Terminal (the old one doesn\'t know the new PATH), then check with the commands below.']},
    {term: 'PS> rustc --version\nrustc 1.97.0 (2d8144b78 2026-07-07)\nPS> cargo --version\ncargo 1.97.0'},
    {p: 'Another way (if Windows 10/11 has winget): rustup with a single command:'},
    {term: 'PS> winget install --id Rustlang.Rustup -e'},
    {warn: 'If you see <b>error: linker `link.exe` not found</b>, the C++ build tools are missing. Open <a href="https://visualstudio.microsoft.com/visual-cpp-build-tools/">Visual Studio Build Tools</a>, tick "Desktop development with C++", install it, then reopen the terminal.<br>If you see <b>\'rustc\' is not recognized</b>, close and reopen the terminal, or restart the computer (this adds <code>%USERPROFILE%\\.cargo\\bin</code> to PATH).', tt: 'Common Windows problems'}
   ]],
   ['macOS', [
    {p: 'On macOS you only need Apple\'s Command Line Tools (they include the linker), then Rust takes one command.'},
    {ol: ['Open the <b>Terminal</b> app (press ⌘ + Space for Spotlight and type "Terminal").',
      'Install the Command Line Tools. When a window appears, press "Install". (If they are already there it says "already installed", which is fine.)',
      'Run rustup\'s official script. When asked, press <b>1</b> (default installation).',
      'Run the <code>source</code> command to update PATH in the current terminal, or close it and open a new one.',
      'Check it worked.']},
    {term: '$ xcode-select --install\n$ curl --proto \'=https\' --tlsv1.2 -sSf https://sh.rustup.rs | sh\n$ source "$HOME/.cargo/env"\n$ rustc --version\nrustc 1.97.0 (2d8144b78 2026-07-07)'},
    {warn: '<b>linker `cc` not found</b> means the Command Line Tools are missing: run <code>xcode-select --install</code> again. Use rustup rather than Homebrew\'s <code>brew install rust</code>, because rustup makes updates, switching toolchains and building for other platforms much easier.', tt: 'Common macOS problems'}
   ]],
   ['Linux', [
    {p: 'On Linux you need a C compiler/linker (gcc) and curl, then rustup.'},
    {ol: ['Open a terminal (usually Ctrl + Alt + T).', 'Install the packages for your distribution (see below).', 'Run the rustup script and press <b>1</b> when asked.', 'Update PATH and check.']},
    {term: '# Ubuntu / Debian / Linux Mint\n$ sudo apt update && sudo apt install -y build-essential curl\n# Fedora\n$ sudo dnf install -y gcc curl\n# Arch / Manjaro\n$ sudo pacman -S --needed base-devel curl\n\n# The same on every distro:\n$ curl --proto \'=https\' --tlsv1.2 -sSf https://sh.rustup.rs | sh\n$ source "$HOME/.cargo/env"\n$ rustc --version'},
    {warn: 'Don\'t install with <code>sudo apt install rustc</code>: the distro\'s Rust is often very old and newer libraries won\'t compile. If you see <b>linker `cc` not found</b>, install the packages from step 2.', tt: 'Common Linux problems'}
   ]]
  ]},
  {h2: 'Setting up an editor: VS Code + rust-analyzer'},
  {p: 'You can write Rust in Notepad, but a good editor shows mistakes while you type, shows variable types and autocompletes, which makes learning much faster.'},
  {ol: ['Install <b>Visual Studio Code</b> from <a href="https://code.visualstudio.com">code.visualstudio.com</a> (free).', 'Click the Extensions icon on the left (four squares), search for <b>rust-analyzer</b> and install it (publisher: The Rust Programming Language). It is Rust\'s official language helper.', 'Optional: <b>CodeLLDB</b> (for debugging: pausing the program line by line), <b>Even Better TOML</b> (nicer Cargo.toml), <b>Error Lens</b> (shows errors right next to the line).', 'Open the project folder with File → Open Folder (the whole folder, not one .rs file). Only then will rust-analyzer work.']},
  {tip: 'JetBrains\' <b>RustRover</b> is another powerful editor (free for non-commercial use). Vim/Neovim/Helix/Zed users can add rust-analyzer too.', tt: 'Other editors'},
  {h2: 'Useful rustup commands'},
  {table: [['Command', 'What it does'], ['<code>rustup update</code>', 'Update to the newest Rust (a new stable comes every 6 weeks)'], ['<code>rustup doc</code>', 'Opens the offline docs in your browser; <code>rustup doc --book</code> opens "The Rust Book"'], ['<code>rustup component add clippy rustfmt</code>', 'Adds tools if they are missing (usually already there)'], ['<code>rustup toolchain install nightly</code>', 'Installs the experimental nightly version (not needed for learning)'], ['<code>rustup target add wasm32-unknown-unknown</code>', 'A target for building for another platform (such as WebAssembly)'], ['<code>rustup self uninstall</code>', 'Removes Rust completely']]},
  {deep: '<p>rustup is really a "toolchain multiplexer". The file <code>~/.cargo/bin/rustc</code> is not the real compiler but a small proxy: it works out which toolchain to use (stable/beta/nightly or a specific version), then runs the real one from <code>~/.rustup/toolchains/</code>. Put a <code>rust-toolchain.toml</code> file in a project\'s root and that project automatically uses a specific version, which is handy for making sure everyone on a team has the same compiler.</p><p>Windows has two toolchains: <code>x86_64-pc-windows-msvc</code> (the default, using Microsoft\'s linker) and <code>x86_64-pc-windows-gnu</code> (MinGW). MSVC is the better choice for normal work. If you use WSL (Windows Subsystem for Linux), install Rust separately inside it following the Linux instructions.</p>'}
 ],
 prac: {q: '<p>Install Rust and run these three commands in a terminal to see their output: <code>rustc --version</code>, <code>cargo --version</code>, <code>rustup show</code>. Then run <code>rustup doc --book</code> to open the offline book.</p>', hint: '<code>rustup show</code> shows which toolchain is active and where it is installed. If a command is not recognized, open a new terminal.'},
 quiz: [
  {q: 'What is the official tool for installing Rust?', o: ['npm', 'rustup', 'pip', 'apt'], a: 1, e: 'rustup installs rustc, cargo, rustfmt and clippy together.'},
  {q: 'On Windows you get "linker link.exe not found". What do you do?', o: ['Uninstall Rust', 'Install the Visual Studio C++ Build Tools', 'Install Python', 'Nothing'], a: 1, e: 'The linker is part of Microsoft\'s C++ build tools.'},
  {q: 'After installing you see "rustc: command not found". What do you try first?', o: ['Open a new terminal (PATH update)', 'Format the computer', 'Download again', 'Delete cargo'], a: 0, e: 'An old terminal doesn\'t know the new PATH.'},
  {q: 'Which command updates Rust?', o: ['cargo update', 'rustup update', 'rustc --update', 'apt upgrade'], a: 1, e: 'cargo update updates a project\'s libraries, not Rust itself.'}
 ]
});

CH.push({
 id: 'hello', p: 0, t: 'Your first program: Hello, world!', en: 'Hello World', lv: 1, min: 15,
 kid: '<p>What does everyone do on their first day at a new school? Say "hello" to everybody! Programmers do the same on their first day with a new language: they make the computer print "Hello, world!". That will be your first Rust program.</p>',
 goals: ['Compile and run a file with rustc', 'Create and run a project with cargo', 'What <code>fn main()</code>, <code>println!</code> and <code>;</code> each mean', 'Learn to read the compiler\'s error messages'],
 b: [
  {h2: 'Way 1: just rustc'},
  {p: 'Make a folder and create a file called <code>main.rs</code> inside it (Rust files always end in <code>.rs</code>). Write this in it:'},
  {code: 'hello.rs', t: 'main.rs'},
  {term: '$ rustc main.rs        # compile: creates main (main.exe on Windows)\n$ ./main               # run it (on Windows: .\\main.exe)\nHello, world!\nMy first Rust program 🦀'},
  {h2: 'What every line means'},
  {scene: {t: 'How the program runs', w: 560, h: 200, code: `fn main() {
    // this is a comment
    println!("Hello, world!");
    println!("My first Rust program 🦀");
}`, frames: [
   F(0, '<code>fn</code> means function: a box of code that does one job. <code>main</code> is a special name: when the program runs, Rust always starts here. The <code>()</code> holds the inputs (none here), and the <code>{ }</code> holds the work.', [B('m', 30, 60, 220, 80, 'fn main()', 'r', 'the program\'s door'), T('t', 300, 105, 'starts here →', 'r', 16)]),
   F(1, 'A line starting with <code>//</code> is a <b>comment</b>: a note for humans. The compiler ignores it completely.', [B('m', 30, 60, 220, 80, 'fn main()', 'r', 'the program\'s door'), T('t', 300, 105, 'comment = ignored', 'm', 16)]),
   F(2, '<code>println!</code> writes one line to the screen (print line). The <b>!</b> at the end means it is not an ordinary function but a <b>macro</b>: code that writes code (more on that later). The text goes inside double quotes, and the line ends with <b>;</b>.', [B('m', 30, 60, 220, 80, 'fn main()', 'r', 'the program\'s door'), A('a', 250, 100, 320, 100, 'g'), B('o1', 320, 70, 220, 44, 'Hello, world!', 'g', 'screen')]),
   F(3, 'Another println! on the next line. Rust fully supports UTF-8, so you can write text in any language, and emoji, directly.', [B('m', 30, 60, 220, 80, 'fn main()', 'r', 'the program\'s door'), A('a', 250, 100, 320, 100, 'g'), B('o1', 320, 50, 220, 44, 'Hello, world!', 'g', 'screen'), B('o2', 320, 110, 220, 44, 'My first…', 'g')]),
   F(4, '<code>}</code>: main is over, so the program is over. The operating system learns the program finished successfully (exit code 0).', [B('m', 30, 60, 220, 80, 'done ✓', 'g'), B('o1', 320, 50, 220, 44, 'Hello, world!', 'g', 'screen'), B('o2', 320, 110, 220, 44, 'My first…', 'g')])
  ]}},
  {h2: 'Way 2: with cargo (how everyone does it in real projects)'},
  {p: 'rustc is fine for one small file, but real projects have many files and libraries. <code>cargo</code> handles all of that.'},
  {term: '$ cargo new hello_cargo\n    Creating binary (application) `hello_cargo` package\n$ cd hello_cargo\n$ cargo run\n   Compiling hello_cargo v0.1.0 (/home/you/hello_cargo)\n    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.52s\n     Running `target/debug/hello_cargo`\nHello, world!'},
  {p: '<code>cargo new</code> creates a <code>src/main.rs</code> with Hello World already in it. <code>cargo run</code> compiles and runs in one step. The next chapter covers cargo in detail.'},
  {h2: 'Learn to read error messages: the most important skill'},
  {p: 'Let\'s make a mistake on purpose: drop the <b>!</b> from <code>println</code>. The compiler says:'},
  {term: 'error[E0423]: expected function, found macro `println`\n --> src/main.rs:2:5\n  |\n2 |     println("Hello");\n  |     ^^^^^^^ not a function\n  |\nhelp: use `!` to invoke the macro\n  |\n2 |     println!("Hello");\n  |            +'},
  {ul: ['<b>error[E0423]</b>: the error code. Run <code>rustc --explain E0423</code> for a detailed explanation with examples.', '<b>--&gt; src/main.rs:2:5</b>: which file, line 2, column 5.', '<b>^^^^^^^</b>: exactly where the problem is.', '<b>help:</b> the compiler\'s suggestion! It often shows the exact fix (the <b>+</b> marks what to add).']},
  {tip: 'Think of Rust\'s error messages as a teacher, not an enemy. Read the whole thing every time, especially the help and note lines.', tt: 'Golden advice'},
  {deep: '<p><code>println!</code> expands at compile time into code that calls <code>std::io::_print(format_args!(...))</code>. <code>format_args!</code> is a macro built into the compiler: it checks the format string at compile time, so <code>println!("{} {}", x)</code> (one argument short) doesn\'t even compile. The run-time bugs of C\'s printf are impossible.</p><p>A Rust program also does some work before <code>main</code> (the standard library\'s runtime setup: a stack overflow guard and the panic handler). On embedded devices you can drop these with <code>#![no_std]</code> and <code>#![no_main]</code>.</p>'}
 ],
 prac: {q: '<p>Change the program to print your name, your class and your favourite food on three separate lines. Then remove a semicolon on purpose and see what the compiler says.</p>', sol: 'hello_prac.rs'},
 quiz: [
  {q: 'Which function does a Rust program start in?', o: ['start()', 'main()', 'run()', 'begin()'], a: 1, e: 'main is the entry point.'},
  {q: 'Why is there a ! at the end of println!?', o: ['For emphasis', 'It is a macro', 'It is an error', 'Just style'], a: 1, e: '! means a macro call.'},
  {q: 'What does cargo run do?', o: ['Only compiles', 'Compiles and runs', 'Only runs', 'Deletes files'], a: 1, e: 'It compiles if needed, then runs.'},
  {q: 'What is the "help:" line in a compiler error for?', o: ['To be ignored', 'A suggested fix', 'An advert', 'The error code'], a: 1, e: 'It often shows the exact fix.'}
 ]
});

CH.push({
 id: 'cargo', p: 0, t: 'Cargo: Rust\'s Swiss army knife', en: 'Cargo & tooling', lv: 1, min: 18,
 kid: '<p>A big kitchen has a head chef who keeps the shopping list, gets the ingredients, has the food cooked and tastes it. Rust\'s head chef is called <b>Cargo</b>. You just say what you want, and Cargo takes care of the rest.</p>',
 goals: ['The folder layout of a cargo project', 'Every part of Cargo.toml', 'All the cargo commands you need', 'Adding libraries (crates) from crates.io', 'The difference between debug and release builds'],
 b: [
  {h2: 'Project layout'},
  {term: 'my_app/\n├── Cargo.toml      ← the project\'s ID card (name, version, libraries)\n├── Cargo.lock      ← locks exact library versions (don\'t edit by hand)\n├── .gitignore      ← cargo new sets up git for you\n├── src/\n│   └── main.rs     ← fn main() lives here\n└── target/         ← build output (keep it out of git)\n    ├── debug/      ← cargo build / cargo run\n    └── release/    ← cargo build --release'},
  {h2: 'Cargo.toml'},
  {code: 'cargo_toml.txt', t: 'Cargo.toml', norun: true},
  {ul: ['<b>[package]</b>: the project name, version (Semantic Versioning: MAJOR.MINOR.PATCH) and <b>edition</b> (which Rust edition\'s rules to follow; 2024 for new projects).', '<b>[dependencies]</b>: which outside libraries you need. <code>rand = "0.8"</code> means the latest compatible 0.8.x version.', '<b>[dev-dependencies]</b>: libraries needed only for tests and benchmarks.', '<b>[profile.release]</b>: settings for release builds (optimization level and so on).']},
  {h2: 'Everyday commands'},
  {scene: {t: 'A Rust developer\'s day', w: 600, h: 220, frames: [
   F(-1, '<b>cargo new</b>: create a new project. For a library, <code>cargo new my_lib --lib</code>.', [B('c1', 20, 80, 120, 60, 'new', 'r', 'cargo')]),
   F(-1, 'While writing code, run <b>cargo check</b> again and again: it only looks for errors without building an executable, so it is the fastest.', [B('c1', 20, 80, 120, 60, 'new', 'm', 'cargo'), A('x1', 140, 110, 165, 110, 'm'), B('c2', 165, 80, 120, 60, 'check', 'r', 'often')]),
   F(-1, '<b>cargo run</b>: compile and try it out.', [B('c1', 20, 80, 120, 60, 'new', 'm', 'cargo'), A('x1', 140, 110, 165, 110, 'm'), B('c2', 165, 80, 120, 60, 'check', 'm', 'often'), A('x2', 285, 110, 310, 110, 'm'), B('c3', 310, 80, 120, 60, 'run', 'r', 'run it')]),
   F(-1, '<b>cargo test</b>: run all tests; <b>cargo fmt</b>: tidy the code; <b>cargo clippy</b>: catch bad habits.', [B('c1', 20, 80, 120, 60, 'new', 'm', 'cargo'), B('c2', 165, 80, 120, 60, 'check', 'm'), B('c3', 310, 80, 120, 60, 'run', 'm'), A('x3', 430, 110, 455, 110, 'm'), B('c4', 455, 20, 125, 50, 'test', 'g'), B('c5', 455, 85, 125, 50, 'fmt', 'g'), B('c6', 455, 150, 125, 50, 'clippy', 'g')]),
   F(-1, 'Finally, <b>cargo build --release</b>: a fully optimized binary to give to users. It runs many times faster, but takes longer to compile.', [B('c4', 20, 80, 160, 60, 'build --release', 'r', 'final'), A('x4', 180, 110, 260, 110, 'g'), B('bin', 260, 80, 200, 60, 'target/release/app', 'g', 'fast binary')])
  ]}},
  {table: [['Command', 'What it does'], ['<code>cargo new name</code>', 'New binary project (<code>--lib</code> for a library)'], ['<code>cargo check</code>', 'Error check only, the fastest'], ['<code>cargo build</code>', 'Debug build (<code>target/debug/</code>)'], ['<code>cargo run</code>', 'Build + run; arguments: <code>cargo run -- arg1 arg2</code>'], ['<code>cargo build --release</code>', 'Optimized build (<code>target/release/</code>)'], ['<code>cargo test</code>', 'All tests'], ['<code>cargo fmt</code>', 'Format code in the official style'], ['<code>cargo clippy</code>', 'Review code against 700+ lints'], ['<code>cargo add serde</code>', 'Add a library (writes to Cargo.toml)'], ['<code>cargo remove serde</code>', 'Remove a library'], ['<code>cargo update</code>', 'Update library versions (changes Cargo.lock)'], ['<code>cargo doc --open</code>', 'Docs for your project and all its libraries'], ['<code>cargo clean</code>', 'Deletes <code>target/</code> (to free disk space)'], ['<code>cargo install ripgrep</code>', 'Install a tool from crates.io onto your computer']]},
  {h2: 'crates.io: a market of libraries'},
  {p: 'In Rust a library is called a <b>crate</b> (as in a box). <a href="https://crates.io">crates.io</a> has well over a hundred thousand crates, and <a href="https://docs.rs">docs.rs</a> has documentation for each. Let\'s add the <code>rand</code> crate for random numbers:'},
  {term: '$ cargo add rand\n    Updating crates.io index\n      Adding rand v0.8.5 to dependencies\n$ cargo run\n  Downloaded rand v0.8.5 ...\n   Compiling rand v0.8.5\n   Compiling my_app v0.1.0'},
  {warn: 'Never use <code>cargo run</code> (debug) when benchmarking or measuring speed: optimizations are off in debug builds, which can be 10–100 times slower. Measure speed with <code>cargo run --release</code>. And commit <code>Cargo.lock</code> to git in binary projects so everyone gets the same library versions.'},
  {deep: '<p>Cargo resolves versions using <b>SemVer</b>: <code>"0.8"</code> really means <code>^0.8</code>, so anything from 0.8.0 up to (not including) 0.9.0 is accepted (before 1.0, a MINOR change means breaking changes). <code>"=0.8.5"</code> pins an exact version. Two incompatible versions of one library (say rand 0.7 and 0.8) can live in the same project together: they are treated as different crates.</p><p><b>Features</b>: many crates switch optional parts on with features: <code>cargo add tokio --features full</code>. <b>Workspaces</b>: several crates in one repository sharing a single <code>target/</code> and <code>Cargo.lock</code> (see the modules chapter in Part 4). <b>build.rs</b>: a script that runs before compiling (to compile C libraries or generate code). For faster linking on Linux you can use the <code>mold</code> linker.</p>'}
 ],
 prac: {q: '<p>Create a project with <code>cargo new dice</code>, add rand with <code>cargo add rand</code>, and write a program that rolls a die (1–6). Then run <code>cargo build --release</code>, find the binary in <code>target/release</code> and run it yourself.</p>', hint: 'Write <code>use rand::Rng;</code> and use <code>rand::thread_rng().gen_range(1..=6)</code>.', sol: 'dice.rs'},
 quiz: [
  {q: 'Where is the list of a project\'s libraries kept?', o: ['main.rs', 'Cargo.toml', 'Cargo.lock', 'target/'], a: 1, e: 'Cargo.lock only locks the exact versions.'},
  {q: 'Which command checks for errors fastest?', o: ['cargo build --release', 'cargo check', 'cargo test', 'cargo doc'], a: 1, e: 'check doesn\'t build an executable.'},
  {q: 'What is a library called in Rust?', o: ['package', 'crate', 'module', 'gem'], a: 1, e: 'crate, as in a box.'},
  {q: 'Which build do you measure speed with?', o: ['debug', 'release', 'test', 'doc'], a: 1, e: 'Optimizations are off in debug.'}
 ]
});

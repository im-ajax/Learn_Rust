<div align="center">

<img src="docs/screenshots/home.png" alt="Learn Rust home page: a hero section with an animated ownership demo" width="100%">

# Learn Rust · রাস্ট শেখার গাইড

**A complete, bilingual (Bangla + English), interactive Rust course that runs entirely in the browser.**
Stories for beginners, step-by-step memory animations, and real Rust code you can edit and run on every page.

![Rust edition 2024](https://img.shields.io/badge/Rust-edition%202024-orange?logo=rust)
![Languages](https://img.shields.io/badge/languages-Bangla%20%7C%20English-blue)
![Chapters](https://img.shields.io/badge/chapters-50-success)
![Examples](https://img.shields.io/badge/compiled%20examples-127-informational)
![No build step](https://img.shields.io/badge/build%20step-none-lightgrey)
![Dependencies](https://img.shields.io/badge/runtime%20dependencies-0-brightgreen)

[Features](#-features) · [Curriculum](#-curriculum) · [Quick start](#-quick-start) · [Deploy](#-deploying-to-github-pages) · [Architecture](#-architecture) · [Contributing](#-contributing)

</div>

---

## Table of contents

- [About the project](#-about-the-project)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Curriculum](#-curriculum)
- [Quick start](#-quick-start)
- [Deploying to GitHub Pages](#-deploying-to-github-pages)
- [Project structure](#-project-structure)
- [Architecture](#-architecture)
- [Content authoring guide](#-content-authoring-guide)
- [Rust Playground integration](#-rust-playground-integration)
- [Keyboard shortcuts](#-keyboard-shortcuts)
- [Browser support and accessibility](#-browser-support-and-accessibility)
- [Privacy and data storage](#-privacy-and-data-storage)
- [Quality assurance](#-quality-assurance)
- [Troubleshooting](#-troubleshooting)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgements](#-acknowledgements)

---

## 📖 About the project

Most Rust learning material is in English and assumes you already know another systems language. **Learn Rust** is built for a wider audience (absolute beginners, students and working developers), with **first-class Bangla support** and a complete English edition.

Every topic is taught in three layers:

| Layer | What the learner sees | Who it is for |
|---|---|---|
| **1. A simple story** | A short everyday analogy ("Rusty's simple story") | Complete beginners, even children |
| **2. Explanation and animation** | Clear prose, tables and step-by-step animations of the stack, the heap and pointers | Everyone |
| **3. Going deeper** | Collapsible deep-dive boxes: compiler internals, memory layout, edge cases | Experienced developers |

Every Rust example was **compiled and run with the real Rust compiler (rustc 1.97, edition 2024)**. The output shown under each example comes from that run; it is not hand-written.

### Highlights at a glance

| | |
|---|---|
| 📚 **50 chapters** in 10 parts | From installation to `unsafe`, FFI, async and a web API |
| 🎬 **36 animations** | Step-by-step, with play, back and step controls |
| 🧪 **11 interactive labs** | Overflow, UTF-8 bytes, `Vec` growth, the borrow checker, iterators and more |
| 🦀 **127 compiled Rust examples** | Plus 13 config and terminal snippets |
| ❓ **206 quiz questions** | Each answer comes with an explanation |
| ✍️ **46 practice tasks** | Each with a hint, a solution and a code editor right inside the task |
| ⏱️ **About 22 hours** of material | 22 beginner, 17 intermediate and 11 advanced chapters |
| 🌐 **Two full languages** | Bangla and English, switchable at any time |

---

## ✨ Features

### Learning experience
- **Three-layer teaching model:** story, then explanation and animation, then a deep dive.
- **Animated memory diagrams:** stack frames, heap allocations, moves, borrows, `Rc` counts, `Vec` reallocation, async executors and more. Each step highlights the matching line of code.
- **Interactive labs:** an integer-overflow lab, a `println!` format playground, a UTF-8 byte viewer, a `Vec` capacity simulator, a "will it compile?" borrow-checker lab, an iterator pipeline, a smart-pointer chooser and a playable guessing game.
- **Quizzes** at the end of every chapter, with instant feedback and an explanation for each answer.
- **Progress tracking:** completed chapters are ticked in the sidebar and counted on the home page.
- **Search and level filters** (Beginner, Intermediate, Advanced) in the sidebar.

### Write and run real Rust everywhere
- **A full Rust Playground inside the site** (`#playground`): example picker, Debug/Release, `rustfmt` formatting, share links, auto-saved drafts, output and compiler tabs, and clickable error locations.
- **"✎ Edit & run" on every code block:** turns the example into an editor in place and shows the result right under it.
- **"Run on Playground ↗" on every code block:** opens the code on the official [play.rust-lang.org](https://play.rust-lang.org) in a new tab.
- **A practice editor inside every "Try it yourself" task:** learners write and run their answer without leaving the chapter. Their work is saved per chapter.
- **A lightweight code editor:** syntax highlighting, line numbers, auto-indent, Tab/Shift+Tab, Ctrl+/ comments, bracket pairing, and a smooth typing animation that runs at the screen's refresh rate (60, 90 or 120 Hz).

### Bilingual by design
- **Bangla ⇄ English switch** in the sidebar and in the mobile header. The choice is remembered.
- In **English** mode, everything is in English, including code comments.
- In **Bangla** mode, explanations and code **comments** are in Bangla, while **code and string literals stay in English**, as in real-world projects.

### Interface
- **Day / Night theme** toggle with a smooth colour transition. Until the learner picks one, the site follows the operating system's theme.
- **Responsive layout** for phones, tablets, laptops and wide monitors, with a wider reading area on large screens.
- **No build step, no framework, no runtime dependencies:** plain HTML, CSS and JavaScript.
- **Works when opened straight from disk** (`file://`). Reading works offline; running code needs the internet.

---

## 🖼 Screenshots

| Step-by-step memory animation | Edit and run any example in place |
|---|---|
| ![Animation of ownership moving into a function, with the matching code line highlighted](docs/screenshots/animation.png) | ![A code block turned into an editor, with compiler output underneath](docs/screenshots/edit_run.png) |

| Full Rust Playground | Bangla edition |
|---|---|
| ![The in-site Rust Playground with editor, toolbar and output](docs/screenshots/playground.png) | ![The borrowing chapter in Bangla, light theme](docs/screenshots/bangla.png) |

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="The iterators chapter on a phone, night theme" width="300">
  <br><sub>Mobile layout (night theme)</sub>
</p>

---

## 🗺 Curriculum

| Part | Topic | Chapters |
|:---:|---|---|
| **0** | **Before you start** | What is Rust and why learn it · Installation on Windows, macOS and Linux · Your first program · Cargo |
| **1** | **The basics** | Variables, `mut`, `const`, shadowing · Scalar types · Tuples and arrays · Operators and expressions · Functions and the call stack · Printing and formatting · `if`/`else` · Loops · **Project:** a number guessing game |
| **2** | **Ownership: Rust's magic** | Stack vs heap · Ownership (move, copy, clone) · Borrowing (`&T`, `&mut T`) · Slices, `String` vs `&str` · Lifetimes (intro) |
| **3** | **Your own types** | Structs · Methods and `impl` · Enums and `Option` · Pattern matching |
| **4** | **The standard library** | `Vec` · Strings and UTF-8 · `HashMap`, `HashSet` and other collections · Error handling (`panic!`, `Result`, `?`) · Modules, crates and workspaces · Testing and documentation |
| **5** | **Abstraction** | Generics · Traits · Common std traits · Lifetimes in depth · Closures · Iterators |
| **6** | **Smart pointers and memory** | `Box`, `Deref`, `Drop` · `Rc`, `RefCell`, `Weak`, `Cell` · Memory layout |
| **7** | **Concurrency** | Threads · Channels · Shared state (`Arc`, `Mutex`, atomics) · `async`/`await` with Tokio |
| **8** | **Advanced Rust** | Advanced traits · Advanced types and `const` · Macros · `unsafe` and FFI · Performance and tooling |
| **9** | **Real projects** | **Project:** a todo CLI (clap, serde, thiserror, anyhow) · The crate ecosystem · **Project:** a web API with axum · Cheat sheet, error codes, glossary and roadmap |

**Recommended path:** do Parts 0 to 2 in order, because ownership is the foundation of everything else. After that, any order works. Each chapter lists its learning goals and an estimated reading time.

---

## 🚀 Quick start

The site is fully static: there is nothing to install or build.

### Option 1: open the file directly

```bash
git clone https://github.com/im-ajax/Learn_Rust.git
cd Learn_Rust
```

Then open `index.html` in Chrome, Edge, Firefox or Safari (double-click it, or run `start index.html` on Windows, `open index.html` on macOS, `xdg-open index.html` on Linux).

> Reading, animations, labs, quizzes and the editors all work from `file://`. Running code needs an internet connection, because it uses the official Rust Playground server.

### Option 2: serve it locally (recommended for development)

Any static file server works:

```bash
# Python 3
python3 -m http.server 8000

# or Node.js
npx serve .
```

Then open <http://localhost:8000>.

### Useful links inside the site

| Address | Opens |
|---|---|
| `index.html#home` | Home page |
| `index.html#playground` | Full Rust Playground |
| `index.html#ownership` | A specific chapter (any chapter `id`) |
| `index.html#playground?f=own1.rs` | The playground with an example file loaded |
| `index.html#playground?c=<base64url>` | The playground with shared code loaded |

---

## 🌍 Deploying to GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then click **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/Learn_Rust/`.

Because the site is plain static files, it also deploys as-is to Netlify, Vercel, Cloudflare Pages or any web server. There is no build command, and the publish directory is the repository root.

> **After every update,** change `SITE_V` in `index.html` (see [Cache busting](#cache-busting)) so returning visitors get the new files instead of cached ones.

---

## 📁 Project structure

```text
Learn_Rust/
├── index.html            # App shell: layout, all CSS, boot script, i18n helpers,
│                         # syntax highlighter, animation engine, script loader
├── app.js                # Router, sidebar, chapter renderer, code blocks,
│                         # quizzes, progress, practice editors
├── pg.js                 # Code editor component, the Playground page,
│                         # and the play.rust-lang.org client
├── labs.js               # Interactive labs and the home-page hero animation
│
├── ch/                   # Chapter content in Bangla   (c0.js … c9.js = Parts 0–9)
├── ch_en/                # Chapter content in English  (same ids and structure)
│
├── ex/                   # Example code with Bangla comments
│   ├── *.rs              #   127 Rust programs (compiled with rustc, edition 2024)
│   ├── *.txt             #   13 config and terminal snippets (Cargo.toml, curl, …)
│   ├── out.json          #   Real program output for each example
│   └── bundle.js         #   Generated: all of the above in one script
├── ex_en/                # The same examples with English comments
│   └── bundle.js         #   Generated
│
├── tools/
│   └── build_bundle.py   # Regenerates ex/bundle.js and ex_en/bundle.js
│
├── docs/screenshots/     # Images used in this README
└── README.md
```

---

## 🏗 Architecture

### Design principles
- **Zero dependencies, zero build.** Plain JavaScript (ES2020+), CSS and HTML: no framework, no bundler, no `package.json`. It can be hosted anywhere and keeps working without maintenance.
- **Content as data.** Chapters are plain JavaScript objects kept apart from the rendering code, so writers can add content without touching the engine.
- **Load only what is needed.** Each visit loads one language's chapters and examples.

### How a page is built

```text
index.html
  ├─ boot script ── reads language and theme from localStorage, defines L(bn, en)
  ├─ CSS (light-dark() colour tokens, responsive layout)
  ├─ hl()            syntax highlighter for Rust, TOML and shell
  ├─ scene engine    B() boxes, T() text, A() arrows, F() frames
  └─ loader (in order)
        labs.js ─► ch/ or ch_en/ c0…c9.js ─► ex/ or ex_en/ bundle.js ─► pg.js ─► app.js

app.js
  ├─ hash router     #home · #playground · #<chapter-id>
  ├─ sidebar         parts, search, level filters, progress
  ├─ render(ch)      story → goals → blocks → practice → quiz
  └─ hydrate()       mounts code blocks, animations, labs and practice editors
```

### Chapter data model

Every chapter is pushed into a global `CH` array:

```js
CH.push({
  id: 'borrowing',              // URL: index.html#borrowing
  p: 2,                         // part number (0–9)
  t: 'Borrowing and references: &T and &mut T',   // title
  en: 'References & Borrowing', // English badge (shown in Bangla mode only)
  lv: 1,                        // level: 1 beginner, 2 intermediate, 3 advanced
  min: 30,                      // estimated minutes
  kid: '<p>…</p>',              // "Rusty's simple story"
  goals: ['…', '…'],            // "In this chapter you will learn"
  b: [ /* content blocks, see below */ ],
  prac: { q: '<p>…</p>', hint: '…', sol: 'borrow_prac.rs' },
  quiz: [{ q: '…', o: ['A', 'B', 'C'], a: 1, e: 'Explanation' }]
});
```

**Content block types** (`b: [...]`):

| Block | Renders |
|---|---|
| `{h2: '…'}`, `{h3: '…'}` | Headings |
| `{p: '…'}`, `{ul: [...]}`, `{ol: [...]}` | Paragraphs and lists |
| `{tip: '…', tt: 'title'}`, `{warn: '…'}` | Tip and warning boxes |
| `{deep: '…'}` | Collapsible "going deeper" box |
| `{code: 'file.rs', t: 'title', norun: true}` | Code block from `ex/`, with its real output |
| `{term: '…'}` | Terminal output |
| `{table: [[header…], [row…]]}` | Table |
| `{cmp: [[title, html], …]}` | Side-by-side comparison cards |
| `{tabs: [[label, [blocks…]], …]}` | Tabs (for example Windows / macOS / Linux) |
| `{scene: {t, w, h, code, frames}}` | Step-by-step animation |
| `{lab: 'name'}` | Interactive lab from `labs.js` |

### Animation (scene) engine

Animations are declarative SVG timelines. Each frame lists which items are visible and where, and the engine moves items smoothly between frames, so authors never write animation code.

```js
{scene: {t: 'Move: s1 → s2', w: 600, h: 230,
  code: `let s1 = String::from("hi");\nlet s2 = s1;`,
  frames: [
    F(0, 'Caption for frame 1 (code line 0 is highlighted)', [
      B('s1', 20, 80, 160, 56, 's1', 'r', 'ptr · len · cap'),   // box
      B('h', 380, 80, 160, 50, 'h i', 's'),                     // box
      A('p', 180, 108, 380, 105, 's')                           // arrow
    ]),
    F(1, 'Caption for frame 2', [ /* … */ ])
  ]}}
```

| Helper | Signature | Draws |
|---|---|---|
| `B` | `B(key, x, y, w, h, text, colour, sub?, opacity?)` | A labelled box |
| `T` | `T(key, x, y, text, colour, size?, anchor?)` | Text |
| `A` | `A(key, x1, y1, x2, y2, colour)` | An arrow |
| `F` | `F(codeLine or [lines], captionHtml, items)` | One frame |

Colours: `r` rust, `s` sky, `g` green, `y` yellow, `x` error, `m` muted, `i` ink. Items keep their position between frames by `key`, which is what makes them glide.

### Internationalisation (i18n)

- `L(bn, en)` returns the string for the current language and is used for all text in the JavaScript.
- Static HTML uses `data-i18n="বাংলা|English"`, plus `data-i18n-aria` and `data-i18n-ph` for accessible labels and placeholders.
- Chapter content lives in parallel files, `ch/` (Bangla) and `ch_en/` (English), with identical ids, block order, quiz answers and file references.
- Example code lives in parallel folders, `ex/` (Bangla comments) and `ex_en/` (English comments). The code and string literals are identical in both.
- Switching language saves the choice and reloads the page, so only one language is ever loaded. `<html lang>` is set to `bn` or `en`.

### Code examples and bundles

`ex/*.rs` and `ex_en/*.rs` are the source of truth. Browsers block `fetch()` on pages opened from disk (`file://`), so all examples and outputs are also packed into `ex/bundle.js` and `ex_en/bundle.js` (about 200 KB each), which load as normal scripts. If a bundle is missing, the app falls back to `fetch()`.

### Cache busting

All local scripts are loaded with `?v=SITE_V`. Change `window.SITE_V` in `index.html` on every release so browsers fetch the new files.

---

## ✍️ Content authoring guide

### Add or edit a code example
1. Write the program in **both** `ex/<name>.rs` (Bangla comments) and `ex_en/<name>.rs` (English comments). Keep the code and string literals identical.
2. Compile and run it with edition 2024, and put the real output in `ex/out.json` under the file name:
   ```bash
   rustc --edition 2024 ex_en/<name>.rs -o /tmp/prog && /tmp/prog
   ```
   Examples that use crates need a small Cargo project instead.
3. Regenerate the bundles:
   ```bash
   python3 tools/build_bundle.py
   ```
4. Use it in a chapter: `{code: '<name>.rs', t: 'Title'}`. Add `norun: true` for programs that read keyboard input, start a server, or shouldn't show output.
5. Change `SITE_V` in `index.html`.

### Add a chapter
1. Add a `CH.push({...})` object to the right part file in **both** `ch/cN.js` and `ch_en/cN.js`, with the same `id` and the same block structure.
2. Chapters appear in the order they are pushed. Part titles come from the `PARTS` arrays in `index.html`.
3. Change `SITE_V`.

### Add an interactive lab
Define `LABS.<name> = el => { … }` in `labs.js` (use `L()` for all text), then use it with `{lab: '<name>'}`.

### Content style rules
- Code, identifiers and string literals are in **English**. Comments and explanations follow the page language.
- Any compiler output shown must come from a real run.
- Keep stories short and concrete, and put compiler internals in `deep` boxes.

---

## 🦀 Rust Playground integration

Code runs on the **official Rust Playground** backend (`https://play.rust-lang.org`), the same service behind the play.rust-lang.org website.

| Endpoint | Used for |
|---|---|
| `POST /execute` | Compile and run: stable channel, edition 2024, Debug or Release. Test-only code runs as `cargo test` automatically. |
| `POST /format` | The Format button (`rustfmt`) |

**What learners should know:**
- **Running code needs an internet connection.** Everything else works offline.
- The **top 100 crates** on crates.io (rand, serde, tokio, regex, …) can be used with a plain `use`.
- **Keyboard input (stdin) isn't supported,** so programs like the guessing game must be run locally with `cargo run`.
- Long-running programs (servers, endless loops) are stopped by the Playground's time limit.
- The Playground is a free community service. Please don't send automated or bulk requests to it through this site.

---

## ⌨️ Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl` + `Enter` | Run the code (playground, edit mode, practice editor) |
| `Tab` / `Shift` + `Tab` | Indent / outdent |
| `Ctrl` + `/` | Comment or uncomment lines |
| `Esc`, then `Tab` | Leave the editor using the keyboard |

---

## ♿ Browser support and accessibility

- **Browsers:** current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. The theme uses the CSS `light-dark()` function.
- **Reduced motion:** the `prefers-reduced-motion` setting is respected, which turns off animations and typing effects.
- **Keyboard:** the sidebar, tabs, quizzes, labs, animation controls and editors can all be used with the keyboard.
- **Screen readers:** controls have accessible labels, and changing results (lab output, quiz score) use `aria-live` regions.
- **Language:** `<html lang>` switches between `bn` and `en`, so screen readers pick the right voice.
- **Fonts:** [Hind Siliguri](https://fonts.google.com/specimen/Hind+Siliguri) and [Anek Bangla](https://fonts.google.com/specimen/Anek+Bangla) for Bangla, and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) for code, with system fonts as a fallback when offline.

---

## 🔒 Privacy and data storage

- **No accounts, analytics, cookies or trackers.**
- Settings and progress are stored only in the browser's `localStorage`:

| Key | Stores |
|---|---|
| `rust-bn-lang` | The selected language (`bn` or `en`) |
| `rust-bn-theme` | The selected theme |
| `rust-bn-site-done` | Completed chapters |
| `rust-bn-pg-draft-<lang>` | The playground draft |
| `rust-bn-prac-<chapter>-<lang>` | Practice-editor answers |

- Code is sent to `play.rust-lang.org` **only when the learner presses Run or Format**.
- Fonts are loaded from Google Fonts.

---

## ✅ Quality assurance

Checks run for this release:

- **All 127 Rust examples compiled and ran** with `rustc 1.97.0` (edition 2024), including the crate-based ones (tokio, serde, clap, rayon, axum, thiserror, anyhow), built with Cargo. Test-only examples ran with `cargo test`.
- **The English-comment edition** (`ex_en/`) was compile-checked.
- **Automated browser tests (Playwright, headless Chromium):**
  - all 50 chapters rendered in both languages and both themes, at 1280 px and 400 px wide, with no JavaScript errors, no sideways scrolling and no empty code blocks;
  - English mode checked page by page for leftover Bangla text (the only Bangla left is in Unicode lessons that deliberately use Bangla letters to show multi-byte characters);
  - Bangla mode checked for Bangla inside code outside comments;
  - the playground, in-place editing and practice editors tested against a simulated Playground server (running, compile errors, jumping to an error line, saving, reset);
  - the site opened both from `file://` and from a web server.

---

## 🛠 Troubleshooting

| Problem | Fix |
|---|---|
| Old text or buttons after an update | Reload with `Ctrl` + `Shift` + `R` (`Cmd` + `Shift` + `R` on macOS). If you host the site, change `SITE_V`. |
| "Could not reach the Rust Playground server" | Check your internet connection, VPN or firewall. Reading still works offline. |
| Mixed Bangla and English text | Turn off the browser's own "Translate this page" feature for this site; the site has its own language switch. |
| A program that reads keyboard input doesn't work | The Playground doesn't support stdin. Run it locally with `cargo run`. |
| Animations don't move on their own | Your system has "reduce motion" turned on. Use the step buttons instead. |

---

## 🧭 Roadmap

Ideas for future versions (contributions welcome):

- [ ] A downloadable PDF / EPUB edition
- [ ] Certificates and progress export
- [ ] More projects: a CLI `grep`, a WebAssembly game, an embedded example
- [ ] An optional self-hosted Playground backend
- [ ] CI that compiles every example on each pull request
- [ ] More languages, using the same `ch_xx/` and `ex_xx/` structure

---

## 🤝 Contributing

Contributions of every size are welcome: typo fixes, clearer explanations, new examples, new animations or translations.

1. Fork the repository and create a branch, for example `git checkout -b improve-borrowing-chapter`.
2. Make your change following the [authoring guide](#-content-authoring-guide):
   - update **both** languages (`ch/` and `ch_en/`, `ex/` and `ex_en/`);
   - compile every new or changed example and use its real output;
   - run `python3 tools/build_bundle.py` and change `SITE_V`.
3. Test locally (`python3 -m http.server`) in both languages, both themes and at phone width.
4. Commit with a clear message, such as `content: add Weak<T> example to rc chapter`, and open a pull request that explains what changed and why.

Found a mistake but have no time to fix it? [Open an issue](https://github.com/im-ajax/Learn_Rust/issues) with the chapter name and what looks wrong.

---

## 📄 License

No license has been chosen yet, so by default the author reserves all rights. To let others reuse and contribute to this course, add a `LICENSE` file. A common choice for educational projects is **MIT** or **Apache-2.0** for the code and **CC BY-SA 4.0** for the written content.

---

## 🙏 Acknowledgements

- [The Rust Programming Language](https://doc.rust-lang.org/book/) ("The Book"), [Rust by Example](https://doc.rust-lang.org/rust-by-example/) and [The Rustonomicon](https://doc.rust-lang.org/nomicon/), which shaped the scope of the curriculum.
- The [Rust Playground](https://github.com/rust-lang/rust-playground) team, whose free service runs every example on this site.
- Mara Bos's [Rust Atomics and Locks](https://marabos.nl/atomics/) for the concurrency deep dives.
- The Rust community and the authors of the crates used in the projects: tokio, serde, clap, rayon, axum, thiserror, anyhow and unicode-segmentation.

<div align="center">

**If this course helped you, please ⭐ star the repository and share it with someone learning Rust.**

Made with 🦀 for Bangla- and English-speaking learners.

</div>

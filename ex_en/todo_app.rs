use anyhow::{Context, Result};
use clap::{Parser, Subcommand};

// ---------- module 1: data ----------
mod task {
    use serde::{Deserialize, Serialize};

    #[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize, Deserialize, clap::ValueEnum)]
    #[serde(rename_all = "lowercase")]
    pub enum Priority {
        High,
        Medium,
        Low,
    }

    #[derive(Debug, Clone, Serialize, Deserialize)]
    pub struct Task {
        pub id: u32,
        pub text: String,
        pub priority: Priority,
        pub done: bool,
    }
}

// ---------- module 2: logic (knows nothing about I/O) ----------
mod list {
    use crate::task::{Priority, Task};
    use serde::{Deserialize, Serialize};
    use thiserror::Error;

    #[derive(Debug, Error, PartialEq)]
    pub enum TodoError {
        #[error("task #{0} not found")]
        NotFound(u32),
        #[error("cannot add an empty task")]
        Empty,
    }

    #[derive(Debug, Default, Serialize, Deserialize)]
    pub struct TodoList {
        next_id: u32,
        tasks: Vec<Task>,
    }

    impl TodoList {
        pub fn add(&mut self, text: &str, priority: Priority) -> Result<&Task, TodoError> {
            let text = text.trim();
            if text.is_empty() {
                return Err(TodoError::Empty);
            }
            self.next_id += 1;
            self.tasks.push(Task { id: self.next_id, text: text.to_string(), priority, done: false });
            Ok(self.tasks.last().unwrap())
        }

        fn find_mut(&mut self, id: u32) -> Result<&mut Task, TodoError> {
            self.tasks.iter_mut().find(|t| t.id == id).ok_or(TodoError::NotFound(id))
        }

        pub fn complete(&mut self, id: u32) -> Result<&Task, TodoError> {
            let t = self.find_mut(id)?;
            t.done = true;
            Ok(t)
        }

        pub fn remove(&mut self, id: u32) -> Result<Task, TodoError> {
            let pos = self.tasks.iter().position(|t| t.id == id).ok_or(TodoError::NotFound(id))?;
            Ok(self.tasks.remove(pos))
        }

        /// unfinished first, then by priority, then by id
        pub fn sorted(&self, show_done: bool) -> Vec<&Task> {
            let mut v: Vec<&Task> = self.tasks.iter().filter(|t| show_done || !t.done).collect();
            v.sort_by_key(|t| (t.done, t.priority, t.id));
            v
        }

        pub fn clear_done(&mut self) -> usize {
            let before = self.tasks.len();
            self.tasks.retain(|t| !t.done);
            before - self.tasks.len()
        }
    }
}

// ---------- module 3: storage ----------
mod store {
    use crate::list::TodoList;
    use anyhow::{Context, Result};
    use std::path::Path;

    pub fn load(path: &Path) -> Result<TodoList> {
        if !path.exists() {
            return Ok(TodoList::default());
        }
        let text = std::fs::read_to_string(path).with_context(|| format!("could not read {}", path.display()))?;
        serde_json::from_str(&text).with_context(|| format!("the JSON in {} is broken", path.display()))
    }

    pub fn save(path: &Path, list: &TodoList) -> Result<()> {
        let json = serde_json::to_string_pretty(list)?;
        std::fs::write(path, json).with_context(|| format!("could not write {}", path.display()))
    }
}

// ---------- module 4: CLI ----------
use task::Priority;

#[derive(Parser, Debug)]
#[command(name = "todo", version, about = "a tiny todo app written in Rust")]
struct Cli {
    /// the task file
    #[arg(long, default_value = "/tmp/todo_demo.json")]
    file: std::path::PathBuf,
    #[command(subcommand)]
    cmd: Command,
}

#[derive(Subcommand, Debug)]
enum Command {
    /// add a new task
    Add {
        text: String,
        #[arg(short, long, value_enum, default_value_t = Priority::Medium)]
        priority: Priority,
    },
    /// show the list
    List {
        /// also show finished tasks
        #[arg(short, long)]
        all: bool,
    },
    /// mark a task done
    Done { id: u32 },
    /// remove a task
    Remove { id: u32 },
    /// remove every finished task
    Clear,
}

fn run(cli: Cli) -> Result<()> {
    let mut list = store::load(&cli.file)?;
    match cli.cmd {
        Command::Add { text, priority } => {
            let t = list.add(&text, priority)?;
            println!("✓ added #{}: {}", t.id, t.text);
        }
        Command::List { all } => {
            let tasks = list.sorted(all);
            if tasks.is_empty() {
                println!("🎉 nothing left to do!");
            }
            for t in tasks {
                let mark = if t.done { "✔" } else { "☐" };
                let pr = match t.priority {
                    Priority::High => "high",
                    Priority::Medium => "medium",
                    Priority::Low => "low",
                };
                println!("{} #{:<2} [{}] {}", mark, t.id, pr, t.text);
            }
        }
        Command::Done { id } => println!("✔ done: {}", list.complete(id)?.text),
        Command::Remove { id } => println!("🗑 removed: {}", list.remove(id)?.text),
        Command::Clear => println!("removed {} finished tasks", list.clear_done()),
    }
    store::save(&cli.file, &list)?;
    Ok(())
}

fn main() -> Result<()> {
    let _ = std::fs::remove_file("/tmp/todo_demo.json"); // a clean start for the demo

    // in a real app just: run(Cli::parse())
    // here we run a few commands in a row, as if typed in a terminal:
    let demo = [
        "todo add buy_milk --priority low",
        "todo add learn_Rust -p high",
        "todo add homework",
        "todo list",
        "todo done 2",
        "todo done 9",
        "todo add ___",
        "todo list --all",
        "todo clear",
        "todo list",
        "todo fly",
    ];
    for line in demo {
        println!("\n$ {}", line.replace("___", "\"   \"").replace('_', " "));
        let args: Vec<String> = line.split(' ').map(|s| s.replace('_', " ").trim().to_string()).collect();
        match Cli::try_parse_from(&args) {
            Ok(cli) => {
                if let Err(e) = run(cli) {
                    println!("error: {:#}", e); // {:#} shows the whole context chain
                }
            }
            Err(e) => println!("{}", e.to_string().lines().next().unwrap_or("")),
        }
    }

    let saved = std::fs::read_to_string("/tmp/todo_demo.json").context("file missing")?;
    println!("\n--- todos.json ---\n{}", saved);
    Ok(())
}

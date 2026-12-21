#[derive(Debug, Clone, Copy, PartialEq)]
enum Priority {
    High,
    Medium,
    Low,
}

struct Task {
    priority: Priority,
    done: bool,
}

#[derive(Debug, PartialEq)]
struct Stats {
    total: usize,
    done: usize,
    left: usize,
    by_priority: [usize; 3], // remaining tasks: high, medium, low
}

struct TodoList {
    tasks: Vec<Task>,
}

impl TodoList {
    fn stats(&self) -> Stats {
        let done = self.tasks.iter().filter(|t| t.done).count();
        let mut by = [0; 3];
        for t in self.tasks.iter().filter(|t| !t.done) {
            by[t.priority as usize] += 1;
        }
        Stats { total: self.tasks.len(), done, left: self.tasks.len() - done, by_priority: by }
    }
}

fn main() {
    let l = TodoList {
        tasks: vec![
            Task { priority: Priority::High, done: false },
            Task { priority: Priority::Low, done: true },
            Task { priority: Priority::High, done: false },
            Task { priority: Priority::Medium, done: false },
        ],
    };
    let s = l.stats();
    println!("total {}, done {}, left {}", s.total, s.done, s.left);
    println!("left: high {}, medium {}, low {}", s.by_priority[0], s.by_priority[1], s.by_priority[2]);
    assert_eq!(s, Stats { total: 4, done: 1, left: 3, by_priority: [2, 1, 0] });
    println!("test passed ✓");
}

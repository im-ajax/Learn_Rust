// TodoList-এর লজিক আলাদা করা (serde বাদ দিয়ে), যাতে শুধু লজিকের টেস্ট দেখা যায়
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub enum Priority {
    High,
    Medium,
    Low,
}

#[derive(Debug, PartialEq)]
pub enum TodoError {
    NotFound(u32),
    Empty,
}

pub struct Task {
    pub id: u32,
    pub text: String,
    pub priority: Priority,
    pub done: bool,
}

#[derive(Default)]
pub struct TodoList {
    next_id: u32,
    tasks: Vec<Task>,
}

impl TodoList {
    pub fn add(&mut self, text: &str, priority: Priority) -> Result<u32, TodoError> {
        let text = text.trim();
        if text.is_empty() {
            return Err(TodoError::Empty);
        }
        self.next_id += 1;
        self.tasks.push(Task { id: self.next_id, text: text.into(), priority, done: false });
        Ok(self.next_id)
    }
    pub fn complete(&mut self, id: u32) -> Result<(), TodoError> {
        let t = self.tasks.iter_mut().find(|t| t.id == id).ok_or(TodoError::NotFound(id))?;
        t.done = true;
        Ok(())
    }
    pub fn sorted(&self, show_done: bool) -> Vec<&Task> {
        let mut v: Vec<&Task> = self.tasks.iter().filter(|t| show_done || !t.done).collect();
        v.sort_by_key(|t| (t.done, t.priority, t.id));
        v
    }
    pub fn clear_done(&mut self) -> usize {
        let n = self.tasks.len();
        self.tasks.retain(|t| !t.done);
        n - self.tasks.len()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn sample() -> TodoList {
        let mut l = TodoList::default();
        l.add("milk", Priority::Low).unwrap();
        l.add("Rust", Priority::High).unwrap();
        l.add("play", Priority::Medium).unwrap();
        l
    }

    #[test]
    fn ids_increase() {
        let mut l = TodoList::default();
        assert_eq!(l.add("k", Priority::Low), Ok(1));
        assert_eq!(l.add("kh", Priority::Low), Ok(2));
    }

    #[test]
    fn empty_text_rejected() {
        let mut l = TodoList::default();
        assert_eq!(l.add("   ", Priority::High), Err(TodoError::Empty));
    }

    #[test]
    fn sorted_by_priority() {
        let l = sample();
        let names: Vec<&str> = l.sorted(false).iter().map(|t| t.text.as_str()).collect();
        assert_eq!(names, ["Rust", "play", "milk"]);
    }

    #[test]
    fn done_tasks_hidden_then_cleared() {
        let mut l = sample();
        l.complete(2).unwrap();
        assert_eq!(l.sorted(false).len(), 2);
        assert_eq!(l.sorted(true).len(), 3);
        assert_eq!(l.clear_done(), 1);
        assert_eq!(l.sorted(true).len(), 2);
    }

    #[test]
    fn unknown_id_is_error() {
        let mut l = sample();
        assert_eq!(l.complete(99), Err(TodoError::NotFound(99)));
    }
}

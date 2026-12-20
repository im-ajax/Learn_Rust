#[derive(Debug)]
struct Stack<T> {
    items: Vec<T>,
}

impl<T> Stack<T> {
    fn new() -> Self {
        Stack { items: Vec::new() }
    }
    fn push(&mut self, x: T) {
        self.items.push(x);
    }
    fn pop(&mut self) -> Option<T> {
        self.items.pop()
    }
    fn peek(&self) -> Option<&T> {
        self.items.last()
    }
    fn len(&self) -> usize {
        self.items.len()
    }
    fn is_empty(&self) -> bool {
        self.items.is_empty()
    }
}

fn main() {
    let mut nums = Stack::new();
    nums.push(1);
    nums.push(2);
    nums.push(3);
    println!("উপরে {:?}, মোট {}", nums.peek(), nums.len());
    while let Some(x) = nums.pop() {
        print!("{} ", x);
    }
    println!("| খালি? {}", nums.is_empty());

    let mut words: Stack<String> = Stack::new();
    words.push(String::from("প্রথম"));
    words.push(String::from("দ্বিতীয়"));
    if let Some(w) = words.pop() {
        println!("তোলা হলো: {}", w);
    }
    println!("বাকি {}", words.len());
}

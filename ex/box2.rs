use std::ops::{Deref, DerefMut};

// নিজের স্মার্ট পয়েন্টার
struct MyBox<T>(T);

impl<T> MyBox<T> {
    fn new(x: T) -> MyBox<T> {
        MyBox(x)
    }
}

impl<T> Deref for MyBox<T> {
    type Target = T;
    fn deref(&self) -> &T {
        &self.0
    }
}

impl<T> DerefMut for MyBox<T> {
    fn deref_mut(&mut self) -> &mut T {
        &mut self.0
    }
}

fn hello(name: &str) {
    println!("হ্যালো, {}!", name);
}

// Drop: পরিষ্কারের কোড
struct Guard(&'static str);
impl Drop for Guard {
    fn drop(&mut self) {
        println!("  🧹 পরিষ্কার: {}", self.0);
    }
}

struct Room {
    _a: Guard,
    _b: Guard,
}

fn main() {
    let x = 5;
    let y = MyBox::new(x);
    assert_eq!(5, *y); // *y আসলে *(y.deref())
    println!("*y = {}", *y);

    // deref coercion: &MyBox<String> → &String → &str
    let m = MyBox::new(String::from("রাস্ট"));
    hello(&m);
    hello(&(*m)[..]); // coercion না থাকলে এভাবে লিখতে হত
    println!("দৈর্ঘ্য {}", m.len()); // মেথড কলেও auto-deref

    let mut v = MyBox::new(vec![1, 2]);
    v.push(3); // DerefMut
    println!("{:?}", *v);

    let boxed: Box<String> = Box::new(String::from("বাক্সবন্দি"));
    hello(&boxed); // &Box<String> → &String → &str
    let inner: String = *boxed; // Box থেকে move করে বের করা
    println!("{}", inner);

    println!("Drop ক্রম:");
    let _first = Guard("প্রথম");
    let _second = Guard("দ্বিতীয়");
    {
        let _room = Room { _a: Guard("ঘরের a"), _b: Guard("ঘরের b") };
        println!("  ঘর থেকে বের হচ্ছি (ফিল্ড: লেখার ক্রমে)");
    }
    let early = Guard("আগেই");
    drop(early);
    println!("  main শেষ (ভ্যারিয়েবল: উল্টো ক্রমে)");
}

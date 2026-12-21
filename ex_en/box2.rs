use std::ops::{Deref, DerefMut};

// our own smart pointer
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
    println!("hello, {}!", name);
}

// Drop: cleanup code
struct Guard(&'static str);
impl Drop for Guard {
    fn drop(&mut self) {
        println!("  🧹 cleanup: {}", self.0);
    }
}

struct Room {
    _a: Guard,
    _b: Guard,
}

fn main() {
    let x = 5;
    let y = MyBox::new(x);
    assert_eq!(5, *y); // *y is really *(y.deref())
    println!("*y = {}", *y);

    // deref coercion: &MyBox<String> → &String → &str
    let m = MyBox::new(String::from("Rust"));
    hello(&m);
    hello(&(*m)[..]); // without coercion you would have to write this
    println!("length {}", m.len()); // auto-deref in method calls too

    let mut v = MyBox::new(vec![1, 2]);
    v.push(3); // DerefMut
    println!("{:?}", *v);

    let boxed: Box<String> = Box::new(String::from("boxed"));
    hello(&boxed); // &Box<String> → &String → &str
    let inner: String = *boxed; // move the value out of the Box
    println!("{}", inner);

    println!("Drop order:");
    let _first = Guard("first");
    let _second = Guard("second");
    {
        let _room = Room { _a: Guard("room's a"), _b: Guard("room's b") };
        println!("  leaving the room (fields: declaration order)");
    }
    let early = Guard("early");
    drop(early);
    println!("  main ends (variables: reverse order)");
}

use std::fmt;

// 1. Newtype: a foreign trait on a foreign type (gets past the orphan rule)
struct Wrapper(Vec<String>);
impl fmt::Display for Wrapper {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "[{}]", self.0.join(", "))
    }
}

// 2. Newtype: type safety, so UserId and OrderId never mix
#[derive(Debug, Clone, Copy, PartialEq)]
struct UserId(u64);
#[derive(Debug, Clone, Copy, PartialEq)]
struct OrderId(u64);

fn find_user(id: UserId) -> String {
    format!("user #{}", id.0)
}

// 3. Extension trait: new methods on std types
trait WordCount {
    fn word_count(&self) -> usize;
    fn is_shouting(&self) -> bool;
}
impl WordCount for str {
    fn word_count(&self) -> usize {
        self.split_whitespace().count()
    }
    fn is_shouting(&self) -> bool {
        self.chars().any(|c| c.is_alphabetic()) && self.to_uppercase() == self
    }
}

// 4. Sealed trait: other crates can't implement it
mod shapes {
    mod private {
        pub trait Sealed {}
    }
    pub trait Shape: private::Sealed {
        fn sides(&self) -> u32;
    }
    pub struct Tri;
    pub struct Sq;
    impl private::Sealed for Tri {}
    impl private::Sealed for Sq {}
    impl Shape for Tri { fn sides(&self) -> u32 { 3 } }
    impl Shape for Sq { fn sides(&self) -> u32 { 4 } }
}
use shapes::Shape;

// 5. Associated const
trait Animal {
    const LEGS: u32;
    fn name(&self) -> &'static str;
}
struct Bird;
struct Cat;
impl Animal for Bird { const LEGS: u32 = 2; fn name(&self) -> &'static str { "bird" } }
impl Animal for Cat { const LEGS: u32 = 4; fn name(&self) -> &'static str { "cat" } }

fn legs<A: Animal>(a: &A) -> String {
    format!("a {} has {} legs", a.name(), A::LEGS)
}

fn main() {
    println!("{}", Wrapper(vec![String::from("mango"), String::from("berry")]));

    let u = UserId(7);
    let _o = OrderId(7);
    println!("{}", find_user(u));
    // find_user(_o); // error: expected `UserId`, found `OrderId`: same number, different meaning!

    println!("{} words, shouting? {} {}", "I learn Rust".word_count(), "HELLO RUST".is_shouting(), "Hello".is_shouting());

    println!("triangle {}, square {}", shapes::Tri.sides(), shapes::Sq.sides());

    println!("{} | {}", legs(&Bird), legs(&Cat));
}

// Cons list: প্রতিটি নোডে একটি মান আর বাকি লিস্ট
#[derive(Debug)]
enum List {
    Cons(i32, Box<List>),
    Nil,
}

use List::{Cons, Nil};

impl List {
    fn sum(&self) -> i32 {
        match self {
            Cons(v, rest) => v + rest.sum(),
            Nil => 0,
        }
    }
}

// বাইনারি ট্রি দিয়ে গাণিতিক রাশি: (2 + 3) * 4
enum Expr {
    Num(f64),
    Add(Box<Expr>, Box<Expr>),
    Mul(Box<Expr>, Box<Expr>),
    Neg(Box<Expr>),
}

fn eval(e: &Expr) -> f64 {
    match e {
        Expr::Num(n) => *n,
        Expr::Add(a, b) => eval(a) + eval(b),
        Expr::Mul(a, b) => eval(a) * eval(b),
        Expr::Neg(a) => -eval(a),
    }
}

fn show(e: &Expr) -> String {
    match e {
        Expr::Num(n) => n.to_string(),
        Expr::Add(a, b) => format!("({} + {})", show(a), show(b)),
        Expr::Mul(a, b) => format!("{} * {}", show(a), show(b)),
        Expr::Neg(a) => format!("-{}", show(a)),
    }
}

fn main() {
    let list = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));
    println!("{:?}", list);
    println!("sum {}", list.sum());

    use Expr::*;
    let e = Mul(Box::new(Add(Box::new(Num(2.0)), Box::new(Num(3.0)))), Box::new(Neg(Box::new(Num(4.0)))));
    println!("{} = {}", show(&e), eval(&e));

    // বড় ডেটা Box-এ: move হলে শুধু ৮ বাইট সরে
    let big = Box::new([0u8; 1_000_000]);
    let moved = big; // ১০ লাখ বাইট কপি হয় না
    println!("{} bytes on the heap, the Box on the stack is only {} bytes", moved.len(), std::mem::size_of_val(&moved));
}

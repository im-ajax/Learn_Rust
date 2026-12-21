use std::rc::Rc;

#[derive(Debug)]
#[allow(dead_code)] // ফিল্ড শুধু Debug প্রিন্টে পড়া হয়
enum List {
    Cons(i32, Rc<List>),
    Nil,
}
use List::{Cons, Nil};

fn main() {
    let tv = Rc::new(String::from("TV"));
    println!("start: count = {}", Rc::strong_count(&tv));
    let b = Rc::clone(&tv); // tv.clone() লিখলেও একই, কিন্তু Rc::clone স্পষ্ট বোঝায় যে গভীর কপি নয়
    println!("b arrived: count = {}", Rc::strong_count(&tv));
    {
        let _c = Rc::clone(&tv);
        println!("c arrived: count = {}", Rc::strong_count(&tv));
    }
    println!("c left: count = {}", Rc::strong_count(&tv));
    println!("same address? {}", Rc::ptr_eq(&tv, &b));
    drop(tv);
    println!("tv left, b still watching: {} (count {})", b, Rc::strong_count(&b));

    // শেয়ার করা লেজ: b আর c দুজনেই a-কে নির্দেশ করে
    //   b: 3 → a
    //   c: 4 → a     a: 5 → 10 → Nil
    let a = Rc::new(Cons(5, Rc::new(Cons(10, Rc::new(Nil)))));
    let b = Cons(3, Rc::clone(&a));
    let c = Cons(4, Rc::clone(&a));
    println!("a has {} owners", Rc::strong_count(&a));
    println!("{:?}\n{:?}", b, c);

    // try_unwrap: শেষ মালিক হলে মান ফেরত পাওয়া
    let solo = Rc::new(vec![1, 2, 3]);
    let v: Vec<i32> = Rc::try_unwrap(solo).unwrap();
    println!("{:?}", v);
}

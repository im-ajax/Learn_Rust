#![allow(dead_code, unused_variables)]
use std::collections::HashMap;

// ---- টাইপ ও ভ্যারিয়েবল ----
const MAX: u32 = 100;
#[derive(Debug, Clone, PartialEq)]
struct Point { x: f64, y: f64 }                 // struct
struct Meters(f64);                             // tuple struct / newtype
enum Shape { Circle(f64), Rect { w: f64, h: f64 } } // enum

// ---- trait ও impl ----
trait Area { fn area(&self) -> f64; }
impl Area for Shape {
    fn area(&self) -> f64 {
        match self {                            // match অবশ্যই সব ধরবে
            Shape::Circle(r) => 3.14 * r * r,
            Shape::Rect { w, h } => w * h,
        }
    }
}
impl Point {
    fn new(x: f64, y: f64) -> Self { Point { x, y } }   // associated fn
    fn dist(&self) -> f64 { (self.x * self.x + self.y * self.y).sqrt() } // method
}

// ---- জেনেরিক, lifetime, closure ----
fn largest<T: PartialOrd + Copy>(v: &[T]) -> T { let mut m = v[0]; for &x in v { if x > m { m = x } } m }
fn longer<'a>(a: &'a str, b: &'a str) -> &'a str { if a.len() >= b.len() { a } else { b } }
fn apply<F: Fn(i32) -> i32>(f: F, x: i32) -> i32 { f(x) }

// ---- এরর ----
fn half(s: &str) -> Result<i32, std::num::ParseIntError> {
    let n: i32 = s.parse()?;                    // ? = এরর হলে ফেরত দাও
    Ok(n / 2)
}

fn main() {
    let x = 5;                                  // অপরিবর্তনীয়
    let mut y = 10;                             // পরিবর্তনীয়
    y += x;
    let x = x * 2;                              // shadowing
    let t: (i32, &str) = (1, "one");            // tuple
    let a = [1, 2, 3];                          // array
    let s: &str = "slice";                     // &str
    let mut owned = String::from("ownership");    // String
    owned.push('!');
    let r = &owned;                             // ধার (পড়া)
    let len = r.len();

    // নিয়ন্ত্রণ
    let kind = if y > 10 { "big" } else { "small" };
    for i in 0..3 { }                           // 0, 1, 2
    let mut n = 0;
    while n < 3 { n += 1; }
    let v = loop { break 42; };                 // loop থেকে মান

    // Option / Result
    let maybe: Option<i32> = a.iter().copied().find(|&v| v > 1);
    if let Some(v) = maybe { }
    let val = maybe.unwrap_or(0);
    let Some(first) = a.first() else { return }; // let-else

    // কালেকশন
    let mut vec = vec![3, 1, 2];
    vec.sort();
    let mut map = HashMap::new();
    map.insert("k", 1);
    *map.entry("k").or_insert(0) += 1;

    // iterator
    let even_sq: Vec<i32> = vec.iter().filter(|&&n| n % 2 == 0).map(|n| n * n).collect();
    let total: i32 = vec.iter().sum();

    // closure
    let add = |a: i32, b: i32| a + b;

    println!(
        "{} {} {} {:?} {} {} {} {} {} {:?} {} {}",
        kind, v, val, even_sq, total, add(2, 3), largest(&[1.5, 9.2, 3.0]),
        longer("mango", "jackfruit"), apply(|z| z * 10, 4), half("84"),
        Shape::Rect { w: 2.0, h: 3.0 }.area(), Point::new(3.0, 4.0).dist()
    );
}

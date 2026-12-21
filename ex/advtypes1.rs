use std::fmt::Display;

// type alias: লম্বা টাইপের ছোট নাম (নতুন টাইপ নয়!)
type Kilometers = i32;
type Thunk = Box<dyn Fn() -> String + Send + 'static>;
type Res<T> = Result<T, String>;

fn make() -> Thunk {
    Box::new(|| String::from("thunk ran"))
}

fn parse_age(s: &str) -> Res<u8> {
    s.parse().map_err(|_| format!("'{}' is not an age", s))
}

// never type: কখনো ফেরে না
fn fail(msg: &str) -> ! {
    panic!("fatal: {}", msg);
}

// ?Sized: str, [T]-ও নিতে পারে
fn show<T: Display + ?Sized>(x: &T) -> String {
    format!("<{}>", x)
}

// const fn: কম্পাইল টাইমেই হিসাব
const fn factorial(n: u64) -> u64 {
    let mut r = 1;
    let mut i = 2;
    while i <= n {
        r *= i;
        i += 1;
    }
    r
}

const FACT_10: u64 = factorial(10); // বাইনারিতে আগে থেকেই 3628800
const SECONDS_PER_DAY: u32 = 24 * 60 * 60;
static GREETING: &str = "welcome";

fn main() {
    let d: Kilometers = 5;
    let x: i32 = 10;
    println!("{}", d + x); // alias আসলে i32, তাই মেশানো যায় (newtype হলে যেত না)

    println!("{}", make()());
    println!("{:?} | {}", parse_age("12"), parse_age("twelve").unwrap_err());

    // ! যেকোনো টাইপে রূপান্তরিত হয়
    let input = "7";
    let n: u32 = match input.parse() {
        Ok(v) => v,
        Err(_) => fail("not a number"), // টাইপ !, তাই u32 হিসেবে চলে
    };
    let mut total = 0;
    for i in 0..10 {
        let even = if i % 2 == 0 { i } else { continue }; // continue-ও !
        total += even;
    }
    println!("{} {}", n, total);

    println!("{} {}", show("a str directly"), show(&42));

    println!("10! = {}, {} seconds per day, {}", FACT_10, SECONDS_PER_DAY, GREETING);

    // const ব্লক: কম্পাইল টাইমে assert
    const { assert!(SECONDS_PER_DAY == 86_400) };
    let arr = [0u8; factorial(4) as usize]; // অ্যারের দৈর্ঘ্যও const fn থেকে
    println!("array length {}", arr.len());
}

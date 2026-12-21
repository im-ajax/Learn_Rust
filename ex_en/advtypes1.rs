use std::fmt::Display;

// type alias: a short name for a long type (not a new type!)
type Kilometers = i32;
type Thunk = Box<dyn Fn() -> String + Send + 'static>;
type Res<T> = Result<T, String>;

fn make() -> Thunk {
    Box::new(|| String::from("thunk ran"))
}

fn parse_age(s: &str) -> Res<u8> {
    s.parse().map_err(|_| format!("'{}' is not an age", s))
}

// never type: never returns
fn fail(msg: &str) -> ! {
    panic!("fatal: {}", msg);
}

// ?Sized: can take str and [T] too
fn show<T: Display + ?Sized>(x: &T) -> String {
    format!("<{}>", x)
}

// const fn: computed at compile time
const fn factorial(n: u64) -> u64 {
    let mut r = 1;
    let mut i = 2;
    while i <= n {
        r *= i;
        i += 1;
    }
    r
}

const FACT_10: u64 = factorial(10); // already 3628800 inside the binary
const SECONDS_PER_DAY: u32 = 24 * 60 * 60;
static GREETING: &str = "welcome";

fn main() {
    let d: Kilometers = 5;
    let x: i32 = 10;
    println!("{}", d + x); // the alias is really i32, so they mix (a newtype would not)

    println!("{}", make()());
    println!("{:?} | {}", parse_age("12"), parse_age("twelve").unwrap_err());

    // ! coerces into any type
    let input = "7";
    let n: u32 = match input.parse() {
        Ok(v) => v,
        Err(_) => fail("not a number"), // its type is !, so it works as a u32
    };
    let mut total = 0;
    for i in 0..10 {
        let even = if i % 2 == 0 { i } else { continue }; // continue is ! too
        total += even;
    }
    println!("{} {}", n, total);

    println!("{} {}", show("a str directly"), show(&42));

    println!("10! = {}, {} seconds per day, {}", FACT_10, SECONDS_PER_DAY, GREETING);

    // const block: assert at compile time
    const { assert!(SECONDS_PER_DAY == 86_400) };
    let arr = [0u8; factorial(4) as usize]; // the array length comes from a const fn too
    println!("array length {}", arr.len());
}

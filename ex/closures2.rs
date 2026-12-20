// closure প্যারামিটার হিসেবে
fn apply<F: Fn(i32) -> i32>(f: F, x: i32) -> i32 {
    f(x)
}

fn call_twice<F: FnMut()>(mut f: F) {
    f();
    f();
}

fn run_once<F: FnOnce() -> String>(f: F) -> String {
    f()
}

// closure ফেরত দেওয়া: impl Fn
fn make_adder(n: i32) -> impl Fn(i32) -> i32 {
    move |x| x + n // move ছাড়া এরর: n ফাংশন শেষে মরে যেত
}

// ভিন্ন ভিন্ন closure ফেরত: Box<dyn Fn>
fn make_op(sym: char) -> Box<dyn Fn(i32, i32) -> i32> {
    match sym {
        '+' => Box::new(|a, b| a + b),
        '*' => Box::new(|a, b| a * b),
        _ => Box::new(|_, _| 0),
    }
}

// struct-এ closure রাখা
struct Button<F: Fn() -> String> {
    label: &'static str,
    on_click: F,
}

// সাধারণ ফাংশন পয়েন্টার
fn double(x: i32) -> i32 {
    x * 2
}

fn main() {
    println!("{}", apply(|x| x * x, 7));
    println!("{}", apply(double, 7)); // ফাংশনও চলে

    let mut log = Vec::new();
    call_twice(|| log.push("ক্লিক"));
    println!("{:?}", log.len());

    let s = String::from("একবারের উপহার");
    println!("{}", run_once(move || s));

    let add5 = make_adder(5);
    let add10 = make_adder(10);
    println!("{} {}", add5(1), add10(1));

    println!("{} {}", make_op('+')(3, 4), make_op('*')(3, 4));

    let b = Button { label: "ঠিক আছে", on_click: || String::from("চাপা হয়েছে!") };
    println!("[{}] → {}", b.label, (b.on_click)());

    // capture ছাড়া closure → fn pointer
    let table: [(&str, fn(i32) -> i32); 2] = [("double", double), ("negate", |x| -x)];
    for (name, f) in table {
        println!("{}(6) = {}", name, f(6));
    }

    // স্ট্যান্ডার্ড লাইব্রেরিতে closure সবখানে
    let mut v = vec![5, 1, 4];
    v.sort_by(|a, b| b.cmp(a));
    let port = std::env::var("PORT_NOT_SET").unwrap_or_else(|_| String::from("8080"));
    println!("{:?} {}", v, port);
}

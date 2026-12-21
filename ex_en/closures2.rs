// closures as parameters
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

// returning a closure: impl Fn
fn make_adder(n: i32) -> impl Fn(i32) -> i32 {
    move |x| x + n // error without move: n would die when the function ends
}

// returning different closures: Box<dyn Fn>
fn make_op(sym: char) -> Box<dyn Fn(i32, i32) -> i32> {
    match sym {
        '+' => Box::new(|a, b| a + b),
        '*' => Box::new(|a, b| a * b),
        _ => Box::new(|_, _| 0),
    }
}

// storing a closure in a struct
struct Button<F: Fn() -> String> {
    label: &'static str,
    on_click: F,
}

// a plain function pointer
fn double(x: i32) -> i32 {
    x * 2
}

fn main() {
    println!("{}", apply(|x| x * x, 7));
    println!("{}", apply(double, 7)); // functions work too

    let mut log = Vec::new();
    call_twice(|| log.push("click"));
    println!("{:?}", log.len());

    let s = String::from("a one-time gift");
    println!("{}", run_once(move || s));

    let add5 = make_adder(5);
    let add10 = make_adder(10);
    println!("{} {}", add5(1), add10(1));

    println!("{} {}", make_op('+')(3, 4), make_op('*')(3, 4));

    let b = Button { label: "OK", on_click: || String::from("clicked!") };
    println!("[{}] → {}", b.label, (b.on_click)());

    // a closure that captures nothing → fn pointer
    let table: [(&str, fn(i32) -> i32); 2] = [("double", double), ("negate", |x| -x)];
    for (name, f) in table {
        println!("{}(6) = {}", name, f(6));
    }

    // closures are everywhere in the standard library
    let mut v = vec![5, 1, 4];
    v.sort_by(|a, b| b.cmp(a));
    let port = std::env::var("PORT_NOT_SET").unwrap_or_else(|_| String::from("8080"));
    println!("{:?} {}", v, port);
}

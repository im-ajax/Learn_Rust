fn make_counter() -> impl FnMut() -> u32 {
    let mut n = 0;
    move || {
        n += 1;
        n
    }
}

fn apply_n<F: Fn(i32) -> i32>(f: F, n: usize, x: i32) -> i32 {
    let mut v = x;
    for _ in 0..n {
        v = f(v);
    }
    v
}

fn main() {
    let mut c = make_counter();
    println!("{} {} {}", c(), c(), c());
    let mut c2 = make_counter(); // separate state
    println!("new counter: {}", c2());

    println!("{}", apply_n(|x| x * 2, 5, 1)); // 32

    let ops: Vec<(&str, Box<dyn Fn(f64, f64) -> f64>)> = vec![
        ("+", Box::new(|a, b| a + b)),
        ("-", Box::new(|a, b| a - b)),
        ("×", Box::new(|a, b| a * b)),
        ("÷", Box::new(|a, b| if b == 0.0 { f64::NAN } else { a / b })),
    ];
    for (sym, f) in &ops {
        println!("12 {} 4 = {}", sym, f(12.0, 4.0));
    }
}

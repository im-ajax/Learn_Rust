fn celsius_to_fahrenheit(c: f64) -> f64 {
    c * 9.0 / 5.0 + 32.0
}

fn is_even(n: i32) -> bool {
    n % 2 == 0
}

fn fibonacci(n: u32) -> u64 {
    if n < 2 {
        n as u64
    } else {
        fibonacci(n - 1) + fibonacci(n - 2)
    }
}

fn main() {
    println!("37°C = {}°F", celsius_to_fahrenheit(37.0));
    println!("10 জোড়? {}, 7 জোড়? {}", is_even(10), is_even(7));
    for i in 0..10 {
        print!("{} ", fibonacci(i));
    }
    println!();
}

fn greet(name: &str) {
    println!("greetings, {}!", name);
}

fn add(a: i32, b: i32) -> i32 {
    a + b // no semicolon: this is the return value
}

fn rectangle(width: f64, height: f64) -> (f64, f64) {
    let area = width * height;
    let perimeter = 2.0 * (width + height);
    (area, perimeter) // return several values with a tuple
}

fn main() {
    greet("Nila");
    let sum = add(7, 8);
    println!("7 + 8 = {}", sum);
    let (a, p) = rectangle(3.0, 4.5);
    println!("area {}, perimeter {}", a, p);
}

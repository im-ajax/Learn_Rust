fn greet(name: &str) {
    println!("শুভেচ্ছা, {}!", name);
}

fn add(a: i32, b: i32) -> i32 {
    a + b // সেমিকোলন নেই: এটাই রিটার্ন
}

fn rectangle(width: f64, height: f64) -> (f64, f64) {
    let area = width * height;
    let perimeter = 2.0 * (width + height);
    (area, perimeter) // tuple দিয়ে একাধিক মান ফেরত
}

fn main() {
    greet("নীলা");
    let sum = add(7, 8);
    println!("৭ + ৮ = {}", sum);
    let (a, p) = rectangle(3.0, 4.5);
    println!("ক্ষেত্রফল {}, পরিসীমা {}", a, p);
}

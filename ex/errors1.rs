fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("শূন্য দিয়ে ভাগ করা যায় না"))
    } else {
        Ok(a / b)
    }
}

fn main() {
    // ১. match দিয়ে দুই দিকই সামলানো
    match divide(10.0, 4.0) {
        Ok(v) => println!("ফল: {}", v),
        Err(e) => println!("এরর: {}", e),
    }
    match divide(1.0, 0.0) {
        Ok(v) => println!("ফল: {}", v),
        Err(e) => println!("এরর: {}", e),
    }

    // ২. দরকারি মেথড
    let good: Result<i32, _> = "42".parse::<i32>();
    let bad: Result<i32, _> = "চল্লিশ".parse::<i32>();
    println!("{:?} | {:?}", good, bad);
    println!("{} {}", good.clone().unwrap_or(0), bad.clone().unwrap_or(0));
    println!("{}", good.is_ok());
    println!("{:?}", good.clone().map(|n| n * 2));               // Ok(84)
    println!("{:?}", bad.clone().map_err(|e| e.to_string()));    // Err("invalid digit…")
    println!("{:?}", good.clone().ok());                         // Some(42)
    let total = "5".parse::<i32>().and_then(|a| "7".parse::<i32>().map(|b| a + b));
    println!("{:?}", total);

    // ৩. if let দিয়ে শুধু সফল অবস্থা
    if let Ok(n) = "100".parse::<u8>() {
        println!("u8: {}", n);
    }
    if let Err(e) = "300".parse::<u8>() {
        println!("u8-এ ৩০০ হয় না: {}", e);
    }
}

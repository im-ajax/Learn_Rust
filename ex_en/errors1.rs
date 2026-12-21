fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("cannot divide by zero"))
    } else {
        Ok(a / b)
    }
}

fn main() {
    // 1. handle both sides with match
    match divide(10.0, 4.0) {
        Ok(v) => println!("result: {}", v),
        Err(e) => println!("error: {}", e),
    }
    match divide(1.0, 0.0) {
        Ok(v) => println!("result: {}", v),
        Err(e) => println!("error: {}", e),
    }

    // 2. useful methods
    let good: Result<i32, _> = "42".parse::<i32>();
    let bad: Result<i32, _> = "forty".parse::<i32>();
    println!("{:?} | {:?}", good, bad);
    println!("{} {}", good.clone().unwrap_or(0), bad.clone().unwrap_or(0));
    println!("{}", good.is_ok());
    println!("{:?}", good.clone().map(|n| n * 2));               // Ok(84)
    println!("{:?}", bad.clone().map_err(|e| e.to_string()));    // Err("invalid digit…")
    println!("{:?}", good.clone().ok());                         // Some(42)
    let total = "5".parse::<i32>().and_then(|a| "7".parse::<i32>().map(|b| a + b));
    println!("{:?}", total);

    // 3. only the success case with if let
    if let Ok(n) = "100".parse::<u8>() {
        println!("u8: {}", n);
    }
    if let Err(e) = "300".parse::<u8>() {
        println!("300 does not fit in u8: {}", e);
    }
}

fn main() {
    // বানানোর উপায়
    let a = String::new();
    let b = String::from("hello");
    let c = "Rust".to_string();
    let d = format!("{} {}!", b, c);
    println!("[{}] {} {} {}", a, b, c, d);

    // বদলানো
    let mut s = String::from("I");
    s.push(' ');              // একটি char
    s.push_str("learn Rust"); // একটি &str
    s.insert_str(0, ">> ");
    println!("{}", s);

    // জোড়া লাগানো
    let s1 = String::from("Dhaka");
    let s2 = String::from("Bangladesh");
    let s3 = s1 + ", " + &s2;  // s1 moved!
    println!("{}", s3);
    let s4 = format!("{}-{}-{}", "k", "kh", "g"); // কিছুই move হয় না
    println!("{}", s4);

    // দরকারি মেথড
    let t = "  Hello, Rust World!  ";
    println!("[{}]", t.trim());
    println!("{} | {}", t.to_uppercase().trim(), t.to_lowercase().trim());
    println!("{} {}", t.contains("Rust"), t.trim().starts_with("Hello"));
    println!("{:?}", t.find("Rust"));
    println!("{}", t.replace("World", "world").trim());
    let parts: Vec<&str> = "mango,berry,banana".split(',').collect();
    println!("{} pieces: {}", parts.len(), parts.join(" | "));
    for line in "first line\nsecond line".lines() {
        println!("- {}", line);
    }
    let n: i32 = " 42 ".trim().parse().unwrap();
    println!("{}", n + 1);
    println!("{}", "no".repeat(3));
}

fn main() {
    // বানানোর উপায়
    let a = String::new();
    let b = String::from("হ্যালো");
    let c = "রাস্ট".to_string();
    let d = format!("{} {}!", b, c);
    println!("[{}] {} {} {}", a, b, c, d);

    // বদলানো
    let mut s = String::from("আমি");
    s.push(' ');              // একটি char
    s.push_str("রাস্ট শিখি"); // একটি &str
    s.insert_str(0, ">> ");
    println!("{}", s);

    // জোড়া লাগানো
    let s1 = String::from("ঢাকা");
    let s2 = String::from("বাংলাদেশ");
    let s3 = s1 + ", " + &s2;  // s1 moved!
    println!("{}", s3);
    let s4 = format!("{}-{}-{}", "ক", "খ", "গ"); // কিছুই move হয় না
    println!("{}", s4);

    // দরকারি মেথড
    let t = "  Hello, Rust World!  ";
    println!("[{}]", t.trim());
    println!("{} | {}", t.to_uppercase().trim(), t.to_lowercase().trim());
    println!("{} {}", t.contains("Rust"), t.trim().starts_with("Hello"));
    println!("{:?}", t.find("Rust"));
    println!("{}", t.replace("World", "দুনিয়া").trim());
    let parts: Vec<&str> = "আম,জাম,কলা".split(',').collect();
    println!("{} টুকরো: {}", parts.len(), parts.join(" | "));
    for line in "প্রথম লাইন\nদ্বিতীয় লাইন".lines() {
        println!("- {}", line);
    }
    let n: i32 = " 42 ".trim().parse().unwrap();
    println!("{}", n + 1);
    println!("{}", "না".repeat(3));
}

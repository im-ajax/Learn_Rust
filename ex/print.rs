fn main() {
    let name = "Sumi";
    let age = 11;
    let pi = 3.14159265;

    println!("{} is {} years old", name, age);           // ক্রমানুসারে
    println!("{0} said, {1}! Again {0}!", name, "hello"); // নম্বর দিয়ে
    println!("{n} is {a} years old", n = name, a = age);   // নাম দিয়ে
    println!("{name} is {age} years old");                 // ইনলাইন (সবচেয়ে সহজ)

    println!("[{:>8}]", age);      // ডানে, প্রস্থ ৮
    println!("[{:<8}]", age);      // বাঁয়ে
    println!("[{:^8}]", age);      // মাঝে
    println!("[{:*^9}]", "hi");   // * দিয়ে ভরাট
    println!("[{:05}]", age);      // শূন্য দিয়ে ভরাট: 00011
    println!("{:.2}", pi);         // 3.14
    println!("{:10.3}|", pi);      // প্রস্থ ১০, দশমিক ৩
    println!("{:+}", age);         // +11
    println!("{:b} {:o} {:x} {:X} {:#x}", 255, 255, 255, 255, 255);
    println!("{:e}", 1234.5);      // 1.2345e3

    let v = vec![1, 2, 3];
    println!("{:?}", v);           // Debug
    let pair = ("k", 2);
    println!("{:#?}", pair);       // সুন্দর Debug

    let s = format!("{}-{}", "Dhaka", 1205); // String বানায়, প্রিন্ট করে না
    println!("{}", s);
    print!("same ");
    print!("lines\n");
    eprintln!("this goes to stderr");
    let doubled = dbg!(age * 2);   // [src/main.rs:..] age * 2 = 22
    println!("{}", doubled);
}

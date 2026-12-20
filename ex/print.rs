fn main() {
    let name = "সুমি";
    let age = 11;
    let pi = 3.14159265;

    println!("{} এর বয়স {}", name, age);           // ক্রমানুসারে
    println!("{0} বলল, {1}! আবার {0}!", name, "হ্যালো"); // নম্বর দিয়ে
    println!("{n} এর বয়স {a}", n = name, a = age);   // নাম দিয়ে
    println!("{name} এর বয়স {age}");                 // ইনলাইন (সবচেয়ে সহজ)

    println!("[{:>8}]", age);      // ডানে, প্রস্থ ৮
    println!("[{:<8}]", age);      // বাঁয়ে
    println!("[{:^8}]", age);      // মাঝে
    println!("[{:*^9}]", "হাই");   // * দিয়ে ভরাট
    println!("[{:05}]", age);      // শূন্য দিয়ে ভরাট: 00011
    println!("{:.2}", pi);         // 3.14
    println!("{:10.3}|", pi);      // প্রস্থ ১০, দশমিক ৩
    println!("{:+}", age);         // +11
    println!("{:b} {:o} {:x} {:X} {:#x}", 255, 255, 255, 255, 255);
    println!("{:e}", 1234.5);      // 1.2345e3

    let v = vec![1, 2, 3];
    println!("{:?}", v);           // Debug
    let pair = ("ক", 2);
    println!("{:#?}", pair);       // সুন্দর Debug

    let s = format!("{}-{}", "ঢাকা", 1205); // String বানায়, প্রিন্ট করে না
    println!("{}", s);
    print!("একই ");
    print!("লাইনে\n");
    eprintln!("এটি stderr-এ যায়");
    let doubled = dbg!(age * 2);   // [src/main.rs:..] age * 2 = 22
    println!("{}", doubled);
}

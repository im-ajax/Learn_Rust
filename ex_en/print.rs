fn main() {
    let name = "Sumi";
    let age = 11;
    let pi = 3.14159265;

    println!("{} is {} years old", name, age);           // one after another
    println!("{0} said, {1}! Again {0}!", name, "hello"); // by number
    println!("{n} is {a} years old", n = name, a = age);   // by name
    println!("{name} is {age} years old");                 // inline (simplest)

    println!("[{:>8}]", age);      // right-aligned, width 8
    println!("[{:<8}]", age);      // left
    println!("[{:^8}]", age);      // centred
    println!("[{:*^9}]", "hi");   // fill with *
    println!("[{:05}]", age);      // zero-padded: 00011
    println!("{:.2}", pi);         // 3.14
    println!("{:10.3}|", pi);      // width 10, 3 decimals
    println!("{:+}", age);         // +11
    println!("{:b} {:o} {:x} {:X} {:#x}", 255, 255, 255, 255, 255);
    println!("{:e}", 1234.5);      // 1.2345e3

    let v = vec![1, 2, 3];
    println!("{:?}", v);           // Debug
    let pair = ("k", 2);
    println!("{:#?}", pair);       // pretty Debug

    let s = format!("{}-{}", "Dhaka", 1205); // builds a String, does not print
    println!("{}", s);
    print!("same ");
    print!("lines\n");
    eprintln!("this goes to stderr");
    let doubled = dbg!(age * 2);   // [src/main.rs:..] age * 2 = 22
    println!("{}", doubled);
}

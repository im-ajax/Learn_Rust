fn main() {
    // ১. loop + break মান
    let mut counter = 0;
    let result = loop {
        counter += 1;
        if counter == 3 {
            break counter * 10;
        }
    };
    println!("loop returned: {}", result);

    // ২. while
    let mut n = 3;
    while n > 0 {
        println!("{}...", n);
        n -= 1;
    }
    println!("Liftoff! 🚀");

    // ৩. for আর রেঞ্জ
    for i in 1..4 { print!("{} ", i); }        // 1 2 3
    println!();
    for i in 1..=4 { print!("{} ", i); }       // 1 2 3 4
    println!();
    for i in (1..=5).rev() { print!("{} ", i); } // উল্টো
    println!();
    for i in (0..=20).step_by(5) { print!("{} ", i); }
    println!();

    // কালেকশনের ওপর
    let fruits = ["mango", "berry", "banana"];
    for (i, f) in fruits.iter().enumerate() {
        println!("{}. {}", i + 1, f);
    }

    // continue: এই ঘূর্ণন বাদ
    for i in 1..=6 {
        if i % 2 == 0 { continue; }
        print!("{} ", i);                       // শুধু বিজোড়
    }
    println!();

    // লেবেল: বাইরের লুপ ভাঙা
    'outer: for x in 1..=3 {
        for y in 1..=3 {
            if x * y == 4 {
                println!("found: {} × {} = 4", x, y);
                break 'outer;
            }
        }
    }
}

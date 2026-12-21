fn main() {
    // Shadowing: ধাপে ধাপে ডেটা রূপান্তর, প্রতিবার নতুন নাম খুঁজতে হয় না
    let spaces = "   ";             // টেক্সট (&str)
    let spaces = spaces.len();      // এখন সংখ্যা (usize)
    println!("{} spaces", spaces);

    let input = "42";
    let input: i32 = input.parse().unwrap();
    let input = input * 2;
    println!("input = {}", input);  // 84

    let y = 1;
    {
        let y = y * 10;             // শুধু এই ব্লকে
        println!("inside y = {}", y);
    }
    println!("outside y = {}", y);
}

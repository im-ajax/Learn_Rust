fn main() {
    // গাণিতিক
    println!("{} {} {} {} {}", 17 + 5, 17 - 5, 17 * 5, 17 / 5, 17 % 5);
    println!("{}", 2 + 3 * 4);        // 14
    println!("{}", (2 + 3) * 4);      // 20
    println!("{}", 2_i32.pow(10));    // 1024: ঘাত
    println!("{:.3}", 2.0_f64.sqrt());

    // তুলনা আর লজিক
    let age = 15;
    let has_ticket = true;
    let can_enter = age >= 12 && has_ticket;
    println!("ঢুকতে পারবে? {}", can_enter);
    println!("{}", !can_enter || age > 100);

    // ব্লক একটি expression: শেষ লাইনের মান দেয়
    let area = {
        let w = 4;
        let h = 5;
        w * h                          // ; নেই = এটাই মান
    };
    println!("ক্ষেত্রফল: {}", area);

    // ; দিলে মান হারায়, ফল হয় ()
    let nothing = {
        let w = 4;
        w * 2; // কম্পাইলার সতর্ক করবে: unused arithmetic operation
    };
    println!("{:?}", nothing);         // ()
}

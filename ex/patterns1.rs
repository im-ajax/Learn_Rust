fn describe(n: i32) -> &'static str {
    match n {
        0 => "শূন্য",
        1 | 2 | 3 => "ছোট",                 // যেকোনো একটি
        4..=9 => "এক অঙ্কের",                // রেঞ্জ
        x if x < 0 => "ঋণাত্মক",            // guard
        _ => "বড়",                          // বাকি সব
    }
}

fn grade(marks: u32) -> String {
    match marks {
        m @ 90..=100 => format!("A+ ({m})"), // @: রেঞ্জ মিলিয়ে মানটাও রাখা
        m @ 80..=89 => format!("A ({m})"),
        m @ 40..=79 => format!("পাস ({m})"),
        m @ 0..=39 => format!("ফেল ({m})"),
        _ => String::from("অসম্ভব নম্বর"),
    }
}

fn main() {
    for n in [0, 2, 7, -5, 42] {
        println!("{} → {}", n, describe(n));
    }
    println!("{} | {} | {}", grade(95), grade(55), grade(120));

    let c = 'ক';
    let kind = match c {
        'a'..='z' | 'A'..='Z' => "ইংরেজি",
        'অ'..='ঔ' => "বাংলা স্বরবর্ণ",
        'ক'..='হ' => "বাংলা ব্যঞ্জনবর্ণ",
        _ => "অন্য কিছু",
    };
    println!("{} হলো {}", c, kind);

    let pair = (0, -3);
    match pair {
        (0, y) => println!("x-অক্ষের ওপর নয়, y = {}", y),
        (x, 0) => println!("y = 0, x = {}", x),
        _ => println!("অন্য কোথাও"),
    }
}

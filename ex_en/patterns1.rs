fn describe(n: i32) -> &'static str {
    match n {
        0 => "zero",
        1 | 2 | 3 => "small",                 // any one of them
        4..=9 => "single digit",                // ranges
        x if x < 0 => "negative",            // guard
        _ => "big",                          // everything else
    }
}

fn grade(marks: u32) -> String {
    match marks {
        m @ 90..=100 => format!("A+ ({m})"), // @: match a range and keep the value
        m @ 80..=89 => format!("A ({m})"),
        m @ 40..=79 => format!("pass ({m})"),
        m @ 0..=39 => format!("fail ({m})"),
        _ => String::from("impossible score"),
    }
}

fn main() {
    for n in [0, 2, 7, -5, 42] {
        println!("{} → {}", n, describe(n));
    }
    println!("{} | {} | {}", grade(95), grade(55), grade(120));

    let c = 'ক';
    let kind = match c {
        'a'..='z' | 'A'..='Z' => "English letter",
        'অ'..='ঔ' => "Bengali vowel",
        'ক'..='হ' => "Bengali consonant",
        _ => "something else",
    };
    println!("{} is {}", c, kind);

    let pair = (0, -3);
    match pair {
        (0, y) => println!("not on the x axis, y = {}", y),
        (x, 0) => println!("y = 0, x = {}", x),
        _ => println!("somewhere else"),
    }
}

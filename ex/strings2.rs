fn main() {
    let s = "বাংলা Rust";
    println!("bytes: {}, chars: {}", s.len(), s.chars().count());

    // char ধরে ধরে
    for c in "বাংলা".chars() {
        print!("[{}] ", c);
    }
    println!();

    // বাইট অবস্থানসহ char
    for (i, c) in "আম".char_indices() {
        println!("from byte {}: {}", i, c);
    }

    // নিরাপদ slice
    let word = "বাংলা";
    println!("{:?}", word.get(0..3));   // Some("ব")
    println!("{:?}", word.get(0..1));   // None — অক্ষরের মাঝে
    // let bad = &word[0..1];          // panic: byte index 1 is not a char boundary

    // প্রথম char নিরাপদে
    println!("{:?}", word.chars().next());

    // chars দিয়ে উল্টো করা: ইংরেজিতে ঠিক, বাংলায় কার-চিহ্নে ভুল হয়
    let rev: String = "Rust".chars().rev().collect();
    let rev_bn: String = "বাংলা".chars().rev().collect();
    println!("{} | {}", rev, rev_bn);

    // বাইট দেখা
    println!("{:?}", "অ".as_bytes());
    println!("{:?}", String::from_utf8(vec![0xe0, 0xa6, 0x85]));
}

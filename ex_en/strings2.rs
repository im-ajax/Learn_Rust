fn main() {
    let s = "বাংলা Rust";
    println!("bytes: {}, chars: {}", s.len(), s.chars().count());

    // char by char
    for c in "বাংলা".chars() {
        print!("[{}] ", c);
    }
    println!();

    // chars with their byte positions
    for (i, c) in "আম".char_indices() {
        println!("from byte {}: {}", i, c);
    }

    // safe slicing
    let word = "বাংলা";
    println!("{:?}", word.get(0..3));   // Some("ব")
    println!("{:?}", word.get(0..1));   // None: in the middle of a letter
    // let bad = &word[0..1];          // panic: byte index 1 is not a char boundary

    // first char, safely
    println!("{:?}", word.chars().next());

    // reversing with chars: fine in English, breaks Bengali vowel signs
    let rev: String = "Rust".chars().rev().collect();
    let rev_bn: String = "বাংলা".chars().rev().collect();
    println!("{} | {}", rev, rev_bn);

    // look at the bytes
    println!("{:?}", "অ".as_bytes());
    println!("{:?}", String::from_utf8(vec![0xe0, 0xa6, 0x85]));
}

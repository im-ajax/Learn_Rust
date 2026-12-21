fn calculate_length(s: &String) -> usize {
    s.len() // only borrowed: no ownership, so nothing is dropped here
}

fn add_world(s: &mut String) {
    s.push_str(", World"); // change the real data through &mut
}

fn main() {
    let mut text = String::from("Hello");

    let len = calculate_length(&text); // & = lend it
    println!("length of '{}' is {}", text, len); // text is still ours

    add_world(&mut text);
    println!("{}", text);

    // many &T at once is fine
    let r1 = &text;
    let r2 = &text;
    println!("{} | {}", r1, r2);

    // r1 and r2 have had their last use, so &mut is allowed now (NLL)
    let r3 = &mut text;
    r3.push('!');
    println!("{}", text);
}

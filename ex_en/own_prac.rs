fn shout_owned(s: String) {
    println!("{}!!!", s.to_uppercase());
}

fn shout(s: &str) {
    println!("{}!!!", s.to_uppercase());
}

fn main() {
    // way 1: clone
    let word = String::from("rust");
    shout_owned(word.clone());
    println!("{}", word);

    // way 2: a reference (best)
    let word2 = String::from("rust");
    shout(&word2);
    println!("{}", word2);

    // way 3: change the order
    let word3 = String::from("rust");
    println!("{}", word3);
    shout_owned(word3);
}

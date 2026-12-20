fn shout_owned(s: String) {
    println!("{}!!!", s.to_uppercase());
}

fn shout(s: &str) {
    println!("{}!!!", s.to_uppercase());
}

fn main() {
    // উপায় ১: clone
    let word = String::from("rust");
    shout_owned(word.clone());
    println!("{}", word);

    // উপায় ২: রেফারেন্স (সবচেয়ে ভালো)
    let word2 = String::from("rust");
    shout(&word2);
    println!("{}", word2);

    // উপায় ৩: ক্রম বদলানো
    let word3 = String::from("rust");
    println!("{}", word3);
    shout_owned(word3);
}

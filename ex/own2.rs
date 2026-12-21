fn take(s: String) {
    println!("got: {}", s);
} // s এখানে drop হয়

fn make_copy(n: i32) {
    println!("number: {}", n);
} // n Copy ছিল, main-এর মান অক্ষত

fn give() -> String {
    String::from("new") // মালিকানা কলারের কাছে চলে যায়
}

fn take_and_give_back(s: String) -> String {
    s // যেমন নিলাম তেমন ফেরত
}

fn calculate_length(s: String) -> (String, usize) {
    let len = s.len();
    (s, len) // String ফেরত দিতে tuple লাগছে — ঝামেলা! (সমাধান: borrowing)
}

fn main() {
    let a = String::from("hello");
    take(a);
    // println!("{}", a); // এরর: a moved

    let x = 5;
    make_copy(x);
    println!("x is still here: {}", x);

    let b = give();
    let c = take_and_give_back(b);
    let (c, len) = calculate_length(c);
    println!("'{}' is {} bytes long", c, len);
}

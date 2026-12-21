fn take(s: String) {
    println!("got: {}", s);
} // s is dropped here

fn make_copy(n: i32) {
    println!("number: {}", n);
} // n was Copy, main's value is untouched

fn give() -> String {
    String::from("new") // ownership goes to the caller
}

fn take_and_give_back(s: String) -> String {
    s // handed back just as it came
}

fn calculate_length(s: String) -> (String, usize) {
    let len = s.len();
    (s, len) // we need a tuple to give the String back; awkward! (the fix: borrowing)
}

fn main() {
    let a = String::from("hello");
    take(a);
    // println!("{}", a); // error: a moved

    let x = 5;
    make_copy(x);
    println!("x is still here: {}", x);

    let b = give();
    let c = take_and_give_back(b);
    let (c, len) = calculate_length(c);
    println!("'{}' is {} bytes long", c, len);
}

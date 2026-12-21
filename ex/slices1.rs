fn first_word(s: &str) -> &str {
    for (i, b) in s.bytes().enumerate() {
        if b == b' ' {
            return &s[..i];
        }
    }
    s
}

fn sum(nums: &[i32]) -> i32 {
    let mut total = 0;
    for n in nums {
        total += n;
    }
    total
}

fn main() {
    let s = String::from("hello world");
    let hello = &s[0..5];
    let world = &s[6..11];
    println!("{} | {}", hello, world);
    println!("{} | {} | {}", &s[..5], &s[6..], &s[..]);

    // String, &String, লিটারেল — সবই &str প্যারামিটারে চলে
    println!("{}", first_word(&s));
    println!("{}", first_word("rust lang"));

    // array আর Vec-এর slice
    let arr = [10, 20, 30, 40, 50];
    let v = vec![1, 2, 3];
    println!("{} {} {}", sum(&arr), sum(&arr[1..3]), sum(&v));

    // বাংলা: অক্ষরের সীমানা মেনে
    let bn = "বাংলা";
    println!("{} bytes, first letter: {}", bn.len(), &bn[0..3]);
    println!("{:?}", bn.get(0..1)); // None: অক্ষরের মাঝে কাটা যায় না
}

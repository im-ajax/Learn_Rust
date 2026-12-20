use rand::Rng;
use std::cmp::Ordering;
use std::io;

fn main() {
    println!("সংখ্যাটি অনুমান করো!");
    let secret = rand::thread_rng().gen_range(1..=100);

    loop {
        println!("তোমার অনুমান লেখো:");
        let mut guess = String::new();
        io::stdin()
            .read_line(&mut guess)
            .expect("লাইন পড়া যায়নি");

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue, // সংখ্যা নয়? আবার জিজ্ঞেস করো
        };

        println!("তুমি অনুমান করেছ: {}", guess);
        match guess.cmp(&secret) {
            Ordering::Less => println!("খুব ছোট!"),
            Ordering::Greater => println!("খুব বড়!"),
            Ordering::Equal => {
                println!("তুমি জিতেছ!");
                break;
            }
        }
    }
}

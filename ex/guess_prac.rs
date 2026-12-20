use rand::Rng;
use std::cmp::Ordering;
use std::io;

fn main() {
    let secret = rand::thread_rng().gen_range(1..=100);
    let mut tries = 0;

    loop {
        if tries == 10 {
            println!("হেরে গেছ! সংখ্যাটি ছিল {}", secret);
            break;
        }
        println!("অনুমান লেখো ({} বার বাকি):", 10 - tries);
        let mut guess = String::new();
        io::stdin().read_line(&mut guess).expect("পড়া যায়নি");
        let guess: u32 = match guess.trim().parse() {
            Ok(n) => n,
            Err(_) => {
                println!("শুধু সংখ্যা লেখো!");
                continue;
            }
        };
        if !(1..=100).contains(&guess) {
            println!("১ থেকে ১০০-এর মধ্যে লেখো!");
            continue;
        }
        tries += 1;
        match guess.cmp(&secret) {
            Ordering::Less => println!("খুব ছোট!"),
            Ordering::Greater => println!("খুব বড়!"),
            Ordering::Equal => {
                println!("জিতেছ! মোট চেষ্টা: {}", tries);
                break;
            }
        }
    }
}

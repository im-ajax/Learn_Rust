use rand::Rng;
use std::cmp::Ordering;
use std::io;

fn main() {
    let secret = rand::thread_rng().gen_range(1..=100);
    let mut tries = 0;

    loop {
        if tries == 10 {
            println!("You lost! The number was {}", secret);
            break;
        }
        println!("enter a guess ({} tries left):", 10 - tries);
        let mut guess = String::new();
        io::stdin().read_line(&mut guess).expect("could not read");
        let guess: u32 = match guess.trim().parse() {
            Ok(n) => n,
            Err(_) => {
                println!("numbers only!");
                continue;
            }
        };
        if !(1..=100).contains(&guess) {
            println!("enter a number between 1 and 100!");
            continue;
        }
        tries += 1;
        match guess.cmp(&secret) {
            Ordering::Less => println!("too small!"),
            Ordering::Greater => println!("too big!"),
            Ordering::Equal => {
                println!("You win! total tries: {}", tries);
                break;
            }
        }
    }
}

use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    // একটি প্রেরক
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        let msg = String::from("hello main!");
        tx.send(msg).unwrap();
        // println!("{}", msg); // এরর: msg পাঠানো হয়ে গেছে
    });
    let got = rx.recv().unwrap(); // অপেক্ষা করে
    println!("received: {}", got);

    // একাধিক প্রেরক
    let (tx, rx) = mpsc::channel();
    for id in 1..=3 {
        let tx = tx.clone();
        thread::spawn(move || {
            for j in 1..=2 {
                tx.send(format!("worker {} → message {}", id, j)).unwrap();
                thread::sleep(Duration::from_millis(2));
            }
        });
    }
    drop(tx); // main-এর নিজের tx ফেলে না দিলে নিচের লুপ চিরকাল অপেক্ষা করত!

    let mut all: Vec<String> = rx.iter().collect(); // সব Sender বন্ধ হলে থামে
    all.sort(); // আসার ক্রম এলোমেলো, তাই সাজিয়ে দেখাই
    for m in &all {
        println!("{}", m);
    }
    println!("{} messages in total", all.len());

    // try_recv আর recv_timeout
    let (tx, rx) = mpsc::channel::<i32>();
    println!("{:?}", rx.try_recv()); // Empty — অপেক্ষা করে না
    thread::spawn(move || {
        thread::sleep(Duration::from_millis(50));
        tx.send(7).unwrap();
    });
    println!("{:?}", rx.recv_timeout(Duration::from_millis(10))); // Timeout
    println!("{:?}", rx.recv_timeout(Duration::from_secs(1))); // Ok(7)
    println!("{:?}", rx.recv()); // Err: প্রেরক নেই
}

use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx1, rx1) = mpsc::channel::<u64>();
    let (tx2, rx2) = mpsc::channel::<u64>();
    let (tx3, rx3) = mpsc::channel::<u64>();

    let a = thread::spawn(move || {
        for n in 1..=20 {
            tx1.send(n).unwrap();
        }
    });
    let b = thread::spawn(move || {
        for n in rx1 {
            tx2.send(n * n).unwrap();
        }
    });
    let c = thread::spawn(move || {
        for sq in rx2 {
            if sq % 2 == 0 {
                tx3.send(sq).unwrap();
            }
        }
    });

    let evens: Vec<u64> = rx3.iter().collect();
    for h in [a, b, c] {
        h.join().unwrap();
    }
    println!("even squares: {:?}", evens);
    println!("sum: {}", evens.iter().sum::<u64>());
}

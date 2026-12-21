use std::sync::mpsc;
use std::thread;
use std::time::Duration;

fn main() {
    // one sender
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        let msg = String::from("hello main!");
        tx.send(msg).unwrap();
        // println!("{}", msg); // error: msg has been sent
    });
    let got = rx.recv().unwrap(); // waits
    println!("received: {}", got);

    // several senders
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
    drop(tx); // if main didn't drop its own tx, the loop below would wait forever!

    let mut all: Vec<String> = rx.iter().collect(); // stops once every Sender is closed
    all.sort(); // arrival order is random, so sort before showing
    for m in &all {
        println!("{}", m);
    }
    println!("{} messages in total", all.len());

    // try_recv and recv_timeout
    let (tx, rx) = mpsc::channel::<i32>();
    println!("{:?}", rx.try_recv()); // Empty: does not wait
    thread::spawn(move || {
        thread::sleep(Duration::from_millis(50));
        tx.send(7).unwrap();
    });
    println!("{:?}", rx.recv_timeout(Duration::from_millis(10))); // Timeout
    println!("{:?}", rx.recv_timeout(Duration::from_secs(1))); // Ok(7)
    println!("{:?}", rx.recv()); // Err: no sender left
}

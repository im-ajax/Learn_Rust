use std::sync::mpsc;
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::Duration;

type Job = Box<dyn FnOnce() -> String + Send>;

fn main() {
    // worker pool: 3 workers, one job queue
    let (job_tx, job_rx) = mpsc::channel::<Job>();
    let job_rx = Arc::new(Mutex::new(job_rx)); // to share the receiver
    let (res_tx, res_rx) = mpsc::channel::<String>();

    let mut workers = Vec::new();
    for id in 1..=3 {
        let rx = Arc::clone(&job_rx);
        let out = res_tx.clone();
        workers.push(thread::spawn(move || loop {
            // hold the lock only while taking a job
            let job = rx.lock().unwrap().recv();
            match job {
                Ok(f) => out.send(format!("worker {}: {}", id, f())).unwrap(),
                Err(_) => break, // the queue is closed
            }
        }));
    }
    drop(res_tx);

    for n in 1..=6u64 {
        job_tx.send(Box::new(move || format!("{}! = {}", n, (1..=n).product::<u64>()))).unwrap();
    }
    drop(job_tx); // no more jobs

    for w in workers {
        w.join().unwrap();
    }
    let mut results: Vec<String> = res_rx.iter().map(|s| s.split(": ").nth(1).unwrap().to_string()).collect();
    results.sort();
    println!("{} jobs done: {:?}", results.len(), results);

    // sync_channel: buffer of 2; a fast sender waits for a slow receiver
    let (tx, rx) = mpsc::sync_channel::<u32>(2);
    let producer = thread::spawn(move || {
        for i in 1..=5 {
            tx.send(i).unwrap(); // blocks here when the buffer is full
        }
        "sender done"
    });
    for v in rx {
        thread::sleep(Duration::from_millis(5)); // a slow receiver
        print!("{} ", v);
    }
    println!("| {}", producer.join().unwrap());
}

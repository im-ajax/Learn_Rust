use std::collections::HashMap;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let names = ["Rina", "Joy", "Mita"];
    let bank: Arc<Mutex<HashMap<String, i64>>> =
        Arc::new(Mutex::new(names.iter().map(|n| (n.to_string(), 1000)).collect()));
    let transfers = Arc::new(AtomicU64::new(0));
    let before: i64 = bank.lock().unwrap().values().sum();

    let hs: Vec<_> = (0..8u64)
        .map(|t| {
            let bank = Arc::clone(&bank);
            let count = Arc::clone(&transfers);
            thread::spawn(move || {
                for i in 0..1000u64 {
                    let from = ((t * 7 + i) % 3) as usize;
                    let to = ((t * 3 + i * 5 + 1) % 3) as usize;
                    if from == to {
                        continue;
                    }
                    let mut b = bank.lock().unwrap(); // the whole transfer under one lock: atomic
                    *b.get_mut(names[from]).unwrap() -= 1;
                    *b.get_mut(names[to]).unwrap() += 1;
                    count.fetch_add(1, Ordering::Relaxed);
                }
            })
        })
        .collect();
    for h in hs {
        h.join().unwrap();
    }

    let b = bank.lock().unwrap();
    let after: i64 = b.values().sum();
    for n in names {
        println!("{}: {}", n, b[n]);
    }
    println!("transfers: {}, total before {} after {} → {}", transfers.load(Ordering::Relaxed), before, after, if before == after { "OK ✓" } else { "wrong!" });
}

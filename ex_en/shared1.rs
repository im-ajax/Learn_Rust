use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::{Arc, Mutex, RwLock};
use std::thread;

fn main() {
    // 1. Arc<Mutex<T>>
    let counter = Arc::new(Mutex::new(0));
    let mut hs = vec![];
    for _ in 0..10 {
        let c = Arc::clone(&counter);
        hs.push(thread::spawn(move || {
            for _ in 0..1000 {
                let mut n = c.lock().unwrap(); // 🔒
                *n += 1;
            } // guard dropped → 🔓
        }));
    }
    for h in hs {
        h.join().unwrap();
    }
    println!("Mutex counter: {}", *counter.lock().unwrap());

    // 2. Atomic: no lock
    let hits = Arc::new(AtomicUsize::new(0));
    let hs: Vec<_> = (0..10)
        .map(|_| {
            let h = Arc::clone(&hits);
            thread::spawn(move || {
                for _ in 0..1000 {
                    h.fetch_add(1, Ordering::Relaxed);
                }
            })
        })
        .collect();
    for h in hs {
        h.join().unwrap();
    }
    println!("Atomic counter: {}", hits.load(Ordering::Relaxed));

    // 3. RwLock: many readers at once
    let config = Arc::new(RwLock::new(String::from("v1")));
    let readers: Vec<_> = (0..3)
        .map(|i| {
            let c = Arc::clone(&config);
            thread::spawn(move || {
                let r = c.read().unwrap(); // several reads run at once
                format!("reader {} saw {}", i, *r)
            })
        })
        .collect();
    for r in readers {
        println!("{}", r.join().unwrap());
    }
    {
        let mut w = config.write().unwrap(); // a writer alone
        w.push_str(" → v2");
    }
    println!("new config: {}", config.read().unwrap());

    // 4. complex data in a Mutex
    let log = Arc::new(Mutex::new(Vec::new()));
    thread::scope(|s| {
        for id in 0..3 {
            let log = &log; // borrowing is enough inside scope
            s.spawn(move || log.lock().unwrap().push(id * 10));
        }
    });
    let mut v = log.lock().unwrap().clone();
    v.sort();
    println!("log: {:?}", v);
}

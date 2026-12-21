use std::collections::HashMap;
use std::sync::{Arc, Barrier, Condvar, LazyLock, Mutex, OnceLock};
use std::thread;

// a global created once while the program runs
static CONFIG: OnceLock<String> = OnceLock::new();
static TABLE: LazyLock<HashMap<&str, u32>> = LazyLock::new(|| {
    println!("  (TABLE built now, on first use)");
    HashMap::from([("one", 1), ("two", 2)])
});

fn main() {
    // sending something that isn't Send to a thread is a compile error:
    // let rc = std::rc::Rc::new(5);
    // thread::spawn(move || println!("{}", rc));
    // error[E0277]: `Rc<i32>` cannot be sent between threads safely

    CONFIG.get_or_init(|| String::from("prod"));
    println!("CONFIG = {}", CONFIG.get().unwrap());
    println!("before using TABLE");
    println!("two = {}", TABLE["two"]);

    // avoiding deadlock: everyone locks in the same order (a first, then b)
    let a = Arc::new(Mutex::new(100));
    let b = Arc::new(Mutex::new(0));
    let hs: Vec<_> = (0..4)
        .map(|_| {
            let (a, b) = (Arc::clone(&a), Arc::clone(&b));
            thread::spawn(move || {
                for _ in 0..25 {
                    let mut ga = a.lock().unwrap();
                    let mut gb = b.lock().unwrap();
                    *ga -= 1;
                    *gb += 1;
                }
            })
        })
        .collect();
    for h in hs {
        h.join().unwrap();
    }
    // careful: calling a.lock() twice in one println! deadlocks with itself
    // (format's temporary guard lives for the whole line). So take the values out first:
    let (va, vb) = (*a.lock().unwrap(), *b.lock().unwrap());
    println!("a = {}, b = {} (total unchanged: {})", va, vb, va + vb);

    // poisoning: panic while holding the lock
    let m = Arc::new(Mutex::new(1));
    let m2 = Arc::clone(&m);
    let _ = thread::spawn(move || {
        let _g = m2.lock().unwrap();
        panic!("fell over while holding the lock");
    })
    .join();
    match m.lock() {
        Ok(v) => println!("OK {}", v),
        Err(poisoned) => println!("poisoned! data recovered anyway: {}", poisoned.into_inner()),
    }

    // Condvar: sleep until a condition holds
    let pair = Arc::new((Mutex::new(false), Condvar::new()));
    let p2 = Arc::clone(&pair);
    thread::spawn(move || {
        let (lock, cv) = &*p2;
        *lock.lock().unwrap() = true;
        cv.notify_one();
    });
    let (lock, cv) = &*pair;
    let ready = cv.wait_while(lock.lock().unwrap(), |r| !*r).unwrap();
    println!("Condvar: ready = {}", *ready);

    // Barrier: move on together once everyone arrives
    let barrier = Arc::new(Barrier::new(3));
    // ⚠ iterators are lazy: .map(spawn).map(join) would spawn one and join it right away,
    // the other two would never come, the Barrier would wait forever! So collect every handle first.
    let handles: Vec<_> = (0..3)
        .map(|i| {
            let b = Arc::clone(&barrier);
            thread::spawn(move || {
                b.wait();
                i
            })
        })
        .collect();
    let done: Vec<i32> = handles.into_iter().map(|h| h.join().unwrap()).collect();
    println!("passed the Barrier: {:?}", done);
}

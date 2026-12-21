use std::collections::HashMap;
use std::sync::{Arc, Barrier, Condvar, LazyLock, Mutex, OnceLock};
use std::thread;

// প্রোগ্রাম চলাকালীন একবার তৈরি হওয়া গ্লোবাল
static CONFIG: OnceLock<String> = OnceLock::new();
static TABLE: LazyLock<HashMap<&str, u32>> = LazyLock::new(|| {
    println!("  (TABLE built now, on first use)");
    HashMap::from([("one", 1), ("two", 2)])
});

fn main() {
    // Send নয় এমন জিনিস থ্রেডে পাঠালে কম্পাইল এরর:
    // let rc = std::rc::Rc::new(5);
    // thread::spawn(move || println!("{}", rc));
    // error[E0277]: `Rc<i32>` cannot be sent between threads safely

    CONFIG.get_or_init(|| String::from("prod"));
    println!("CONFIG = {}", CONFIG.get().unwrap());
    println!("before using TABLE");
    println!("two = {}", TABLE["two"]);

    // Deadlock এড়ানো: সবাই একই ক্রমে লক নেয় (আগে a, তারপর b)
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
    // সাবধান: একই println!-এ a.lock() দুবার লিখলে নিজেই নিজের সাথে deadlock হয়
    // (format-এর অস্থায়ী guard পুরো লাইন জুড়ে বেঁচে থাকে)। তাই আগে মান তুলে নিই:
    let (va, vb) = (*a.lock().unwrap(), *b.lock().unwrap());
    println!("a = {}, b = {} (total unchanged: {})", va, vb, va + vb);

    // Poisoning: lock ধরে panic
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

    // Condvar: শর্ত পূরণ হওয়া পর্যন্ত ঘুম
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

    // Barrier: সবাই পৌঁছালে একসাথে এগোও
    let barrier = Arc::new(Barrier::new(3));
    // ⚠ iterator lazy: .map(spawn).map(join) একসাথে লিখলে একটি spawn করে সাথে সাথে join করত —
    // বাকি দুজন কখনো আসত না, Barrier চিরকাল অপেক্ষা করত! তাই আগে সব handle collect করি।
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

use std::collections::HashMap;
use std::sync::{Arc, Barrier, Condvar, LazyLock, Mutex, OnceLock};
use std::thread;

// প্রোগ্রাম চলাকালীন একবার তৈরি হওয়া গ্লোবাল
static CONFIG: OnceLock<String> = OnceLock::new();
static TABLE: LazyLock<HashMap<&str, u32>> = LazyLock::new(|| {
    println!("  (TABLE এখন তৈরি হলো — প্রথম ব্যবহারে)");
    HashMap::from([("এক", 1), ("দুই", 2)])
});

fn main() {
    // Send নয় এমন জিনিস থ্রেডে পাঠালে কম্পাইল এরর:
    // let rc = std::rc::Rc::new(5);
    // thread::spawn(move || println!("{}", rc));
    // error[E0277]: `Rc<i32>` cannot be sent between threads safely

    CONFIG.get_or_init(|| String::from("prod"));
    println!("CONFIG = {}", CONFIG.get().unwrap());
    println!("TABLE ব্যবহারের আগে");
    println!("দুই = {}", TABLE["দুই"]);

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
    println!("a = {}, b = {} (মোট অপরিবর্তিত: {})", va, vb, va + vb);

    // Poisoning: lock ধরে panic
    let m = Arc::new(Mutex::new(1));
    let m2 = Arc::clone(&m);
    let _ = thread::spawn(move || {
        let _g = m2.lock().unwrap();
        panic!("lock হাতে নিয়ে পড়ে গেলাম");
    })
    .join();
    match m.lock() {
        Ok(v) => println!("ঠিক আছে {}", v),
        Err(poisoned) => println!("poisoned! তবু ডেটা উদ্ধার: {}", poisoned.into_inner()),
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
    println!("Condvar: প্রস্তুত = {}", *ready);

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
    println!("Barrier পার হলো: {:?}", done);
}

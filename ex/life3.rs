use std::fmt::Display;
use std::thread;

// T: 'static মানে "T-এর ভেতরে অস্থায়ী রেফারেন্স নেই"
fn keep_forever<T: Display + Send + 'static>(x: T) -> thread::JoinHandle<()> {
    thread::spawn(move || println!("got in thread: {}", x))
}

fn main() {
    // &'static str: বাইনারির ভেতরে চিরকাল থাকে
    let greeting: &'static str = "hello";

    // String মালিকানাসহ, তাই 'static bound মানে
    let owned = String::from("my very own String");
    keep_forever(owned).join().unwrap();
    keep_forever(42).join().unwrap();
    keep_forever(greeting).join().unwrap();

    let local = String::from("local");
    let r = &local;
    // keep_forever(r); // এরর: `local` does not live long enough — r অস্থায়ী ধার
    println!("{} (borrowing here is fine)", r);

    // Box::leak: ইচ্ছে করে চিরস্থায়ী করা (সাবধানে!)
    let leaked: &'static str = Box::leak(String::from("leaked").into_boxed_str());
    keep_forever(leaked).join().unwrap();

    // scoped thread হলে 'static লাগে না
    thread::scope(|s| {
        s.spawn(|| println!("borrowed right inside scope: {}", local));
    });
}

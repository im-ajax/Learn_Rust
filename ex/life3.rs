use std::fmt::Display;
use std::thread;

// T: 'static মানে "T-এর ভেতরে অস্থায়ী রেফারেন্স নেই"
fn keep_forever<T: Display + Send + 'static>(x: T) -> thread::JoinHandle<()> {
    thread::spawn(move || println!("থ্রেডে পেলাম: {}", x))
}

fn main() {
    // &'static str: বাইনারির ভেতরে চিরকাল থাকে
    let greeting: &'static str = "হ্যালো";

    // String মালিকানাসহ, তাই 'static bound মানে
    let owned = String::from("আমার নিজের String");
    keep_forever(owned).join().unwrap();
    keep_forever(42).join().unwrap();
    keep_forever(greeting).join().unwrap();

    let local = String::from("লোকাল");
    let r = &local;
    // keep_forever(r); // এরর: `local` does not live long enough — r অস্থায়ী ধার
    println!("{} (ধার এখানেই ঠিক আছে)", r);

    // Box::leak: ইচ্ছে করে চিরস্থায়ী করা (সাবধানে!)
    let leaked: &'static str = Box::leak(String::from("লিক করা").into_boxed_str());
    keep_forever(leaked).join().unwrap();

    // scoped thread হলে 'static লাগে না
    thread::scope(|s| {
        s.spawn(|| println!("scope-এ ধার নিয়েই: {}", local));
    });
}

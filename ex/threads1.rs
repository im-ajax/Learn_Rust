use std::thread;
use std::time::Duration;

fn main() {
    // ১. spawn আর join
    let h = thread::spawn(|| {
        for i in 1..=3 {
            println!("  থ্রেড: ধাপ {}", i);
            thread::sleep(Duration::from_millis(5));
        }
    });
    for i in 1..=2 {
        println!("main: ধাপ {}", i);
        thread::sleep(Duration::from_millis(5));
    }
    h.join().unwrap(); // থ্রেড শেষ হওয়া পর্যন্ত অপেক্ষা
    println!("প্রথম অংশ শেষ (উপরের ক্রম প্রতিবার আলাদা হতে পারে)\n");

    // ২. move: ডেটার মালিকানা থ্রেডে পাঠানো
    let v = vec![1, 2, 3];
    let h = thread::spawn(move || {
        println!("থ্রেড পেয়েছে {:?}", v);
    });
    // println!("{:?}", v); // এরর: v এখন থ্রেডের
    h.join().unwrap();

    // ৩. থ্রেড থেকে মান ফেরত
    let handles: Vec<thread::JoinHandle<u64>> = (1..=4)
        .map(|id| {
            thread::spawn(move || {
                let start = (id - 1) * 250 + 1;
                let end = id * 250;
                (start..=end).sum::<u64>()
            })
        })
        .collect();
    let parts: Vec<u64> = handles.into_iter().map(|h| h.join().unwrap()).collect();
    println!("অংশগুলো {:?}, মোট {}", parts, parts.iter().sum::<u64>());

    // ৪. নামসহ থ্রেড, আর panic ধরা
    let h = thread::Builder::new()
        .name(String::from("কর্মী-১"))
        .spawn(|| {
            println!("আমি {}", thread::current().name().unwrap());
            if 2 + 2 == 4 {
                panic!("ইচ্ছাকৃত panic");
            }
        })
        .unwrap();
    let r = h.join();
    println!("থ্রেড panic করেছিল? {} — কিন্তু main বেঁচে আছে", r.is_err());
    println!("এই মেশিনে কোর আছে: {}", thread::available_parallelism().map(|n| n.get()).unwrap_or(1) > 0);
}

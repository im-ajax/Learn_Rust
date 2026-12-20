use std::thread;

fn main() {
    let data: Vec<u64> = (1..=1_000_000).collect();
    let mut results = [0u64; 4];

    // scope: ভেতরের সব থ্রেড শেষ না হওয়া পর্যন্ত scope ফেরে না
    thread::scope(|s| {
        let chunk = data.len() / 4;
        for (i, slot) in results.iter_mut().enumerate() {
            let part = &data[i * chunk..(i + 1) * chunk]; // ধার! move লাগে না
            s.spawn(move || {
                *slot = part.iter().sum();
            });
        }
    });

    println!("অংশ: {:?}", results);
    println!("মোট: {}", results.iter().sum::<u64>());
    println!("যাচাই: {}", data.iter().sum::<u64>());
    println!("data এখনো আমার কাছে: {} টি", data.len());

    // scope থেকে মান ফেরত, আর একই ডেটা দুজন পড়ছে
    let words = vec!["আম", "জাম", "কাঁঠাল", "লিচু"];
    let (longest, total_chars) = thread::scope(|s| {
        let a = s.spawn(|| words.iter().max_by_key(|w| w.chars().count()).copied());
        let b = s.spawn(|| words.iter().map(|w| w.chars().count()).sum::<usize>());
        (a.join().unwrap(), b.join().unwrap())
    });
    println!("সবচেয়ে লম্বা: {}, মোট অক্ষর: {}", longest.unwrap_or("-"), total_chars);
}

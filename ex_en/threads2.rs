use std::thread;

fn main() {
    let data: Vec<u64> = (1..=1_000_000).collect();
    let mut results = [0u64; 4];

    // scope: does not return until every thread inside has finished
    thread::scope(|s| {
        let chunk = data.len() / 4;
        for (i, slot) in results.iter_mut().enumerate() {
            let part = &data[i * chunk..(i + 1) * chunk]; // a borrow! no move needed
            s.spawn(move || {
                *slot = part.iter().sum();
            });
        }
    });

    println!("parts: {:?}", results);
    println!("total: {}", results.iter().sum::<u64>());
    println!("check: {}", data.iter().sum::<u64>());
    println!("data is still mine: {} items", data.len());

    // returning a value from scope, and two threads reading the same data
    let words = vec!["mango", "berry", "jackfruit", "lychee"];
    let (longest, total_chars) = thread::scope(|s| {
        let a = s.spawn(|| words.iter().max_by_key(|w| w.chars().count()).copied());
        let b = s.spawn(|| words.iter().map(|w| w.chars().count()).sum::<usize>());
        (a.join().unwrap(), b.join().unwrap())
    });
    println!("longest: {}, total letters: {}", longest.unwrap_or("-"), total_chars);
}

fn main() {
    let v = vec![1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    // next() হাতে ডাকা
    let mut it = v.iter();
    println!("{:?} {:?}", it.next(), it.next());

    // map + filter + collect
    let even_sq: Vec<i32> = v.iter().filter(|&&x| x % 2 == 0).map(|x| x * x).collect();
    println!("জোড়ের বর্গ: {:?}", even_sq);

    // consumers
    println!("যোগ {}, গুণ(১..৫) {}, সংখ্যা {}", v.iter().sum::<i32>(), (1..=5).product::<i32>(), v.iter().count());
    println!("সর্বোচ্চ {:?}, সর্বনিম্ন {:?}", v.iter().max(), v.iter().min());
    println!("প্রথম >৫: {:?}, অবস্থান: {:?}", v.iter().find(|&&x| x > 5), v.iter().position(|&x| x > 5));
    println!("কেউ >৯? {}, সবাই >০? {}", v.iter().any(|&x| x > 9), v.iter().all(|&x| x > 0));
    let fold = v.iter().fold(0, |acc, x| acc + x * 10);
    println!("fold: {}", fold);

    // enumerate, zip, chain, rev, take, skip, step_by
    let names = ["রিয়া", "জয়", "মিতা"];
    let marks = [88, 72, 95];
    for (i, (n, m)) in names.iter().zip(marks.iter()).enumerate() {
        println!("{}. {} — {}", i + 1, n, m);
    }
    let chained: Vec<i32> = (1..=3).chain(7..=9).rev().collect();
    println!("{:?}", chained);
    let page: Vec<&i32> = v.iter().skip(3).take(4).collect();
    println!("পৃষ্ঠা: {:?}, প্রতি ৩টিতে: {:?}", page, (0..10).step_by(3).collect::<Vec<_>>());
    println!("{:?}", v.iter().take_while(|&&x| x < 4).collect::<Vec<_>>());

    // filter_map: Option ছেঁকে নেওয়া
    let raw = ["3", "x", "7", "", "10"];
    let nums: Vec<i32> = raw.iter().filter_map(|s| s.parse().ok()).collect();
    println!("{:?}", nums);

    // flat_map / flatten
    let sentences = ["আমি রাস্ট", "শিখি রোজ"];
    let words: Vec<&str> = sentences.iter().flat_map(|s| s.split(' ')).collect();
    println!("{} শব্দ: {}", words.len(), words.join("/"));
    let nested = vec![vec![1, 2], vec![], vec![3]];
    println!("{:?}", nested.into_iter().flatten().collect::<Vec<_>>());

    // partition, min_by_key, windows, chunks
    let (even, odd): (Vec<i32>, Vec<i32>) = v.iter().partition(|&&x| x % 2 == 0);
    println!("জোড় {:?} বিজোড় {:?}", even, odd);
    let longest = names.iter().max_by_key(|n| n.chars().count()).unwrap();
    println!("সবচেয়ে লম্বা নাম: {}", longest);
    for w in [1, 4, 9, 16].windows(2) {
        print!("{} ", w[1] - w[0]);
    }
    println!("← পার্থক্য");
    for c in v.chunks(4) {
        print!("{:?} ", c);
    }
    println!();

    // collect দিয়ে String আর HashMap
    let s: String = vec!['র', 'া', 'স', '্', 'ট'].into_iter().collect();
    let map: std::collections::HashMap<&str, i32> = names.iter().cloned().zip(marks).collect();
    println!("{} {}", s, map["জয়"]);

    // Result-এর Vec → Vec-এর Result
    let good: Result<Vec<i32>, _> = ["1", "2", "3"].iter().map(|s| s.parse::<i32>()).collect();
    let bad: Result<Vec<i32>, _> = ["1", "দুই", "3"].iter().map(|s| s.parse::<i32>()).collect();
    println!("{:?} | ব্যর্থ? {}", good, bad.is_err());

    // iter_mut দিয়ে বদলানো
    let mut prices = vec![100, 250, 80];
    prices.iter_mut().for_each(|p| *p += *p / 10);
    println!("{:?}", prices);

    // lazy: কখন কী চলে দেখুন
    let lazy = (1..=3).map(|x| {
        println!("  map চলছে {}", x);
        x * 10
    });
    println!("এখনো কিছু চলেনি…");
    let out: Vec<i32> = lazy.collect();
    println!("{:?}", out);
}

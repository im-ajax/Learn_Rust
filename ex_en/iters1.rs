fn main() {
    let v = vec![1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    // calling next() by hand
    let mut it = v.iter();
    println!("{:?} {:?}", it.next(), it.next());

    // map + filter + collect
    let even_sq: Vec<i32> = v.iter().filter(|&&x| x % 2 == 0).map(|x| x * x).collect();
    println!("squares of evens: {:?}", even_sq);

    // consumers
    println!("sum {}, product(1..5) {}, count {}", v.iter().sum::<i32>(), (1..=5).product::<i32>(), v.iter().count());
    println!("max {:?}, min {:?}", v.iter().max(), v.iter().min());
    println!("first >5: {:?}, position: {:?}", v.iter().find(|&&x| x > 5), v.iter().position(|&x| x > 5));
    println!("any >9? {}, all >0? {}", v.iter().any(|&x| x > 9), v.iter().all(|&x| x > 0));
    let fold = v.iter().fold(0, |acc, x| acc + x * 10);
    println!("fold: {}", fold);

    // enumerate, zip, chain, rev, take, skip, step_by
    let names = ["Riya", "Joy", "Mita"];
    let marks = [88, 72, 95];
    for (i, (n, m)) in names.iter().zip(marks.iter()).enumerate() {
        println!("{}. {} — {}", i + 1, n, m);
    }
    let chained: Vec<i32> = (1..=3).chain(7..=9).rev().collect();
    println!("{:?}", chained);
    let page: Vec<&i32> = v.iter().skip(3).take(4).collect();
    println!("page: {:?}, every 3rd: {:?}", page, (0..10).step_by(3).collect::<Vec<_>>());
    println!("{:?}", v.iter().take_while(|&&x| x < 4).collect::<Vec<_>>());

    // filter_map: filter out the Nones
    let raw = ["3", "x", "7", "", "10"];
    let nums: Vec<i32> = raw.iter().filter_map(|s| s.parse().ok()).collect();
    println!("{:?}", nums);

    // flat_map / flatten
    let sentences = ["I learn Rust", "every day"];
    let words: Vec<&str> = sentences.iter().flat_map(|s| s.split(' ')).collect();
    println!("{} words: {}", words.len(), words.join("/"));
    let nested = vec![vec![1, 2], vec![], vec![3]];
    println!("{:?}", nested.into_iter().flatten().collect::<Vec<_>>());

    // partition, min_by_key, windows, chunks
    let (even, odd): (Vec<i32>, Vec<i32>) = v.iter().partition(|&&x| x % 2 == 0);
    println!("even {:?} odd {:?}", even, odd);
    let longest = names.iter().max_by_key(|n| n.chars().count()).unwrap();
    println!("longest name: {}", longest);
    for w in [1, 4, 9, 16].windows(2) {
        print!("{} ", w[1] - w[0]);
    }
    println!("← differences");
    for c in v.chunks(4) {
        print!("{:?} ", c);
    }
    println!();

    // collect into a String and a HashMap
    let s: String = vec!['R', 'u', 's', 't', '!'].into_iter().collect();
    let map: std::collections::HashMap<&str, i32> = names.iter().cloned().zip(marks).collect();
    println!("{} {}", s, map["Joy"]);

    // a Vec of Results → a Result of a Vec
    let good: Result<Vec<i32>, _> = ["1", "2", "3"].iter().map(|s| s.parse::<i32>()).collect();
    let bad: Result<Vec<i32>, _> = ["1", "two", "3"].iter().map(|s| s.parse::<i32>()).collect();
    println!("{:?} | failed? {}", good, bad.is_err());

    // change with iter_mut
    let mut prices = vec![100, 250, 80];
    prices.iter_mut().for_each(|p| *p += *p / 10);
    println!("{:?}", prices);

    // lazy: watch what runs when
    let lazy = (1..=3).map(|x| {
        println!("  map running {}", x);
        x * 10
    });
    println!("nothing has run yet…");
    let out: Vec<i32> = lazy.collect();
    println!("{:?}", out);
}

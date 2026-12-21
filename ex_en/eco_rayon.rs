// RELEASE
use rayon::prelude::*;
use std::time::Instant;

fn is_prime(n: u64) -> bool {
    n >= 2 && (2..).take_while(|i| i * i <= n).all(|i| n % i != 0)
}

fn main() {
    let nums: Vec<u64> = (1..=3_000_000).collect();

    let t = Instant::now();
    let a = nums.iter().filter(|&&n| is_prime(n)).count();
    let seq = t.elapsed();

    let t = Instant::now();
    let b = nums.par_iter().filter(|&&n| is_prime(n)).count(); // just iter → par_iter!
    let par = t.elapsed();

    println!("primes: {} = {}", a, b);
    println!("threads: {}, faster in parallel? {}", rayon::current_num_threads(), par < seq);

    // sort, map, reduce: all in parallel
    let mut words: Vec<String> = (0..200_000).map(|i| format!("w{}", (i * 7919) % 200_000)).collect();
    words.par_sort();
    let total_len: usize = words.par_iter().map(|w| w.len()).sum();
    println!("first after sorting: {}, total letters {}", words[0], total_len);

    // join: two jobs at once
    let (x, y) = rayon::join(|| (1..=1000u64).sum::<u64>(), || (1..=20u64).product::<u64>());
    println!("join: {} {}", x, y);
}

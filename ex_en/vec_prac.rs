fn main() {
    let mut v = vec![4, -2, 9, 4, 7, -5, 9, 1, 7];
    v.retain(|&x| x >= 0);
    v.sort_by(|a, b| b.cmp(a)); // largest to smallest
    v.dedup();
    let top3: Vec<i32> = v.iter().take(3).cloned().collect();
    let sum: i32 = v.iter().sum();
    let avg = sum as f64 / v.len() as f64;
    println!("{:?} top3={:?} sum={} avg={:.2}", v, top3, sum, avg);
}

fn stats(temps: [f64; 7]) -> (f64, f64, f64) {
    let mut min = temps[0];
    let mut max = temps[0];
    let mut sum = 0.0;
    for t in temps {
        if t < min { min = t; }
        if t > max { max = t; }
        sum += t;
    }
    (min, max, sum / temps.len() as f64)
}

fn main() {
    let week = [29.5, 31.0, 33.2, 30.1, 28.4, 32.7, 34.0];
    let (lo, hi, avg) = stats(week);
    println!("সর্বনিম্ন {lo}, সর্বোচ্চ {hi}, গড় {avg:.1}");
}

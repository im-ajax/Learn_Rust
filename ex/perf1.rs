// RELEASE  (এই উদাহরণ -C opt-level=3 দিয়ে কম্পাইল করা)
use std::collections::HashMap;
use std::hint::black_box;
use std::time::Instant;

fn time<F: FnMut() -> u64>(name: &str, mut f: F) -> u64 {
    let t = Instant::now();
    let mut r = 0;
    for _ in 0..20 {
        r = black_box(f());
    }
    let ms = t.elapsed().as_secs_f64() * 1000.0 / 20.0;
    println!("{:<34} {:>8.3} ms", name, ms);
    r
}

fn main() {
    let n = 1_000_000u64;

    // ১. Vec: capacity ছাড়া বনাম সহ
    let a = time("Vec::new + push", || {
        let mut v = Vec::new();
        for i in 0..n {
            v.push(i);
        }
        v.len() as u64
    });
    let b = time("Vec::with_capacity + push", || {
        let mut v = Vec::with_capacity(n as usize);
        for i in 0..n {
            v.push(i);
        }
        v.len() as u64
    });

    // ২. ইনডেক্স লুপ বনাম iterator
    let data: Vec<u64> = (0..n).collect();
    let c = time("for i in 0..len { data[i] }", || {
        let mut s = 0;
        for i in 0..data.len() {
            s += data[i] * 2;
        }
        s
    });
    let d = time("data.iter().map().sum()", || data.iter().map(|x| x * 2).sum());

    // ৩. লুপে String বানানো বনাম বাফার পুনর্ব্যবহার
    let e = time("format! a new String every time", || {
        let mut total = 0;
        for i in 0..100_000 {
            total += format!("{}", i).len();
        }
        total as u64
    });
    let f = time("one buffer, clear() + write!", || {
        use std::fmt::Write;
        let mut buf = String::with_capacity(16);
        let mut total = 0;
        for i in 0..100_000 {
            buf.clear();
            write!(buf, "{}", i).unwrap();
            total += buf.len();
        }
        total as u64
    });

    // ৪. HashMap বনাম Vec ছোট key-তে
    let g = time("HashMap<u8, u64> counting", || {
        let mut m: HashMap<u8, u64> = HashMap::new();
        for i in 0..n {
            *m.entry((i % 256) as u8).or_insert(0) += 1;
        }
        m.len() as u64
    });
    let h = time("[u64; 256] counting", || {
        let mut m = [0u64; 256];
        for i in 0..n {
            m[(i % 256) as usize] += 1;
        }
        m.iter().filter(|&&c| c > 0).count() as u64
    });

    println!("same results? {} {} {} {}", a == b, c == d, e == f, g == h);
    println!("(times vary by machine; the ratio is the real lesson)");
}

use std::thread;

fn is_prime(n: u32) -> bool {
    if n < 2 {
        return false;
    }
    let mut i = 2;
    while i * i <= n {
        if n % i == 0 {
            return false;
        }
        i += 1;
    }
    true
}

fn main() {
    const N: u32 = 1_000_000;
    const T: u32 = 4;
    let counts: Vec<usize> = thread::scope(|s| {
        let handles: Vec<_> = (0..T)
            .map(|t| {
                s.spawn(move || {
                    let start = t * N / T + 1;
                    let end = (t + 1) * N / T;
                    (start..=end).filter(|&n| is_prime(n)).count()
                })
            })
            .collect();
        handles.into_iter().map(|h| h.join().unwrap()).collect()
    });
    let single = (1..=N).filter(|&n| is_prime(n)).count();
    println!("per thread: {:?}", counts);
    println!("total {} | single thread {} | match? {}", counts.iter().sum::<usize>(), single, counts.iter().sum::<usize>() == single);
}

// an infinite Fibonacci iterator
struct Fib {
    a: u64,
    b: u64,
}

impl Iterator for Fib {
    type Item = u64;
    fn next(&mut self) -> Option<u64> {
        let r = self.a;
        self.a = self.b;
        self.b += r;
        Some(r) // never None: infinite!
    }
}

fn fib() -> Fib {
    Fib { a: 0, b: 1 }
}

// a finite iterator
struct Countdown(u32);

impl Iterator for Countdown {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        if self.0 == 0 {
            None
        } else {
            self.0 -= 1;
            Some(self.0 + 1)
        }
    }
}

// IntoIterator so for loops work on our own collection
struct Playlist {
    songs: Vec<String>,
}

impl<'a> IntoIterator for &'a Playlist {
    type Item = &'a String;
    type IntoIter = std::slice::Iter<'a, String>;
    fn into_iter(self) -> Self::IntoIter {
        self.songs.iter()
    }
}

fn main() {
    // infinite iterator: stop it with take
    let first10: Vec<u64> = fib().take(10).collect();
    println!("{:?}", first10);
    let even_sum: u64 = fib().take_while(|&x| x < 4_000_000).filter(|x| x % 2 == 0).sum();
    println!("sum of even Fibonacci numbers below 4 million: {}", even_sum);

    for n in Countdown(3) {
        print!("{}… ", n);
    }
    println!("🚀");
    // I only wrote next, but got every adapter:
    println!("{:?}", Countdown(5).map(|x| x * x).filter(|x| x % 2 == 1).collect::<Vec<_>>());

    // from_fn and successors: iterators without a struct
    let mut c = 0;
    let evens: Vec<i32> = std::iter::from_fn(|| {
        c += 2;
        if c <= 10 { Some(c) } else { None }
    })
    .collect();
    let powers: Vec<u32> = std::iter::successors(Some(1u32), |&x| x.checked_mul(10)).collect();
    println!("{:?} | {} powers of 10 fit in a u32", evens, powers.len());

    let p = Playlist { songs: vec![String::from("My Golden Bengal"), String::from("Ektara")] };
    for s in &p {
        println!("♪ {}", s);
    }

    // peekable: peek at the next one
    let mut it = [1, 1, 2, 3, 3, 3].iter().peekable();
    while let Some(x) = it.next() {
        let mut run = 1;
        while it.peek() == Some(&x) {
            it.next();
            run += 1;
        }
        print!("{}×{} ", x, run);
    }
    println!();
}

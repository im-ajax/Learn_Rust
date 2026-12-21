use std::marker::PhantomData;

struct Red;
struct Green;
struct Yellow;

struct Light<S> {
    cycles: u32,
    _s: PhantomData<S>,
}

impl Light<Red> {
    fn new() -> Self { Light { cycles: 0, _s: PhantomData } }
    fn go(self) -> Light<Green> { println!("🔴 → 🟢"); Light { cycles: self.cycles, _s: PhantomData } }
}
impl Light<Green> {
    fn slow(self) -> Light<Yellow> { println!("🟢 → 🟡"); Light { cycles: self.cycles, _s: PhantomData } }
}
impl Light<Yellow> {
    fn stop(self) -> Light<Red> { println!("🟡 → 🔴"); Light { cycles: self.cycles + 1, _s: PhantomData } }
}

const fn triangles<const N: usize>() -> [u32; N] {
    let mut a = [0; N];
    let mut i = 0;
    while i < N {
        a[i] = ((i + 1) * (i + 2) / 2) as u32;
        i += 1;
    }
    a
}

const TRI: [u32; 10] = triangles::<10>();

fn main() {
    let l = Light::new().go().slow().stop().go().slow().stop();
    // Light::new().slow(); // error: red can't go straight to yellow
    println!("cycles: {}", l.cycles);
    println!("triangular numbers (at compile time): {:?}", TRI);
}

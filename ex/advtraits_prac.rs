use std::ops::Add;

#[derive(Debug, Clone, Copy, PartialEq)]
struct Kilometers(f64);
#[derive(Debug, Clone, Copy, PartialEq)]
struct Miles(f64);

impl From<Miles> for Kilometers {
    fn from(m: Miles) -> Self { Kilometers(m.0 * 1.609344) }
}
impl From<Kilometers> for Miles {
    fn from(k: Kilometers) -> Self { Miles(k.0 / 1.609344) }
}
impl Add for Kilometers {
    type Output = Kilometers;
    fn add(self, o: Kilometers) -> Kilometers { Kilometers(self.0 + o.0) }
}
impl Add for Miles {
    type Output = Miles;
    fn add(self, o: Miles) -> Miles { Miles(self.0 + o.0) }
}

trait Vowels {
    fn count_vowels(&self) -> usize;
}
impl Vowels for str {
    fn count_vowels(&self) -> usize {
        self.chars().filter(|c| "aeiouAEIOU".contains(*c)).count()
    }
}

fn main() {
    let trip = Kilometers(10.0) + Kilometers::from(Miles(5.0));
    // let bad = Kilometers(1.0) + Miles(1.0); // এরর: ভিন্ন একক
    println!("মোট {:.2} কিমি = {:.2} মাইল", trip.0, Miles::from(trip).0);
    println!("স্বরবর্ণ: {}", "Rust is fast and safe".count_vowels());
}

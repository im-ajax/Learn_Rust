use std::fmt;
use std::ops::Add;

#[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
struct Money {
    taka: i64,
    paisa: i64,
}

impl Money {
    fn new(taka: i64, paisa: i64) -> Self {
        Money { taka: taka + paisa / 100, paisa: paisa % 100 }
    }
}

impl fmt::Display for Money {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{}.{:02} টাকা", self.taka, self.paisa)
    }
}

impl Add for Money {
    type Output = Money;
    fn add(self, o: Money) -> Money {
        Money::new(self.taka + o.taka, self.paisa + o.paisa)
    }
}

impl From<f64> for Money {
    fn from(x: f64) -> Self {
        let total = (x * 100.0).round() as i64;
        Money::new(0, total)
    }
}

fn main() {
    let a = Money::new(12, 50);
    let b: Money = 7.75.into();
    let c = Money::from(20.05);
    println!("{} + {} + {} = {}", a, b, c, a + b + c);
    let all = [a, b, c];
    let mut big = all[0];
    for m in all {
        if m > big {
            big = m;
        }
    }
    println!("সবচেয়ে বড়: {}", big);
}

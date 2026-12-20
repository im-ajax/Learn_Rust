use std::ops::{Add, Index, Mul, Neg};

#[derive(Debug, Clone, Copy, PartialEq)]
struct V2 {
    x: f64,
    y: f64,
}

impl Add for V2 {
    type Output = V2;
    fn add(self, o: V2) -> V2 {
        V2 { x: self.x + o.x, y: self.y + o.y }
    }
}

impl Mul<f64> for V2 {
    type Output = V2;
    fn mul(self, k: f64) -> V2 {
        V2 { x: self.x * k, y: self.y * k }
    }
}

impl Neg for V2 {
    type Output = V2;
    fn neg(self) -> V2 {
        V2 { x: -self.x, y: -self.y }
    }
}

// From: সেলসিয়াস থেকে ফারেনহাইট
struct Celsius(f64);
#[derive(Debug)]
struct Fahrenheit(f64);
impl From<Celsius> for Fahrenheit {
    fn from(c: Celsius) -> Self {
        Fahrenheit(c.0 * 9.0 / 5.0 + 32.0)
    }
}

// TryFrom: ব্যর্থ হতে পারে এমন রূপান্তর
#[derive(Debug)]
struct Even(u32);
impl TryFrom<u32> for Even {
    type Error = String;
    fn try_from(n: u32) -> Result<Self, Self::Error> {
        if n % 2 == 0 { Ok(Even(n)) } else { Err(format!("{} বিজোড়", n)) }
    }
}

// Index: obj[i]
struct Week([&'static str; 7]);
impl Index<usize> for Week {
    type Output = str;
    fn index(&self, i: usize) -> &str {
        self.0[i % 7]
    }
}

// Drop: স্কোপ শেষে নিজে থেকে চলে
struct Noisy(&'static str);
impl Drop for Noisy {
    fn drop(&mut self) {
        println!("  drop: {}", self.0);
    }
}

fn main() {
    let a = V2 { x: 1.0, y: 2.0 };
    let b = V2 { x: 3.0, y: 4.0 };
    println!("{:?}", a + b);
    println!("{:?}", a * 3.0);
    println!("{:?}", -a);

    let f: Fahrenheit = Celsius(100.0).into(); // From লিখলে Into ফ্রি
    println!("{:?} {:.1}°F", f, Fahrenheit::from(Celsius(37.0)).0);
    let s: String = "স্ট্রিং".into();
    let n: i64 = 5i32.into();
    println!("{} {}", s, n);

    println!("{:?} | {}", Even::try_from(8).map(|e| e.0), Even::try_from(7).unwrap_err());
    let small: Result<u8, _> = u8::try_from(300i32);
    println!("{:?}", small.is_err());

    let w = Week(["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহস্পতি", "শুক্র", "শনি"]);
    println!("{} {}", &w[1], &w[9]);

    println!("Drop শুরু:");
    let _x = Noisy("x");
    {
        let _inner = Noisy("ভেতরের");
        println!("  ভেতরের স্কোপ শেষ হচ্ছে");
    }
    let y = Noisy("y");
    drop(y); // আগেই ফেলে দাও
    let _z = Noisy("z");
    println!("main শেষ হচ্ছে");
} // উল্টো ক্রমে: z, তারপর x

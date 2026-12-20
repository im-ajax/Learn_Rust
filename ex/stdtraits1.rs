use std::collections::HashSet;
use std::fmt;

#[derive(Debug, Clone, PartialEq, Eq, Hash, PartialOrd, Ord)]
struct Student {
    class: u8, // প্রথম ফিল্ড আগে তুলনা হয়
    name: String,
}

impl fmt::Display for Student {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} (শ্রেণি {})", self.name, self.class)
    }
}

#[derive(Debug, Default)]
struct Settings {
    volume: u8,     // 0
    dark: bool,     // false
    name: String,   // ""
    level: Option<u8>, // None
}

#[derive(Debug, Clone, Copy, PartialEq)]
struct Pixel {
    x: i32,
    y: i32,
}

fn main() {
    let a = Student { class: 7, name: String::from("রিয়া") };
    let b = a.clone();
    // {} = Display (মানুষের জন্য), {:?} = Debug (প্রোগ্রামারের জন্য; বাংলা কার-চিহ্ন \u{..} কোডে দেখায়)
    println!("{} | {:?}", a, b);
    println!("সমান? {}", a == b);

    let mut list = vec![
        Student { class: 8, name: String::from("অমিত") },
        Student { class: 6, name: String::from("জয়া") },
        a.clone(),
        Student { class: 6, name: String::from("বিনু") },
    ];
    list.sort(); // Ord: আগে class, তারপর name
    for s in &list {
        println!("  {}", s);
    }
    println!("সবচেয়ে উঁচু শ্রেণি: {}", list.iter().max().unwrap());

    let set: HashSet<Student> = list.into_iter().chain([b]).collect(); // Hash + Eq
    println!("অনন্য ছাত্র: {}", set.len());

    let s = Settings { volume: 7, ..Default::default() };
    println!("{:?}", s);
    println!("volume {}, dark {}, name [{}], level {:?}", s.volume, s.dark, s.name, s.level);

    let p = Pixel { x: 1, y: 2 };
    let q = p; // Copy: p এখনো ব্যবহারযোগ্য
    println!("{:?} {:?} {}", p, q, p.to_owned() == q);
    println!("{}", a.to_string().len()); // Display থাকলেই to_string ফ্রি
}
